import { Router, type IRouter } from "express";
import { db, commentsTable, commentLikesTable, usersTable } from "@workspace/db";
import { eq, and, isNull } from "drizzle-orm";
import { requireAuth, optionalAuth } from "../middlewares/auth";
import { CreateCommentBody, DeleteCommentParams } from "@workspace/api-zod";
import { z } from "zod";

const VideoIdParam = z.object({ id: z.coerce.number().int().positive() });

const router: IRouter = Router();

router.get("/videos/:id/comments", optionalAuth, async (req, res): Promise<void> => {
  const params = VideoIdParam.safeParse({ id: Number(req.params.id) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const topLevel = await db.select({
    comment: commentsTable,
    username: usersTable.username,
  }).from(commentsTable)
    .innerJoin(usersTable, eq(commentsTable.userId, usersTable.id))
    .where(and(eq(commentsTable.videoId, params.data.id), isNull(commentsTable.parentId)))
    .orderBy(commentsTable.createdAt);

  const replies = await db.select({
    comment: commentsTable,
    username: usersTable.username,
  }).from(commentsTable)
    .innerJoin(usersTable, eq(commentsTable.userId, usersTable.id))
    .where(eq(commentsTable.videoId, params.data.id));

  const replyMap = new Map<number, any[]>();
  for (const r of replies) {
    if (r.comment.parentId) {
      if (!replyMap.has(r.comment.parentId)) replyMap.set(r.comment.parentId, []);
      replyMap.get(r.comment.parentId)!.push({
        id: r.comment.id, text: r.comment.text, userId: r.comment.userId, username: r.username,
        videoId: r.comment.videoId, parentId: r.comment.parentId, likeCount: r.comment.likeCount, replies: [],
        createdAt: r.comment.createdAt.toISOString(),
      });
    }
  }

  const result = topLevel.map((r) => ({
    id: r.comment.id, text: r.comment.text, userId: r.comment.userId, username: r.username,
    videoId: r.comment.videoId, parentId: null, likeCount: r.comment.likeCount,
    replies: replyMap.get(r.comment.id) ?? [],
    createdAt: r.comment.createdAt.toISOString(),
  }));

  res.json(result);
});

router.post("/videos/:id/comments", requireAuth, async (req, res): Promise<void> => {
  const params = VideoIdParam.safeParse({ id: Number(req.params.id) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = CreateCommentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [comment] = await db.insert(commentsTable).values({
    userId: req.user!.id,
    videoId: params.data.id,
    text: parsed.data.text,
    parentId: parsed.data.parentId ?? null,
  }).returning();

  res.status(201).json({
    id: comment.id, text: comment.text, userId: comment.userId, username: req.user!.username,
    videoId: comment.videoId, parentId: comment.parentId ?? null, likeCount: comment.likeCount, replies: [],
    createdAt: comment.createdAt.toISOString(),
  });
});

router.delete("/comments/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteCommentParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [comment] = await db.select().from(commentsTable).where(eq(commentsTable.id, params.data.id));
  if (!comment) {
    res.status(404).json({ error: "Comment not found" });
    return;
  }
  if (comment.userId !== req.user!.id && req.user!.role !== "admin") {
    res.status(403).json({ error: "Forbidden" });
    return;
  }

  await db.delete(commentsTable).where(eq(commentsTable.id, params.data.id));
  res.sendStatus(204);
});

router.post("/comments/:id/like", requireAuth, async (req, res): Promise<void> => {
  const params = VideoIdParam.safeParse({ id: Number(req.params.id) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const existing = await db.select().from(commentLikesTable).where(
    and(eq(commentLikesTable.userId, req.user!.id), eq(commentLikesTable.commentId, params.data.id))
  );

  if (existing.length === 0) {
    await db.insert(commentLikesTable).values({ userId: req.user!.id, commentId: params.data.id });
    await db.update(commentsTable)
      .set({ likeCount: commentsTable.likeCount })
      .where(eq(commentsTable.id, params.data.id));
  }

  res.json({ success: true });
});

export default router;

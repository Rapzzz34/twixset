import { Router, type IRouter } from "express";
import bcrypt from "bcryptjs";
import { db, usersTable, accessCodesTable } from "@workspace/db";
import { eq, and, or, gt } from "drizzle-orm";
import { requireAuth, generateToken } from "../middlewares/auth";
import { RegisterBody, LoginBody, VerifyAccessCodeBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/auth/register", async (req, res): Promise<void> => {
  const parsed = RegisterBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { username, password } = parsed.data;

  const [existing] = await db.select().from(usersTable).where(eq(usersTable.username, username));
  if (existing) {
    res.status(400).json({ error: "Username already taken" });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const [user] = await db.insert(usersTable).values({ username, passwordHash, role: "user", verified: false }).returning();

  const token = generateToken({ id: user.id, username: user.username, role: user.role, verified: user.verified });

  res.status(201).json({
    user: { id: user.id, username: user.username, role: user.role, verified: user.verified, createdAt: user.createdAt.toISOString() },
    token,
  });
});

router.post("/auth/login", async (req, res): Promise<void> => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { username, password } = parsed.data;

  const [user] = await db.select().from(usersTable).where(eq(usersTable.username, username));
  if (!user) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const token = generateToken({ id: user.id, username: user.username, role: user.role, verified: user.verified });

  res.json({
    user: { id: user.id, username: user.username, role: user.role, verified: user.verified, createdAt: user.createdAt.toISOString() },
    token,
  });
});

router.post("/auth/logout", async (_req, res): Promise<void> => {
  res.json({ success: true });
});

router.get("/auth/me", requireAuth, async (req, res): Promise<void> => {
  const user = req.user!;
  const [dbUser] = await db.select().from(usersTable).where(eq(usersTable.id, user.id));
  if (!dbUser) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({
    id: dbUser.id,
    username: dbUser.username,
    role: dbUser.role,
    verified: dbUser.verified,
    createdAt: dbUser.createdAt.toISOString(),
  });
});

router.post("/auth/verify-code", requireAuth, async (req, res): Promise<void> => {
  const parsed = VerifyAccessCodeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { code } = parsed.data;
  const now = new Date();

  const [accessCode] = await db.select().from(accessCodesTable).where(
    and(
      eq(accessCodesTable.code, code),
      eq(accessCodesTable.active, true),
      or(
        eq(accessCodesTable.expiredAt, null as any),
        gt(accessCodesTable.expiredAt, now)
      )
    )
  );

  if (!accessCode) {
    res.status(400).json({ error: "Invalid or expired code" });
    return;
  }

  const [updatedUser] = await db.update(usersTable)
    .set({ verified: true })
    .where(eq(usersTable.id, req.user!.id))
    .returning();

  res.json({
    id: updatedUser.id,
    username: updatedUser.username,
    role: updatedUser.role,
    verified: updatedUser.verified,
    createdAt: updatedUser.createdAt.toISOString(),
  });
});

export default router;

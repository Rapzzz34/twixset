---
name: api-zod generated export names
description: Orval codegen names don't always match what hand-written route files expect — always check before importing
---

The generated Zod schemas in `lib/api-zod/src/generated/api.ts` use names derived from the OpenAPI spec operationIds. Hand-written route files written before codegen may import names that don't exist.

**Why:** When route files are written manually and later Orval generates the schemas, the generated names follow the OpenAPI operationId convention, which may differ from what was assumed (e.g. `ListCommentsQueryParams` not `ListCommentsParams`, `VoteRequestParams` doesn't exist at all).

**How to apply:** Before importing anything from `@workspace/api-zod` in a route file, grep `lib/api-zod/src/generated/api.ts` for the exact export name. If it doesn't exist, define a local inline Zod schema in the route file instead (import `z` from `"zod"` directly — but make sure `zod` is a direct dep of `@workspace/api-server`).

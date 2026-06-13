---
name: zod must be direct dep of api-server
description: api-server route files that inline Zod schemas need zod as a direct dep, not just transitive via api-zod
---

`zod` must be listed in `@workspace/api-server`'s `dependencies` (not just available transitively through `@workspace/api-zod`).

**Why:** esbuild bundles the api-server and resolves imports from the package's own `node_modules`. When `zod` is only a transitive dep (peer of `api-zod`), esbuild cannot find it in the api-server's dependency graph and emits "Could not resolve 'zod'" at build time.

**How to apply:** Run `pnpm --filter @workspace/api-server add zod` (it will pick up the catalog version). Confirm `package.json` has `"zod": "catalog:"` in `dependencies`.

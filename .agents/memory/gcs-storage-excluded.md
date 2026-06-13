---
name: GCS object storage is excluded from router
description: @google-cloud/storage is in esbuild external list but not installed; storage.ts is not mounted in routes/index.ts
---

The `artifacts/api-server/src/routes/storage.ts` file exists but is NOT imported in `routes/index.ts`.

**Why:** `@google-cloud/storage` is listed in `build.mjs` externals (so esbuild bundles without error), but it is not installed as a package. If `storage.ts` is imported, the server crashes at startup with `ERR_MODULE_NOT_FOUND` for `@google-cloud/storage`. This platform stores video URLs directly in the DB — no blob storage is used.

**How to apply:** Do not re-add `storageRouter` to `routes/index.ts` unless object storage is intentionally set up and `@google-cloud/storage` is installed and approved via `pnpm approve-builds`.

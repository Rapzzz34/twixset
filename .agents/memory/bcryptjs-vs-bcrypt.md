---
name: bcryptjs vs bcrypt in Replit
description: Why to use bcryptjs (pure JS) instead of native bcrypt in this environment
---

Always use `bcryptjs` (pure JS) instead of `bcrypt` (native) in this project.

**Why:** The native `bcrypt` package requires a compiled `.node` binary (`bcrypt_lib.node`). In the Replit sandbox environment, `pnpm approve-builds` gates native build scripts, so the binary is never compiled. At runtime Node throws `ERR_MODULE_NOT_FOUND` for the missing `.node` file.

**How to apply:** In `auth.ts` and any other file that hashes passwords, `import bcrypt from "bcryptjs"`. The API is identical. In `package.json`, list `bcryptjs` in `dependencies` and `@types/bcryptjs` in `devDependencies`. Keep `bcrypt` out of the project entirely.

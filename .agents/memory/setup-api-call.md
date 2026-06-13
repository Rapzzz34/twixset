---
name: setupApi call in main.tsx
description: customFetch never attaches auth tokens until setupApi() is explicitly called before the React app renders.
---

## Rule
Always call `setupApi()` from `src/lib/setup-api.ts` **before** `createRoot().render()` in `main.tsx`.

## Why
`customFetch` checks a module-level `_authTokenGetter` variable. Until `setAuthTokenGetter()` is called via `setupApi()`, it is `null` and no `Authorization: Bearer` header is ever attached to any API request — even when a valid token exists in localStorage. This causes all authenticated mutations (create, update, delete) to return 401, showing "Save failed" toasts. The FileUploader bypasses this because it uses a raw XHR with a manually set header, so uploads appear to work while saves fail.

## How to apply
In `artifacts/twixtor-archive/src/main.tsx`:
```ts
import { setupApi } from "./lib/setup-api";
setupApi(); // must be before createRoot render
```

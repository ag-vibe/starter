# ag-vibe starter

Minimal blank starter for new ag-vibe frontends.

Included by default:

- TanStack Start + Router + Query
- `@ag-vibe/auth` session store and token refresh
- `zustand` app-store placeholder
- `@hey-api/openapi-ts` with `client-ofetch` runtime config
- Runtime API base URL override support

Not included on purpose:

- Product UI
- Design system
- PWA / offline sync
- E2E setup
- Business API code checked into the starter

## Start

```bash
cd starter
vp install
vp dev --port 3000
```

Open `http://localhost:3000`.

If you want generated API code immediately, run:

```bash
vp run gen
```

## Auth

The starter login page calls `/auth/sign-in` and `/auth/sign-up` directly with `ofetch`, so it works even before API client generation.

Session persistence, token refresh, and 401 retry interception are handled by `@ag-vibe/auth`.

## API Generation

`openapi-ts.config.ts` points to `../allinone/api/v1.yaml` by default and generates into `src/api-gen/`.

If the new app has its own smaller spec, replace the input path and regenerate.

## Files

- `src/lib/auth.ts`: auth client singleton
- `src/lib/auth-actions.ts`: minimal sign-in/sign-up requests
- `src/lib/client.config.ts`: hey-api runtime config
- `src/stores/app-store.ts`: placeholder zustand store
- `src/routes/`: blank app shell and minimal login flow
- `skills-lock.json`: reserved for project-specific AI skills, intentionally empty in the blank starter

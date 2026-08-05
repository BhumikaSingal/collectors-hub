# Collector's Hub

This project is a React + TypeScript app scaffolded with Vite, Material UI, and a simple mock data layer.

## Prerequisites
- Node.js 16+ and npm

## Install
From the project root:

```bash
cd collectors-hub
npm install
```

## Run (development)
- Start just the front-end dev server:

```bash
npm run dev
```

- Start json-server (mock API) only:

```bash
npm run start:api
# serves http://localhost:3001 with endpoints /items and /posts
```

- Start both the API and the dev server together:

```bash
npm run dev:with-api
```

When the dev server starts, open the URL printed by Vite (typically http://localhost:5173).

## Build / Preview (production)

```bash
npm run build
npm run preview
```

Preview typically runs at http://localhost:4173.

## Data & Persistence
- Mock data is in `src/data/db.json` (and `src/data/items.json`, `src/data/posts.json`).
- Collections (Owned/Wishlist/Selling) are persisted to localStorage under the key `collectors_hub_collections_v1`.

## Notes
- The `dev:with-api` script uses `concurrently` to run both json-server and Vite. If you prefer separate control, run `npm run start:api` and `npm run dev` in separate terminals.
- API base URL: http://localhost:3001 (if `start:api` is running). The scaffold currently imports data directly from `src/data` — services can be switched to fetch from the API.

## Troubleshooting
- If ports are in use, stop the conflicting process or change the port in the npm scripts.
- To reset collections stored in localStorage, open DevTools → Application → Local Storage and delete `collectors_hub_collections_v1`.


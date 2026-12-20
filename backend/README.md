# Portfolio contact API starter

This standalone Node.js REST starter is separate from the website so a MongoDB driver can be added on a regular Node host without entering the website's edge bundle.

## Start locally

Run `node backend/contact-api.mjs` from the project root. The API listens on `http://127.0.0.1:3001` by default.

## Routes

- `GET /api/health` — reports whether the API is running and whether storage is connected.
- `POST /api/contact` — accepts JSON with `name`, `email`, `subject`, and `message`; validates field lengths and email format.

The POST route intentionally returns `503` until `saveContactMessage()` is connected to MongoDB, so messages are never reported as saved when they are not. Add MongoDB persistence and server-side spam protection there before enabling public writes.

## Settings

- `PORT` — listening port; defaults to `3001`.
- `HOST` — listening host; defaults to `127.0.0.1` for local development.
- `FRONTEND_ORIGIN` — the one allowed website origin; defaults to `http://localhost:8080`.

The website's contact form still opens the visitor's email app; it is not wired to this API yet. After connecting MongoDB, point the form at the deployed API URL.
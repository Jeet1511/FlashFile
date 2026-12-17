# Mask Bee

![Mask Bee landing page](./docs/portfolio-preview.webp)

Mask Bee shares temporary files by short code or QR. Upload a file, pass the code to someone else, and they can download the file until it expires. The default limit is 50 MB and the default expiry is 24 hours. Anyone with the code can download that file.

Upload history is scoped to an anonymous browser session. It uses a randomly issued token instead of a network address. Files from older versions can still be retrieved with their existing codes until expiry.

## Run locally

Use Node.js 22+ and PostgreSQL. `docker compose up -d postgres` starts a local database. Copy `.env.example` to `.env` at the repository root and use `postgresql://maskbee:maskbee-local@localhost:5432/maskbee` as `DATABASE_URL` for that database. Use your own credentials outside local development.

Install and start each process in its own terminal.

```sh
npm ci --prefix server
npm run dev --prefix server
```

```sh
npm ci --prefix client
npm run dev --prefix client
```

Open `http://localhost:5173`. The Vite proxy sends API traffic to port 5000. The Vercel configuration proxies the production backend through `/api`. For other deployment topologies, configure the proxy or set `VITE_API_URL` to the full API base and `CLIENT_URL` to the actual client address. The backend uses PostgreSQL for metadata and disk for files. A hosted instance needs persistent file storage if uploads must survive a restart.

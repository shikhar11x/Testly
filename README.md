# Testly

AI-powered adaptive assessment platform.

## Backend

1. Copy `.env.example` to `.env` and set the secrets.
2. Start the database: `docker compose up -d db`
3. In `backend`: install `requirements/base.txt`, migrate, run the server.

Health check: `GET /api/v1/health/`
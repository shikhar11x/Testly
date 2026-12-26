# Testly

AI-powered adaptive assessment platform.

## Setup

Copy `.env.example` to `.env` and set the secrets.

## Backend

Run `docker compose up -d`. The API is at `http://localhost:8000/api/v1/`.
Apply migrations with `docker compose exec backend python manage.py migrate`.

## Mobile

In `mobile`: `flutter pub get`, then `flutter run`.

## Web

In `web`: `npm install`, then `npm run dev`.

## Tests

- Backend: `python manage.py test tests`
- Mobile: `flutter analyze` and `flutter test`
- Web: `npm run typecheck`, `npm run lint`, `npm test`
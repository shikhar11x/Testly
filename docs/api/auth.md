# Auth API (base: /api/v1/)

| Method | Path | Access |
| --- | --- | --- |
| POST | auth/register/ | Public, needs institution code |
| POST | auth/login/, refresh/, logout/ | Mobile |
| POST | auth/web/login/, web/refresh/, web/logout/ | Web, header X-Testly-Client: web |
| POST | auth/password/forgot/, password/reset/ | Public |
| GET, PATCH | me/ | Signed in |
| GET, POST | users/ | Institution admin |
| POST | users/{id}/approve/ | Institution admin |
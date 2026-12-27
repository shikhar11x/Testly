# Question bank API (base: /api/v1/)

- GET, POST questions/ ; GET, PUT, DELETE questions/{id}/
- Filters: subject, topic, category, type, difficulty, search, archived=true
- question-categories/
- POST questions/import/ (multipart: file, subject, dry_run). Template: docs/templates/questions.csv

Teachers write in assigned subjects. Deans and admins read. Students have no access.
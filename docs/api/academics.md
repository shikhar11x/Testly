# Academics API (base: /api/v1/)

Standard list, create, read, update and delete on:
departments/, dean-assignments/, sessions/, courses/, classes/,
subjects/, topics/, enrollments/, teaching-assignments/

people/?role=teacher is read-only, for admins and deans.

Writes: admin everywhere. Deans can write courses, classes, subjects,
topics, enrollments and teaching assignments in their own departments.

GET my-academics/ returns the signed-in student's or teacher's classes and subjects.
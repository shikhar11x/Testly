import type { Role } from '../../../types/user'
import type { Field, ResourceKey } from '../types'

type Resource = { title: string; writers: Role[]; fields: Field[] }

const admin: Role[] = ['ADMIN']
const both: Role[] = ['ADMIN', 'DEAN']

const name: Field = { name: 'name', label: 'Name' }
const code: Field = { name: 'code', label: 'Code' }
const semester: Field = { name: 'semester', label: 'Semester', type: 'number' }
const course: Field = { name: 'course', label: 'Course', source: 'courses' }
const classGroup: Field = { name: 'class_group', label: 'Class', source: 'classes' }
const department: Field = { name: 'department', label: 'Department', source: 'departments' }

export const resources: Record<ResourceKey, Resource> = {
  departments: { title: 'Departments', writers: admin, fields: [name, code] },
  sessions: {
    title: 'Sessions',
    writers: admin,
    fields: [
      name,
      { name: 'start_date', label: 'Start date', type: 'date' },
      { name: 'end_date', label: 'End date', type: 'date' },
    ],
  },
  'dean-assignments': {
    title: 'Deans',
    writers: admin,
    fields: [{ name: 'user', label: 'Dean', source: 'deans' }, department],
  },
  courses: { title: 'Courses', writers: both, fields: [department, name, code] },
  classes: {
    title: 'Classes',
    writers: both,
    fields: [
      course,
      { name: 'session', label: 'Session', source: 'sessions' },
      { name: 'section', label: 'Section' },
      semester,
    ],
  },
  subjects: { title: 'Subjects', writers: both, fields: [course, semester, name, code] },
  topics: {
    title: 'Topics',
    writers: both,
    fields: [{ name: 'subject', label: 'Subject', source: 'subjects' }, name],
  },
  enrollments: {
    title: 'Enrollments',
    writers: both,
    fields: [{ name: 'student', label: 'Student', source: 'students' }, classGroup],
  },
  'teaching-assignments': {
    title: 'Teaching',
    writers: both,
    fields: [
      { name: 'teacher', label: 'Teacher', source: 'teachers' },
      classGroup,
      {
        name: 'subject',
        label: 'Subject',
        source: 'subjects',
        dependsOn: {
          field: 'class_group',
          source: 'classes',
          matches: (subject, group) =>
            subject.course === group.course && subject.semester === group.semester,
        },
      },
    ],
  },
}
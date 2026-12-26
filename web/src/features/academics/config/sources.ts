import type { Lookup, Row, SourceKey } from '../types'

type Source = {
  path: string
  params?: Record<string, string>
  label: (row: Row, lookup: Lookup) => string
}

const named = (row: Row) => `${row.name} (${row.code})`

const person = (row: Row) =>
  `${row.first_name} ${row.last_name}`.trim() + ` · ${row.email}`

const people = (role: string): Source => ({
  path: 'people',
  params: { role },
  label: person,
})

export const sources: Record<SourceKey, Source> = {
  departments: { path: 'departments', label: named },
  sessions: { path: 'sessions', label: (row) => String(row.name) },
  courses: { path: 'courses', label: named },
  classes: {
    path: 'classes',
    label: (row, lookup) =>
      `${lookup('courses', row.course)} · Sem ${row.semester} · ${row.section} · ${lookup('sessions', row.session)}`,
  },
  subjects: {
    path: 'subjects',
    label: (row) => `${named(row)} · Sem ${row.semester}`,
  },
  topics: {
    path: 'topics',
    label: (row, lookup) => `${row.name} · ${lookup('subjects', row.subject)}`,
  },
  enrollments: {
    path: 'enrollments',
    label: (row, lookup) =>
      `${lookup('students', row.student)} → ${lookup('classes', row.class_group)}`,
  },
  'teaching-assignments': {
    path: 'teaching-assignments',
    label: (row, lookup) =>
      `${lookup('teachers', row.teacher)} → ${lookup('subjects', row.subject)} · ${lookup('classes', row.class_group)}`,
  },
  'dean-assignments': {
    path: 'dean-assignments',
    label: (row, lookup) =>
      `${lookup('deans', row.user)} → ${lookup('departments', row.department)}`,
  },
  students: people('student'),
  teachers: people('teacher'),
  deans: people('dean'),
}
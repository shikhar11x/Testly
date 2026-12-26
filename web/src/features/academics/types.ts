export type Row = { id: string; [key: string]: string | number }

export type ResourceKey =
  | 'departments'
  | 'sessions'
  | 'dean-assignments'
  | 'courses'
  | 'classes'
  | 'subjects'
  | 'topics'
  | 'enrollments'
  | 'teaching-assignments'

export type SourceKey = ResourceKey | 'students' | 'teachers' | 'deans'

export type Lookup = (key: SourceKey, id: string | number) => string

export type Field = {
  name: string
  label: string
  type?: 'text' | 'number' | 'date'
  source?: SourceKey
  dependsOn?: {
    field: string
    source: SourceKey
    matches: (option: Row, parent: Row) => boolean
  }
}
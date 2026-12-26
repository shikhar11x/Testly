export type Role = 'STUDENT' | 'TEACHER' | 'DEAN' | 'ADMIN'

export type User = {
  id: string
  email: string
  first_name: string
  last_name: string
  phone: string
  role: Role
  status: 'PENDING' | 'ACTIVE'
  institution: string | null
}
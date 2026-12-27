import type { Role } from '../../../types/user'
import { useSession } from '../../auth/hooks/useSession'
import { MyClasses } from '../../courses/components/MyClasses'
import { FeatureCard } from '../components/FeatureCard'

const tiles: Record<Role, string[]> = {
  STUDENT: ['My courses', 'Examinations', 'Results'],
  TEACHER: ['My classes', 'Question bank', 'Evaluations'],
  DEAN: ['Departments', 'Performance', 'Reports'],
  ADMIN: ['Institution', 'Users', 'Analytics'],
}

export function DashboardPage() {
  const { data: user } = useSession()
  if (!user) return null

  return (
    <div className="space-y-6">
      <header className="rise rounded-3xl bg-linear-to-br from-deep to-primary p-8 text-white shadow-2xl shadow-primary/30">
        <h1 className="text-3xl font-bold">Hi, {user.first_name || user.email}</h1>
        <p className="mt-2">{user.institution} · {user.role}</p>
      </header>
      {(user.role === 'STUDENT' || user.role === 'TEACHER') && <MyClasses />}
      <div className="grid gap-4 md:grid-cols-3">
        {tiles[user.role].map((title, index) => (
          <FeatureCard
            key={title}
            title={title}
            text={title === 'Users' ? 'Open from the menu above' : 'Arrives in a later phase'}
            delay={index * 120}
          />
        ))}
      </div>
    </div>
  )
}
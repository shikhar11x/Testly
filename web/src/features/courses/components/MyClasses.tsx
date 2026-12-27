import { useQuery } from '@tanstack/react-query'

import { TiltCard } from '../../../components/TiltCard'
import { api } from '../../../services/api'

type MyClass = {
  id: string
  course: string
  session: string
  semester: number
  section: string
  subjects: { id: string; name: string; code: string }[]
}

export function MyClasses() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['my-academics'],
    queryFn: async () => (await api.get<MyClass[]>('my-academics/')).data,
  })

  if (isPending) return <p role="status">Loading classes…</p>
  if (isError) return <p role="alert">Could not load your classes.</p>
  if (data.length === 0) return <p className="text-muted">No classes assigned yet.</p>

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold">My classes</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {data.map((item, index) => (
          <div key={item.id} className="rise" style={{ animationDelay: `${index * 120}ms` }}>
            <TiltCard className="h-full rounded-2xl border border-line bg-card p-6 shadow-xl shadow-primary/10">
              <h3 className="text-lg font-bold">{item.course}</h3>
              <p className="text-sm text-muted">
                Semester {item.semester} · Section {item.section} · {item.session}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.subjects.map((subject) => (
                  <li key={subject.id} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                    {subject.name}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  )
}
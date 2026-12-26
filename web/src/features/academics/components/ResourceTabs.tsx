import { NavLink } from 'react-router'

import type { Role } from '../../../types/user'
import { resources } from '../config/resources'

export function ResourceTabs({ role }: { role: Role }) {
  return (
    <nav aria-label="Academic records" className="flex flex-wrap gap-2">
      {Object.entries(resources)
        .filter(([, resource]) => resource.writers.includes(role))
        .map(([key, resource]) => (
          <NavLink
            key={key}
            to={`/manage/${key}`}
            className={({ isActive }) =>
              `rounded-full border border-line px-4 py-2 text-sm font-semibold ${
                isActive ? 'bg-primary text-white' : 'bg-card'
              }`
            }
          >
            {resource.title}
          </NavLink>
        ))}
    </nav>
  )
}
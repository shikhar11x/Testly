const roles = ['admin', 'dean', 'teacher', 'student']
const password: string | undefined = import.meta.env.VITE_DEV_PASSWORD

type Props = { busy: boolean; onPick: (body: Record<string, string>) => void }

export function DevLogin({ busy, onPick }: Props) {
  return (
    <div className="border-t border-line pt-4">
      <p className="mb-2 text-xs text-muted">Quick login (dev only)</p>
      {!password && (
        <p role="alert" className="mb-2 text-xs text-red-500">
          VITE_DEV_PASSWORD not found. Check web/.env.local and restart.
        </p>
      )}
      <div className="grid grid-cols-2 gap-2">
        {roles.map((role) => (
          <button
            key={role}
            type="button"
            disabled={busy || !password}
            onClick={() =>
              onPick({ email: `demo.${role}@testly.local`, password: password ?? '' })
            }
            className="rounded-xl border border-line px-3 py-2 text-sm font-semibold capitalize transition hover:-translate-y-0.5 hover:border-primary disabled:opacity-50"
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  )
}
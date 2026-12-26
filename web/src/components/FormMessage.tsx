export function FormMessage({ error, success }: { error?: string; success?: string }) {
  if (error) return <p role="alert" className="text-sm text-red-500">{error}</p>
  if (success) return <p role="status" className="text-sm text-emerald-500">{success}</p>
  return null
}
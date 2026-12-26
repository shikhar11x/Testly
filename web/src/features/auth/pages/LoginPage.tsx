import { Link } from 'react-router'

export function LoginPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Sign in</h1>
      <p className="mt-2 text-muted">Sign-in opens in Phase 2.</p>
      <Link to="/" className="mt-4 inline-block font-semibold text-primary">
        Back to home
      </Link>
    </>
  )
}
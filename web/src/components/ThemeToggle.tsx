import { useTheme } from '../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-xl border border-line px-3 py-2 text-sm font-semibold"
    >
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
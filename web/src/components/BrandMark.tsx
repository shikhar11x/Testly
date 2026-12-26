export function BrandMark({ large = false }: { large?: boolean }) {
  const size = large ? 'size-20 rounded-3xl' : 'size-10 rounded-xl'
  return (
    <span
      aria-hidden="true"
      className={`grid place-items-center bg-linear-to-br from-primary to-violet-600 text-white shadow-lg shadow-primary/40 ${size}`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[56%]">
        <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z" />
      </svg>
    </span>
  )
}
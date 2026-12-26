export function BrandMark({ large = false }: { large?: boolean }) {
  const size = large ? 'size-20 text-4xl rounded-3xl' : 'size-10 text-xl rounded-xl'
  return (
    <span
      aria-hidden="true"
      className={`grid place-items-center bg-linear-to-br from-primary to-violet-600 font-black text-white shadow-lg shadow-primary/40 ${size}`}
    >
      T
    </span>
  )
}
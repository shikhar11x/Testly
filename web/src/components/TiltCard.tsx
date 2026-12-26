import type { PointerEvent, ReactNode } from 'react'

type Props = { children: ReactNode; className?: string }

export function TiltCard({ children, className = '' }: Props) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    event.currentTarget.style.transform =
      `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`
  }

  const reset = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.transform = ''
  }

  return (
    <div
      onPointerMove={move}
      onPointerLeave={reset}
      className={`transition-transform duration-200 ${className}`}
    >
      {children}
    </div>
  )
}
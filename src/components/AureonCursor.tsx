import { useEffect, useRef } from 'react'

export function AureonCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let ringX = x
    let ringY = y
    let frame = 0

    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      const target = event.target as HTMLElement | null
      const interactive = Boolean(target?.closest('a, button, input, textarea, select, [role="button"]'))
      ringRef.current?.classList.toggle('is-active', interactive)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }
    }

    const tick = () => {
      ringX += (x - ringX) * 0.12
      ringY += (y - ringY) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      frame = window.requestAnimationFrame(tick)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    frame = window.requestAnimationFrame(tick)
    return () => {
      document.removeEventListener('pointermove', onMove)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="aureon-cursor__dot" aria-hidden="true" />
      <div ref={ringRef} className="aureon-cursor__ring" aria-hidden="true" />
    </>
  )
}

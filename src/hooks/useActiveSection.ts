import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    let frame = 0
    const update = () => {
      const marker = window.innerHeight * 0.36
      let closest = ids[0] ?? ''
      let distance = Number.POSITIVE_INFINITY
      ids.forEach((id) => {
        const element = document.getElementById(id)
        if (!element) return
        const rect = element.getBoundingClientRect()
        const sectionMarker = Math.max(rect.top, Math.min(marker, rect.bottom))
        const nextDistance = Math.abs(sectionMarker - marker)
        if (nextDistance < distance) {
          distance = nextDistance
          closest = id
        }
      })
      setActive(closest)
      frame = 0
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids])

  return active
}

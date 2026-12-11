const chapters = [
  { id: 'threshold', number: '01', label: 'Threshold' },
  { id: 'presence', number: '02', label: 'Presence' },
  { id: 'perception', number: '03', label: 'Perception' },
  { id: 'engines', number: '04', label: 'Engines' },
  { id: 'sports', number: '05', label: 'Arenas' },
  { id: 'signal', number: '06', label: 'Signal' },
  { id: 'access', number: '07', label: 'Access' },
]

type ChapterRailProps = {
  activeSection: string
}

export function ChapterRail({ activeSection }: ChapterRailProps) {
  const activeIndex = Math.max(
    0,
    chapters.findIndex((chapter) => chapter.id === activeSection),
  )

  return (
    <aside className="chapter-rail" aria-label="Chapter progress">
      <span className="chapter-rail__count">{String(activeIndex + 1).padStart(2, '0')}</span>
      <div className="chapter-rail__track" aria-hidden="true">
        <span
          className="chapter-rail__progress"
          style={{ transform: `scaleY(${(activeIndex + 1) / chapters.length})` }}
        />
      </div>
      <span className="chapter-rail__active">{chapters[activeIndex]?.label}</span>
      <span className="chapter-rail__total">/ {String(chapters.length).padStart(2, '0')}</span>
    </aside>
  )
}

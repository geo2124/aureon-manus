import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Radar } from 'lucide-react'
import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { sports } from '../data/content'
import { openAureonChat } from '../lib/chat'
import { Reveal } from './Reveal'

export function Arena() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const sport = sports[active]
  const reduceMotion = useReducedMotion()

  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % sports.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + sports.length) % sports.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = sports.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="sports" className="section arena" aria-labelledby="arena-title">
      <div className="arena__ambient" aria-hidden="true" />
      <div className="page-shell">
        <Reveal className="arena__header">
          <div className="section-intro__meta">
            <span className="section-index">05</span>
            <span className="eyebrow">Arenas / Multi-sport intelligence</span>
          </div>
          <div className="arena__heading-row">
            <h2 id="arena-title" className="display-heading">
              Every sport has its own language.
              <br />
              <span>Aureon learns to speak it.</span>
            </h2>
            <p>
              The field changes. The questions change. The need for a clearer view does not. Choose an
              arena and see what Aureon pays attention to.
            </p>
          </div>
        </Reveal>

        <Reveal className="arena__tabs" delay={0.08}>
          <div role="tablist" aria-label="Sports covered by Aureon" className="arena__tablist">
            {sports.map((item, index) => (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                id={`arena-tab-${item.id}`}
                role="tab"
                aria-selected={active === index}
                aria-controls="arena-panel"
                tabIndex={active === index ? 0 : -1}
                className={active === index ? 'is-active' : undefined}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span>{item.short}</span>
                {item.name}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          id="arena-panel"
          className="arena__stage"
          role="tabpanel"
          aria-labelledby={`arena-tab-${sport.id}`}
          tabIndex={0}
        >
          <Reveal className="arena__copy" delay={0.08} y={28}>
            <div className="arena__number">{String(active + 1).padStart(2, '0')}</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={sport.id}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="eyebrow">{sport.name} / Aureon field notes</span>
                <h3 className="arena__sport-name">{sport.name}</h3>
                <p className="arena__line">{sport.line}</p>
                <p className="arena__description">{sport.description}</p>

                <div className="arena__metrics">
                  {sport.metrics.map((metric) => (
                    <div key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>

                <div className="arena__insights">
                  <span className="mono-label">What Aureon looks for</span>
                  <ul>
                    {sport.insights.map((insight, index) => (
                      <li key={insight}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="text-link text-link--small arena__cta"
                  onClick={() => openAureonChat(`How does Aureon analyse ${sport.name}?`)}
                >
                  Ask about {sport.name}
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <Reveal className="arena__visual-wrap" delay={0.14} y={28}>
            <div className="arena__visual">
              <div className="arena__visual-top">
                <span><i aria-hidden="true" /> live model / demo</span>
                <span>{sport.short} / {String(active + 1).padStart(2, '0')}</span>
              </div>

              <div className="arena__field">
                <div className="arena__field-grid" aria-hidden="true" />
                <svg viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true" className="arena__field-lines">
                  <rect x="1" y="1" width="98" height="62" />
                  <line x1="50" y1="1" x2="50" y2="63" />
                  <circle cx="50" cy="32" r="8.5" />
                  <circle cx="50" cy="32" r="0.7" className="arena__field-dot" />
                  <rect x="1" y="15" width="13" height="34" />
                  <rect x="86" y="15" width="13" height="34" />
                  <rect x="1" y="24" width="4" height="16" />
                  <rect x="95" y="24" width="4" height="16" />
                </svg>

                <div className="arena__radar" aria-hidden="true">
                  <span />
                </div>

                {sport.positions.map((position, index) => (
                  <motion.span
                    key={`${sport.id}-${index}`}
                    className={`arena__player arena__player--${position.team}`}
                    style={{ left: `${position.x}%`, top: `${(position.y / 100) * 64}%` }}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.018 }}
                    aria-hidden="true"
                  >
                    <i />
                    <small>{position.label}</small>
                  </motion.span>
                ))}

                <div className="arena__field-label">
                  <Radar size={14} strokeWidth={1.5} aria-hidden="true" />
                  {sport.name} / pattern field
                </div>
                <span className="arena__field-scan" aria-hidden="true" />
              </div>

              <div className="arena__signal">
                <span className="mono-label">Aureon signal</span>
                <p>“{sport.signal}”</p>
              </div>

              <div className="arena__visual-foot">
                <span>VISION / TACTICS / FORESIGHT</span>
                <span>MULTI-ANGLE READY</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

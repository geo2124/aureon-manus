import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Pause, Play, ScanLine } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { sports } from '../data/content'
import { openAureonChat } from '../lib/chat'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

const modes = [
  {
    id: 'perceive',
    code: '01',
    label: 'Perceive',
    model: 'Lite',
    title: 'Every body. Every movement.',
    description:
      'Lite strips the noise first: players, officials and the ball separated from the feed, every movement given a time, a place and a name.',
    stats: [
      { label: 'Objects tracked', value: '27' },
      { label: 'Frame confidence', value: '98.4%' },
      { label: 'Latency', value: '1.8s' },
    ],
    event: 'Player 09 / off-ball run detected',
  },
  {
    id: 'understand',
    code: '02',
    label: 'Understand',
    model: 'Pro',
    title: 'The shape inside the action.',
    description:
      'Pro turns those bodies into relationships: the line about to break, the press that lost its angle, the space opening behind the ball.',
    stats: [
      { label: 'Passing lanes', value: '08' },
      { label: 'Space control', value: '61%' },
      { label: 'Press trigger', value: 'High' },
    ],
    event: 'Aureon: the weak-side lane is open',
  },
  {
    id: 'anticipate',
    code: '03',
    label: 'Anticipate',
    model: 'Ultimate',
    title: 'The next picture, before it exists.',
    description:
      'Ultimate fuses the live state with learned patterns to model what is likely next, then shows the evidence behind the probability.',
    stats: [
      { label: 'Line-break chance', value: '72%' },
      { label: 'Time to event', value: '2.4s' },
      { label: 'Model layers', value: '03' },
    ],
    event: 'Projected: through-ball to the far channel',
  },
]

export function AnalysisLab() {
  const [modeIndex, setModeIndex] = useState(0)
  const [progress, setProgress] = useState(67)
  const [playing, setPlaying] = useState(false)
  const modeTabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()
  const mode = modes[modeIndex]
  const football = sports[0]
  const timecode = useMemo(() => {
    const seconds = Math.round((progress / 90) * 67 * 60 + 24)
    const minutes = Math.floor(seconds / 60)
    const remaining = seconds % 60
    return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`
  }, [progress])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 90) {
          setPlaying(false)
          return 90
        }
        return current + 0.8
      })
    }, 240)
    return () => window.clearInterval(timer)
  }, [playing])

  const handleModeKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % modes.length
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + modes.length) % modes.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = modes.length - 1
    else return
    event.preventDefault()
    setModeIndex(next)
    modeTabRefs.current[next]?.focus()
  }

  return (
    <section id="perception" className="section perception" aria-labelledby="perception-title">
      <div className="page-shell">
        <SectionIntro
          index="03"
          eyebrow="Perception / The analysis chamber"
          title={
            <>
              From footage
              <br />
              <span className="text-gold">to foresight.</span>
            </>
          }
          copy="This is how Aureon experiences a game: not as a wall of footage, but as a living field of relationships. Change the layer of attention and watch the same moment reveal something new."
        />

        <Reveal className="lab" y={42}>
          <div className="lab__topbar">
            <div className="lab__topbar-left">
              <span className="lab__live"><i aria-hidden="true" /> demo feed</span>
              <span>AUREON VISION / MATCH 04</span>
            </div>
            <div className="lab__topbar-right">
              <span>CAM 01 / 16:9</span>
              <span className="lab__signal"><ScanLine size={14} aria-hidden="true" /> signal locked</span>
            </div>
          </div>

          <div className="lab__layout">
            <div className="lab__mode-list" role="tablist" aria-label="Analysis layers" aria-orientation="vertical">
              {modes.map((item, index) => (
                <button
                  key={item.id}
                  ref={(node) => {
                    modeTabRefs.current[index] = node
                  }}
                  type="button"
                  id={`lab-tab-${item.id}`}
                  role="tab"
                  aria-selected={modeIndex === index}
                  aria-controls="lab-panel"
                  tabIndex={modeIndex === index ? 0 : -1}
                  className={`lab__mode ${modeIndex === index ? 'is-active' : ''}`}
                  onClick={() => setModeIndex(index)}
                  onKeyDown={(event) => handleModeKeyDown(event, index)}
                >
                  <span className="lab__mode-code">{item.code}</span>
                  <span className="lab__mode-name">{item.label}</span>
                  <span className="lab__mode-mark" aria-hidden="true" />
                </button>
              ))}
              <div className="lab__mode-note">
                <span className="mono-label">Level stack</span>
                <p>Lite sees. Pro understands. Ultimate anticipates.</p>
              </div>
            </div>

            <div className="lab__viewport-wrap">
              <div className={`lab__viewport mode-${mode.id} ${playing ? 'is-playing' : ''}`}>
                <div className="lab__field">
                  <div className="lab__field-stripes" aria-hidden="true" />
                  <svg className="lab__field-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="1" y="1" width="98" height="98" />
                    <line x1="50" y1="1" x2="50" y2="99" />
                    <circle cx="50" cy="50" r="12" />
                    <circle cx="50" cy="50" r="0.8" className="fill-line" />
                    <rect x="1" y="23" width="14" height="54" />
                    <rect x="85" y="23" width="14" height="54" />
                    <rect x="1" y="36" width="5" height="28" />
                    <rect x="94" y="36" width="5" height="28" />
                  </svg>

                  <div className="lab__zones" aria-hidden="true">
                    <span className="lab__zone lab__zone--one" />
                    <span className="lab__zone lab__zone--two" />
                  </div>

                  {mode.id === 'understand' ? (
                    <svg className="lab__overlay lab__overlay--lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M58 35 Q 68 22, 72 52" />
                      <path d="M44 60 Q 51 71, 72 52" />
                      <path d="M40 18 Q 50 32, 58 35" />
                    </svg>
                  ) : null}

                  {mode.id === 'anticipate' ? (
                    <svg className="lab__overlay lab__overlay--prediction" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M58 35 Q 74 30, 83 47" />
                      <path d="M83 47 l -4.5 -1.3 M83 47 l -1.5 4.5" />
                      <circle cx="83" cy="47" r="5.5" />
                    </svg>
                  ) : null}

                  {football.positions.map((player, index) => (
                    <span
                      key={`${player.label}-${index}`}
                      className={`lab__player lab__player--${player.team} ${
                        mode.id !== 'perceive' && index % 5 === 0 ? 'is-highlighted' : ''
                      }`}
                      style={{ left: `${player.x}%`, top: `${player.y}%` }}
                      aria-hidden="true"
                    >
                      <i />
                      <small>{player.label}</small>
                    </span>
                  ))}

                  <div className="lab__scan" aria-hidden="true" />
                  <div className="lab__event">
                    <span className="lab__event-pulse" aria-hidden="true" />
                    <span>{mode.event}</span>
                    <span className="lab__event-time">{timecode}</span>
                  </div>

                  <div className="lab__corner lab__corner--tl" aria-hidden="true" />
                  <div className="lab__corner lab__corner--tr" aria-hidden="true" />
                  <div className="lab__corner lab__corner--bl" aria-hidden="true" />
                  <div className="lab__corner lab__corner--br" aria-hidden="true" />
                </div>

                <div className="lab__controls">
                  <button
                    type="button"
                    className="lab__play"
                    onClick={() => setPlaying((current) => !current)}
                    aria-label={playing ? 'Pause analysis playback' : 'Play analysis playback'}
                  >
                    {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                  </button>
                  <span className="lab__time">{timecode}</span>
                  <input
                    className="lab__range"
                    type="range"
                    min="0"
                    max="90"
                    step="0.5"
                    value={progress}
                    onChange={(event) => setProgress(Number(event.target.value))}
                    aria-label="Match timeline"
                    style={{ '--range-progress': `${(progress / 90) * 100}%` } as React.CSSProperties}
                  />
                  <span className="lab__time lab__time--muted">90:00</span>
                  <span className="lab__frame-rate">24 FPS / DEMO</span>
                </div>
              </div>
            </div>

            <div
              id="lab-panel"
              className="lab__readout"
              role="tabpanel"
              aria-labelledby={`lab-tab-${mode.id}`}
              tabIndex={0}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="eyebrow">Layer {mode.code} / {mode.label} · {mode.model}</span>
                  <h3>{mode.title}</h3>
                  <p>{mode.description}</p>
                  <div className="lab__stats">
                    {mode.stats.map((stat) => (
                      <div key={stat.label} className="lab__stat">
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
              <button type="button" className="text-link text-link--small" onClick={() => openAureonChat('Show me what Aureon sees')}>
                Ask Aureon to explain this moment
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lab__footnote">
            <span>Illustrative interface / no live video is processed in this prototype</span>
            <span>AUREON INTELLIGENCE SYSTEM / 2026</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

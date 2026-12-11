import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { persona } from '../data/content'
import { useMediaManifest } from '../hooks/useMediaManifest'
import { openAureonChat } from '../lib/chat'
import { AureonCore } from './AureonCore'
import { Dialog } from './Dialog'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

const principles = [
  {
    number: '01',
    title: 'Observe without blinking',
    copy: 'Aureon does not get tired, distracted, or swept up in the crowd. Every frame receives the same attention.',
  },
  {
    number: '02',
    title: 'Understand in levels',
    copy: 'Perception becomes tactics. Tactics become foresight. Lite, Pro and Ultimate build one continuous model of the game.',
  },
  {
    number: '03',
    title: 'Speak like a teammate',
    copy: 'No dashboard labyrinth. Aureon answers in plain language, at the speed of a conversation on the bench.',
  },
]

const filmBeats = [
  { time: '00:01', title: 'Signal', seconds: 1 },
  { time: '00:03', title: 'Presence', seconds: 3 },
  { time: '00:05', title: 'Perception', seconds: 5 },
  { time: '00:09', title: 'Signature', seconds: 9 },
]

const dossier = [
  { label: 'Designation', value: persona.designation },
  { label: 'Height', value: persona.height },
  { label: 'Sense', value: persona.sense },
  { label: 'Power', value: persona.power },
  { label: 'Temperament', value: persona.temperament },
  { label: 'Promise', value: persona.promise },
]

export function Presence() {
  const [filmOpen, setFilmOpen] = useState(false)
  const [greetingOpen, setGreetingOpen] = useState(false)
  const [greetingIndex, setGreetingIndex] = useState(0)
  const [activeBeat, setActiveBeat] = useState(filmBeats[0].time)
  const filmVideoRef = useRef<HTMLVideoElement>(null)
  const media = useMediaManifest()
  const robotSrc = media.robot ?? '/media/aureon-unit-01.webp'

  const openFilm = () => {
    setActiveBeat(filmBeats[0].time)
    setFilmOpen(true)
  }

  const seekToBeat = (seconds: number, time: string) => {
    const video = filmVideoRef.current
    if (!video) return
    video.currentTime = seconds
    setActiveBeat(time)
    void video.play().catch(() => undefined)
  }

  const updateFilmBeat = () => {
    const currentTime = filmVideoRef.current?.currentTime ?? 0
    const beat = [...filmBeats].reverse().find((item) => currentTime >= item.seconds)
    setActiveBeat(beat?.time ?? filmBeats[0].time)
  }

  const sayHello = () => {
    if (!greetingOpen) {
      setGreetingOpen(true)
      setGreetingIndex(0)
      return
    }
    setGreetingIndex((current) => (current + 1) % persona.greetings.length)
  }

  return (
    <section id="presence" className="section presence" aria-labelledby="presence-title">
      <div className="page-shell">
        <SectionIntro
          index="02"
          eyebrow="Presence / The character"
          title={
            <>
              Not a camera.
              <br />
              <span className="text-gold">
                A mind
                <br />
                for the game.
              </span>
            </>
          }
          copy="Aureon is a robot and an agent: a physical presence with a patient, curious mind. It was built to stand beside the people who make sport — never above them, and never in the way of the moment."
        />

        <div className="presence__layout">
          <Reveal className="presence__media-wrap" y={36}>
            <div className="presence__media">
              <div className="presence__media-top">
                <span className="mono-label">Aureon / Unit 01</span>
                <span className="mono-label mono-label--muted">Observer-class presence</span>
              </div>

              <div className="presence__stage has-robot">
                <div className="presence__stage-glow" aria-hidden="true" />
                <div className="presence__stage-grid" aria-hidden="true" />
                <img
                  src={robotSrc}
                  alt="Aureon, Unit 01: a white humanoid robot with a single gold eye and a glowing chest core"
                  className="presence__robot"
                />
                <span className="presence__scan" aria-hidden="true" />

                <span className="presence__corner presence__corner--tl" aria-hidden="true" />
                <span className="presence__corner presence__corner--tr" aria-hidden="true" />
                <span className="presence__corner presence__corner--bl" aria-hidden="true" />
                <span className="presence__corner presence__corner--br" aria-hidden="true" />

                <div className="presence__stage-label">
                  <span>AUREON</span>
                  <small>the seeing intelligence</small>
                </div>

                <p className="presence__live-region" aria-live="polite">
                  {greetingOpen ? persona.greetings[greetingIndex] : ''}
                </p>

                <AnimatePresence>
                  {greetingOpen ? (
                    <motion.div
                      key="bubble"
                      className="presence__bubble"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="mono-label">Aureon, out loud</span>
                      <p>{persona.greetings[greetingIndex]}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <button type="button" className="presence__play" onClick={openFilm} aria-label="Play Aureon's birth reveal">
                  <span className="presence__play-icon">
                    <Play size={18} fill="currentColor" aria-hidden="true" />
                  </span>
                  <span>
                    <small>Birth reveal / 00:10</small>
                    <strong>Meet Aureon</strong>
                  </span>
                </button>

                <button type="button" className="presence__hello" onClick={sayHello}>
                  <MessageCircle size={15} strokeWidth={1.6} aria-hidden="true" />
                  {greetingOpen ? 'Say something else' : 'Say hello'}
                </button>
              </div>

              <div className="presence__media-foot">
                <span>FIG. 01 / FIELD UNIT</span>
                <span>ORIGIN / 00:10</span>
                <span className="presence__live"><i aria-hidden="true" /> presence detected</span>
              </div>

              <div className="presence__traits">
                {persona.traits.map((trait) => (
                  <div className="presence__trait" key={trait.label}>
                    <strong>{trait.label}</strong>
                    <span>{trait.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="presence__story" delay={0.1}>
            <p className="eyebrow">The mission</p>
            <h3 className="presence__statement">
              Sport is made in the moments nobody can rewind. <span>Aureon is built for them.</span>
            </h3>
            <p className="presence__copy">
              The body gives Aureon a point of view. The Aur mind gives it a way to understand what it
              sees. Together, they create something rare in sports technology: a presence that can
              notice, explain, and imagine the next moment without taking the humanity out of the game.
            </p>

            <blockquote className="presence__quote">
              <p>“{persona.quote.line}”</p>
              <cite>{persona.quote.source}</cite>
            </blockquote>

            <div className="principles">
              {principles.map((principle) => (
                <div className="principle" key={principle.number}>
                  <span className="principle__number">{principle.number}</span>
                  <div>
                    <h4>{principle.title}</h4>
                    <p>{principle.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="presence__dossier">
              <span className="mono-label">Dossier / Unit 01</span>
              <dl>
                {dossier.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <button type="button" className="text-link" onClick={() => openAureonChat('Who are you, Aureon?')}>
              Ask Aureon who it is
              <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <Reveal className="presence__notes" y={26}>
          <div className="presence__notes-head">
            <span className="eyebrow">Field notes / this week</span>
            <p>Aureon keeps a notebook. These are the pages it would not stop thinking about.</p>
          </div>
          <div className="presence__notes-grid">
            {persona.fieldNotes.map((note) => (
              <article className="field-note" key={note.time}>
                <span className="field-note__time">{note.time}</span>
                <p>{note.note}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      <Dialog open={filmOpen} onClose={() => setFilmOpen(false)} label="The birth of Aureon" className="film-dialog">
        <div className="film-dialog__head">
          <div>
            <span className="eyebrow">Origin / Unit 01</span>
            <h3>The birth of Aureon.</h3>
          </div>
          <span className="film-dialog__duration">{media.introVideo ? '00:10 / ORIGIN FILM' : 'FILM OFFLINE'}</span>
        </div>
        {media.introVideo ? (
          <>
            <video
              ref={filmVideoRef}
              className="film-dialog__video"
              src={media.introVideo}
              poster={media.introPoster ?? undefined}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label="Aureon's birth reveal: the logo becomes Unit 01, reads a football pitch, and returns to the brand mark."
              onTimeUpdate={updateFilmBeat}
            >
              Your browser does not support embedded video.
            </video>
            <div className="film-dialog__story">
              <p>A mark ignites. Unit 01 takes shape. Then the game comes into view.</p>
              <span className="mono-label">Four beats / one origin</span>
            </div>
            <nav className="film-dialog__beats" aria-label="Birth reveal chapters">
              {filmBeats.map((beat) => (
                <button
                  type="button"
                  className="film-dialog__beat"
                  key={beat.time}
                  aria-label={`Jump to ${beat.title} at ${beat.time}`}
                  aria-current={activeBeat === beat.time ? 'step' : undefined}
                  onClick={() => seekToBeat(beat.seconds, beat.time)}
                >
                  <span>{beat.time}</span>
                  <strong>{beat.title}</strong>
                </button>
              ))}
            </nav>
          </>
        ) : (
          <div className="film-dialog__premiere">
            <AureonCore compact />
            <div className="film-dialog__premiere-copy">
              <span className="mono-label">Origin film / Unit 01</span>
              <p>
                The birth reveal is not available right now. Aureon is still here: patient, precise,
                and already watching.
              </p>
              <button type="button" className="text-link" onClick={() => { setFilmOpen(false); openAureonChat('Who are you, Aureon?') }}>
                Start a conversation instead <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  )
}

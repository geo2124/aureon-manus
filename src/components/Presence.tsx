import { ArrowUpRight, Play } from 'lucide-react'
import { useState } from 'react'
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
    title: 'Understand in layers',
    copy: 'Perception becomes tactics. Tactics become foresight. The Aur engines build one continuous model of the game.',
  },
  {
    number: '03',
    title: 'Speak like a teammate',
    copy: 'No dashboard labyrinth. Aureon answers in plain language, at the speed of a conversation on the bench.',
  },
]

export function Presence() {
  const [filmOpen, setFilmOpen] = useState(false)
  const media = useMediaManifest()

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
              <span className="text-gold">A consciousness for the game.</span>
            </>
          }
          copy="Aureon is a robot and an agent: a physical presence with a patient, curious mind. It was built to stand beside the people who make sport — not above them."
        />

        <div className="presence__layout">
          <Reveal className="presence__media-wrap" y={36}>
            <div className="presence__media">
              <div className="presence__media-top">
                <span className="mono-label">Aureon / Unit 01</span>
                <span className="mono-label mono-label--muted">Field-ready presence</span>
              </div>

              <div className={`presence__stage ${media.robot ? 'has-robot' : ''}`}>
                <div className="presence__stage-glow" aria-hidden="true" />
                <div className="presence__stage-grid" aria-hidden="true" />
                {media.robot ? (
                  <img src={media.robot} alt="Aureon, the sports intelligence robot" className="presence__robot" />
                ) : (
                  <div className="presence__brand-presence" aria-hidden="true">
                    <span className="presence__orbit presence__orbit--one" />
                    <span className="presence__orbit presence__orbit--two" />
                    <span className="presence__orbit presence__orbit--three" />
                    <img src="/brand/aureon-mark.png" alt="" className="presence__mark" />
                    <span className="presence__scan" />
                  </div>
                )}

                <span className="presence__corner presence__corner--tl" aria-hidden="true" />
                <span className="presence__corner presence__corner--tr" aria-hidden="true" />
                <span className="presence__corner presence__corner--bl" aria-hidden="true" />
                <span className="presence__corner presence__corner--br" aria-hidden="true" />

                <div className="presence__stage-label">
                  <span>AUREON</span>
                  <small>the seeing intelligence</small>
                </div>

                <button type="button" className="presence__play" onClick={() => setFilmOpen(true)}>
                  <span className="presence__play-icon">
                    <Play size={18} fill="currentColor" aria-hidden="true" />
                  </span>
                  <span>
                    <small>Introduction film</small>
                    <strong>Meet Aureon</strong>
                  </span>
                </button>
              </div>

              <div className="presence__media-foot">
                <span>FILM 01 / 01:24</span>
                <span>SOUND ON / STUDIO MASTER</span>
                <span className="presence__live"><i aria-hidden="true" /> presence detected</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="presence__story" delay={0.1}>
            <p className="eyebrow">The mission</p>
            <h3 className="presence__statement">
              Sport is made in the moments nobody can rewind. <span>Aureon is built for them.</span>
            </h3>
            <p className="presence__copy">
              The body gives Aureon a point of view. The Aur engines give it a way to understand what
              it sees. Together, they create something rare in sports technology: a presence that can
              notice, explain, and imagine the next moment without taking the humanity out of the game.
            </p>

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

            <button type="button" className="text-link" onClick={() => openAureonChat('Who are you, Aureon?')}>
              Ask Aureon who it is
              <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </div>

      <Dialog open={filmOpen} onClose={() => setFilmOpen(false)} label="Aureon introduction film" className="film-dialog">
        <div className="film-dialog__head">
          <div>
            <span className="eyebrow">Aureon / Film 01</span>
            <h3>Meet the observer.</h3>
          </div>
          <span className="film-dialog__duration">01:24</span>
        </div>
        {media.introVideo ? (
          <video className="film-dialog__video" src={media.introVideo} controls autoPlay playsInline>
            Your browser does not support embedded video.
          </video>
        ) : (
          <div className="film-dialog__premiere">
            <AureonCore compact />
            <div className="film-dialog__premiere-copy">
              <span className="mono-label">Official introduction / premiere</span>
              <p>
                The official Aureon film will live here. Until then, this is the presence: patient,
                precise, and already watching.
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

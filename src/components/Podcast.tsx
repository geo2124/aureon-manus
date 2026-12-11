import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Headphones, Play, Youtube } from 'lucide-react'
import { useState } from 'react'
import { episodes } from '../data/content'
import { useMediaManifest } from '../hooks/useMediaManifest'
import { openAureonChat } from '../lib/chat'
import { Dialog } from './Dialog'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

export function Podcast() {
  const [active, setActive] = useState(0)
  const [playerOpen, setPlayerOpen] = useState(false)
  const episode = episodes[active]
  const media = useMediaManifest()
  const hostPhoto = media.podcastHost ?? '/media/aureon-podcast-host.webp'
  const reduceMotion = useReducedMotion()

  return (
    <section id="signal" className="section podcast" aria-labelledby="signal-title">
      <div className="podcast__ambient" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="page-shell">
        <SectionIntro
          index="06"
          eyebrow="Signal / Original podcast"
          title={
            <>
              The conversation
              <br />
              <span className="text-gold">beneath the game.</span>
            </>
          }
          copy="SIGNAL is a studio-created conversation series hosted by Aureon: one guest, one question, and a deliberate look at the intelligence inside sport. Built for YouTube, designed to be listened to twice."
        />

        <div className="podcast__masthead">
          <div className="podcast__wordmark" aria-hidden="true">SIGNAL</div>
          <div className="podcast__badges">
            <span><Youtube size={15} strokeWidth={1.7} aria-hidden="true" /> YouTube-first</span>
            <span><Headphones size={15} strokeWidth={1.7} aria-hidden="true" /> Studio series</span>
            <span>Episodes 01—04 / prototype lineup</span>
          </div>
        </div>

        <div className="podcast__layout">
          <Reveal className="podcast__cover-wrap" y={32}>
            <div className="podcast__cover">
              <div className="podcast__cover-scene">
                <img
                  className="podcast__host-photo"
                  src={hostPhoto}
                  alt="Aureon's white-and-gold robot form, posed in a studio with one hand extended toward the conversation."
                />
                <div className="podcast__cover-top">
                  <span>On air / Aureon</span>
                  <span>Ep. {episode.number}</span>
                </div>
              </div>
              <div className="podcast__cover-info">
                <div className="podcast__cover-title">SIGNAL</div>
                <div className="podcast__cover-bottom">
                  <span>with Aureon / Unit 01</span>
                  <span>THE INTELLIGENCE OF SPORT</span>
                </div>
                <div className="podcast__cover-wave" aria-hidden="true">
                  {Array.from({ length: 20 }).map((_, index) => (
                    <i key={index} style={{ height: `${18 + ((index * 17) % 42)}%` }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="podcast__cover-caption">
              <span>Studio note / 001</span>
              <p>Every episode begins with a question Aureon cannot answer alone.</p>
            </div>
          </Reveal>

          <Reveal className="podcast__episode" delay={0.1} y={32}>
            <AnimatePresence mode="wait">
              <motion.div
                key={episode.number}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="podcast__episode-meta">
                  <span className="eyebrow">Episode {episode.number} / {episode.topic}</span>
                  <span>{episode.duration}</span>
                </div>
                <h3>{episode.title}</h3>
                <p className="podcast__guest">{episode.guest}</p>
                <p className="podcast__summary">{episode.summary}</p>

                <div className="podcast__player-row">
                  <button type="button" className="podcast__play-button" onClick={() => setPlayerOpen(true)}>
                    <span><Play size={18} fill="currentColor" aria-hidden="true" /></span>
                    Watch the conversation
                  </button>
                  <span className="podcast__player-note">Video premiere / YouTube</span>
                </div>

                <div className="podcast__questions">
                  <span className="mono-label">Questions in this episode</span>
                  <ol>
                    {episode.questions.map((question, index) => (
                      <li key={question}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        {question}
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>

        <Reveal className="podcast__browser" delay={0.06} y={26}>
          <div className="podcast__browser-head">
            <span className="mono-label">Episode index</span>
            <button type="button" className="text-link text-link--small" onClick={() => openAureonChat('What does the podcast sound like?')}>
              Ask Aureon about SIGNAL
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <div className="podcast__episode-list">
            {episodes.map((item, index) => (
              <button
                key={item.number}
                type="button"
                className={`podcast__episode-row ${active === index ? 'is-active' : ''}`}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                <span className="podcast__episode-row-number">{item.number}</span>
                <span className="podcast__episode-row-title">{item.title}</span>
                <span className="podcast__episode-row-topic">{item.topic}</span>
                <span className="podcast__episode-row-duration">{item.duration}</span>
                <span className="podcast__episode-row-play" aria-hidden="true">
                  <Play size={12} fill="currentColor" />
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <Dialog open={playerOpen} onClose={() => setPlayerOpen(false)} label={`SIGNAL episode ${episode.number}`} className="podcast-dialog">
        <div className="podcast-dialog__video">
          <div className="podcast-dialog__screen">
            <span className="podcast-dialog__screen-label">SIGNAL / STUDIO PREMIERE</span>
            <img src="/brand/aureon-mark.png" alt="" />
            <div className="podcast-dialog__wave">
              {Array.from({ length: 34 }).map((_, index) => (
                <i key={index} style={{ animationDelay: `${index * -0.08}s`, height: `${14 + ((index * 23) % 60)}%` }} />
              ))}
            </div>
            <span className="podcast-dialog__screen-note">Episode preview / design prototype</span>
          </div>
          <div className="podcast-dialog__copy">
            <span className="eyebrow">Episode {episode.number} / {episode.duration}</span>
            <h3>{episode.title}</h3>
            <p>{episode.guest}</p>
            <span className="podcast-dialog__coming">The SIGNAL YouTube channel is being prepared. This player shows the intended premiere experience.</span>
          </div>
        </div>
      </Dialog>
    </section>
  )
}

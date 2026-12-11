import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react'
import { openAureonChat } from '../lib/chat'
import { AureonCore } from './AureonCore'

const sportNames = ['Football', 'Basketball', 'Tennis', 'Athletics', 'Motorsport', 'Cricket']

export function Hero() {
  const reduceMotion = useReducedMotion()
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.11, delayChildren: reduceMotion ? 0 : 0.15 },
    },
  }
  const item = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section id="threshold" className="hero" aria-labelledby="hero-title">
      <div className="hero__ambient" aria-hidden="true">
        <span className="hero__glow hero__glow--gold" />
        <span className="hero__glow hero__glow--blue" />
        <span className="hero__grid" />
        <img src="/brand/aureon-mark.png" alt="" className="hero__watermark" />
      </div>

      <div className="hero__inner page-shell">
        <motion.div className="hero__copy" variants={container} initial="hidden" animate="show">
          <motion.div className="hero__kicker" variants={item}>
            <span className="eyebrow">Sports intelligence / Unit 01</span>
            <span className="hero__coords">31°14′N / 121°28′E</span>
          </motion.div>

          <motion.h1 id="hero-title" className="hero__title" variants={item}>
            <span>The game</span>
            <span>has a new</span>
            <span className="hero__title-accent">observer.</span>
          </motion.h1>

          <motion.p className="hero__lede" variants={item}>
            Aureon is an AI robot and agent that watches sport the way a great analyst does — with
            patience, context, and a feel for what is about to happen. It does not get tired. It gets
            curious.
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <a href="#presence" className="button button--gold">
              Enter the intelligence
              <ArrowDown size={16} strokeWidth={1.7} aria-hidden="true" />
            </a>
            <button type="button" className="button button--ghost" onClick={() => openAureonChat()}>
              <span className="button__play">
                <Play size={12} fill="currentColor" aria-hidden="true" />
              </span>
              Talk to Aureon
              <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </motion.div>

          <motion.div className="hero__proof" variants={item}>
            <div className="hero__proof-item">
              <strong>03</strong>
              <span>model levels</span>
            </div>
            <div className="hero__proof-item">
              <strong>06</strong>
              <span>sport arenas</span>
            </div>
            <div className="hero__proof-item">
              <strong>24/7</strong>
              <span>visual attention</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="core-chamber">
            <div className="core-chamber__grid" aria-hidden="true" />
            <div className="core-chamber__topline">
              <span><i aria-hidden="true" /> Aur core online</span>
              <span>V 3.0 / live</span>
            </div>
            <AureonCore />
            <div className="core-chamber__hud core-chamber__hud--left" aria-hidden="true">
              <span>Perception</span>
              <strong>98.4</strong>
              <small>confidence index</small>
            </div>
            <div className="core-chamber__hud core-chamber__hud--right" aria-hidden="true">
              <span>Signal</span>
              <strong>03</strong>
              <small>active layers</small>
            </div>
            <div className="core-chamber__label">
              <span>AUREON</span>
              <small>the seeing intelligence</small>
            </div>
            <span className="core-chamber__reticle core-chamber__reticle--one" aria-hidden="true" />
            <span className="core-chamber__reticle core-chamber__reticle--two" aria-hidden="true" />
          </div>
          <p className="hero__visual-caption">
            <span>Fig. 01</span> A mind tuned to motion. Built to belong on the touchline.
          </p>
        </motion.div>
      </div>

      <div className="hero__foot">
        <a href="#presence" className="hero__scroll" aria-label="Scroll to meet Aureon">
          <span className="hero__scroll-line" aria-hidden="true" />
          Scroll to meet Aureon
        </a>
        <div className="hero__ticker" aria-label="Sports Aureon understands">
          <div className="hero__ticker-track">
            {[...sportNames, ...sportNames].map((sport, index) => (
              <span key={`${sport}-${index}`}>
                {sport}
                <i aria-hidden="true">✦</i>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

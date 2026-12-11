import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Layers3 } from 'lucide-react'
import { useState } from 'react'
import { engines } from '../data/content'
import { openAureonChat } from '../lib/chat'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

export function EngineExplorer() {
  const [selected, setSelected] = useState(1)
  const engine = engines[selected]
  const reduceMotion = useReducedMotion()

  return (
    <section id="engines" className="section engines" aria-labelledby="engines-title">
      <div className="page-shell">
        <SectionIntro
          index="04"
          eyebrow="Intelligence / The Aur engines"
          title={
            <>
              Three layers.
              <br />
              <span className="text-gold">One mind.</span>
            </>
          }
          copy="Aur is not a product name. It is a way of paying attention. Each engine adds a deeper layer of understanding to the same moving picture — and each one can change what you are able to see."
        />

        <div className="engine-explorer">
          <Reveal className="engine-detail" y={32}>
            <div className="engine-detail__topline">
              <span className="eyebrow">Engine {engine.index} / {engine.tier}</span>
              <span className="engine-detail__output">
                <Layers3 size={14} strokeWidth={1.6} aria-hidden="true" />
                {engine.output}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={engine.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="engine-detail__name">
                  <span>{engine.index}</span>
                  <h3>{engine.name}</h3>
                </div>
                <p className="engine-detail__tagline">{engine.tagline}</p>
                <p className="engine-detail__description">{engine.description}</p>

                <div className="engine-metrics">
                  {engine.metrics.map((metric) => (
                    <div className="engine-metric" key={metric.label}>
                      <div className="engine-metric__label">
                        <span>{metric.label}</span>
                        <span>{metric.note}</span>
                      </div>
                      <div className="engine-metric__track">
                        <motion.span
                          initial={reduceMotion ? false : { width: 0 }}
                          animate={{ width: `${metric.value}%` }}
                          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="engine-detail__capabilities">
                  <span className="mono-label">What it makes possible</span>
                  <ul>
                    {engine.capabilities.map((capability) => (
                      <li key={capability}>
                        <span aria-hidden="true">+</span>
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="engine-detail__bottom">
                  <div>
                    <span className="mono-label">Best for</span>
                    <p>{engine.bestFor}</p>
                  </div>
                  <button
                    type="button"
                    className="text-link text-link--small"
                    onClick={() => openAureonChat(`Tell me more about ${engine.name}`)}
                  >
                    Ask about {engine.name}
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <Reveal className="engine-visual" delay={0.12} y={32}>
            <div className="engine-map">
              <div className="engine-map__ring engine-map__ring--outer" aria-hidden="true" />
              <div className="engine-map__ring engine-map__ring--middle" aria-hidden="true" />
              <div className="engine-map__ring engine-map__ring--inner" aria-hidden="true" />
              <div className="engine-map__axis engine-map__axis--x" aria-hidden="true" />
              <div className="engine-map__axis engine-map__axis--y" aria-hidden="true" />
              <span className="engine-map__orbit-dot" aria-hidden="true" />
              <div className="engine-map__core">
                <img src="/brand/aureon-mark.png" alt="" />
                <span>AUR<br />CORE</span>
              </div>

              {engines.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`engine-node engine-node--${index + 1} ${selected === index ? 'is-active' : ''}`}
                  onClick={() => setSelected(index)}
                  aria-pressed={selected === index}
                  aria-label={`Select ${item.name}, ${item.tier}`}
                >
                  <span className="engine-node__halo" aria-hidden="true" />
                  <span className="engine-node__number">{item.index}</span>
                  <span className="engine-node__name">{item.name}</span>
                  <span className="engine-node__tier">{item.tier}</span>
                </button>
              ))}

              <span className="engine-map__annotation engine-map__annotation--one">depth of context</span>
              <span className="engine-map__annotation engine-map__annotation--two">speed of perception</span>
            </div>

            <div className="engine-stack">
              {engines.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`engine-stack__item ${selected === index ? 'is-active' : ''}`}
                  onClick={() => setSelected(index)}
                >
                  <span>{item.index}</span>
                  <strong>{item.name}</strong>
                  <small>{item.tier}</small>
                </button>
              ))}
            </div>
            <p className="engine-visual__note">
              <span aria-hidden="true">↳</span> Select a layer to see how Aureon changes its attention.
            </p>
          </Reveal>
        </div>

        <Reveal className="engine-principle" y={24}>
          <span className="engine-principle__mark" aria-hidden="true">✦</span>
          <p>
            One intelligence, three depths of attention. <span>Start where your questions are — then go deeper.</span>
          </p>
          <span className="mono-label">Aur1 / Aur2 / Aur3</span>
        </Reveal>
      </div>
    </section>
  )
}

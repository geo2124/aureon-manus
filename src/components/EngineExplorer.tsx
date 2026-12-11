import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Layers3, Minus } from 'lucide-react'
import { useState } from 'react'
import { models } from '../data/content'
import { openAureonChat } from '../lib/chat'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

export function EngineExplorer() {
  const [selected, setSelected] = useState(1)
  const model = models[selected]
  const reduceMotion = useReducedMotion()

  return (
    <section id="engines" className="section engines" aria-labelledby="engines-title">
      <div className="page-shell">
        <SectionIntro
          index="04"
          eyebrow="Intelligence / The model levels"
          title={
            <>
              Three levels.
              <br />
              <span className="text-gold">One mind.</span>
            </>
          }
          copy="Lite, Pro and Ultimate do the same core work — they watch, understand and anticipate the same moving picture. What changes is how much of that mind you can reach: the free tier, the extra features, and how far the operation can go."
        />

        <div className="engine-explorer">
          <Reveal className="engine-detail" y={32}>
            <div className="engine-detail__topline">
              <span className="eyebrow">
                Model {model.index} / {model.layer}
              </span>
              <span className="engine-detail__output">
                <Layers3 size={14} strokeWidth={1.6} aria-hidden="true" />
                {model.output}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={model.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="engine-detail__name">
                  <span>{model.index}</span>
                  <h3>{model.name}</h3>
                </div>
                <div className="engine-detail__tags">
                  <span className="tag">{model.level}</span>
                  <span className="tag tag--gold">{model.access}</span>
                </div>
                <p className="engine-detail__tagline">{model.tagline}</p>
                <p className="engine-detail__description">{model.description}</p>

                <div className="engine-metrics">
                  {model.metrics.map((metric) => (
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
                  <span className="mono-label">What this level unlocks</span>
                  <ul>
                    {model.capabilities.map((capability) => (
                      <li key={capability}>
                        <span aria-hidden="true">+</span>
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="engine-detail__limits">
                  <span className="mono-label">Where it holds back</span>
                  <ul>
                    {model.limits.map((limit) => (
                      <li key={limit}>
                        <Minus size={13} strokeWidth={1.6} aria-hidden="true" />
                        {limit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="engine-detail__bottom">
                  <div>
                    <span className="mono-label">Best for</span>
                    <p>{model.bestFor}</p>
                  </div>
                  <button
                    type="button"
                    className="text-link text-link--small"
                    onClick={() => openAureonChat(`Tell me more about ${model.name}`)}
                  >
                    Ask about {model.name}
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

              {models.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`engine-node engine-node--${index + 1} ${selected === index ? 'is-active' : ''}`}
                  onClick={() => setSelected(index)}
                  aria-pressed={selected === index}
                  aria-label={`Select ${item.name}, ${item.level}, ${item.access}`}
                >
                  <span className="engine-node__halo" aria-hidden="true" />
                  <span className="engine-node__number">{item.index}</span>
                  <span className="engine-node__name">{item.name}</span>
                  <span className="engine-node__tier">{item.level}</span>
                </button>
              ))}

              <span className="engine-map__annotation engine-map__annotation--one">depth of context</span>
              <span className="engine-map__annotation engine-map__annotation--two">speed of perception</span>
            </div>

            <div className="engine-stack">
              {models.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`engine-stack__item ${selected === index ? 'is-active' : ''}`}
                  onClick={() => setSelected(index)}
                >
                  <span>{item.index}</span>
                  <strong>{item.name}</strong>
                  <small>{item.access}</small>
                </button>
              ))}
            </div>
            <p className="engine-visual__note">
              <span aria-hidden="true">↳</span> Select a level to see how much of Aureon you can reach.
            </p>
          </Reveal>
        </div>

        <Reveal className="engine-principle" y={24}>
          <span className="engine-principle__mark" aria-hidden="true">✦</span>
          <p>
            One mind, three levels of access. <span>Start where your questions are — then go deeper.</span>
          </p>
          <span className="mono-label">Lite / Pro / Ultimate</span>
        </Reveal>
      </div>
    </section>
  )
}

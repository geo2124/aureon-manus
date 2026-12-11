import { Check, Minus, MoveUpRight } from 'lucide-react'
import { useState } from 'react'
import { comparisonRows, plans } from '../data/content'
import { openAureonChat } from '../lib/chat'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

const planFeet: Record<string, [string, string]> = {
  lite: ['No card needed', 'Free forever'],
  pro: ['No setup fee', 'Cancel anytime'],
  ultimate: ['Subscription only', 'Dedicated onboarding'],
}

export function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="access" className="section pricing" aria-labelledby="pricing-title">
      <div className="page-shell">
        <SectionIntro
          index="07"
          eyebrow="Access / Choose your level"
          title={
            <>
              Begin with a question.
              <br />
              <span className="text-gold">Scale with the answer.</span>
            </>
          }
          copy="Every level runs the same core intelligence. Lite gives most of it away on a generous free tier, Pro adds the tactical layer with a smaller free allowance, and Ultimate is subscription only — the deepest, fastest version of me."
        />

        <Reveal className="pricing__bar" y={20}>
          <div className="pricing__note">
            <span className="pricing__dot" aria-hidden="true" />
            <span>Prototype pricing / illustrative commercial terms</span>
          </div>
          <div className="billing-toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              className={!annual ? 'is-active' : undefined}
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={annual ? 'is-active' : undefined}
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
            >
              Annual <span>save 20%</span>
            </button>
          </div>
        </Reveal>

        <div className="pricing__grid">
          {plans.map((plan, index) => {
            const price = annual ? plan.annual : plan.monthly
            return (
              <Reveal key={plan.id} className={`price-plan ${plan.highlight ? 'is-highlight' : ''}`} delay={index * 0.08} y={30}>
                {plan.highlight ? <span className="price-plan__flag">Most chosen</span> : null}
                <div className="price-plan__head">
                  <span className="price-plan__index">{plan.index}</span>
                  <div>
                    <h3>{plan.name}</h3>
                    <span>{plan.audience}</span>
                  </div>
                </div>

                <div className="price-plan__tags">
                  <span className="tag">{plan.level}</span>
                  <span className="tag tag--gold">{plan.access}</span>
                </div>

                <div className="price-plan__price">
                  {price === 0 ? (
                    <>
                      <strong className="price-plan__free">Free</strong>
                      <span>forever, no card</span>
                    </>
                  ) : price === null ? (
                    <>
                      <strong>Let&apos;s talk</strong>
                      <span>custom access</span>
                    </>
                  ) : (
                    <>
                      <strong>
                        <small>€</small>
                        {price}
                      </strong>
                      <span>per month{annual ? ', billed annually' : ''}</span>
                    </>
                  )}
                </div>
                <p className="price-plan__description">{plan.description}</p>
                <ul className="price-plan__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="price-plan__limits">
                  <span className="mono-label">Held back at this level</span>
                  <ul>
                    {plan.limits.map((limit) => (
                      <li key={limit}>
                        <Minus size={13} strokeWidth={1.6} aria-hidden="true" />
                        {limit}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  className={`button ${plan.highlight ? 'button--gold' : 'button--outline'}`}
                  onClick={() => openAureonChat(`I would like to talk about the ${plan.name} level.`)}
                >
                  {plan.cta}
                  <MoveUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </button>
                <div className="price-plan__foot">
                  {planFeet[plan.id]?.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="comparison" y={24}>
          <div className="comparison__head">
            <div>
              <span className="eyebrow">The detail</span>
              <h3>What changes as you go deeper.</h3>
            </div>
            <p>Every level includes the core perception layer, secure workspaces and versioned outputs. The differences are depth, reach and how much comes for free.</p>
          </div>
          <div className="comparison__table" role="table" aria-label="Level feature comparison">
            <div className="comparison__row comparison__row--head" role="row">
              <span role="columnheader">Capability</span>
              <span role="columnheader">Lite</span>
              <span role="columnheader">Pro</span>
              <span role="columnheader">Ultimate</span>
            </div>
            {comparisonRows.map((row) => (
              <div className="comparison__row" role="row" key={row.label}>
                <span role="cell">{row.label}</span>
                {row.values.map((value, index) => (
                  <span role="cell" key={`${row.label}-${index}`}>
                    {value === true ? (
                      <Check size={16} strokeWidth={1.8} aria-label="Included" />
                    ) : value === false ? (
                      <Minus size={15} strokeWidth={1.6} aria-label="Not included" />
                    ) : (
                      value
                    )}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="pricing__close" y={20}>
          <p>Not sure which level? <span>Aureon will ask the right questions.</span></p>
          <button type="button" className="text-link" onClick={() => openAureonChat('Which model is right for my team?')}>
            Find your level <MoveUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </section>
  )
}

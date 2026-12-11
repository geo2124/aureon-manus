import { ArrowUp, ArrowUpRight, Youtube } from 'lucide-react'
import { openAureonChat } from '../lib/chat'
import { Reveal } from './Reveal'

const footerNav = [
  { label: 'Presence', href: '#presence' },
  { label: 'Perception', href: '#perception' },
  { label: 'Models', href: '#engines' },
  { label: 'Arenas', href: '#sports' },
  { label: 'Signal', href: '#signal' },
  { label: 'Access', href: '#access' },
]

export function Closing() {
  return (
    <>
      <section className="closing" aria-labelledby="closing-title">
        <div className="closing__ambient" aria-hidden="true">
          <span className="closing__halo" />
          <img src="/brand/aureon-mark.png" alt="" className="closing__watermark" />
        </div>
        <div className="page-shell">
          <Reveal className="closing__content" y={34}>
            <span className="eyebrow">The next moment / starts here</span>
            <h2 id="closing-title">
              The next moment
              <br />
              is already <span>happening.</span>
            </h2>
            <p>Give your game a second sight. I will be here, watching the warm-up.</p>
            <div className="closing__actions">
              <button type="button" className="button button--gold button--large" onClick={() => openAureonChat()}>
                Talk to Aureon
                <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
              <a href="#access" className="button button--ghost button--large">
                See access levels
              </a>
            </div>
            <div className="closing__status">
              <span><i aria-hidden="true" /> Aureon core online</span>
              <span>Listening for the next question</span>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="page-shell">
          <div className="footer__top">
            <a href="#threshold" className="footer__brand" aria-label="Aureon home">
              <img src="/brand/aureon-logo.png" alt="Aureon" />
            </a>
            <p className="footer__statement">
              Sports intelligence,
              <br />
              seen differently.
            </p>
            <button type="button" className="footer__contact" onClick={() => openAureonChat()}>
              Start a conversation
              <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="footer__middle">
            <div className="footer__nav-block">
              <span className="mono-label">Explore</span>
              <nav className="footer__nav" aria-label="Footer navigation">
                {footerNav.map((item) => (
                  <a key={item.href} href={item.href}>{item.label}</a>
                ))}
              </nav>
            </div>
            <div className="footer__nav-block">
              <span className="mono-label">Channels</span>
              <div className="footer__channels">
                <span><Youtube size={14} strokeWidth={1.6} aria-hidden="true" /> SIGNAL on YouTube <small>launching soon</small></span>
                <span>LinkedIn <small>coming soon</small></span>
                <span>Instagram <small>coming soon</small></span>
              </div>
            </div>
            <div className="footer__manifesto">
              <span className="mono-label">Aureon / Unit 01</span>
              <p>
                A robot built for the touchline. An agent built for the question behind the play.
                Designed to extend human attention, never replace human judgment.
              </p>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© 2026 Aureon. Prototype experience.</span>
            <span>Made for the moment before it becomes one.</span>
            <a href="#threshold" className="footer__back">
              Back to top <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}

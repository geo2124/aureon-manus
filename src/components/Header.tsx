import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { openAureonChat } from '../lib/chat'

const navItems = [
  { label: 'Presence', href: '#presence' },
  { label: 'Perception', href: '#perception' },
  { label: 'Engines', href: '#engines' },
  { label: 'Arenas', href: '#sports' },
  { label: 'Signal', href: '#signal' },
  { label: 'Access', href: '#access' },
]

type HeaderProps = {
  activeSection: string
}

export function Header({ activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!menuOpen) return
    previousFocusRef.current = document.activeElement as HTMLElement | null
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('is-menu-open')
    window.setTimeout(() => closeRef.current?.focus(), 100)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        return
      }
      if (event.key !== 'Tab' || !menuRef.current) return
      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = original
      document.body.classList.remove('is-menu-open')
      document.removeEventListener('keydown', onKey)
      previousFocusRef.current?.focus()
    }
  }, [menuOpen])

  const isActive = (href: string) => activeSection === href.replace('#', '')

  return (
    <>
      <header className="site-header">
        <a href="#threshold" className="site-header__brand" aria-label="Aureon home">
          <img src="/brand/aureon-logo.png" alt="Aureon" />
        </a>

        <nav className="site-header__nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? 'is-active' : undefined}
              aria-current={isActive(item.href) ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <span className="header-status">
            <i aria-hidden="true" />
            Aureon online
          </span>
          <button type="button" className="button button--small button--gold" onClick={() => openAureonChat()}>
            <span>Talk to Aureon</span>
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="menu-trigger"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={23} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            ref={menuRef}
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu__top">
              <img src="/brand/aureon-logo.png" alt="Aureon" className="mobile-menu__logo" />
              <button
                ref={closeRef}
                type="button"
                className="menu-trigger"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={24} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <nav className="mobile-menu__nav" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu__foot">
              <p>Sports intelligence, seen differently.</p>
              <button
                type="button"
                className="button button--gold"
                onClick={() => {
                  setMenuOpen(false)
                  openAureonChat()
                }}
              >
                Talk to Aureon <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

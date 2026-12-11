import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Mic, RotateCcw, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { getChatReply, suggestedPrompts, type ChatAction } from '../data/content'
import { OPEN_CHAT_EVENT } from '../lib/chat'

type Message = {
  id: string
  role: 'aureon' | 'user'
  text: string
  action?: ChatAction
}

const initialMessage: Message = {
  id: 'aureon-intro',
  role: 'aureon',
  text: 'Good to meet you. I am Aureon. I see the game before most people finish watching it. Ask me about a sport, a model level, or the right place to start.',
}

export function ChatDock() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([initialMessage])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [listening, setListening] = useState(false)
  const [pendingSeed, setPendingSeed] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const messagesRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const messageCounter = useRef(0)
  const replyTimer = useRef<number | null>(null)
  const voiceTimer = useRef<number | null>(null)
  const reduceMotion = useReducedMotion()

  const makeId = useCallback(() => {
    messageCounter.current += 1
    return `message-${messageCounter.current}`
  }, [])

  const sendMessage = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text || typing) return
      setMessages((current) => [...current, { id: makeId(), role: 'user', text }])
      setInput('')
      setListening(false)
      setTyping(true)
      const reply = getChatReply(text)
      const delay = 620 + Math.min(900, text.length * 9)
      if (replyTimer.current) window.clearTimeout(replyTimer.current)
      replyTimer.current = window.setTimeout(() => {
        setTyping(false)
        setMessages((current) => [
          ...current,
          { id: makeId(), role: 'aureon', text: reply.response, action: reply.action },
        ])
      }, delay)
    },
    [makeId, typing],
  )

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const custom = event as CustomEvent<string | undefined>
      setOpen(true)
      if (custom.detail) setPendingSeed(custom.detail)
    }
    window.addEventListener(OPEN_CHAT_EVENT, handleOpen)
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handleOpen)
  }, [])

  useEffect(() => {
    if (!open || !pendingSeed) return
    const seed = pendingSeed
    setPendingSeed(null)
    const timer = window.setTimeout(() => sendMessage(seed), 220)
    return () => window.clearTimeout(timer)
  }, [open, pendingSeed, sendMessage])

  useEffect(() => {
    if (!open) return
    previousFocusRef.current = document.activeElement as HTMLElement | null
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 260)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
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

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
      previousFocusRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!messagesRef.current) return
    messagesRef.current.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [messages, typing, reduceMotion])

  useEffect(
    () => () => {
      if (replyTimer.current) window.clearTimeout(replyTimer.current)
      if (voiceTimer.current) window.clearTimeout(voiceTimer.current)
    },
    [],
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendMessage(input)
  }

  const handleVoice = () => {
    if (listening || typing) {
      setListening(false)
      return
    }
    setListening(true)
    voiceTimer.current = window.setTimeout(() => {
      setListening(false)
      sendMessage('Which Aur engine fits my team?')
    }, 1700)
  }

  const resetConversation = () => {
    if (replyTimer.current) window.clearTimeout(replyTimer.current)
    setMessages([initialMessage])
    setTyping(false)
    setInput('')
    window.setTimeout(() => inputRef.current?.focus(), 80)
  }

  const goToAction = (target: string) => {
    setOpen(false)
    window.setTimeout(() => {
      const element = document.querySelector<HTMLElement>(target)
      element?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }, 220)
  }

  return (
    <>
      <button
        type="button"
        className={`chat-launcher ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(true)}
        aria-label="Open a conversation with Aureon"
        aria-expanded={open}
        aria-controls="aureon-chat"
      >
        <span className="chat-launcher__pulse" aria-hidden="true" />
        <span className="chat-launcher__mark">
          <img src="/brand/aureon-mark.png" alt="" />
        </span>
        <span className="chat-launcher__label">
          <small>Aureon is listening</small>
          <strong>Ask Aureon</strong>
        </span>
        <ArrowUpRight size={18} strokeWidth={1.5} className="chat-launcher__arrow" aria-hidden="true" />
      </button>

      {createPortal(
        <AnimatePresence>
          {open ? (
            <motion.div
              className="chat-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.26 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setOpen(false)
              }}
            >
              <motion.aside
                id="aureon-chat"
                ref={panelRef}
                className="chat-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="chat-title"
                initial={reduceMotion ? false : { opacity: 0, x: 30, scale: 0.985 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 24, scale: 0.985 }}
                transition={{ duration: reduceMotion ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="chat-panel__glow" aria-hidden="true" />
                <header className="chat-panel__header">
                  <div className="chat-panel__identity">
                    <span className="chat-panel__mark">
                      <img src="/brand/aureon-mark.png" alt="" />
                      <i aria-hidden="true" />
                    </span>
                    <div>
                      <h2 id="chat-title">Aureon</h2>
                      <span><i aria-hidden="true" /> agent online / simulated</span>
                    </div>
                  </div>
                  <div className="chat-panel__actions">
                    <button type="button" onClick={resetConversation} aria-label="Start a new conversation">
                      <RotateCcw size={16} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
                      <X size={19} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  </div>
                </header>

                <div className="chat-panel__context">
                  <span>SPORTS INTELLIGENCE AGENT</span>
                  <span>DESIGN PREVIEW / NO LIVE AI</span>
                </div>

                <div ref={messagesRef} className="chat-panel__messages" aria-live="polite" aria-busy={typing}>
                  {messages.map((message) => (
                    <div key={message.id} className={`chat-message chat-message--${message.role}`}>
                      {message.role === 'aureon' ? (
                        <span className="chat-message__avatar" aria-hidden="true">
                          <img src="/brand/aureon-mark.png" alt="" />
                        </span>
                      ) : null}
                      <div className="chat-message__body">
                        <span className="chat-message__name">
                          {message.role === 'aureon' ? 'Aureon' : 'You'}
                        </span>
                        <div className="chat-message__bubble">
                          <p>{message.text}</p>
                          {message.action ? (
                            <button
                              type="button"
                              className="chat-message__action"
                              onClick={() => goToAction(message.action!.target)}
                            >
                              {message.action.label}
                              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ))}

                  {typing ? (
                    <div className="chat-message chat-message--aureon">
                      <span className="chat-message__avatar" aria-hidden="true">
                        <img src="/brand/aureon-mark.png" alt="" />
                      </span>
                      <div className="chat-message__body">
                        <span className="chat-message__name">Aureon</span>
                        <div className="chat-message__bubble chat-message__bubble--typing" aria-label="Aureon is thinking">
                          <i /><i /><i />
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>

                {messages.length <= 1 && !typing ? (
                  <div className="chat-suggestions">
                    <span className="mono-label">Try asking</span>
                    <div className="chat-suggestions__list">
                      {suggestedPrompts.map((prompt) => (
                        <button key={prompt} type="button" onClick={() => sendMessage(prompt)}>
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                <form className="chat-composer" onSubmit={handleSubmit}>
                  <div className="chat-composer__field">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(event) => setInput(event.target.value)}
                      placeholder={listening ? 'Listening…' : 'Ask Aureon anything…'}
                      aria-label="Message Aureon"
                      autoComplete="off"
                    />
                    <button
                      type="button"
                      className={`chat-composer__voice ${listening ? 'is-listening' : ''}`}
                      onClick={handleVoice}
                      aria-label={listening ? 'Stop simulated voice input' : 'Start simulated voice input'}
                      aria-pressed={listening}
                    >
                      <Mic size={17} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                    <button
                      type="submit"
                      className="chat-composer__send"
                      aria-label="Send message"
                      disabled={!input.trim() || typing}
                    >
                      <ArrowUp size={18} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="chat-composer__foot">
                    <span>Prototype conversation · responses are scripted</span>
                    <span>{listening ? 'voice demo active' : 'enter to send'}</span>
                  </div>
                </form>
              </motion.aside>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}

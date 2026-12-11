import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Preloader() {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false)
      return
    }
    const timer = window.setTimeout(() => setVisible(false), 1350)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="preloader__center">
            <div className="preloader__mark-wrap">
              <img src="/brand/aureon-mark.png" alt="" className="preloader__mark" />
              <span className="preloader__orbit" />
            </div>
            <span className="preloader__label">AUREON</span>
            <span className="preloader__status">synthesizing perception</span>
          </div>
          <div className="preloader__line">
            <span />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

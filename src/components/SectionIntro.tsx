import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionIntroProps = {
  index: string
  eyebrow: string
  title: ReactNode
  copy?: ReactNode
  tone?: 'dark' | 'light'
  align?: 'split' | 'center'
  className?: string
}

export function SectionIntro({
  index,
  eyebrow,
  title,
  copy,
  tone = 'dark',
  align = 'split',
  className = '',
}: SectionIntroProps) {
  return (
    <Reveal className={`section-intro section-intro--${tone} section-intro--${align} ${className}`}>
      <div className="section-intro__meta">
        <span className="section-index">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-intro__content">
        <h2 className="display-heading">{title}</h2>
        {copy ? <p className="section-intro__copy">{copy}</p> : null}
      </div>
    </Reveal>
  )
}

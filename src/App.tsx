import { AnalysisLab } from './components/AnalysisLab'
import { Arena } from './components/Arena'
import { AureonCursor } from './components/AureonCursor'
import { ChapterRail } from './components/ChapterRail'
import { ChatDock } from './components/ChatDock'
import { Closing } from './components/Closing'
import { EngineExplorer } from './components/EngineExplorer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Podcast } from './components/Podcast'
import { Preloader } from './components/Preloader'
import { Presence } from './components/Presence'
import { Pricing } from './components/Pricing'
import { ScrollProgress } from './components/ScrollProgress'
import { useActiveSection } from './hooks/useActiveSection'

const sectionIds = ['threshold', 'presence', 'perception', 'engines', 'sports', 'signal', 'access']

export default function App() {
  const activeSection = useActiveSection(sectionIds)

  return (
    <div className="site-shell">
      <a href="#main" className="skip-link">Skip to content</a>
      <Preloader />
      <AureonCursor />
      <ScrollProgress />
      <Header activeSection={activeSection} />
      <ChapterRail activeSection={activeSection} />

      <main id="main">
        <Hero />
        <Presence />
        <AnalysisLab />
        <EngineExplorer />
        <Arena />
        <Podcast />
        <Pricing />
        <Closing />
      </main>

      <ChatDock />
    </div>
  )
}

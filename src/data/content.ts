export type Engine = {
  id: 'aur1' | 'aur2' | 'aur3'
  index: string
  name: string
  tier: string
  tagline: string
  description: string
  bestFor: string
  output: string
  metrics: { label: string; value: number; note: string }[]
  capabilities: string[]
  sports: string[]
}

export const engines: Engine[] = [
  {
    id: 'aur1',
    index: '01',
    name: 'Aur1',
    tier: 'Perception',
    tagline: 'Every moment, indexed.',
    description:
      'The fast layer. Aur1 watches raw footage in real time, recognizes players, objects, and events, and turns an hour of video into searchable moments in minutes.',
    bestFor: 'Creators, scouts, and media teams that need the right clip before the conversation moves on.',
    output: 'Clip intelligence',
    metrics: [
      { label: 'Velocity', value: 96, note: 'near real-time' },
      { label: 'Coverage', value: 82, note: 'single-angle' },
      { label: 'Context', value: 54, note: 'event-level' },
    ],
    capabilities: [
      'Player and ball tracking',
      'Event detection and timestamping',
      'Automatic highlight assembly',
      'Natural-language clip retrieval',
    ],
    sports: ['Football', 'Basketball', 'Tennis'],
  },
  {
    id: 'aur2',
    index: '02',
    name: 'Aur2',
    tier: 'Understanding',
    tagline: 'The pattern behind the play.',
    description:
      'The interpretive layer. Aur2 connects events into tactics, reads pressure and space, and gives coaches and analysts a shared language for what actually happened.',
    bestFor: 'Clubs and federations building repeatable tactical workflows across a full season.',
    output: 'Tactical intelligence',
    metrics: [
      { label: 'Velocity', value: 74, note: 'near-live' },
      { label: 'Coverage', value: 91, note: 'multi-entity' },
      { label: 'Context', value: 86, note: 'tactical' },
    ],
    capabilities: [
      'Formation and shape recognition',
      'Pressure, space, and momentum models',
      'Player and unit performance profiles',
      'Opponent pattern discovery',
    ],
    sports: ['Football', 'Basketball', 'Cricket'],
  },
  {
    id: 'aur3',
    index: '03',
    name: 'Aur3',
    tier: 'Foresight',
    tagline: 'See what the game is becoming.',
    description:
      'The contextual layer. Aur3 fuses multiple angles, historical patterns, and live match state to model probability, surface risk, and prepare the next decision before it is obvious.',
    bestFor: 'Elite operations, broadcast desks, and leagues that need live, explainable foresight at scale.',
    output: 'Predictive intelligence',
    metrics: [
      { label: 'Velocity', value: 62, note: 'live inference' },
      { label: 'Coverage', value: 98, note: 'multi-angle' },
      { label: 'Context', value: 97, note: 'match-aware' },
    ],
    capabilities: [
      'Multi-angle scene fusion',
      'Live probability and risk modelling',
      'Broadcast-ready insight generation',
      'Explainable decision support',
    ],
    sports: ['Motorsport', 'Athletics', 'Football'],
  },
]

export type Sport = {
  id: string
  name: string
  short: string
  line: string
  description: string
  metrics: { value: string; label: string }[]
  insights: string[]
  signal: string
  positions: { x: number; y: number; team: 'a' | 'b'; label: string }[]
}

export const sports: Sport[] = [
  {
    id: 'football',
    name: 'Football',
    short: 'FT',
    line: 'Read the space before the pass.',
    description:
      'Aureon follows every off-ball run, line break, and pressing trigger, then turns them into a live picture of advantage.',
    metrics: [
      { value: '27', label: 'players tracked' },
      { value: '1.8s', label: 'event latency' },
      { value: '94%', label: 'pressing accuracy' },
    ],
    insights: [
      'Space control and line-break detection',
      'Pressing traps and rest-defence risk',
      'Set-piece patterns and opponent tendencies',
    ],
    signal: 'Aureon sees the free player two passes before the ball arrives.',
    positions: [
      { x: 12, y: 50, team: 'a', label: 'GK' },
      { x: 28, y: 24, team: 'a', label: 'LB' },
      { x: 30, y: 48, team: 'a', label: 'CB' },
      { x: 29, y: 72, team: 'a', label: 'CB' },
      { x: 40, y: 18, team: 'a', label: 'W' },
      { x: 45, y: 42, team: 'a', label: '8' },
      { x: 44, y: 60, team: 'a', label: '6' },
      { x: 58, y: 35, team: 'a', label: '10' },
      { x: 63, y: 68, team: 'a', label: 'W' },
      { x: 72, y: 52, team: 'a', label: '9' },
      { x: 84, y: 50, team: 'b', label: 'GK' },
      { x: 71, y: 28, team: 'b', label: 'CB' },
      { x: 73, y: 48, team: 'b', label: 'CB' },
      { x: 70, y: 70, team: 'b', label: 'CB' },
      { x: 61, y: 15, team: 'b', label: 'WB' },
      { x: 58, y: 42, team: 'b', label: '6' },
      { x: 55, y: 61, team: 'b', label: '8' },
      { x: 47, y: 72, team: 'b', label: 'W' },
      { x: 42, y: 30, team: 'b', label: '10' },
      { x: 38, y: 54, team: 'b', label: '9' },
    ],
  },
  {
    id: 'basketball',
    name: 'Basketball',
    short: 'BK',
    line: 'Find the advantage in half a second.',
    description:
      'Aureon reads spacing, screens, and help rotations in possession, revealing the shot that was available before the defence closed.',
    metrics: [
      { value: '10', label: 'players tracked' },
      { value: '0.4s', label: 'action window' },
      { value: '89%', label: 'screen detection' },
    ],
    insights: [
      'Shot quality and open-look detection',
      'Pick-and-roll coverage recognition',
      'Transition spacing and rebounding position',
    ],
    signal: 'Aureon sees the corner shooter become open as the help defender turns his hips.',
    positions: [
      { x: 18, y: 50, team: 'a', label: '1' },
      { x: 31, y: 24, team: 'a', label: '2' },
      { x: 30, y: 76, team: 'a', label: '3' },
      { x: 42, y: 38, team: 'a', label: '4' },
      { x: 44, y: 62, team: 'a', label: '5' },
      { x: 65, y: 50, team: 'b', label: '1' },
      { x: 58, y: 30, team: 'b', label: '2' },
      { x: 58, y: 70, team: 'b', label: '3' },
      { x: 74, y: 38, team: 'b', label: '4' },
      { x: 76, y: 62, team: 'b', label: '5' },
    ],
  },
  {
    id: 'tennis',
    name: 'Tennis',
    short: 'TN',
    line: 'See the point inside the point.',
    description:
      'Aureon maps serve placement, rally shape, court position, and recovery patterns to expose the decisions underneath the score.',
    metrics: [
      { value: '2', label: 'players profiled' },
      { value: '0.2s', label: 'ball tracking' },
      { value: '12', label: 'shot types' },
    ],
    insights: [
      'Serve placement and return pressure',
      'Rally construction and court geometry',
      'Fatigue signatures across a match',
    ],
    signal: 'Aureon notices the server’s toss drifting left before the break point arrives.',
    positions: [
      { x: 26, y: 32, team: 'a', label: 'P1' },
      { x: 70, y: 68, team: 'b', label: 'P2' },
      { x: 45, y: 45, team: 'a', label: 'B' },
      { x: 55, y: 54, team: 'b', label: 'B' },
      { x: 38, y: 58, team: 'a', label: 'S' },
      { x: 63, y: 41, team: 'b', label: 'S' },
    ],
  },
  {
    id: 'athletics',
    name: 'Athletics',
    short: 'AT',
    line: 'Measure the millimetres that matter.',
    description:
      'Aureon synchronizes every angle into a single biomechanical read, so technique, rhythm, and fatigue become visible across a season.',
    metrics: [
      { value: '240fps', label: 'frame analysis' },
      { value: '18', label: 'joint markers' },
      { value: '0.01s', label: 'split precision' },
    ],
    insights: [
      'Stride and ground-contact analysis',
      'Joint loading and asymmetry flags',
      'Race execution and split modelling',
    ],
    signal: 'Aureon detects a 2% asymmetry in ground contact before it reaches the stopwatch.',
    positions: [
      { x: 18, y: 50, team: 'a', label: '01' },
      { x: 30, y: 48, team: 'a', label: '02' },
      { x: 42, y: 51, team: 'a', label: '03' },
      { x: 54, y: 47, team: 'a', label: '04' },
      { x: 66, y: 52, team: 'a', label: '05' },
      { x: 78, y: 48, team: 'a', label: '06' },
    ],
  },
  {
    id: 'motorsport',
    name: 'Motorsport',
    short: 'MS',
    line: 'Turn the race into a living model.',
    description:
      'Aureon fuses onboard, trackside, and timing data into a continuous read of pace, risk, tyre state, and the next strategic window.',
    metrics: [
      { value: '200+', label: 'channels fused' },
      { value: '30ms', label: 'telemetry sync' },
      { value: '100%', label: 'lap coverage' },
    ],
    insights: [
      'Braking, line, and corner-phase comparison',
      'Tyre degradation and undercut modelling',
      'Traffic and safety-car risk projection',
    ],
    signal: 'Aureon sees the undercut window open two laps before the pit wall commits.',
    positions: [
      { x: 16, y: 66, team: 'a', label: '01' },
      { x: 28, y: 40, team: 'a', label: '02' },
      { x: 44, y: 26, team: 'a', label: '03' },
      { x: 60, y: 42, team: 'a', label: '04' },
      { x: 74, y: 68, team: 'a', label: '05' },
      { x: 84, y: 34, team: 'a', label: '06' },
    ],
  },
  {
    id: 'cricket',
    name: 'Cricket',
    short: 'CR',
    line: 'Read the field like a captain.',
    description:
      'Aureon tracks ball flight, batter intent, fielder geometry, and phase pressure, making the hidden match-ups inside a long game visible.',
    metrics: [
      { value: '120', label: 'deliveries / hour' },
      { value: '3D', label: 'ball trajectory' },
      { value: '91%', label: 'shot classification' },
    ],
    insights: [
      'Ball flight and shot-intent recognition',
      'Field placement and scoring probability',
      'Batter match-ups by phase and length',
    ],
    signal: 'Aureon sees the fielding ring shift a metre before the batter changes his trigger movement.',
    positions: [
      { x: 50, y: 30, team: 'a', label: 'B' },
      { x: 50, y: 62, team: 'a', label: 'R' },
      { x: 70, y: 50, team: 'a', label: 'P' },
      { x: 22, y: 30, team: 'b', label: 'F' },
      { x: 78, y: 26, team: 'b', label: 'F' },
      { x: 20, y: 72, team: 'b', label: 'F' },
      { x: 82, y: 74, team: 'b', label: 'F' },
      { x: 48, y: 12, team: 'b', label: 'F' },
    ],
  },
]

export type Episode = {
  number: string
  title: string
  duration: string
  topic: string
  guest: string
  summary: string
  questions: string[]
}

export const episodes: Episode[] = [
  {
    number: '01',
    title: 'The game before the game',
    duration: '42 MIN',
    topic: 'Preparation',
    guest: 'A performance director on what a team knows before kick-off.',
    summary:
      'A studio conversation about pattern recognition, pre-match intuition, and the line between preparation and obsession.',
    questions: [
      'What can a coach see that the camera cannot?',
      'Where does intuition end and evidence begin?',
      'How should a team rehearse the unexpected?',
    ],
  },
  {
    number: '02',
    title: 'What the referee sees',
    duration: '38 MIN',
    topic: 'Perception',
    guest: 'An elite match official on attention, angle, and pressure.',
    summary:
      'Aureon turns the lens around: how does a human decision-maker read a game that will not slow down?',
    questions: [
      'What makes a decision feel certain?',
      'How does crowd noise change the picture?',
      'What should technology never decide?',
    ],
  },
  {
    number: '03',
    title: 'The stadium of attention',
    duration: '45 MIN',
    topic: 'Broadcast',
    guest: 'A broadcast innovator on designing the story around the action.',
    summary:
      'The screen is not a window. It is an argument about what matters. We explore the architecture of a modern sports story.',
    questions: [
      'What does a replay leave out?',
      'Can data make a broadcast more human?',
      'Who owns the meaning of a moment?',
    ],
  },
  {
    number: '04',
    title: 'The body is a data stream',
    duration: '36 MIN',
    topic: 'Performance',
    guest: 'A sports scientist on reading the body without reducing it.',
    summary:
      'Biomechanics, fatigue, and the ethics of knowing more about an athlete than the athlete knows about themselves.',
    questions: [
      'When does measurement become interference?',
      'What is the smallest signal that matters?',
      'Can recovery be designed?',
    ],
  },
]

export type Plan = {
  id: string
  index: string
  name: string
  audience: string
  monthly: number | null
  annual: number | null
  description: string
  features: string[]
  highlight?: boolean
  cta: string
}

export const plans: Plan[] = [
  {
    id: 'scout',
    index: '01',
    name: 'Scout',
    audience: 'For creators & independent analysts',
    monthly: 49,
    annual: 39,
    description: 'A fast, focused way to turn footage into clips, patterns, and a sharper point of view.',
    features: [
      'Aur1 perception engine',
      '10 hours of video processing / month',
      'Clip search and highlight export',
      'Single-seat workspace',
      'Email support',
    ],
    cta: 'Start with Scout',
  },
  {
    id: 'club',
    index: '02',
    name: 'Club',
    audience: 'For teams & performance departments',
    monthly: 189,
    annual: 149,
    description: 'The full tactical layer for organizations that need a shared, repeatable read of the game.',
    features: [
      'Aur1 + Aur2 engines',
      '75 hours of video processing / month',
      'Tactical dashboards and opponent reports',
      '5 seats with shared workspaces',
      'Priority onboarding',
    ],
    highlight: true,
    cta: 'Talk about Club',
  },
  {
    id: 'league',
    index: '03',
    name: 'League',
    audience: 'For leagues, broadcasters & federations',
    monthly: null,
    annual: null,
    description: 'A bespoke intelligence layer for high-volume, multi-angle, live operations at scale.',
    features: [
      'Aur1 + Aur2 + Aur3 engines',
      'Unlimited processing and live inference',
      'Multi-angle fusion and broadcast outputs',
      'Custom seats, roles, and integrations',
      'Dedicated success team',
    ],
    cta: 'Design a League',
  },
]

export const comparisonRows = [
  { label: 'Perception / Aur1', values: [true, true, true] },
  { label: 'Tactical understanding / Aur2', values: [false, true, true] },
  { label: 'Predictive foresight / Aur3', values: [false, false, true] },
  { label: 'Multi-angle fusion', values: [false, '2 angles', 'unlimited'] },
  { label: 'Live match operation', values: [false, 'add-on', true] },
  { label: 'Custom outputs & integrations', values: [false, false, true] },
]

export type ChatAction = { label: string; target: string }

export const suggestedPrompts = [
  'Which Aur engine fits my team?',
  'Show me what Aureon sees',
  'What does the podcast sound like?',
  'Compare the plans',
]

export const chatResponses: {
  keywords: string[]
  response: string
  action?: ChatAction
}[] = [
  {
    keywords: ['price', 'pricing', 'plan', 'cost', 'subscribe', 'subscription', 'trial'],
    response:
      'Prototype pricing is €39/month billed annually (€49 monthly) for Scout, and €149/month annually (€189 monthly) for Club. League is a custom engagement. Scout is built around Aur1; Club adds Aur2; League unlocks Aur3 and live operations. I can take you to the full comparison.',
    action: { label: 'See the plans', target: '#access' },
  },
  {
    keywords: ['aur1', 'perception', 'fast', 'clip', 'highlight'],
    response:
      'Aur1 is my perception layer: real-time tracking, event detection, and searchable clips. Choose it when speed and retrieval matter more than tactical depth.',
    action: { label: 'Explore Aur1', target: '#engines' },
  },
  {
    keywords: ['aur2', 'tactical', 'coach', 'formation', 'analysis'],
    response:
      'Aur2 is where events become understanding. It reads shape, pressure, space, and player roles across a season — the layer most coaching and performance teams live inside.',
    action: { label: 'Explore Aur2', target: '#engines' },
  },
  {
    keywords: ['aur3', 'predict', 'forecast', 'broadcast', 'live', 'foresight'],
    response:
      'Aur3 is the foresight layer. It fuses multiple angles and match context to model what is likely next, with explanations a broadcast desk or technical director can actually use.',
    action: { label: 'Explore Aur3', target: '#engines' },
  },
  {
    keywords: ['engine', 'model', 'which', 'difference', 'compare'],
    response:
      'Think of the Aur engines as layers of attention: Aur1 sees, Aur2 understands, Aur3 anticipates. They can run alone, but they are designed to compound. Tell me your sport and workflow and I will point you to the right entry point.',
    action: { label: 'Open the engine map', target: '#engines' },
  },
  {
    keywords: ['podcast', 'signal', 'youtube', 'episode', 'show', 'guest'],
    response:
      'SIGNAL is the studio conversation around the intelligence of sport. Each episode begins with a question, brings in one exceptional guest, and leaves with a sharper way of seeing. The YouTube-first episode browser is in the Signal chapter.',
    action: { label: 'Enter Signal', target: '#signal' },
  },
  {
    keywords: ['sport', 'football', 'basketball', 'tennis', 'athletics', 'motorsport', 'cricket'],
    response:
      'I work across football, basketball, tennis, athletics, motorsport, and cricket. The visual language changes with the sport; the mission does not: turn motion into meaning. Which arena should we explore?',
    action: { label: 'Explore the arenas', target: '#sports' },
  },
  {
    keywords: ['robot', 'who are you', 'yourself', 'aureon', 'meet', 'human'],
    response:
      'I am Aureon: a robot and an agent built to observe sport with patience. My body lets me be present; my Aur engines let me understand what I see. I am not here to replace the coach. I am here to give the coach a second, tireless set of eyes.',
    action: { label: 'Meet Aureon', target: '#presence' },
  },
  {
    keywords: ['demo', 'watch', 'see', 'analyse', 'analyze', 'vision'],
    response:
      'The perception chamber shows an illustrative match feed with three modes: perceive, understand, and anticipate. It is a design demonstration, not a live AI connection — but it shows how I would narrate the game.',
    action: { label: 'Open the perception chamber', target: '#perception' },
  },
  {
    keywords: ['hello', 'hi', 'hey', 'start'],
    response:
      'I am here. Ask me about the Aur engines, the arenas I read, the SIGNAL podcast, or the right way to begin. Or tell me what you want to understand about your game.',
  },
]

export const fallbackResponse =
  'I can help you find the right engine, understand a sport-specific workflow, compare access levels, or step into SIGNAL. For this prototype I am working from a designed response set — tell me which part of Aureon you want to see.'

export function getChatReply(message: string) {
  const normalized = message.toLowerCase()
  const scored = chatResponses
    .map((entry) => ({
      entry,
      score: entry.keywords.reduce((total, keyword) => {
        if (normalized.includes(keyword)) return total + (keyword.length > 4 ? 2 : 1)
        return total
      }, 0),
    }))
    .sort((a, b) => b.score - a.score)

  return scored[0]?.score > 0
    ? scored[0].entry
    : { response: fallbackResponse, action: { label: 'See the whole experience', target: '#threshold' } }
}

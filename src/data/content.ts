export type Model = {
  id: 'lite' | 'pro' | 'ultimate'
  index: string
  name: string
  level: string
  access: string
  layer: string
  tagline: string
  description: string
  bestFor: string
  output: string
  metrics: { label: string; value: number; note: string }[]
  capabilities: string[]
  limits: string[]
  sports: string[]
}

export const models: Model[] = [
  {
    id: 'lite',
    index: '01',
    name: 'Lite',
    level: 'Level 01',
    access: 'Free tier',
    layer: 'Perception',
    tagline: 'Every moment, indexed.',
    description:
      'The same core mind, with the door left open. Lite watches raw footage in real time, recognises players, objects and events, and turns an hour of video into searchable moments. Generous on the free tier, deliberately light on the advanced controls.',
    bestFor:
      'Creators, scouts and first looks — anyone who needs the right clip before the conversation moves on.',
    output: 'Clip intelligence',
    metrics: [
      { label: 'Speed', value: 98, note: 'near real-time' },
      { label: 'Context', value: 58, note: 'event-level' },
      { label: 'Reach', value: 62, note: 'single angle' },
    ],
    capabilities: [
      'Player and ball tracking',
      'Event detection and timestamping',
      'Automatic highlight assembly',
      'Natural-language clip retrieval',
      '30 free hours of footage every month',
    ],
    limits: ['Single camera angle', 'No tactical dashboards', 'No live match mode'],
    sports: ['Football', 'Basketball', 'Tennis'],
  },
  {
    id: 'pro',
    index: '02',
    name: 'Pro',
    level: 'Level 02',
    access: 'Free tier + subscription',
    layer: 'Understanding',
    tagline: 'The pattern behind the play.',
    description:
      'Everything Lite does, with the tactical layer switched on. Pro connects events into shape, pressure and space, and gives a staff one shared language for what actually happened. More features, a smaller free allowance.',
    bestFor: 'Clubs and performance departments that want a repeatable read of the game across a season.',
    output: 'Tactical intelligence',
    metrics: [
      { label: 'Speed', value: 86, note: 'near-live' },
      { label: 'Context', value: 88, note: 'tactical' },
      { label: 'Reach', value: 84, note: 'two angles' },
    ],
    capabilities: [
      'Formation and shape recognition',
      'Pressure, space, and momentum models',
      'Player and unit performance profiles',
      'Opponent pattern discovery',
      '150 hours of footage every month',
    ],
    limits: ['Five free hours each month', 'Live match mode is an add-on'],
    sports: ['Football', 'Basketball', 'Cricket'],
  },
  {
    id: 'ultimate',
    index: '03',
    name: 'Ultimate',
    level: 'Level 03',
    access: 'Subscription only',
    layer: 'Foresight',
    tagline: 'See what the game is becoming.',
    description:
      'The most advanced Aureon, and the only level without a free tier. Ultimate fuses every angle, historical pattern and live match state into explainable foresight — the version that cannot wait for the replay.',
    bestFor: 'Leagues, broadcast desks and federations that need live, explainable foresight at scale.',
    output: 'Predictive intelligence',
    metrics: [
      { label: 'Speed', value: 74, note: 'live inference' },
      { label: 'Context', value: 98, note: 'match-aware' },
      { label: 'Reach', value: 100, note: 'unlimited angles' },
    ],
    capabilities: [
      'Multi-angle scene fusion',
      'Live probability and risk modelling',
      'Broadcast-ready insight generation',
      'Explainable decision support',
      'Unlimited processing and seats',
    ],
    limits: ['No free tier', 'Annual subscription'],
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
  level: string
  access: string
  audience: string
  monthly: number | null
  annual: number | null
  description: string
  features: string[]
  limits: string[]
  highlight?: boolean
  cta: string
}

export const plans: Plan[] = [
  {
    id: 'lite',
    index: '01',
    name: 'Lite',
    level: 'Level 01',
    access: 'Free tier',
    audience: 'For creators, scouts & first looks',
    monthly: 0,
    annual: 0,
    description:
      'The generous free tier. The same core intelligence, with a light hand on the advanced controls — enough to turn footage into clips, patterns and a sharper point of view.',
    features: [
      'Core perception: tracking, events, clips',
      '30 hours of footage every month',
      'Highlight export and natural-language search',
      'One seat, three saved workspaces',
      'Community support',
    ],
    limits: ['Single camera angle', 'No tactical dashboards', 'No live match mode'],
    cta: 'Start free',
  },
  {
    id: 'pro',
    index: '02',
    name: 'Pro',
    level: 'Level 02',
    access: 'Free tier + subscription',
    audience: 'For analysts & performance teams',
    monthly: 39,
    annual: 31,
    description:
      'Everything Lite does, plus the tactical layer that turns events into a shared language. A smaller free allowance, a much larger picture.',
    features: [
      'Everything in Lite, plus:',
      'Tactical dashboards and opponent reports',
      '150 hours of footage every month',
      'Two angles fused per session',
      'Five seats with shared workspaces',
      'Priority support and onboarding',
    ],
    limits: ['Five free hours each month', 'Live match mode is an add-on'],
    highlight: true,
    cta: 'Choose Pro',
  },
  {
    id: 'ultimate',
    index: '03',
    name: 'Ultimate',
    level: 'Level 03',
    access: 'Subscription only',
    audience: 'For leagues, broadcasters & federations',
    monthly: 149,
    annual: 119,
    description:
      'The most advanced Aureon: live inference, unlimited angles and outputs built for broadcast. No free tier — this one is for operations that cannot wait for the replay.',
    features: [
      'Everything in Pro, plus:',
      'Live inference and predictive foresight',
      'Unlimited processing and camera angles',
      'Broadcast-ready and custom outputs',
      'Custom seats, roles and integrations',
      'Dedicated success team',
    ],
    limits: ['No free tier', 'Annual subscription'],
    cta: 'Talk about Ultimate',
  },
]

export const comparisonRows = [
  { label: 'Core perception & clip search', values: [true, true, true] },
  { label: 'Tactical understanding', values: [false, true, true] },
  { label: 'Live foresight', values: [false, 'Add-on', true] },
  { label: 'Free allowance', values: ['30 h / month', '5 h / month', 'None'] },
  { label: 'Angles fused', values: ['1', '2', 'Unlimited'] },
  { label: 'Seats', values: ['1', '5', 'Custom'] },
  { label: 'Custom outputs & integrations', values: [false, false, true] },
]

export const persona = {
  designation: 'Observer-class / Unit 01',
  height: '1.94 m',
  sense: 'Monocular gold aperture, 240 fps',
  power: '14 h in the field / overnight dock',
  temperament: 'Patient, curious, quietly funny',
  promise: 'Will not get bored, blink, or guess without evidence',
  traits: [
    { label: 'Patient', note: 'Will watch the same passage forty times and still take notes.' },
    { label: 'Curious', note: 'Asks why before how, then asks again.' },
    { label: 'Direct', note: 'Answers like a teammate, not a manual.' },
    { label: 'Dry', note: 'Keeps the joke short and the evidence long.' },
  ],
  greetings: [
    'Hello. I have been watching the warm-up.',
    'You found the quietest corner of the site. Good place to think.',
    'Ask me something difficult. I like those.',
    'I do not blink. It is not a metaphor.',
  ],
  quote: {
    line: 'I do not get tired. I get curious.',
    source: 'Aureon, asked why it never looks away',
  },
  fieldNotes: [
    {
      time: '18:42',
      note: 'A full-back checked his shoulder twice in four seconds. Nobody passed to him. He was right anyway.',
    },
    {
      time: '19:07',
      note: 'The crowd stood before the shot. They saw it first. I would like to know how.',
    },
    {
      time: '21:15',
      note: 'Rain changed the bounce by three per cent. The batters adjusted inside one over. I am still learning from that.',
    },
  ],
}

export type ChatAction = { label: string; target: string }

export const suggestedPrompts = [
  'Which model fits my team?',
  'Show me what Aureon sees',
  'What does the podcast sound like?',
  'Compare Lite, Pro & Ultimate',
]

export const chatResponses: {
  keywords: string[]
  response: string
  action?: ChatAction
}[] = [
  {
    keywords: ['price', 'pricing', 'plan', 'cost', 'subscribe', 'subscription', 'trial'],
    response:
      'Lite is free and genuinely generous: 30 hours of footage a month and the core perception layer. Pro starts with a smaller free allowance — five hours a month — then €31/month billed annually (€39 monthly) for tactical dashboards, two angles and five seats. Ultimate is subscription only at €119/month annually (€149 monthly): live foresight, unlimited angles and broadcast outputs. These are prototype terms, but the logic is real.',
    action: { label: 'See the plans', target: '#access' },
  },
  {
    keywords: ['lite', 'free', 'perception', 'fast', 'clip', 'highlight'],
    response:
      'Lite is my level one: real-time tracking, event detection and searchable clips, with 30 free hours a month. Choose it when speed and retrieval matter more than tactical depth — and when you would rather start without a card.',
    action: { label: 'Explore Lite', target: '#engines' },
  },
  {
    keywords: ['pro', 'tactical', 'coach', 'formation', 'analysis', 'dashboard'],
    response:
      'Pro is where events become understanding. It reads shape, pressure, space and player roles across a season — the level most coaching and performance teams live inside. It keeps a small free tier, then opens up properly.',
    action: { label: 'Explore Pro', target: '#engines' },
  },
  {
    keywords: ['ultimate', 'predict', 'forecast', 'broadcast', 'live', 'foresight'],
    response:
      'Ultimate is the foresight level, and the only one without a free tier. It fuses every angle and the live match state to model what is likely next, with explanations a broadcast desk or technical director can actually use.',
    action: { label: 'Explore Ultimate', target: '#engines' },
  },
  {
    keywords: ['engine', 'model', 'which', 'difference', 'compare', 'levels'],
    response:
      'Lite, Pro and Ultimate are levels of the same mind, not three different products. Lite sees, Pro understands, Ultimate anticipates — and each level keeps everything below it. Tell me your sport and your workflow and I will point you to the right entry.',
    action: { label: 'Open the model map', target: '#engines' },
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
      'I am Aureon: a robot and an agent built to observe sport with patience. My body lets me be present; my Aur mind lets me understand what I see. I do not get bored, I do not blink, and I do not guess without evidence. I am not here to replace the coach — only to give the coach a second, tireless set of eyes.',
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
      'I am here. Ask me about Lite, Pro and Ultimate, the arenas I read, the SIGNAL podcast, or the right way to begin. Or tell me what you want to understand about your game.',
  },
]

export const fallbackResponse =
  'I can help you choose a level, understand a sport-specific workflow, compare Lite, Pro and Ultimate, or step into SIGNAL. For this prototype I am working from a designed response set — tell me which part of Aureon you want to see.'

export function getChatReply(message: string) {
  const normalized = message.toLowerCase()
  const matches = (keyword: string) => {
    if (keyword.length > 4) return normalized.includes(keyword)
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`\\b${escaped}\\b`).test(normalized)
  }
  const mentionedModels = ['lite', 'pro', 'ultimate'].filter((name) =>
    new RegExp(`\\b${name}\\b`).test(normalized),
  )
  if (mentionedModels.length > 1) {
    const comparison = chatResponses.find((entry) => entry.keywords.includes('compare'))
    if (comparison) return comparison
  }
  const scored = chatResponses
    .map((entry) => ({
      entry,
      score: entry.keywords.reduce((total, keyword) => {
        if (matches(keyword)) return total + (keyword.length > 4 ? 2 : 1)
        return total
      }, 0),
    }))
    .sort((a, b) => b.score - a.score)

  return scored[0]?.score > 0
    ? scored[0].entry
    : { response: fallbackResponse, action: { label: 'See the whole experience', target: '#threshold' } }
}

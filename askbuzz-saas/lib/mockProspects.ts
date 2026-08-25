export interface Prospect {
  id: string
  name: string
  role: string
  company: string
  score: number
  confidence: 'High' | 'Medium' | 'Low'
  whyNow: string[]
  recommendedAction: 'Email' | 'LinkedIn' | 'Call' | 'Wait'
  icpFit: number
  personaFit: number
  intent: number
  engagement: number
  signals: string[]
  lastSignal: string
  previousInteraction?: string
  email?: string
  linkedinUrl?: string
  hiringInfo?: string
}

export const mockProspects: Prospect[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    role: 'VP of Sales',
    company: 'CloudTech Solutions',
    score: 94,
    confidence: 'High',
    whyNow: [
      'Company hiring 8 SDRs (posted 3 days ago)',
      'Senior revenue decision maker',
      'Recent $12M Series B funding',
      'Previous CRM interaction 47 days ago',
    ],
    recommendedAction: 'Email',
    icpFit: 91,
    personaFit: 96,
    intent: 88,
    engagement: 75,
    signals: ['CRM', 'Company data', 'Hiring signals', 'Previous interactions'],
    lastSignal: 'August 20',
    previousInteraction: '47 days ago',
    email: 'sarah.mitchell@cloudtech.com',
    hiringInfo: 'Expanding sales team by 8 SDRs',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Director of Revenue Operations',
    company: 'DataStream Inc',
    score: 87,
    confidence: 'High',
    whyNow: [
      'New executive appointment (2 weeks ago)',
      'Role focused on sales efficiency',
      'Company experiencing 40% YoY growth',
      'Active in industry discussions',
    ],
    recommendedAction: 'LinkedIn',
    icpFit: 88,
    personaFit: 91,
    intent: 84,
    engagement: 82,
    signals: ['LinkedIn activity', 'Company data', 'Executive movements'],
    lastSignal: 'August 22',
    previousInteraction: undefined,
    linkedinUrl: 'linkedin.com/in/mchen',
  },
  {
    id: '3',
    name: 'Jennifer Walsh',
    role: 'Head of Sales',
    company: 'Vertex Solutions',
    score: 79,
    confidence: 'Medium',
    whyNow: [
      'Strong ICP match (mid-market SaaS)',
      'Previous CRM interaction 3 months ago',
      'Recent job change to current role',
      'Company in active growth phase',
    ],
    recommendedAction: 'Email',
    icpFit: 85,
    personaFit: 78,
    intent: 72,
    engagement: 68,
    signals: ['CRM', 'Company data', 'Job changes'],
    lastSignal: 'August 18',
    previousInteraction: '92 days ago',
    email: 'j.walsh@vertexsolutions.com',
  },
  {
    id: '4',
    name: 'David Patel',
    role: 'Sales Manager',
    company: 'NexGen Platforms',
    score: 72,
    confidence: 'Medium',
    whyNow: [
      'Good company fit (target segment)',
      'Role involves team scaling',
      'Company raised funding 6 months ago',
      'Limited buying signal evidence',
    ],
    recommendedAction: 'Call',
    icpFit: 82,
    personaFit: 71,
    intent: 55,
    engagement: 60,
    signals: ['Company data', 'Funding data'],
    lastSignal: 'August 10',
    previousInteraction: undefined,
  },
  {
    id: '5',
    name: 'Emily Rodriguez',
    role: 'VP of Business Development',
    company: 'Infinity Growth',
    score: 64,
    confidence: 'Low',
    whyNow: [
      'Excellent company fit and growth trajectory',
      'Right persona and seniority',
      'Limited evidence of immediate buying need',
      'Insufficient signal to justify outreach yet',
    ],
    recommendedAction: 'Wait',
    icpFit: 93,
    personaFit: 88,
    intent: 38,
    engagement: 22,
    signals: ['Company data', 'Industry research'],
    lastSignal: 'August 5',
    previousInteraction: undefined,
  },
]

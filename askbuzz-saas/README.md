# AskBuzz Product Prototype

A focused product prototype demonstrating the core AskBuzz hypothesis: moving from helping users **FIND** prospects to helping them understand **WHO to prioritize**, **WHY NOW**, and **ACT** immediately using Buzz's existing execution capabilities.

## Product Flow

**ASK → FIND → PRIORITIZE → EXPLAIN → ACT**

1. **Ask** - Conversational interface: "Find me 5 B2B SaaS prospects I should prioritize today"
2. **Find** - AskBuzz searches for matching prospects
3. **Prioritize** - Displays 5 realistic prospects ranked by priority score (64-94)
4. **Explain** - Side panel shows scoring breakdown and evidence for each prospect
5. **Act** - Draft personalized outreach or add prospects to a Buzz campaign

## Core Workflow

### Screen 1: AskBuzz Ask Interface
- Minimal conversational input
- 3 example prompts for quick interaction
- Simulated search animation (1-2 seconds)

### Screen 2: Prioritized Prospects
- 5 realistic prospect cards with:
  - Name, Role, Company
  - Priority Score (64-94/100)
  - Confidence level (High/Medium/Low)
  - Why Now (2+ signals)
  - Recommended Action (Email/LinkedIn/Call/Wait)

### Screen 3: Why This Prospect (Side Panel)
- Scoring breakdown (ICP Fit, Persona Fit, Intent, Engagement)
- Evidence-based ranking signals
- Source attribution
- Last signal date
- Confidence explanation

### Screen 4: Draft Outreach (Side Panel)
- Recommended channel (Email/LinkedIn/Call)
- AI-generated personalized message
- Personalization evidence
- Copy/Regenerate/Use actions

### Screen 5: Campaign Execution (Side Panel)
- Ready to execute summary
- Conceptual feedback loop (AskBuzz → Recommendation → Buzz Execution → Outcome → Better Future Recommendations)
- Optional: Use CRM context
- Actions: Review Campaign / Launch in Buzz

## Design Principles

- **Speed** - Total demo under 2 minutes
- **Simplicity** - One focused workflow, no unnecessary features
- **Explainability** - Evidence-based reasoning, not black-box AI
- **Progressive Disclosure** - Details only when requested
- **No Backend** - All mocked data, works offline reliably

## Realistic Prospect Variation

- **Prospect 1**: Score 94 (High) - Strong ICP + decision maker + hiring signal
- **Prospect 2**: Score 87 (High) - Strong ICP + new executive appointment
- **Prospect 3**: Score 79 (Medium) - Good ICP + previous CRM interaction
- **Prospect 4**: Score 72 (Medium) - Good company fit but weak signal
- **Prospect 5**: Score 64 (Low) - Strong potential but insufficient evidence → "Wait"

## Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide Icons** - UI icons
- **Mocked Data** - Deterministic demo

## Project Structure

```
askbuzz-saas/
├── app/
│   ├── components/
│   │   ├── ProspectResults.tsx       # Main results screen
│   │   ├── ProspectCard.tsx          # Prospect card component
│   │   ├── ProspectDetailsPanel.tsx  # Scoring details panel
│   │   ├── OutreachPanel.tsx         # Email drafting panel
│   │   └── CampaignPreview.tsx       # Campaign execution panel
│   ├── page.tsx                      # AskBuzz ask interface
│   ├── layout.tsx                    # Root layout
│   └── globals.css                   # Global styles
├── lib/
│   └── mockProspects.ts              # Mocked prospect data
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── README.md
```

## Installation & Running

```bash
# Install dependencies
npm install --legacy-peer-deps

# Run development server
npm run dev

# Open http://localhost:3000
```

## Key Features

✅ Conversational AI interface (ask-native, not dashboard-native)
✅ Realistic prospect scoring with variation
✅ Evidence-based explanations for each ranking
✅ Explainability at every step (no black box)
✅ Progressive context (CRM optional, not forced)
✅ Personalized outreach drafting
✅ Clear "Wait" recommendation (AI doesn't recommend just because prospect exists)
✅ Campaign execution concept (AskBuzz finds/prioritizes, Buzz executes)
✅ Fully deterministic demo (no external APIs)
✅ Complete under 2 minutes for full workflow

## Interview Talking Points

- AskBuzz moves beyond prospect discovery to strategic prioritization
- Evidence-based rankings with explainability (not arbitrary scores)
- "Wait" recommendations show AI discipline (doesn't spam prospects)
- Seamless Buzz execution integration (no context switch)
- Optional context (CRM) improves quality without forcing setup
- Designed for speed (< 2 min workflow)
- Deterministic for reliable live demos

## Notes

- This is a **focused interview prototype**, not a full product
- Fully self-contained with mocked data
- All interactions work without network/APIs
- Perfect for leadership conversations and investor demos

# AskBuzz - AI Sales Assistant SaaS Prototype

A modern, clickable SaaS prototype for AskBuzz, an AI-powered sales assistant that helps sales teams close deals faster with intelligent lead qualification, real-time insights, and AI-guided conversations.

## Features

- **Smart Conversations** - AI-guided real-time coaching during sales calls
- **Lead Scoring** - Automatic lead qualification and prioritization
- **Sales Analytics** - Real-time performance metrics and insights
- **Conversation Analysis** - Quality scores and improvement suggestions
- **Pipeline Management** - Track leads through different sales stages
- **Performance Insights** - Detailed analytics on sales techniques and win rates

## Tech Stack

- **Next.js 15** - React framework for production
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Beautiful icon library
- **Mocked Data** - No backend required for demo

## Project Structure

```
askbuzz-saas/
├── app/
│   ├── dashboard/
│   │   ├── conversations/page.tsx    # Conversation history and analysis
│   │   ├── leads/page.tsx            # Lead management and scoring
│   │   ├── insights/page.tsx         # Analytics and performance
│   │   ├── settings/page.tsx         # User preferences
│   │   ├── layout.tsx                # Dashboard layout with sidebar
│   │   └── page.tsx                  # Main dashboard
│   ├── login/page.tsx                # Login page
│   ├── signup/page.tsx               # Sign up page
│   ├── page.tsx                      # Landing page
│   ├── layout.tsx                    # Root layout
│   └── globals.css                   # Global styles
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended 20.x)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd askbuzz-saas
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Credentials

For the login page, use any email and password:
- Email: `demo@example.com`
- Password: `demo123`

## Pages

### Landing Page (`/`)
- Product overview
- Feature highlights
- Pricing plans
- Call-to-action buttons

### Login (`/login`)
- User authentication interface
- Link to sign up page

### Sign Up (`/signup`)
- Account creation form
- Company information

### Dashboard (`/dashboard`)
- Key metrics (active conversations, hot leads, win rate, avg deal size)
- Hot leads with confidence scores
- Performance insights and scores
- Real-time AI coaching CTA

### Conversations (`/dashboard/conversations`)
- List of past and active conversations
- Conversation type, duration, and quality scores
- AI-generated insights and suggestions
- Detailed conversation analysis panel

### Leads (`/dashboard/leads`)
- Complete lead pipeline view
- Advanced filtering (all, hot leads, starred)
- Lead scoring and stage tracking
- Deal values and activity tracking
- Search functionality

### Insights (`/dashboard/insights`)
- Performance metrics (call completion, demo conversion, etc.)
- Weekly activity breakdown
- Sales technique scores
- Pipeline stage visualization
- Win rate trend chart
- AI recommendations

### Settings (`/dashboard/settings`)
- Notification preferences
- AI model selection
- Live coaching toggle
- Team management
- Security options

## Design System

### Color Palette
- **Primary Brand**: Purple gradient (`#7209b7` to `#9d4edd`)
- **Background**: Dark slate (`#0f172a` to `#1e293b`)
- **Text**: White and slate grays
- **Accents**: Green (success), Orange (warning), Blue (info)

### Components
- Gradient cards and backgrounds
- Smooth transitions and hover states
- Responsive grid layouts
- Progress bars and charts
- Toggle switches and form elements
- Icons from Lucide React

## Features Demonstrated

1. **Data Visualization**
   - Progress bars for lead confidence and metrics
   - Charts and trend visualizations
   - Performance breakdowns

2. **Interactive Elements**
   - Sidebar navigation with collapse
   - Search and filter functionality
   - Clickable conversation selection
   - Toggle switches for settings

3. **Responsive Design**
   - Mobile-friendly layouts
   - Grid systems with responsive columns
   - Adaptive navigation

4. **UX/UI Best Practices**
   - Clear visual hierarchy
   - Consistent spacing and typography
   - Intuitive navigation patterns
   - Accessible form controls

## Customization

### Colors
Edit `tailwind.config.ts` to customize the brand colors:
```typescript
colors: {
  brand: {
    50: '#f8f7ff',
    // ... adjust hex values
  }
}
```

### Content
All data is mocked in the component files. Update the data arrays at the top of each page component to change the displayed information.

### Icons
Icons are from Lucide React. Browse available icons at [lucide.dev](https://lucide.dev)

## Production Deployment

To build for production:

```bash
npm run build
npm start
```

For deployment platforms like Vercel:
```bash
npm install -g vercel
vercel
```

## Notes

- This is a **clickable prototype** with mocked data
- No backend or database integration
- Perfect for product demos, investor presentations, or UI validation
- All navigation is functional within the prototype
- Can be easily extended with real API integration

## License

This is a demo project created as a product portfolio piece.

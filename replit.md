# PowerLytix Profit Engine

A professional CVP (Cost-Volume-Profit) calculator for small business owners to analyze profitability, calculate break-even points, and get smart recommendations.

## Overview

PowerLytix Profit Engine helps small business owners understand their business profitability through:
- **Real-time CVP calculations** - Contribution margin, break-even point, profit margin, safety margin
- **CAC Calculator** - Customer Acquisition Cost analysis with marketing and sales breakdown
- **Smart recommendations** - AI-powered actionable advice based on business metrics
- **Scenario comparison** - Test up to 3 different strategies side by side
- **Visual charts** - Break-even analysis and profit comparison charts
- **Cloud-based storage** - PostgreSQL database with Drizzle ORM for persistent storage
- **User authentication** - Replit Auth (OpenID Connect) for secure login
- **PDF export** - Generate professional reports with jsPDF
- **Analytics tracking** - Track feature usage for insights
- **Educational tutorial** - Learn CVP concepts with real-world examples
- **Dark/light theme** - Professional appearance with theme toggle

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   │   ├── calculator-form.tsx      # Input form
│   │   │   ├── results-display.tsx      # Metrics display + PDF export
│   │   │   ├── recommendations-panel.tsx # Smart advice
│   │   │   ├── cvp-charts.tsx           # Recharts visuals
│   │   │   ├── scenario-comparison.tsx   # What-if scenarios
│   │   │   ├── saved-scenarios.tsx       # Saved analyses
│   │   │   ├── tutorial-section.tsx      # Educational content
│   │   │   ├── theme-provider.tsx        # Theme context
│   │   │   └── theme-toggle.tsx          # Theme switcher
│   │   ├── hooks/
│   │   │   ├── useAuth.ts                # Authentication hook
│   │   │   └── useAnalytics.ts           # Analytics tracking hook
│   │   ├── lib/
│   │   │   ├── cvp-calculations.ts       # CVP formulas
│   │   │   ├── pdf-export.ts             # PDF report generation
│   │   │   └── queryClient.ts            # React Query setup
│   │   ├── pages/
│   │   │   └── home.tsx                  # Main page
│   │   └── App.tsx                       # App root
├── server/                 # Express backend
│   ├── db.ts               # PostgreSQL database connection
│   ├── routes.ts           # API endpoints
│   ├── storage.ts          # Database storage layer
│   └── replitAuth.ts       # Replit Auth (OpenID Connect)
├── shared/
│   └── schema.ts           # TypeScript types, Zod schemas, Drizzle ORM models
└── design_guidelines.md    # UI/UX design specifications
```

## Key Features

### CVP Calculator
- **Contribution Margin**: Revenue minus variable costs per unit
- **Break-Even Point**: Units needed to cover all costs
- **Profit/Loss**: Current monthly profitability
- **Profit Margin**: Percentage of revenue that is profit
- **Safety Margin**: Buffer above break-even point

### Smart Recommendations
Analyzes metrics and provides actionable advice:
- Price optimization suggestions
- Cost reduction opportunities
- Volume targets for profitability
- Margin improvement strategies

### Scenario Comparison
- Create up to 3 scenarios
- Modify price, costs, volume independently
- Compare profits side by side
- Visual bar chart comparison

## API Endpoints

```
# Authentication
GET  /api/auth/user      # Get current user (returns null if not authenticated)
GET  /api/login          # Initiate Replit Auth login
GET  /api/logout         # Logout user
GET  /api/login/callback # OAuth callback

# Scenarios
GET  /api/scenarios      # List all saved scenarios (filtered by user if authenticated)
GET  /api/scenarios/:id  # Get specific scenario
POST /api/scenarios      # Save new scenario
DELETE /api/scenarios/:id # Delete scenario

# Analytics
POST /api/analytics/track   # Track an analytics event
GET  /api/analytics/summary # Get analytics summary (calculations, exports, saves)
```

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn/ui
- **Charts**: Recharts
- **PDF**: jsPDF
- **State**: React Query (TanStack Query)
- **Backend**: Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Auth**: Replit Auth (OpenID Connect with Passport.js)

## Development

The app runs on port 5000 with `npm run dev`. Hot module replacement is enabled for development.

## Design System

Follows Material Design principles with:
- Professional blue primary color (#3B82F6)
- Color-coded status indicators (green=profit, red=loss, yellow=warning)
- Clean card-based layouts
- Responsive design (mobile-first)
- Dark mode support

## Recent Changes

- **2024-11-30**: Initial deployment with full CVP calculator functionality
  - Implemented real-time calculations
  - Added smart recommendations engine
  - Created scenario comparison feature
  - Built visual charts with Recharts
  - Added save/load with API integration
  - Implemented dark/light theme support
  - Created educational tutorial section

- **2024-11-30**: Enhanced with production features
  - Migrated from in-memory to PostgreSQL database with Drizzle ORM
  - Added Replit Auth (OpenID Connect) for user authentication
  - Implemented PDF export for professional CVP analysis reports
  - Added analytics tracking for feature usage insights
  - User scenarios now persist across sessions and sync with authentication

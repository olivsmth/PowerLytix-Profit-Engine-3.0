# PowerLytix Profit Engine

A professional CVP (Cost-Volume-Profit) calculator for small business owners to analyze profitability, calculate break-even points, and get smart recommendations.

## Overview

PowerLytix Profit Engine helps small business owners understand their business profitability through:
- **Real-time CVP calculations** - Contribution margin, break-even point, profit margin, safety margin
- **Smart recommendations** - AI-powered actionable advice based on business metrics
- **Scenario comparison** - Test up to 3 different strategies side by side
- **Visual charts** - Break-even analysis and profit comparison charts
- **Save/load functionality** - Persist analyses to the server
- **Educational tutorial** - Learn CVP concepts with real-world examples
- **Dark/light theme** - Professional appearance with theme toggle

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   │   ├── calculator-form.tsx      # Input form
│   │   │   ├── results-display.tsx      # Metrics display
│   │   │   ├── recommendations-panel.tsx # Smart advice
│   │   │   ├── cvp-charts.tsx           # Recharts visuals
│   │   │   ├── scenario-comparison.tsx   # What-if scenarios
│   │   │   ├── saved-scenarios.tsx       # Saved analyses
│   │   │   ├── tutorial-section.tsx      # Educational content
│   │   │   ├── theme-provider.tsx        # Theme context
│   │   │   └── theme-toggle.tsx          # Theme switcher
│   │   ├── lib/
│   │   │   ├── cvp-calculations.ts       # CVP formulas
│   │   │   └── queryClient.ts            # React Query setup
│   │   ├── pages/
│   │   │   └── home.tsx                  # Main page
│   │   └── App.tsx                       # App root
├── server/                 # Express backend
│   ├── routes.ts           # API endpoints
│   └── storage.ts          # In-memory storage
├── shared/
│   └── schema.ts           # TypeScript types and Zod schemas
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
GET  /api/scenarios      # List all saved scenarios
GET  /api/scenarios/:id  # Get specific scenario
POST /api/scenarios      # Save new scenario
DELETE /api/scenarios/:id # Delete scenario
```

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn/ui
- **Charts**: Recharts
- **State**: React Query (TanStack Query)
- **Backend**: Express.js
- **Storage**: In-memory (MemStorage)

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

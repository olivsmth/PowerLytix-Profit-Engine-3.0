# PowerLytix Profit Engine - Design Guidelines

## Design Approach
**Design System**: Material Design foundation with professional business SaaS aesthetics
**Reference Inspiration**: Linear (clean UI) + Stripe (trust/credibility) + modern analytics dashboards
**Rationale**: Financial tools require trustworthiness, clarity, and professional credibility. The design must inspire confidence while remaining accessible to non-accountants.

---

## Core Design Principles
1. **Clarity Over Complexity**: Every metric must be instantly understandable
2. **Trust Through Professionalism**: Clean, polished, enterprise-grade appearance
3. **Color-Coded Insights**: Visual cues for quick comprehension (green=profitable, red=loss, yellow=caution)
4. **Progressive Disclosure**: Complex features available but not overwhelming

---

## Typography
- **Primary Font**: Inter (via Google Fonts CDN)
- **Secondary Font**: System UI fallback
- **Hierarchy**:
  - H1: 2.5rem (40px), font-weight 700 - Main titles
  - H2: 2rem (32px), font-weight 600 - Section headers
  - H3: 1.5rem (24px), font-weight 600 - Card titles
  - Body: 1rem (16px), font-weight 400 - Standard text
  - Small: 0.875rem (14px) - Labels, captions
  - Metrics: 2rem (32px), font-weight 700 - Key financial numbers

---

## Layout System
**Spacing Units**: Tailwind scale - primarily use 4, 6, 8, 12, 16, 24 for consistency
- Component padding: p-6 to p-8
- Section spacing: my-8 to my-12
- Card spacing: p-6
- Input fields: p-3

**Container Strategy**:
- Max-width: 1200px (max-w-6xl) for main content
- Full-width: Charts and comparison sections
- Responsive breakpoints: Mobile-first (sm: 640px, md: 768px, lg: 1024px)

---

## Component Library

### Navigation
- **Tab Navigation** (4 tabs): Calculator | Scenarios | Saved | Tutorial
- Horizontal tab bar, active state with bottom border accent
- Fixed position on scroll for quick access
- Clean, minimal design with clear active/inactive states

### Calculator Form
- **Two-column layout** (desktop): Input fields left, results right
- Input fields: White background, subtle border, rounded corners (rounded-md)
- Labels: Above inputs with helpful tooltips (question mark icons)
- Tooltips: Subtle icon triggers, overlay with clear explanations
- Sample/Clear buttons: Secondary style, positioned prominently

### Results Display
- **Card-based layout**: White cards with subtle shadows
- Metric cards: Large numbers, clear labels, color-coded backgrounds (light tints)
- Icon indicators: Green checkmarks (profit), red alerts (loss), yellow warnings (marginal)
- Grid layout: 2-3 columns on desktop, stack on mobile

### Recommendations Panel
- **Priority-based cards**: High-impact recommendations first
- Card design: Light background, left border accent (color-coded priority)
- Icon system: Strategy icons (price tag, cost reduction, volume increase)
- Clear action items with projected impact numbers

### Scenario Comparison
- **Side-by-side cards**: Up to 3 scenarios in row (desktop)
- Interactive cards: Edit in place, delete button
- Visual comparison: Bar chart below cards
- Color distinction: Each scenario has unique accent color

### Charts
- **Chart.js integration**: Line charts for break-even, bar charts for comparison
- Clean axes, minimal grid lines
- Tooltips on hover with detailed data
- Responsive sizing, maintains aspect ratio

### Save/Load Interface
- **Saved scenario cards**: Compact cards with key metrics preview
- Timestamp display, load/delete actions
- Empty state: Helpful illustration and call-to-action
- Grid layout for multiple saved scenarios

### Tutorial Section
- **Accordion-style sections**: Expandable content blocks
- Real-world examples: Coffee shop case study with actual numbers
- Step-by-step instructions with visual aids
- Key terms highlighted and explained inline

---

## Visual Specifications

### Button Styles
- **Primary CTA**: Solid background, white text, subtle shadow, rounded
- **Secondary**: Outlined style with border, transparent background
- **Danger** (delete): Red accent for destructive actions
- **All buttons**: Consistent padding (px-6 py-3), smooth transitions

### Input Fields
- Border: 1px solid, neutral gray
- Focus state: Border color change to accent, subtle glow
- Error state: Red border with error message below
- Success state: Green border with checkmark

### Cards & Containers
- Background: White (#FFFFFF)
- Border: Subtle 1px or none (shadow only)
- Shadow: Subtle elevation (shadow-md for cards, shadow-lg for modals)
- Rounded corners: rounded-lg (8px)

### Status Indicators
- **Profitable**: Green tint background (#E8F5E9), green text (#2E7D32)
- **Loss**: Red tint background (#FFEBEE), red text (#C62828)
- **Marginal**: Yellow tint background (#FFF9C4), amber text (#F57C00)

---

## Responsive Behavior
- **Mobile (< 768px)**: Single column, stacked cards, full-width inputs
- **Tablet (768-1024px)**: 2-column grids, slightly reduced spacing
- **Desktop (> 1024px)**: Full multi-column layouts, optimal spacing

---

## Images
**No hero images** - This is a business tool, not a marketing page
**Icon system only**: Use Heroicons via CDN for:
- Input field tooltips
- Recommendation categories
- Status indicators
- Navigation icons
**Chart graphics**: Generated dynamically via Chart.js

---

## Accessibility
- High contrast ratios for all text (WCAG AA minimum)
- Keyboard navigation for all interactive elements
- ARIA labels on all form inputs
- Focus indicators clearly visible
- Screen reader friendly metric announcements

---

## Animation Philosophy
**Minimal and purposeful only**:
- Smooth transitions on hover states (150ms)
- Tab switching: Fade in/out (200ms)
- Chart rendering: Brief draw animation (500ms)
- NO: Scroll animations, complex transitions, distracting effects

---

## Landing Page (welcome.html)
- **Hero section**: Concise value proposition, primary CTA ("Open Calculator")
- **Features grid**: 3-column layout showcasing 6 key features with icons
- **Quick start**: 3-step process with numbered visual flow
- **Footer**: Documentation links, simple navigation
- **No lengthy content**: Users want to access the tool quickly
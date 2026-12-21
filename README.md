# Delta Lights – Mobile Application

A mobile application that helps off-road, commercial, and restoration customers explore Delta Lights’ automotive lighting products, view builds, and book consultations.

**Mobile App:** [Add your deployed app link here]

## Client Overview

### 1. Services

- Browse DOT-compliant headlights, Horizon LED light bars, auxiliary, industrial, military, and restoration lighting kits.
- View product specs, part numbers, fitment options, ratings, and shopping bag features.

### 2. Project Portfolio

- Explore customer vehicle builds through a visual, filterable gallery.
- View build photographs, vehicle details, categories, and linked lighting products.

### 3. Estimate Requests

- Multi-step consultation booking for fitment checks, light bar setups, fleet quotes, and restorations.
- Submit vehicle year, make, model, preferred date, time, and contact details.
- Receive booking confirmation with a unique reference ID.

### 4. Customer Experience & Support

- One-tap calling, email, inquiry form, authorized dealers, and company information.
- Mobile-friendly design with saved profile and easy navigation.

### 5. Customized AI Operations (Phase 1)

- **Delta AI Assistant (Floating Drawer):** Answers vehicle fitment, part number, Horizon LED light bar, dealer lookup, heritage, and fleet quote estimate queries using the live catalog (`src/data/catalog.ts` & `src/data/brand.ts`). Shows clickable product cards with direct **View** and **+ Bag** actions plus quick prompt chips.
- **AI Operations Hub (`/operations`):** Internal triage dashboard showing incoming consultations, fleet RFQs, and dealer inquiries with KPI summary cards, auto-assigned priority/category/team, AI summaries, clickable suggested SKUs, status filters (`All`, `New`, `Reviewed`, `Replied`), and an editable **AI-Drafted Reply** modal (copy draft or mark as replied).
- **Live Form-to-AI Integration:** New submissions from **Fitment Consultation** (`/consultation`) and **Contact** (`/contact`) are automatically analyzed, prioritized, assigned to a team, and queued in `/operations` with a ready-to-send reply draft.

### 6. Business Benefits

- **More Customer Enquiries:** Makes it easier for drivers and fleets to discover products and request quotes.
- **Builds Customer Trust:** Showcases real vehicle builds and Delta Lights’ Made-in-USA heritage since 1978.
- **Better Project Understanding:** Collects vehicle details, lighting needs, and preferred schedule before the initial call.
- **Streamlined Operations:** Automates lead classification, prioritization, SKU prep, and initial reply drafting for the Chino, CA team.
- **Stronger Brand Presence:** Gives Delta Lights a dedicated digital platform to connect with retail and commercial buyers.

## Quick Demo Guide (AI Phase 1)

1. Tap **Delta AI** (bottom-right) and try *"Fleet quote for 10 work lights"* or *"Jeep Wrangler JL headlights"*.
2. Submit a test booking on **Fitment** (`/consultation`) or **Contact** (`/contact`).
3. Click **View in AI Ops Hub** (or open **Profile → AI Operations Hub**) to view the newly submitted lead auto-triaged at the top with its AI summary, suggested SKUs, and editable reply draft.

## Key Implementation Files

- `src/lib/aiEngine.ts` — Deterministic catalog/fitment search engine and ticket triage/draft generator.
- `src/context/OperationsContext.tsx` — Shared state for AI Operations tickets, statuses, and assistant drawer control.
- `src/components/layout/AIAssistantDrawer.tsx` — Floating Delta AI trigger and slide-over chat drawer.
- `src/pages/OperationsPage.tsx` — Internal AI Operations Hub (`/operations`).
- `src/pages/ConsultationPage.tsx` & `src/pages/ContactPage.tsx` — Connected to auto-triage submissions into `/operations`.
- `src/pages/ProfilePage.tsx` — Links to AI Operations Hub (with live `new` badge) and Delta AI Assistant.

## Development

```bash
npm install
npm run dev       # Start Vite dev server
npm run build     # Type-check and build for production
npm run lint      # Run Oxlint
npm run preview   # Preview production build
```

**Tech Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router v7, Radix UI, Lucide Icons, Oxlint.

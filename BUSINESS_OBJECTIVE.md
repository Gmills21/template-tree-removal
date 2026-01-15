# Business Idea and Technical Objective

## Business Idea
We offer high-performance, conversion-optimized landing pages for local service businesses (e.g., Plumbers, HVAC, Electricians). The unique value proposition is that business owners can control their landing page content (prices, offers, phone numbers, etc.) via a simple Google Sheet—no developer required.

## Technical Objective (Demo Mode)
- **Frontend:** Next.js (App Router), React, Tailwind CSS
- **Hosting:** Vercel
- **Database (Read-Only):** Public Google Sheet published as CSV (no authentication required)
- **Database (Write/Leads):** Mocked for demo (no real email or DB integration yet)

### Data Flow
- **Env Variable:** `NEXT_PUBLIC_SHEET_CSV_URL` contains the Google Sheet CSV link
- **Fetching Logic:** `src/lib/sheetData.ts` fetches and parses the CSV, falling back to hardcoded data if fetch fails
- **Lead Form:** Submits phone number, simulates a 1s delay, and always returns success (mocked)
- **Mobile UX:** Sticky footer and call-to-action buttons use Tailwind for full mobile responsiveness

### Demo Requirements
- Bulletproof error handling (never blank screens)
- No complex authentication or setup for demo
- All lead actions are mocked
- Mobile-first, fast, and reliable

---
This file is a reference for future agents and developers to understand the business and technical goals of this project.

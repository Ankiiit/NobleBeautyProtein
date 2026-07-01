# Noble — Beauty Protein Landing Page

## Problem Statement
Create a premium web landing page for a women's beauty protein brand ("Noble"), Apple/Sephora-luxe. Sections: hero, benefits ribbon, detailed benefits, ingredients, testimonials, FAQ, email signup. Follow attached lavender + cream design reference.

## User Choices
- Brand name: **Noble**
- Email signup destination: **Google Sheets** (via optional Apps Script webhook `GOOGLE_SHEETS_WEBHOOK_URL` env var). Emails also stored in MongoDB.
- Single product / Chocolate flavor
- Stick to attached design sections
- "SHOP NOW" is placeholder — scrolls to email signup

## Architecture
- Backend: FastAPI (`/app/backend/server.py`)
  - `POST /api/subscribe` → validates email, stores in `subscribers` MongoDB collection, forwards to Google Sheets webhook if `GOOGLE_SHEETS_WEBHOOK_URL` is set
  - `GET /api/health` → status + `sheets_configured` flag
  - `GET /api/subscribers/count` → total signups
- Frontend: React (Landing page under `/app/frontend/src/pages/Landing.jsx`)
  - Components: `Nav`, `Hero`, `BenefitsRibbon`, `DetailedBenefits`, `Ingredients`, `Testimonials`, `Faq`, `EmailSignup`, `Footer`
  - Fonts: Cormorant Garamond (display) + Manrope (body)
  - Palette: cream `#F6F1EA`, espresso `#1B1B1B`, lavender `#B79ED6`/`#8F72C0`, champagne gold `#C8A876`

## Implemented (v1)
- Sticky luxe nav, mobile menu
- Hero: dual-color serif headline, 3 stat pills (24g/10g/Low), 2 CTAs (scroll to signup / benefits), imagery
- Benefits ribbon (lavender band, 4 icon items)
- "Nourish. Strengthen. Glow." with icon benefits list + product image
- Ingredients grid on dark espresso background
- 3-column testimonials with star ratings
- FAQ accordion (5 items)
- Email signup — Mongo + optional Sheets forward
- Dark footer

## Google Sheets integration (optional)
To enable Google Sheets forwarding, the user must:
1. Create a Google Sheet with headers: `email | source | created_at`
2. Extensions → Apps Script, paste a `doPost(e)` that appends `JSON.parse(e.postData.contents)` values to the sheet.
3. Deploy → New deployment → Web app → Execute as: Me, Access: Anyone.
4. Add the Web app URL to `/app/backend/.env` as `GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/..."` and restart backend.

## Backlog / P1
- Wire real Stripe checkout for "Shop Now"
- Add ingredient PDP page + subscription pricing
- Email confirmation (Resend / SendGrid)
- CMS for testimonials

## Next Actions
- Provide Apps Script Web App URL if Google Sheets forwarding is desired.

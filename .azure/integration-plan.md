# Integration hand-off — CIPHER-2028

- **Backend:** None. This is a static React/Vite site; no API process, port, or health endpoint.
- **Frontend:** Workspace root (`.`). Install: `npm install`; dev: `npm run dev` (Vite, default port 5173); build: `npm run build`; tests: `npm test`.
- **Content source:** `src/data/conference.ts`, `src/data/proposal-rosters.json`.
- **API seam / mocks:** None. Pages render static proposal-derived data. Do not add a backend, live-data wiring, mock client, or fabricated submission/registration endpoints.
- **Page routes (static GET):** `/`, `/about`, `/call-for-papers`, `/registration`, `/committees`, `/previous-edition`, `/contact`; `/paper-submission` is a static placeholder route with no portal URL.
- **Database / migrations:** None planned; no migration directory or connection variables. Explicitly create **NO seed data**.
- **Shared types:** No shared package; frontend types remain in the frontend.
- **Services:** Static conference frontend — Essential. No Enhancement services.
- **Pending details:** Submission portal, registration/payment portal, and NIT Jalandhar imagery remain clearly labeled as pending confirmation.

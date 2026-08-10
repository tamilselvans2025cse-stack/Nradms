# NRADMS — Frontend (Phase 1)

Natural Resource Utilization & Agriculture Development Management System.
This is the **React frontend**, running against a **mock API layer** that
mirrors the REST endpoints from the full spec (`/api/farmers`, `/api/farms`,
`/api/crops`, `/api/recommendations`, `/api/schemes`, etc). The Spring Boot +
MySQL backend is planned as a follow-up pass — see "Swapping in the real
backend" below.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a production
build in `dist/`.

## Demo accounts

The login screen has one-tap buttons for these, or use them directly:

| Role    | Email               | Password    |
|---------|----------------------|-------------|
| Farmer  | farmer@nradms.dev    | farmer123   |
| Officer | officer@nradms.dev   | officer123  |
| Admin   | admin@nradms.dev     | admin123    |

You can also register a new account with any role from `/register`.

## What's implemented

- Landing page, auth (login/register), role-based routing (Farmer / Officer / Admin)
- Dashboard with animated stat cards + charts (crop distribution, monthly activity, district breakdown)
- Farmer management (full CRUD, search, filter, sort, pagination) — Officer/Admin only
- Farm management (CRUD + interactive Leaflet map with markers/popups, moisture & water indicators)
- Crop catalog (CRUD, search, filter)
- Intelligent crop recommendation form → ranked results with alternatives
- Irrigation monitoring per farm (water level / soil moisture, recommendation)
- Natural resource tracking (water sources, soil health, land utilization, inventory)
- Government schemes (browse, apply with documents, officer approve/reject queue, status tracking)
- Weather dashboard (current conditions + 5-day forecast, per-location)
- Notification bell (navbar) with read/unread state
- Analytics dashboard (crop / water / farmer / resource charts)
- Toasts, modals, confirm dialogs, loading skeletons, empty & error states throughout

## Project structure

```
src/
├── mock/           # seed.js (sample data) + api.js (mock REST layer, localStorage-backed)
├── context/        # AuthContext, ToastContext
├── components/     # ui.jsx (buttons/inputs/cards/modals), DataTable.jsx, Layout.jsx
├── pages/          # Landing, Login, Register, dashboard/, farmers/, farms/, crops/,
│                    # recommendations/, irrigation/, resources/, schemes/, weather/, analytics/
├── App.jsx          # routing
└── main.jsx
```

## Swapping in the real backend

Every function in `src/mock/api.js` mirrors one REST endpoint from the spec
and returns the same shape a Spring Boot controller would. To connect the
real backend later:

1. Replace the body of each function with an `axios` call to the matching
   endpoint (e.g. `getFarmers()` → `GET /api/farmers`), keeping the same
   function signature so no page code needs to change.
2. Move the JWT returned from `POST /api/auth/login` into an axios
   interceptor instead of `AuthContext`'s localStorage session.
3. Delete `src/mock/` once the migration is complete.

Data currently persists in the browser's `localStorage` (key
`nradms_mock_db_v1`) so your changes survive a refresh. Clear it (or call
`resetMockDb()` from `src/mock/api.js`) to restore the seed data.

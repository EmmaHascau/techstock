# TechStock

A lightweight inventory management application tailored for IT & GSM mobile accessory shops.
It allows technicians and store managers to track available parts, accessories, and stock status.

## Data model

| Field | Type | Notes |
| :--- | :--- | :--- |
| product_name | text | required, max 100 chars |
| in_stock | boolean | toggled from the list, default false |
| condition | fixed values | Nou, Refurbished, Service/Piese |
| category | relation | Accesorii, Piese GSM, Periferice IT (from week 10) |
| user | relation | the store manager / technician (from week 11) |

Sample data used across all stages:
1. Incarcator Fast Charge 25W, active, Nou
2. Display OLED Galaxy S21, done, Service/Piese
3. Husa Silicon iPhone 15 Pro, active, Refurbished

## AI usage

| Tool | Used for |
| :--- | :--- |
| Gemini | Assisting with documentation drafting, data logic architecture, immutability implementation, component splitting, props management, state/theme toggling logic, routing setup, and CSS Modules refactoring |
| Claude | Brainstorming aesthetic themes, typography pairings (Fraunces & Figtree), and color token design for CSS |

Details per stage: see the ai-log/ folder.

## How to run
With Docker (the way the project is delivered), from the repository root:

    cp .env.example .env
    docker compose up --build

App: http://localhost:8080 · API: http://localhost:3001. Demo accounts: ana@techstock.local and bogdan@techstock.local, password parola123. `docker compose down` stops everything and keeps the data; `docker compose down -v` also deletes the database, so `database/schema.sql` runs again on the next start.

For development with live reload (`npm run dev`): copy `backend/.env.example` to `backend/.env` with the same `DB_PASSWORD` and a `JWT_SECRET` of at least 32 characters, publish the database port by adding `ports: ["3306:3306"]` to the `db` service, then run `npm run dev` in `backend/` and in `frontend/` (app on http://localhost:5173).

## Stage 2: data logic
Plain JavaScript, no DOM. produse.js holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 3: Vite and React project
The static mockup was migrated to a React + Vite project inside `frontend/`, moving the HTML layout into JSX and rendering the initial product list from `App.jsx` with the same visual design.

## Stage 4: components
The list is rendered from data through two components:
- `ProdusList` receives the whole array and renders one card per item (or an empty state message if the list is empty).
- `ProdusCard` receives a single item through props and displays its details.

## Stage 5: local state and events
- **State & Immutability:** Local state (`useState`) handles the dynamic product list and theme switching. Immutable array methods (`.map()`, `.filter()`) manage stock toggles and product deletions.
- **Theme Switcher:** Light and dark mode support with system preference detection (`prefers-color-scheme`) and manual toggle via a minimalist SVG-animated button in the header.
- **Warm Aesthetic:** Unified brown and cream color palette without harsh accents, coupled with refined circuit trace animations in the header.

## Stage 6: data from a mock API
The inventory list is served by `json-server` from `db.json` and loaded asynchronously on component mount using `useEffect`. The app handles loading, success, and error states gracefully, using an environment variable for the API URL.

**How to run:**
- Terminal 1 (API): `npm run api` (runs on `http://localhost:3001`)
- Terminal 2 (React): `npm run dev` (runs on `http://localhost:5173`)

## Stage 7: form and validation
Controlled form (`ProdusForm`) with local validation, full CRUD operations via `api.js`, `data-testid` attributes, and root configuration in `tw.json`.

## Stage 8: routing and detail page
Multi-page SPA built with `react-router-dom` (`BrowserRouter`, `Routes`, `Layout` with `Outlet`, `NavLink`, `useParams`), dedicated pages (`ProductsPage`, `ProductDetailPage`, `AboutPage`, `NotFoundPage`), shared constants in `constants.js`, single-item fetch in `api.js`, and component/page styles split into `index.css` and CSS Modules (`*.module.css`).

## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST routes for products, server side validation, clear error messages in the `{ error: "..." }` format and CORS. Data is still kept in memory and resets on restart.

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables (`users`, `categories`, `products`) with foreign keys, every query is parameterized, and a LEFT JOIN brings the category name with every product. Products can be edited and deleted from the detail page, with the same form used for adding.

## Stage 11: authentication
Register and login with passwords stored as bcrypt hashes and JWT tokens. `/products` needs a valid token, every product belongs to a user, and the user id always comes from the token, never from the request body. Another user's product answers 404. Demo accounts: ana@techstock.local and bogdan@techstock.local, password parola123.

## Stage 12: Docker Compose
The whole app runs with one command: nginx serves the built frontend, Node runs the API, MariaDB keeps the data. The backend waits until the database is healthy and retries the connection, and nginx sends every unknown address to `index.html`, so refreshing a detail page works.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state, events, and theme switcher
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation

## Verification table

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/README.md) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/README.md) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/ai-log/etapa-01.md) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [mockup/index.html](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/index.html) | open the page |
| S1-R5 | finished card looks different | [mockup/style.css](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/style.css) | look at the card (.done) |
| S1-R6 | 2 columns on desktop, 1 under 700px | [mockup/style.css](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/style.css) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [mockup/style.css](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/style.css) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commits/main) | commit history |
| S2-R1 | JS file linked, logs on page load | [mockup/index.html](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/index.html) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [mockup/produse.js](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/produse.js) | read |
| S2-R3 | list, count, search, add, toggle, delete | [mockup/produse.js](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/produse.js) | console output |
| S2-R4 | add rejects empty name and invalid tag | [mockup/produse.js](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/produse.js) | last console lines |
| S2-R5 | original array unchanged after add | [mockup/produse.js](https://github.com/EmmaHascau/techstock/blob/0f483c8/mockup/produse.js) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/README.md), [ai-log/etapa-02.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commits/main) | commit history |
| S3-R1 | Vite + React project in frontend/ | [package.json](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/package.json) | read |
| S3-R2 | Data moved inside App.jsx | [App.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/App.jsx) | read |
| S3-R3 | Layout moved to App.jsx with JSX syntax | [App.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/App.jsx) | read |
| S3-R4 | UI looks identical to Stage 1 | [App.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/App.jsx) | open page |
| S3-R5 | README updated for React and status checked | [README.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/README.md) | read |
| S3-R6 | AI log for Stage 3 added | [ai-log/etapa-03.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/ai-log/etapa-03.md) | read |
| S3-R7 | Commit pushed | [Commit history](https://github.com/EmmaHascau/techstock/commits/main) | commit history |
| S4-R1 | 2+ components in src/components/ | [frontend/src/components](https://github.com/EmmaHascau/techstock/tree/0f483c8/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [ProdusCard.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/components/ProdusCard.jsx) | read |
| S4-R3 | map + key={id}, no console warnings | [ProdusList.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/components/ProdusList.jsx) | F12, Console |
| S4-R4 | message for empty list | [ProdusList.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/components/ProdusList.jsx) | set array to [] |
| S4-R5 | state changes the card look | [ProdusCard.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/components/ProdusCard.jsx) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/README.md), [ai-log/etapa-04.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commits/main) | commit history |
| S5-R1 | local state and events in React | [App.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/App.jsx) | read |
| S5-R2 | light and dark mode with SVG toggle | [App.jsx](https://github.com/EmmaHascau/techstock/blob/0f483c8/frontend/src/App.jsx) | click theme button |
| S5-R3 | README Stage 5 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/README.md), [ai-log/etapa-05.md](https://github.com/EmmaHascau/techstock/blob/0f483c8/ai-log/etapa-05.md) | read |
| S5-R4 | commit "Stage 5" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commits/main) | commit history |
| S6-R1 | `npm run api` starts, route shows JSON | [package.json](https://github.com/EmmaHascau/techstock/blob/5fc19fe/frontend/package.json), [db.json](https://github.com/EmmaHascau/techstock/blob/5fc19fe/frontend/db.json) | open `localhost:3001/produse` |
| S6-R2 | Data no longer hardcoded in React | [App.jsx](https://github.com/EmmaHascau/techstock/blob/5fc19fe/frontend/src/App.jsx) | read |
| S6-R3 | Loading message while waiting | [App.jsx](https://github.com/EmmaHascau/techstock/blob/5fc19fe/frontend/src/App.jsx) | check `loading` state |
| S6-R4 | Error message when API is down | [App.jsx](https://github.com/EmmaHascau/techstock/blob/5fc19fe/frontend/src/App.jsx) | stop `npm run api`, refresh |
| S6-R5 | Fetch only in `api.js`, URL from env | [api.js](https://github.com/EmmaHascau/techstock/blob/5fc19fe/frontend/src/api.js), [.env.example](https://github.com/EmmaHascau/techstock/blob/5fc19fe/frontend/.env.example) | search for `fetch` |
| S6-R6 | README Stage 6 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/5fc19fe/README.md), [ai-log/etapa-06.md](https://github.com/EmmaHascau/techstock/blob/5fc19fe/ai-log/etapa-06.md) | read |
| S6-R7 | Commit "Stage 6" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commit/5fc19fe) | commit history |
| S7-R1 | Controlled form with local validation & `data-testid` | [ProdusForm.jsx](https://github.com/EmmaHascau/techstock/blob/b2fdf1b/frontend/src/components/ProdusForm.jsx) | submit invalid / valid form |
| S7-R2 | CRUD operations (`POST`, `PATCH`, `DELETE`) in `api.js` | [api.js](https://github.com/EmmaHascau/techstock/blob/b2fdf1b/frontend/src/api.js) | add, toggle, delete item |
| S7-R3 | Root config file `tw.json` present | [tw.json](https://github.com/EmmaHascau/techstock/blob/b2fdf1b/tw.json) | read |
| S7-R4 | README Stage 7 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/b2fdf1b/README.md), [ai-log/etapa-07.md](https://github.com/EmmaHascau/techstock/blob/b2fdf1b/ai-log/etapa-07.md) | read |
| S7-R5 | Commit "Stage 7" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commit/b2fdf1b) | commit history |
| S8-R1 | Router & routes configured (`/`, `/products/:id`, `/about`, `*`) | [main.jsx](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/main.jsx), [App.jsx](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/App.jsx) | navigate across routes |
| S8-R2 | Shared layout with `NavLink` and `Outlet` | [Layout.jsx](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/components/Layout.jsx) | check `nav` & switch pages |
| S8-R3 | Detail page fetches item & handles missing ID | [ProductDetailPage.jsx](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/pages/ProductDetailPage.jsx), [api.js](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/api.js) | open `/products/1` & `/products/999` |
| S8-R4 | About and 404 (`not-found`) pages implemented | [AboutPage.jsx](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/pages/AboutPage.jsx), [NotFoundPage.jsx](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/pages/NotFoundPage.jsx) | open `/about` & `/unknown` |
| S8-R5 | Card title uses `Link` (`item-link`) & constants extracted | [ProductCard.jsx](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/components/ProductCard.jsx), [constants.js](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/constants.js) | click card title link |
| S8-R6 | Styles split into `index.css` and CSS Modules | [index.css](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/index.css), [ProductsPage.module.css](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/frontend/src/pages/ProductsPage.module.css) | inspect styles & build |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/README.md), [ai-log/etapa-08.md](https://github.com/EmmaHascau/techstock/blob/2f736b18476bd46f25dbf02761d470d2a1f58720/ai-log/etapa-08.md) | read |
| S8-R8 | Commit "Stage 8: routing and detail page" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commit/2f736b18476bd46f25dbf02761d470d2a1f58720) | commit history |
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | [backend/package.json](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/backend/package.json#L8-L9), [server.js](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/backend/src/server.js) | run it, open `/health` |
| S9-R2 | All five routes answer with the right codes | [routes/products.js](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/backend/src/routes/products.js#L56-L92) | curl: 200, 201, 200, 200, 204, 404 |
| S9-R3 | Invalid data returns 400 with a clear message | [validation.js](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/backend/src/validation.js#L6-L78) | POST with empty name |
| S9-R4 | React app works with json-server removed | [frontend/package.json](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/frontend/package.json#L6), [api.js](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/frontend/src/api.js#L10) | stop everything but backend |
| S9-R5 | No CORS errors in the browser console | [app.js](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/backend/src/app.js#L7) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/README.md), [ai-log/etapa-09.md](https://github.com/EmmaHascau/techstock/blob/82a711e4d398d842ea58e9f03890a6a8e4bc6adb/ai-log/etapa-09.md) | read |
| S9-R7 | Commit "Stage 9: own backend with Express" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commit/82a711e4d398d842ea58e9f03890a6a8e4bc6adb) | commit history |
| S10-R1 | Three tables with primary and foreign keys | [database/schema.sql](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/database/schema.sql#L13-L42) | read |
| S10-R2 | Data survives server and container restart (volume) | [docker-compose.yml](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/docker-compose.yml#L13-L15) | restart backend and `docker compose down` / `up -d`, refresh |
| S10-R3 | List shows the category name via JOIN | [routes/products.js](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/backend/src/routes/products.js#L9-L15) | open the list |
| S10-R4 | Add, edit, toggle, delete from the UI | [ProductDetailPage.jsx](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/frontend/src/pages/ProductDetailPage.jsx#L65-L80) | try each |
| S10-R5 | No SQL built from client values (all queries use `?`) | [routes/products.js](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/backend/src/routes/products.js#L42-L106) | search for `${` in queries |
| S10-R6 | `.env` not on GitHub, app user is not root | [.gitignore](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/.gitignore#L2), [backend/.env.example](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/backend/.env.example#L5) | repo file list |
| S10-R7 | `compose up` starts the DB, `down -v` resets it | [docker-compose.yml](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/README.md), [ai-log/etapa-10.md](https://github.com/EmmaHascau/techstock/blob/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a/ai-log/etapa-10.md) | read |
| S10-R9 | Commit "Stage 10: MariaDB and full CRUD" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commit/29e2a5cd51d5b9d28c940b67c5d67079f3cead2a) | commit history |
| S11-R1 | Register creates an account; password stored only as a bcrypt hash | [routes/auth.js](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/backend/src/routes/auth.js#L23-L50) | `SELECT parola_hash FROM users` |
| S11-R2 | Wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/backend/src/routes/auth.js#L52-L66) | wrong password, unknown email |
| S11-R3 | Protected route returns 401 without token | [app.js](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/backend/src/app.js#L18), [middleware/auth.js](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/backend/src/middleware/auth.js#L3-L16) | curl without header |
| S11-R4 | Two users see different lists | [routes/products.js](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/backend/src/routes/products.js#L40-L46) | log in as Ana, then Bogdan |
| S11-R5 | Another user's product gives 404 on read, update and delete | [routes/products.js](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/backend/src/routes/products.js#L26-L38) | curl with Ana's token on Bogdan's id |
| S11-R6 | `user_id` comes only from `req.user.id` | [routes/products.js](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/backend/src/routes/products.js) | search for `DEMO_USER_ID`, `req.body.user_id` |
| S11-R7 | Refresh keeps the session, logout closes it | [AuthContext.jsx](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/frontend/src/auth/AuthContext.jsx#L10-L23) | refresh, then Log out |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/README.md), [ai-log/etapa-11.md](https://github.com/EmmaHascau/techstock/blob/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4/ai-log/etapa-11.md) | read |
| S11-R9 | Commit "Stage 11: authentication with JWT" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commit/35b585fcab6c4dc2f1014cf0de2b0476cd7206e4) | commit history |
| S12-R1 | On a clean clone, `docker compose up --build` starts all three services | [docker-compose.yml](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/docker-compose.yml), [backend/Dockerfile](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/backend/Dockerfile), [frontend/Dockerfile](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/frontend/Dockerfile) | clone, `cp .env.example .env`, up |
| S12-R2 | App opens on 8080 and login works | [docker-compose.yml](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/docker-compose.yml#L27) (CORS_ORIGIN), [#L45](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/docker-compose.yml#L45) (VITE_API_URL) | open localhost:8080 |
| S12-R3 | Refresh on a detail page is not a 404 | [frontend/nginx.conf](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/frontend/nginx.conf#L8) (try_files) | refresh `/products/1` |
| S12-R4 | Data survives `compose down` + `up` | [docker-compose.yml](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/docker-compose.yml#L53-L54) (db_data) | down, up, check |
| S12-R5 | `.env.example` in the repo, `.env` not | [.env.example](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/.env.example), [.gitignore](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/.gitignore#L2) | repo file list |
| S12-R6 | `package-lock.json` committed for both projects | [backend/package-lock.json](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/backend/package-lock.json), [frontend/package-lock.json](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/frontend/package-lock.json) | repo file list |
| S12-R7 | README Stage 12 section + AI log | [README.md](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/README.md), [ai-log/etapa-12.md](https://github.com/EmmaHascau/techstock/blob/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d/ai-log/etapa-12.md) | read |
| S12-R8 | Commit "Stage 12: Docker Compose" pushed | [Commit history](https://github.com/EmmaHascau/techstock/commit/f1fb99be9b3eebd5c103ee12e5ef48c6d375329d) | commit history |

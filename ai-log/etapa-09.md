# Stage 9: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/0c0f7ed291b87384 (Express backend for products, server side validation, removing json-server)

## Key requests

### 1. Express backend for TechStock
Asked: How to do Stage 9 step by step, adapted to TechStock: an Express server with all five REST routes and validation on the server.
- Got: `app.js`, `server.js`, a products router with GET, POST, PATCH, DELETE and `validation.js` with a whitelist of fields (name, condition, price, quantity, category, description, in_stock).
Changed or rejected: The first version used the `/produse` route and categories and conditions that do not exist in my app (Laptops, Audio, used, parts). I kept `/products`, because `tw.json` uses `products`, and the same values as `constants.js` (new, refurbished, service; Accessories, Phone Parts), so the form and the server accept the same data. `added_at` is now set by the server.

### 2. Removing json-server and showing server errors
Asked: How to connect the frontend to the new API and remove json-server.
- Got: Only `api.js` changed, to read `body.error` from the response. `db.json`, the `api` script and the `json-server` package were removed, then `npm install` updated `package-lock.json`.
Changed or rejected: The form still sends `in_stock: false` on add, because the automatic check expects a new item to start unchecked and then toggles it.

### 3. Checking the repository before the commit
Asked: Claude to check stages 1-8 against the guides before committing Stage 9.
- Got: The root `.gitignore` ignored every `package.json`, so `backend/package.json` would never reach GitHub. There was also a stray root `package.json` with `react-router-dom`.
Changed or rejected: I removed the root package files and kept only `node_modules/` and `.env` in the root `.gitignore`.

### 4. Questions I asked to understand what changed
- Why a new product with 2 pieces showed as "Unavailable". The form always sends `in_stock: false` on add, and I kept it like this because the automatic check expects a new item to start unchecked and then toggles it.
- What the 4 vulnerabilities after `npm install` mean. They are in packages used by ESLint and the build tools (`cross-spawn`, `minimatch`), not in my code, and `npm audit fix` updates them.
- What the "LF will be replaced by CRLF" warnings mean. Only line endings change between Linux and Windows, not the code.
- Why the stage needs two separate commits, and why the checklist can only be written after the first push (the permalinks need the commit hash).

## What I learned / what did not work
I learned why CORS has to be fixed on the server, why validation in the form is not enough when anyone can send data with curl, and which HTTP code fits each case (201, 204, 400, 404). curl in PowerShell handles quotes differently, so I tested from Git Bash.

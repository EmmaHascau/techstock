# Stage 10: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/0c0f7ed291b87384 (whether to reuse my GSM database from last semester)

## Key requests

### 1. Reusing the GSM database from last semester
Asked: If I can use the database I made last semester for the GSM shop, or if it is easier to make a new one.
- Got: A new `database/schema.sql` written after the guide is safer, because the automatic check starts a clean container, runs the schema and expects exactly users, a category table and one main table, with `ON DELETE CASCADE` and `ON DELETE SET NULL`.
Changed or rejected: I checked the old project too. It connected as `root`, had no category table and no `user_id`, and the data came from a Python script, so I kept only the idea of categories and made a new schema.

### 2. Schema, Docker and the backend on MariaDB
Asked: To write the schema, `docker-compose.yml` and the backend changes for TechStock.
- Got: Three tables with foreign keys, a dedicated `techstock` user, a connection pool in `db.js`, a check of the connection when the server starts, a `/categories` route and all product queries with `?` and a LEFT JOIN for `category_name`.
Changed or rejected: `condition` is a reserved word in SQL, so it is written with backticks. `price` is DECIMAL and comes back as text, so the server turns it into a number, the same way `in_stock` is turned from 0/1 into true/false.

### 3. Edit and delete on the detail page
Asked: How to reuse the add form for editing.
- Got: `ProductForm` now takes initial values and a save function, the categories come from the server, and the detail page has Edit and Delete buttons (`detail-edit`, `detail-delete`).
Changed or rejected: I tested everything in the browser. The first run failed because I had different passwords in the two `.env` files, so I made them the same and reset the database with `docker compose down -v`.

### 4. Questions I asked to understand the setup
- Why I need WSL before Docker Desktop. Docker on Windows runs its containers inside WSL 2.
- Why `Copy-Item .env.example .env` said the file does not exist. PowerShell as Administrator starts in `C:\WINDOWS\system32`, not in the project folder.
- Why there are two `.env` files and which values must match. The root one is read by Docker when it creates the database, `backend/.env` is read by the server when it connects.
- What `health: starting` means. MariaDB was still running `schema.sql`; after about a minute it became `healthy`.
- If I really need to test in the browser when the backend was already tested. The new form and the detail page were not run anywhere yet, and the automatic check uses exactly `detail-edit` and `detail-delete`.
- Where the Edit button is. It is on the detail page of each product, not on the list.

## What I learned / what did not work
I learned how parameterized queries stop SQL injection, why the app should not connect as root, and that `schema.sql` runs only when the Docker volume is empty, so after changing it I need `docker compose down -v`. I also learned that the root `.env` and `backend/.env` must have the same database values, and that PowerShell as Administrator starts in `system32`, so I have to `cd` into the project first.

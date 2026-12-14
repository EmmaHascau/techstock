# Stage 11: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/0c0f7ed291b87384 (what Stage 11 asks for, step by step)

## Key requests

### 1. What Stage 11 asks for
Asked: Gemini what I have to do in Stage 11.
- Got: A step by step list: two demo users with bcrypt hashes in `schema.sql`, `bcryptjs` and `jsonwebtoken`, `JWT_SECRET` in `.env`, the `/auth/register`, `/auth/login` and `/auth/me` routes, the `requireAuth` middleware, `req.user.id` in every query, then the token in `api.js`, `AuthContext`, `ProtectedRoute`, the login and register pages and the `data-testid` attributes the check needs.
Changed or rejected: I used the list as a checklist and adapted it to `products` instead of the guide's `/tasks`.

### 2. Register, login and protected routes on the server
Asked: To add accounts to TechStock following the Stage 11 guide.
- Got: `routes/auth.js` with register, login and `/auth/me`, passwords saved with bcrypt, JWT tokens, and `middleware/auth.js` that checks the `Authorization: Bearer` header. `/products` is protected, `/categories` stays public.
Changed or rejected: I kept the field names `nume`, `email`, `parola` from the guide, because the automatic check uses them. The server refuses to start without a `JWT_SECRET` of at least 32 characters.

### 3. Each product belongs to its owner
Asked: How to make two users see different lists.
- Got: `DEMO_USER_ID` was removed and every query uses `req.user.id`, taken from the token. `schema.sql` now has two demo users, Ana with 4 products and Bogdan with 2, both with the password `parola123` stored as a hash.
Changed or rejected: I tested with curl that a `user_id` sent in the body is ignored, and that Ana gets 404 on read, update and delete for Bogdan's product.

### 4. Login and register pages
Asked: How to keep the user logged in and send visitors to the login page.
- Got: `AuthContext` that keeps the user and checks the saved token with `/auth/me` after a refresh, `ProtectedRoute` that sends visitors to `/login` and remembers the page they wanted, and the login and register pages.
Changed or rejected: I kept my header with the search and the theme button and only added the user name and the Log out button. The search is shown only when someone is logged in.

### 5. Questions I asked to understand the setup
- Why the server stopped with "Cannot connect to the database:" and no message. On Windows a refused connection comes without text; the database was not ready. The server now prints the error code too.
- Why the container showed "19 hours ago". `docker compose down -v` had not run, so the database still had the Stage 10 schema without password hashes, and the demo logins could not work.
- Where `JWT_SECRET` goes and why it must not reach GitHub. It is only in `backend/.env`, which is ignored by git; with the secret, anyone could create valid tokens.

## What I learned / what did not work
I learned that the token is signed, not encrypted, so anyone can read its content but nobody can change it without the secret. The user id must come only from the token, never from the request. bcrypt adds a random salt, so the same password gives different hashes, and login compares the password with the hash instead of decrypting it. The same message for a wrong email and a wrong password stops anyone from finding out which accounts exist. The token is kept in localStorage, which is simple but can be read by any script on the page; real apps prefer httpOnly cookies.

# Stage 12: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/0c0f7ed291b87384 (what Stage 12 asks for, step by step)
- Same Claude conversation as Stages 9-11 (adapting the Stage 12 guide to TechStock and testing the build)

## Key requests

### 1. What Stage 12 asks for
Asked: Gemini what I have to do in Stage 12.
- Got: A step by step list: retry the database connection in `server.js`, a Dockerfile for the backend and a two-step one for the frontend, `nginx.conf` with `try_files`, a `docker-compose.yml` with three services, the new values in `.env.example`, the clean start test, then README, AI log and the two commits.
Changed or rejected: I used the list as a checklist and kept the names of my project (`products`, database `techstock`) instead of the guide's `/tasks` and `taskflow`.

### 2. Dockerfiles for the backend and the frontend
Asked: To package the backend and the frontend in Docker images, following the Stage 12 guide.
- Got: `backend/Dockerfile` with Node 22, only production dependencies and the `node` user instead of root. `frontend/Dockerfile` in two steps: Node builds the files, then nginx serves only the result. `.dockerignore` files keep `node_modules` and `.env` out of the images.
Changed or rejected: Before I started Docker, the frontend build was tested on Linux with `npm ci` and `npm run build`, the same commands as in the Dockerfile, to make sure `package-lock.json` works there.

### 3. One docker-compose.yml for the whole app
Asked: How to start the database, the backend and the frontend together.
- Got: Three services (`db`, `backend`, `frontend`). The backend uses `DB_HOST: db`, waits until the database is healthy and allows the origin `http://localhost:8080`. The frontend is built with `VITE_API_URL=http://localhost:3001`. Secrets are required with `${JWT_SECRET:?...}`.
Changed or rejected: I kept my names (`techstock-db`, `techstock-backend`, `techstock-frontend`, database `techstock`). The values in `.env.example` start the app as they are, because the automatic check copies that file.

### 4. nginx and the backend start
Asked: The other changes from the guide: nginx for the React routes and a backend that waits for the database.
- Got: `nginx.conf` with `try_files $uri $uri/ /index.html`, so every address gets the React app. `server.js` now retries the database connection 10 times, every 3 seconds, before it gives up.

## What I learned / what did not work
I learned the difference between an image (the packed recipe) and a container (a running image). `VITE_API_URL` must be `http://localhost:3001` and not `http://backend:3001`, because the React code runs in the browser, which does not know the service names from the compose network. Vite writes this value into the files at build time, so it is a build argument. nginx needs `try_files` because, unlike the Vite dev server, it looks for a real file called `products/1`. The database port is not published anymore, so only the backend can reach it; for development with `npm run dev` the port has to be added back.

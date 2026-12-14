# Generic Fantasy MMO | COMP229 Group 3

The Express API stores accounts, characters and history in MongoDB. In the shared repository, the React client is in client/. In the separate submission archives, run each application from its own extracted folder.

## Run the API

1. Install Node.js LTS and start MongoDB locally or use an Atlas database.
2. Run `npm ci` beside server.js. Copy .env.example to .env if you have no local settings.
3. Set JWT_SECRET to a private random value. Use the default local MONGODB_URI or replace it with the Atlas connection string. Keep .env private.
4. Run `npm start`. Open http://localhost:3000/ and check http://localhost:3000/api/characters for a JSON list.

## Run the website

In a second terminal open the frontend folder, run `npm ci` and `npm run dev`, then open the Vite URL. Register, sign in, create an active character with a past date and check the directory. Retirement removes it from public view and preserves its history.

## Deployment

Deploy the backend from the repository root with npm ci and npm start. Configure MONGODB_URI, JWT_SECRET, NODE_ENV=production and FRONTEND_URL using the exact HTTPS frontend origin without a trailing slash. Use the host's PORT. The build, preview and lint scripts in the root package target the client in the combined repository only.

## Development credits

Group 3 used the supplied Part 1 project and the React/Vite starter. OpenAI Codex (https://openai.com/codex/) assisted with implementation, integration, documentation and local testing, including the account and character pages, API integration and release changes. Dependency names and versions are recorded in the package files.

## Render links
Live backend: https://group3-genericfantasy-api.onrender.com/ <br>
Live frontend: https://group3-genericfantasy.onrender.com/

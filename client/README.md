# Generic Fantasy MMO

COMP229 · Group 3 · Part 2

A character manager built with React, Node.js, Express and MongoDB. Visitors can browse active characters. Signed-in users can manage their profiles, create, edit and retire their own characters, and view character history.

## Run locally

Install Node.js with npm and start MongoDB locally, or use MongoDB Atlas. Open two terminals in the project root.

### 1. Backend

Run `npm ci`. If you don't have a root `.env` file, copy `.env.example` to `.env`.

Set `JWT_SECRET` to a private random value. If you use Atlas, set `MONGODB_URI` to your connection string. Keep `.env` out of Git.

Run `npm start` and check [the API](http://localhost:3000/). Leave this terminal running.

### 2. Frontend

In the second terminal, run

```sh
cd client
npm ci
npm run dev
```

Open [the app](http://localhost:5173/) or use the address Vite prints. If the API runs elsewhere, set `VITE_API_URL` in `client/.env` and restart Vite.

## Quick test

Register and sign in. Create an active character with a past activation date and check the directory. Retire it under **My Characters**. It should disappear from the directory but remain in your dashboard with its history.
# Generic Fantasy MMO · React client

Start the backend separately using its README. From the client directory or extracted frontend root run npm ci using a current Node LTS release. Copy .env.example to .env and set VITE_API_URL to the API origin without /api. The default is http://localhost:3000. Restart npm run dev after environment changes. Open the URL printed by Vite. The API must run separately.

Use npm run lint, npm run build and npm run preview for production checks. For Netlify set base client, build npm run build and publish dist relative to that base. Set VITE_API_URL to the live HTTPS API origin before building. Give the frontend origin to the backend maintainer for FRONTEND_URL. Verify dist/_redirects and refresh a nested route directly.

## Acceptance checks

1. Open /characters anonymously. Only active characters with a past or current activation should appear. Open /characters/:id. History should be hidden.
2. Register at /signup and log in at /signin. Edit /profile with a blank new password. Check that duplicate details give an error and your original credentials still work after a rejected change.
3. Use /characters/new and /my-characters to check drafts, scheduled and active records. Edit /characters/:id/edit. Refresh /characters/:id/history and check the latest actor, timestamp and fields. Retire the character and confirm it stays private with one retirement entry.
4. A second account can read history but cannot edit the first user's character or profile. Sign out and confirm private URLs redirect to /signin.
5. Repeat on desktop and phone widths against the live service. Check the browser console, real HTTPS requests and CORS preflights. Verify both source archives in clean folders and record the two repository and two deployment links.

## Development credits

Group 3 used the supplied Part 1 project and the React/Vite starter. OpenAI Codex (https://openai.com/codex/) assisted with implementation, integration, documentation and local testing, including the account and character pages, API integration and release changes. Dependency names and versions are recorded in the package files.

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

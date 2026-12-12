# Generic Fantasy MMO · API

Use a current Node LTS release and npm. Run npm ci from the backend root. Copy .env.example to .env if you do not already have one. Set MONGODB_URI for a running local MongoDB or Atlas database and JWT_SECRET to a private random value. Generate a key locally with node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))". Keep .env out of Git.

Run npm start or npm run dev. Check http://localhost:3000/ and GET /api/characters. An empty public list is valid. Start the client separately using client/README.md in the shared repository.

For Render use the root, npm ci and npm start. Set NODE_ENV=production, MONGODB_URI, JWT_SECRET and FRONTEND_URL to the appropriate values. FRONTEND_URL must be the deployed frontend origin without a trailing slash. Let the host set PORT and allow database access from the API host.

POST /api/users registers a user. POST /auth/signin returns a token and the user's _id, name and email. Protected endpoints require Authorization with Bearer followed by the token. GET /auth/signout clears the cookie. The client removes the tab session. Issued tokens remain valid for up to one hour.

The public directory and public detail expose only active characters whose activation date has arrived. Owners manage their characters privately. Any signed-in account may read history.

## Release check

Package backend source separately with server/, config/, server.js, package files, .env.example and this README. Preserve relative paths. Package client/ contents separately. Exclude .env, node_modules, .git, .history, dist and caches from both. Test fresh extractions before submitting. Supply frontend and backend GitHub links and both live URLs alongside the two source ZIPs.

# MMORPG Character Manager

COMP229 Web Application Development · Group 3 · Part 1

An Express and MongoDB backend for creating and managing MMORPG character profiles. The starter React client is included for the later release. Part 1 runs entirely from the project root.

## Run locally

1. Install a current Node.js LTS release with npm and start MongoDB locally, or create a MongoDB database user and allow the API host to connect to your hosted database.
2. In the extracted project directory, run `npm ci`.
3. Copy `.env.example` to `.env`. The sample URI uses local MongoDB. Set `MONGODB_URI` to your database URI if different. Set `JWT_SECRET` to a private random value. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. The local port defaults to 3000.
4. Run `npm start`, or `npm run dev` for automatic restart during development.
5. Open http://localhost:3000/api/characters. On an empty database the response is an empty JSON array.

For cloud hosting, use the project root, the build/install command `npm ci` and the start command `npm start`. Set `MONGODB_URI`, `JWT_SECRET` and `NODE_ENV=production` in the host's environment. Allow the platform to set PORT. Check the public list and confirm anonymous history requests return 401 before recording the live URL.

The original archive included an embedded database credential. Rotate it at the database provider and update any existing deployment secrets. This release contains no connection password or fixed JWT key.

## API and demonstration

Import `submission/Part1.postman_collection.json` into Postman. Select the collection and run its requests in order. The collection defaults to localhost. For a deployed test instance, set the collection variable `baseUrl` to its HTTPS origin. Each run creates two disposable accounts and one character, and leaves the retired character available for inspection. Use a test database. Tokens and IDs are captured during the run.

| Method | Route | Access |
| --- | --- | --- |
| GET | / | Welcome |
| POST | /api/users | Register |
| POST | /auth/signin | Sign in and receive a Bearer token |
| GET | /auth/signout | Clear session cookie |
| GET, PUT | /api/users/:userId | Own profile |
| POST | /api/characters | Create an owned character |
| GET | /api/characters | Public directory |
| GET | /api/characters/public/:characterId | Public detail |
| GET | /api/characters/mine | All owned characters |
| GET, PUT | /api/characters/:characterId | Read or edit own character |
| PATCH | /api/characters/:characterId/retire | Retire own character |
| GET | /api/characters/:characterId/history | Any signed-in user |

Use JSON bodies and an Authorization header containing `Bearer <token>` on protected endpoints. Sign-out clears the cookie. Issued Bearer tokens expire after one hour.

## Release changes

Account setup, authentication, profile handling, character creation and its audit entry were already present. This release adds owner-only management, anonymous browsing and authenticated history. Retirement fulfills the assignment's disable operation and retains the document. Visibility requires active status and an activation date at or before the request time. History records actual changes with the authenticated user's stored name. Repeating an identical edit or retirement adds no entry. Concurrent writes to a stale version return 409 and can be retried after reloading the character.

Created files:

- `server/controllers/character-manage.controller.js`, `character-public.controller.js` and `history.controller.js` in the same directory.
- `server/routes/character-manage.routes.js` and `character-public.routes.js` in the same directory.
- `.env.example`, `README.md`, `submission/Part1.postman_collection.json`, `submission/Task Board.md` and `submission/Product Backlog.pdf`.

Modified files:

- `server/express.js` mounts the new routers and handles validation and concurrent edit errors.
- `server/models/character.model.js` checks document versions when saving.
- `config/config.js` loads environment settings and requires a JWT secret.
- `server.js` starts listening after MongoDB connects and keeps credentials out of connection errors.
- `package.json` runs the backend in development and directs client commands to the client package.

## Verification and outstanding submission items

A fresh backend dependency install succeeded. The collection's 42 requests and assertions were exercised over HTTP against local MongoDB 8.0.12. Checks cover every route, two accounts, public projection, malformed IDs, invalid edits, scheduled and draft visibility, repeat retirement and audit order. The React UI belongs to a later release.

The editable Task Board uses Obsidian Kanban Markdown and is also readable in any text editor. The PDF is its submission snapshot. Member labels indicate assignment responsibility. The board records the state supported by the supplied files, without attributing commits to absent developers.

Repository remote from the supplied archive (access and member contributions unverified): https://github.com/rblick/ProjectPart1_GenericFantasyMMO

Still needed for submission: signed contract PDF, logo PDF, two-slide deck with student details and current photos, verified individual commits, cloud deployment and live checks, team-narrated demo video and streaming link, and Luminate upload. No live API or demo URL was supplied. Team members should verify their IDs and include them wherever their course requires developer identification.

# Generic Fantasy MMO · React client

From the client directory run npm ci using a current Node LTS release. Copy .env.example to .env and set VITE_API_URL to the API origin without /api. The default is http://localhost:3000. Restart npm run dev after environment changes. Open the URL printed by Vite. The API must run separately.

Use npm run lint, npm run build and npm run preview for production checks. For Netlify set base client, build npm run build and publish dist relative to that base. Set VITE_API_URL to the live HTTPS API origin before building. Give the frontend origin to the backend maintainer for FRONTEND_URL. Verify dist/_redirects and refresh a nested route directly.

## Acceptance checks

1. Open /characters anonymously. Only active characters with a past or current activation should appear. Open /characters/:id. History should be hidden.
2. Register at /signup and log in at /signin. Edit /profile with a blank new password. Check that duplicate details give an error and your original credentials still work after a rejected change.
3. Use /characters/new and /my-characters to check drafts, scheduled and active records. Edit /characters/:id/edit. Refresh /characters/:id/history and check the latest actor, timestamp and fields. Retire the character and confirm it stays private with one retirement entry.
4. A second account can read history but cannot edit the first user's character or profile. Sign out and confirm private URLs redirect to /signin.
5. Repeat on desktop and phone widths against the live service. Check the browser console, real HTTPS requests and CORS preflights. Verify both source archives in clean folders and record the two repository and two deployment links.

# Nexora

Nexora is a frontend-only React/webpack demonstration of a technology-opportunities platform.

## Run locally

Requirements: Node.js 22.5 or newer and npm.

```sh
npm install
npm start
```

The app runs at `http://127.0.0.1:5173`.

## Demo behavior

- Opportunity listings, organisations, and user records come from local mock data.
- Sign-in and registration are simulated; any valid form values start a demo session.
- Account sessions, saved opportunities, profile edits, and submissions are held in memory and reset when the page is refreshed.
- Password recovery and browser push notifications are unavailable without a backend.
- Application links on opportunity listings lead to external demonstration URLs.

This project does not include a server, database, real authentication, or persistent user data.

## Checks

```sh
npm test
npm run build
npm run lint
```

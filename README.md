# Task Manager

A simple task manager frontend and backend starter project.

## What is included

- `index.html` - task entry form UI
- `style.css` - page styling with orange-themed dark mode
- `app.js` - UI submit handling and theme toggle
- `server.js` - local Node.js backend with dummy task storage
- `package.json` - project dependencies and start script
- `package-lock.json` - locked dependency versions
- `schema.sql` - example SQL schema for a task table
- `.gitignore` - ignored files and folders for Git

## Setup

1. Open a terminal in the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open `index.html` in a browser or use a local server to view the app.

## Notes

- This project currently uses a local in-memory backend, not a real MySQL connection.
- Do not commit `node_modules/`.
- If you want to simulate a database, keep `server.js` and the frontend files in the repository.

## GitHub / Repo guidance

Files to push:
- `index.html`
- `style.css`
- `app.js`
- `server.js`
- `package.json`
- `package-lock.json`
- `schema.sql`
- `.gitignore`
- `README.md`

Files to ignore:
- `node_modules/`
- `.env`
- `npm-debug.log*`
- `yarn-debug.log*`
- `yarn-error.log*`
- `.DS_Store`

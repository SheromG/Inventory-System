# Imbentaryo ni Sherom

An inventory app for any kind of item. Track stock, sales and expenses, and see the income they add up to.

Live site: https://imbentaryonisherom.vercel.app/

Built with Next.js, TypeScript, Tailwind CSS, daisyUI and Zustand. Hosted on Vercel.

## Getting started

You need Node 22.

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app on your computer |
| `npm run build` | Checks the types and builds the app |
| `npm start` | Runs the last build |
| `npm test` | Tests the stock and income math |
| `npm run lint` | Checks the code with ESLint |

## Where the data is saved

Items, sales and expenses stay in the browser's local storage. Unfinished forms and the search text survive a refresh, but not closing the tab. Nothing is sent to a server, so data does not move between devices, and clearing the browser data deletes it.

## Deployment

Vercel builds the app on every push to `main`. It needs no environment variables.

The original 2024 version, a project for System Integration and Architecture 2, is on the `old-design` branch.

# Python Playground

PyKwarc is a Polish introductory Python and algorithms course with 162 lessons. The React and TypeScript course uses Vite and follows the HTML Academy project layout.

## Development

Use Node.js 24. Run these commands from `python/`.

```sh
npm ci
npm run dev
npm run typecheck
npm test
npx playwright install --with-deps chromium
npm run test:e2e
```

The browser suite builds the course and serves `dist/index.html`. Every graded exercise has a Playwright test that enters its sample solution in Monaco, executes it with Pyodide, and verifies completion. The Firebase tests replace the CDN SDK with a mock. Internet access is required for the browser dependencies. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use a local Chromium installation.

## Course content and progress

Each module in `src/lessons/` defines one lesson, including the theory, starter code, sample solution, hints, and expected output or files. `src/course.ts` defines the course order. Keep existing lesson identifiers stable. The main exercise is graded. The prediction and optional challenge are for self-checking.

The editor runs Pyodide in a Web Worker and exposes execution history, variable inspection, a console, and virtual files. Drafts and notes stay in browser storage. Signed-in completions use the existing Firebase course document at `users/{uid}/courses/python`. The account menu can import completions from the current browser.

## Firebase configuration

`.env` lists the public defaults for the existing Firebase project. Use
`.env.local` or process environment variables to override the `VITE_FIREBASE_*`
and `VITE_GOOGLE_*` settings. Vite embeds these values in the build. Keep
service account credentials and other secrets out of all `VITE_*` variables.

Google Identity Services runs on `VITE_GOOGLE_SIGN_IN_ORIGIN`. If deploying
to a different origin, configure it in Firebase Authentication and Google Cloud
before rebuilding.

## Build and deployment

`npm run build` emits a single `dist/index.html` containing the course, styles, and worker source. React, React DOM, Monaco, Pyodide, Prism, and Firebase use versioned CDN URLs. Preview the result with `npm run preview`. Add `?editor=1` for the standalone playground.

The **Verify and deploy courses** workflow publishes the repository home page, HTML Academy, and Python Playground together. The repository's GitHub Pages source must be GitHub Actions. Pushes to `refaktor` build that revision. Pushes to `main` and manual dispatch deploy the courses from `refactor`.

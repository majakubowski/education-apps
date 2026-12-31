# HTML Academy

Use Node.js 24 and run the following commands from the `html` directory:

```sh
npm ci
npm run dev
```

## Build and publish

`npm run build` generates a single `dist/index.html` file with the application
code and styles embedded. React, React DOM, Monaco, Emmet, and Prism load from
jsDelivr at runtime and require an internet connection.

Open the generated file in a browser or copy it to the directory served by
GitHub Pages. To preserve the link from the Education Apps home page, publish
the generated file as `html/index.html` within the site.

The **Verify and deploy courses** workflow builds the pushed revision on `main`. Manual dispatch builds the current `main`. It publishes the home page and both courses together
as one GitHub Pages artifact after all checks pass.

## IntelliSense and Emmet

Monaco provides language-aware HTML tags and attributes, CSS properties and
values, and JavaScript completions (including DOM APIs), hover documentation
and JavaScript parameter hints. Suggestions open while typing or with
Ctrl+Space. Enter or Tab accepts a visible suggestion; Escape closes the list.
In HTML and CSS, Tab expands Emmet abbreviations when the suggestion list is
closed, or inserts indentation if no abbreviation matches. The built-in
course validation and grading remain independent of Monaco.

## Tests and TypeScript

- `npm run typecheck` checks TypeScript without generating files.
- `npm test` runs Vitest tests for the course registry, grading rules, and
  progress import.
- `npx playwright install chromium` installs the browser for `npm run test:e2e`.
  Playwright submits the provided solution for every exercise and checks
  that the app marks it as completed. These tests use the local Vite server
  and the built-in editor so grading can be tested without the CDN.

GitHub Actions checks types and runs both test suites before building the HTML.

## Editing lessons

Each lesson has its own file in `src/lessons/<chapter>/`. For example,
`src/lessons/szkielet-strony/01-pierwszy-dokument-html.ts` contains the theory
(`theory`), instructions (`goal`), starter code, solution, hints, and grading
rules (`checks`). Shared rules and examples live in `src/lessons/checks.ts`
and `src/lessons/examples.ts`.

To add a lesson, give it the next available `id`, set `chapter` to the
section's index in `chapters`, and add its import and entry at the end of
`lessons` in `src/course.ts`. The menu groups lessons by chapter. Keep the IDs
of existing lessons stable because saved progress and drafts refer to them.

For an independent exercise without a model solution, set `hasSolution: false`
and leave the answer fields empty. The solution button is hidden, but the normal
editor and grading checks remain available. Use `wireframe` for an optional
HTML/SVG diagram in the theory view.

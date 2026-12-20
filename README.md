# Richard Orekoya Portfolio

A TypeScript portfolio built with the Next.js App Router, React, Tailwind CSS,
Framer Motion, and Lucide React. Tailwind provides the utility layer; the
editorial layouts and visual details are implemented in the global stylesheet.
The home page switches between six full-viewport sections, synchronizes the
selected section with the URL hash, and supports browser back/forward navigation.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Netlify

The repository includes the Next.js Netlify adapter configuration in
`netlify.toml`, including Next.js's `.next` publish directory. This overrides
an outdated `dist` publish setting in the Netlify UI. A connected Netlify site
may still deploy when changes are pushed, according to that site's settings.

## Portfolio content notes

- Professional roles, dates, education, and certifications are maintained in
  `src/data/`.
- Older conflicting experience records are preserved in
  `src/data/experience.ts` as unpublished items requiring review.
- The repository's former `public/resume.pdf` was a sample document. It has
  been moved to `src/private-documents/resume-sample.pdf` and is not published
  as a CV.
- Project descriptions and stacks are based on the repositories linked from the
  project data. The DuelFlix source is plain HTML, CSS, and JavaScript with
  Axios/OMDb API usage; its older React/Node/MongoDB description was not carried
  forward because the inspected repository does not support it.
- The listed DataCamp Associate Data Engineer track is marked in progress.

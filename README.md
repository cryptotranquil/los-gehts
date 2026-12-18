# Los Geht's — German learning app

A responsive German-learning web app prototype built with React, TypeScript, Vite, and Tailwind CSS. Includes a course dashboard, A1–B2 sample course map, interactive exercises, vocabulary review, exam-format summaries and an A1 listening preview, Life in Germany checklist, and salary calculator.

## Run locally

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Notes

- Learner progress is currently stored in browser local storage; authentication and Supabase sync are not connected yet.
- Exam practice contains a short A1 listening preview using browser speech synthesis; it is not a full mock-exam library.
- The app includes a starter vocabulary sample imported from the Ankommo Drive export; it is not a complete import of the Drive folder.
- The Vite dev server allows hosts for Arena preview; remove or tighten `server.allowedHosts` for a production environment as appropriate.

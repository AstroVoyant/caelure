# Project Architecture

- Keep shared Maison Motion and reduced-motion rules in `src/styles.css` so page transitions remain consistent and accessible.
- Use TanStack Start file-based routes under `src/routes/`; let the router generate `src/routeTree.gen.ts` from those files.
- Keep the native Expo app under `expo/` and use Expo Router for its screens; it shares member accounts and data with the TanStack web app.

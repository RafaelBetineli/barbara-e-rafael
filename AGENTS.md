## Wedding site
- Use Ubuntu in WSL for development, dependency management, Git and Cloudflare commands. Keep the Bun lockfile and run project scripts with npm.
- Use the local D1 database for development. Keep staging and production separate in wrangler.jsonc. Never commit secrets or edit generated types and route trees manually.
- Add new SQL migrations in migrations/ instead of modifying applied migrations.
- Content lives in src/data/*; sections with empty data are hidden in src/routes/index.tsx (Padrinhos shows an "em andamento" card instead). Why: never show invented couple info.
- src/lib/backend.ts is a stub until the RSVP and message endpoints are connected.

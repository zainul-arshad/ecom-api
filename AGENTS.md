# Repository Guidelines

## Project Structure & Module Organization
- `server.js` boots the API and reads config from `src/config/env.js`.
- `src/app.js` defines global middleware and mounts versioned routes under `/api`.
- `src/routes/` contains route aggregators (`index.js`, `v1.js`).
- `src/modules/` groups feature code by domain (`user`, `auth`) with files such as `*.routes.js`, `*.controller.js`, and `*.service.js`.
- `src/config/db.js` exports the shared Prisma client.
- `prisma/schema.prisma` defines models; generated client output is configured under `src/generated/prisma`.
- `tests/` exists for automated tests (currently minimal/empty).

## Build, Test, and Development Commands
- `npm install`: install dependencies.
- `npm run dev`: run local development server with `nodemon`.
- `npm start`: run production-style server with Node.
- `npx prisma generate`: regenerate Prisma client after schema changes.
- `npx prisma migrate dev --name <migration_name>`: create/apply local DB migrations.

Example workflow: `npm run dev` for API changes, then run Prisma commands when editing `prisma/schema.prisma`.

## Coding Style & Naming Conventions
- Use CommonJS modules (`require`, `module.exports`).
- Use 2-space indentation, single quotes, and semicolons (match existing files).
- Keep module layout consistent: `feature.routes.js`, `feature.controller.js`, `feature.service.js`.
- Prefer concise controllers and move business/data logic into services.
- Route paths should be lowercase and resource-oriented (for example, `/api/v1/user/:id`).

## Testing Guidelines
- Add tests under `tests/` as the project grows.
- Name tests by behavior and target, e.g. `user.getById.test.js`.
- Prioritize route and service coverage for new features and bug fixes.
- If no test runner is configured yet, include manual verification steps in PR notes.

## Commit & Pull Request Guidelines
- Follow the commit style in history: `type: short description` (e.g., `chore: add .gitignore`, `feat: add user profile endpoint`).
- Keep commits focused and atomic.
- PRs should include:
  - clear summary of what changed and why,
  - linked issue/task ID when available,
  - API examples (request/response) for endpoint changes,
  - migration notes if Prisma schema/database changed.

## Security & Configuration Tips
- Keep secrets in `.env` (never commit credentials).
- Ensure `DATABASE_URL` is set before running Prisma migrations or server startup.
- Validate and sanitize request input before writing to the database.

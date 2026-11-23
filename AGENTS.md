# Repository Guidelines

## Project Structure & Module Organization

This is a Vite React TypeScript client. Application code lives in `src/`: route-level screens are under `src/pages`, shared UI under `src/components`, Redux Toolkit Query endpoints under `src/redux`, and reusable utilities under `src/lib`. Keep feature changes close to their existing page or feature module and reuse established API hooks and components before creating parallel implementations.

## Build and Development Commands

- `npm run dev` starts the Vite development server.
- `npm run build` runs the TypeScript project build and creates the production bundle.
- `npm run lint` runs ESLint across the repository.
- `npm run preview` serves the production build locally.

## Coding Style

Use TypeScript and existing React/Tailwind conventions. Follow nearby components for naming, spacing, colors, dark mode, and responsive behavior. Preserve unrelated working-tree changes. Use `apply_patch` for manual edits and prefer `rg` when searching.

## Token-Efficient Agent Workflow

Default to the smallest direct workflow that can safely complete the request:

- Inspect only files directly related to the task; avoid broad repository scans.
- Implement directly without sub-agents unless the user explicitly requests delegation.
- Do not use browser automation, screenshots, external research, design-evaluation loops, or multiple variants unless required by the user or essential to verify the requested outcome.
- Reuse existing project patterns and dependencies instead of researching alternatives.
- Run one proportionate verification command, normally `npm run build`; add lint or browser checks only when the change specifically warrants them.
- Keep progress updates and final responses concise.
- Before starting any unusually expensive workflow, explain why and ask the user for approval.
- Stop when the requested outcome is working; do not expand the scope into optional polish.

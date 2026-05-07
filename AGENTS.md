# AGENTS.md

## Project

Himalayaz is a Next.js App Router website using TypeScript, ESLint, Tailwind CSS v4, and reusable React components.

## Commands

- `npm run dev` starts the local development server.
- `npm run build` creates the production build.
- `npm run lint` runs ESLint across the project.

## Structure

- `src/app` contains App Router entry points and global styles.
- `src/components/ui` contains reusable primitives.
- `src/components/layout` contains site-wide layout pieces.
- `src/components/sections` contains page sections.
- `src/lib` contains shared content and utilities.
- `public/images` contains project-bound visual assets.

## Design System

- Prefer tokens from `src/app/globals.css` before adding new colors, shadows, spacing, or radii.
- Keep the visual language restrained: architectural dark hero, light content surfaces, subtle shadows, and sparse blue accents.
- Use reusable UI components before adding one-off markup.
- Keep Tailwind utility strings readable and colocated with the component they style.

## Code Style

- Use strict TypeScript and clear prop types.
- Keep components small, focused, and composition-friendly.
- Avoid unrelated refactors when making feature changes.
- Run `npm run lint` and `npm run build` before handing off meaningful code changes.

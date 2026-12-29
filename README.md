# Harmon

> [!WARNING]
> This application is a pile of utilitaristic vibe-coded slop. It was built for personal use and open-sourced for convenience.

A personal, front-end-only music-theory workspace.

## Stack

React, TypeScript, Vite+, React Router (Declarative mode with HashRouter), Tailwind CSS, shadcn/ui (Base UI), and Tonal. Oxlint/Oxfmt handle linting/formatting; Vitest and React Testing Library handle unit/component tests.

## Development

Follow [AGENTS.md](./AGENTS.md) for project conventions, including UI styling and component reuse.

Use Node.js 24 LTS and pnpm 12.31.0 (or the Vite+ CLI).

```sh
pnpm install
pnpm dev
```

| Command          | Purpose                              |
| ---------------- | ------------------------------------ |
| `pnpm check`     | Formatting, linting, and type checks |
| `pnpm format`    | Format files                         |
| `pnpm typecheck` | TypeScript project checks            |
| `pnpm test`      | Watch unit/component tests           |
| `pnpm test:run`  | Run tests once                       |
| `pnpm build`     | Type-check and build into `dist/`    |
| `pnpm preview`   | Preview the production build         |

The configured base path is `/harmon/`; open the URL printed by the dev server.

The homepage links to the chord finder at `/harmon/#/chord-finder`. The shared navbar has
direct tool links on desktop and a navigation sheet on mobile. Both menus and the home
tool list use `src/app/tool-links.ts`; register new tools there and add their routes in
`src/app/routes.tsx`.

## Storybook (local only)

Run `pnpm storybook` and open http://localhost:6006 to explore **Music / Piano Keyboard**.
Stories cover scales, chords, exact voicings, sharps/flats, multiple octaves, and dark mode.
The keyboard has no visible note labels; a subtle line extends above the left edge of every C key.

Storybook is development-only: it is not imported by the app, has no build/deploy script,
and is never included in the GitHub Pages workflow or its `dist/` artifact. Any manually
built `storybook-static/` directory is ignored by Git. Telemetry is disabled.

`PianoKeyboard` lives in `src/components/piano-keyboard/piano-keyboard.tsx`. Use `octaves` and `startOctave`
to choose the range, and `highlightedNotes` for either repeating pitch classes (`["C", "E", "G"]`)
or exact notes (`["C3", "G3", "E4"]`). Both sharps and flats are accepted. Invalid note names
and notes outside the displayed range are ignored. Narrow viewports scroll horizontally.

## Organization

- `src/app/`: app entry, explicit routes, shared layout.
- `src/components/ui/`: shadcn components. Add components only when needed.
- `src/pages/<page-name>/`: page composition, page-specific tests, stories, fixtures, and private components. The connected chord finder uses curated C major, A natural minor, and D♭ major examples in `chord-finder.data.ts`, shared with its tests and stories; it is not an exhaustive catalog or discovery engine.
- `src/components/`: reusable application components. Simple components are single files; components with companion tests or stories use a same-named folder, such as `piano-keyboard/`.
- `src/lib/`: shared non-UI types and helpers, including music-theory logic, independent of React.
- `src/test/`: shared test setup; tests live beside the code they test.

Shared components do not depend on pages or fixtures. See [AGENTS.md](./AGENTS.md) for the source organisation conventions. The `@/` alias resolves to `src/`.

To add shadcn components:

```sh
pnpm exec shadcn add <component>
```

## GitHub Pages

`.github/workflows/deploy.yml` checks, tests, builds, and deploys pushes to `main` (or manual workflow runs). In the repository's **Settings → Pages**, select **GitHub Actions** as the source before deploying.

The configuration assumes the repository name is `harmon`. If it changes, update `base` in `vite.config.ts`. HashRouter keeps direct links and refreshes working without server rewrites.

No backend, persistence, audio playback, or end-to-end tests are configured.

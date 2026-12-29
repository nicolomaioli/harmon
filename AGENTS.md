# Project conventions

## Command execution

- Background processes are welcome for development and verification, but stop any you start before handing the task back to the user. Don’t leave preview servers running for the user to clean up.

## Source organisation

- Keep route-level page composition in `src/pages/<page-name>/`, with page-specific tests, stories, fixtures, and private components colocated there. Keep the app shell and routing in `src/app/`.
- Put reusable application components directly in `src/components/`. Reserve `src/components/ui/` for shadcn UI primitives.
- Use a single file for a simple component, for example `src/components/scale-selector.tsx`. When a component has companion files such as tests or stories, group them in a same-named folder, for example:
  ```text
  src/components/piano-keyboard/
    piano-keyboard.tsx
    piano-keyboard.test.tsx
    piano-keyboard.stories.tsx
  ```
- Keep explicit, kebab-case filenames inside component folders; do not add barrel files solely to hide the folder structure.
- Do not add broad category folders such as `music/`: this is a music application, so that category does not meaningfully distinguish responsibilities. Add grouping only when a concrete organisational need emerges.
- Put shared non-UI types and helpers in `src/lib/`, using descriptive filenames. Reusable components must not depend on page modules or fixture files; extract shared types and helpers before sharing components across pages.
- Keep fixtures with the tests, stories, or page that owns them, and colocate tests and stories with their subject.

## Documentation

- Add or update documentation only when warranted: setup, workflows, constraints, or non-obvious decisions that readers need to understand. Do not document self-explanatory UI controls or narrate every feature change in the README.

## Testing

- Test meaningful behavior, invariants, and regressions; do not pad tests with assertions that merely repeat static copy, headings, or implementation details such as styling classes.
- Test application-owned behavior, not third-party correctness. For library-backed features, use a small set of representative cases covering our integration logic and distinct edge cases. Do not enumerate the library’s catalog as individual tests or derive expected results using the same library APIs as the implementation. Exhaustive coverage requires a specific application-owned invariant and explicit justification.
- Use accessible names to locate and interact with controls, but do not lock down incidental wording unless the exact text is a requirement.

## UI conventions

- Use Tailwind utility classes for styling, including SVG fills and strokes. SVG geometry attributes are allowed; inline styles are limited to CSS custom properties for runtime-calculated dimensions, consumed by static Tailwind utilities.
- Use existing shadcn components where applicable.
- Use existing semantic theme tokens, not hardcoded colors or palette utilities. Prefer a reasonable approximation using existing tokens over introducing new tokens.
- Before adding semantic tokens or changing existing token values, surface the proposed names, roles, values, and why existing tokens are insufficient, then obtain explicit user approval. Do not infer approval from a general design or refactoring request. Approved token definitions belong in `src/index.css`, not component files.
- Do not add component CSS files.
- Before creating or substantially modifying a UI component:
  - Use the aliases in `components.json` to locate and check existing components.
  - If no suitable implementation exists, check the official shadcn/ui library.
  - If shadcn provides a suitable component, install and use it with the project's `components.json` configuration rather than creating a custom implementation.
  - Only build a custom component when neither provides a suitable option.
- If a convention cannot reasonably be followed, ask before deviating.

# Project conventions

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

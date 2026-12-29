# Project conventions

## UI conventions
- Use Tailwind utility classes for styling.
- Use existing shadcn components where applicable.
- Use semantic theme tokens, not hardcoded colors.
- Do not add component CSS files.
- Before creating a UI component:
  - Use the aliases in `components.json` to locate and check existing components.
  - If no suitable implementation exists, check the official shadcn/ui library.
  - If shadcn provides a suitable component, install and use it with the project's `components.json` configuration rather than creating a custom implementation.
  - Only build a custom component when neither provides a suitable option.
- If a convention cannot reasonably be followed, ask before deviating.

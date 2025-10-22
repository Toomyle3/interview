# Feature Request: Add Category Support

## Scenario
We’ve been given a Figma design update where each todo has a **category label** (“Health”, “Work”, “Mental Health”, “Others”) with its own color and small icon.

## Task 1
Add a `category` field to each todo item in `TodoList`.

### Acceptance Criteria
- [ ] The category data is stored alongside the todo 
- [ ] When rendered, the category name appears next to the todo using the `<Text>` component.
- [ ] Display the category icon using the `<Icon>` component (24×24).

### Implementation Notes
- Icons and category colors are available in `/src/assets` and `/src/theme/tokens.ts`.
- You can import and reuse them directly via the `Icon` and `Text` components.

## Stretch Goals
- Render category badges with background colors from the design (e.g., `healthBg`, `workBg`).
- Add category‑based filtering or summary counts.

# UI Design Alternatives - Todo List

## Spec alignment
- Source: `specs/001-todo-list/spec.md`
- Required flows: create/view todos, edit description, toggle complete/incomplete, delete with confirmation.
- Validation: description required, max length 500 characters, show inline errors.
- Ordering: list is ordered by creation date; honor API order (no manual reordering).
- States: empty list message, loading state, network error with retry.
- Content: descriptions support special characters/emojis; long text wraps.
- Persistence: list reflects saved items after refresh; other tabs update on refresh.
- Data: use API-backed todos once the contract exists; only use a local fallback when explicitly configured.
- Scope limits: no due dates, priorities, tags, or sharing in this version.
- Design system: none specified; align with existing frontend patterns (shadcn/ui + Tailwind) unless the spec says otherwise.

## UI alternatives

### Alternative 1: Focus list (single column)
- Layout and navigation
  - Top app bar with title and total count.
  - Inline add row at top of list; list items are full-width rows.
  - List ordered by creation date; completion does not change order.
  - Row actions in overflow menu; edit inline on row; delete requires confirmation dialog.
- Key screens and states
  - Loading: skeleton rows; add input disabled but visible.
  - Empty: centered prompt; quick add input focused.
  - Error: inline banner above list with retry; preserve draft input.
  - Validation: inline message for empty description or >500 characters.
  - Delete confirmation: modal with Cancel/Delete actions before removal.
- Component inventory
  - App bar, add input with counter, list row, checkbox, overflow menu, confirmation dialog, inline validation, empty state panel, inline banner, skeleton row.
- A11y criteria
  - Keyboard: Tab to controls; Space toggles checkbox; Enter saves edits; Esc cancels.
  - Focus: visible focus ring; keep focus on edited or newly added item.
  - Contrast: WCAG AA for text, icons, and focus indicators.
  - Semantics: ul/li list; input type=checkbox; button elements for actions.
- Responsiveness notes
  - Mobile: sticky add input; overflow actions to reduce width; 44px tap targets.
  - Desktop: comfortable line height; long descriptions wrap to two lines.
- Tradeoffs
  - Fastest to use and easiest to learn.
  - Less room for rich metadata without adding secondary UI.

### Alternative 2: List + details drawer
- Layout and navigation
  - Left list with quick add; selecting a task opens a details drawer.
  - Drawer contains description, completion toggle, and delete action (with confirmation).
  - Optional read-only metadata in drawer: created/updated timestamps.
- Key screens and states
  - Loading: list skeleton; drawer shows placeholder until selection.
  - Empty: list empty state; drawer shows tips and "Create task" CTA.
  - Error: list errors show banner; field errors show inline validation in drawer.
  - Validation: inline message for empty description or >500 characters.
  - Delete confirmation: modal before removal; cancel keeps drawer open.
- Component inventory
  - Drawer panel, list row, detail form, inline validation, confirmation dialog, empty panel, banner, skeleton row.
- A11y criteria
  - Keyboard: Up/Down to move list selection; Enter opens drawer; Esc closes drawer.
  - Focus: focus trap in drawer; return focus to list item on close.
  - Contrast: AA for labels, helper text, and drawer borders.
  - Semantics: aria-labelledby for drawer; labels for inputs; buttons for actions.
- Responsiveness notes
  - Tablet: drawer becomes slide-over; list remains visible.
  - Mobile: drawer becomes full-screen modal; list returns on close.
- Tradeoffs
  - Supports richer metadata without cluttering list.
  - Added complexity and focus management overhead.

### Alternative 3: Status columns (To Do / Done)
- Layout and navigation
  - Two columns with headers and counts; quick add in To Do.
  - Card-style tasks; completion moves card to Done column.
  - Order within each column follows creation date.
- Key screens and states
  - Loading: skeleton cards per column.
  - Empty: per-column empty message; global prompt in To Do.
  - Error: column banner with retry; list remains visible.
  - Validation: inline message for empty description or >500 characters.
  - Delete confirmation: modal before removal; cancel leaves card untouched.
- Component inventory
  - Column container, column header, task card, quick add input, checkbox, overflow menu, confirmation dialog, banner, skeleton card.
- A11y criteria
  - Keyboard: Tab cycles actions; arrow keys move between cards if roving tabindex.
  - Focus: keep focus on moved card after status change; clear focus ring.
  - Contrast: AA for card text and column headers.
  - Semantics: each column is a list region with aria-label; cards use buttons for actions.
- Responsiveness notes
  - Mobile: columns stack vertically with collapsible headers.
  - Desktop: columns side by side; avoid horizontal scroll.
- Tradeoffs
  - Clear separation of active vs done; good for quick scan.
  - Conflicts with global creation-order requirement unless the spec allows grouping by status.
  - Less efficient for long lists; more UI chrome for a simple app.

## Implementation decision (phase: implementation)
- Use Alternative 1 (Focus list). It fits a minimal todo scope, minimizes interaction cost, and keeps semantics simple for A11y.
- Data integration is deferred until a Todo API contract exists; a local fallback may be used only when explicitly configured for development/test.

## Production UI brief (Alternative 1)

### Goals
- Fast capture and quick scanning of tasks.
- Minimal friction to complete and clear items.
- Clear feedback for loading, errors, and validation.

### Information architecture and layout
- Single page layout with top bar (title, counts).
- Inline add input anchored at top of list; tasks below in a single list.
- Row-level overflow menu for secondary actions (edit, delete).
- Confirmation dialog required before delete.

### Key screens and states
- Default list: checkbox and description; completed tasks de-emphasized but readable.
- Empty state: short prompt and focused add input.
- Loading state: skeleton list rows; disable submit but keep input visible.
- Error state: inline banner with retry; preserve user input.
- Validation state: inline message for empty description or >500 characters.
- Delete confirmation: modal confirming permanent deletion.

### Primary interactions
- Add task: required description, max 500 chars; inline validation; auto-focus after add.
- Edit task: inline edit; Enter saves, Esc cancels; preserve completion status; same validation as add.
- Complete task: checkbox toggles complete/incomplete; keep creation-date ordering stable.
- Delete task: menu action opens confirmation dialog; cancel preserves item; confirm removes.

### Data integration
- UI reads/writes todos via the API once the contract is defined.
- If the contract is missing, use a temporary local fallback only behind an explicit configuration flag.

### Component inventory
- App bar, add input with character counter, list row, checkbox, overflow menu, confirmation dialog, empty state panel, inline banner, skeleton row.

### A11y and usability criteria
- Keyboard: predictable Tab order; Space toggles checkbox; Enter saves edits; Esc cancels.
- Focus: visible focus ring; keep focus stable after add/delete/complete; return focus to logical neighbor.
- Semantics: ul/li list, labels for inputs, button elements for actions.
- Contrast and motion: WCAG AA for text and controls; respect prefers-reduced-motion.

### Responsiveness
- Mobile: sticky add input; overflow actions to reduce width; 44px tap targets.
- Desktop: comfortable line height; clamp long descriptions to two lines.

### Visual direction (if no existing system)
- Base: warm neutral background with subtle texture; text in charcoal.
- Accent: muted teal for primary actions and focus ring; avoid purple hues.
- Type: "Space Grotesk" for headings, "IBM Plex Sans" for body; fallback to system if unavailable.
- Motion: quick fade/slide for add and confirmation dialog; staggered list entry; disabled when reduced motion.

### Content guidelines
- Add input placeholder: "Add a task"
- Empty state: "No tasks yet. Add your first task to get started."
- Error banner: "Something went wrong. Try again."
- Validation (empty): "Description can't be empty."
- Validation (length): "Keep it under 500 characters."
- Delete confirmation: "Delete this todo? This can't be undone."

### Risks and open questions
- Ordering direction (newest-first vs oldest-first) is not specified; follow API ordering.
- Offline and retry behavior should match backend error responses for create/update/delete.
- Todo API endpoints are not yet defined in the contract; switch the data source once the OpenAPI spec includes them.

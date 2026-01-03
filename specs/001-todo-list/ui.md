# UI Design Alternatives - Todo List

## Spec alignment
- NOTE: `specs/001-todo-list/spec.md` is missing in this worktree.
- The alternatives and brief below assume a minimal todo list scope and must be reconciled with the spec.
- No explicit design system file found; align with existing frontend patterns (shadcn/ui + Tailwind) unless the spec says otherwise.

## Assumptions and open questions
- Single list view (no projects, tags, or multi-list navigation) unless the spec says otherwise.
- Task fields: required title, optional notes and due date.
- Core actions: add, edit title, toggle complete, delete, filter by status.
- Persistence is required; auth and sharing are unknown.
- Ordering rules (manual vs auto-sort) are undefined.

## UI alternatives

### Alternative 1: Focus list (single column)
- Layout and navigation
  - Top app bar with title, total count, and filter segmented control.
  - Inline add row at top of list; list items are full-width rows.
  - Row actions in overflow menu; edit inline on row.
- Key screens and states
  - Loading: skeleton rows; add input disabled but visible.
  - Empty: centered prompt; quick add input focused.
  - Error: inline banner above list with retry; preserve draft input.
  - Empty filter: message with "Clear filter" action.
- Component inventory
  - App bar, segmented control, add input, list row, checkbox, overflow menu, toast with undo, empty state panel, inline banner, skeleton row.
- A11y criteria
  - Keyboard: Tab to controls; Space toggles checkbox; Enter saves edits; Esc cancels.
  - Focus: visible focus ring; keep focus on edited or newly added item.
  - Contrast: WCAG AA for text, icons, and focus indicators.
  - Semantics: ul/li list; input type=checkbox; button elements for actions.
- Responsiveness notes
  - Mobile: sticky add input; filters become a scrollable pill row; 44px tap targets.
  - Desktop: comfortable line height; long titles wrap to two lines.
- Tradeoffs
  - Fastest to use and easiest to learn.
  - Less room for rich metadata without adding secondary UI.

### Alternative 2: List + details drawer
- Layout and navigation
  - Left list with quick add and filters; selecting a task opens a details drawer.
  - Drawer contains title, notes, due date, and secondary actions.
  - Quick add stays in list; details are optional for power users.
- Key screens and states
  - Loading: list skeleton; drawer shows placeholder until selection.
  - Empty: list empty state; drawer shows tips and "Create task" CTA.
  - Error: list errors show banner; field errors show inline validation in drawer.
  - Empty filter: list message with clear filter action; drawer retains last selection.
- Component inventory
  - Drawer panel, list row, detail form, date picker, inline validation, empty panel, banner, toast, skeleton row.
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
- Key screens and states
  - Loading: skeleton cards per column.
  - Empty: per-column empty message; global prompt in To Do.
  - Error: column banner with retry; list remains visible.
  - Empty filter: not applicable; optional search instead.
- Component inventory
  - Column container, column header, task card, quick add input, checkbox, move action, toast, banner, skeleton card.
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
  - Less efficient for long lists; more UI chrome for a simple app.

## Recommendation
- Choose Alternative 1 (Focus list). It fits a minimal todo scope, minimizes interaction cost, and keeps semantics simple for A11y.
- If the spec requires richer metadata, add a details drawer as an optional enhancement (Alternative 2).

## Production UI brief (Alternative 1)

### Goals
- Fast capture and quick scanning of tasks.
- Minimal friction to complete and clear items.
- Clear feedback for loading, errors, and validation.

### Information architecture and layout
- Single page layout with top bar (title, counts, filters).
- Inline add input anchored at top of list; tasks below in a single list.
- Row-level overflow menu for secondary actions (edit, delete).

### Key screens and states
- Default list: checkbox, title, optional metadata (due date); completed tasks de-emphasized but readable.
- Empty state: short prompt and focused add input.
- Loading state: skeleton list rows; disable submit but keep input visible.
- Error state: inline banner with retry; preserve user input.
- Empty filter state: message and "Clear filter" action.

### Primary interactions
- Add task: required title, inline validation, auto-focus after add.
- Edit task: inline edit; Enter saves, Esc cancels; preserve completion status.
- Complete task: checkbox toggles; optional undo toast; order behavior per spec.
- Delete task: menu action with undo toast; avoid confirmation unless required.
- Filter: segmented control for All / Active / Completed; persist per session.

### Component inventory
- App bar, segmented control, add input, list row, checkbox, overflow menu, empty state panel, inline banner, toast with undo, skeleton row.

### A11y and usability criteria
- Keyboard: predictable Tab order; Space toggles checkbox; Enter saves edits; Esc cancels.
- Focus: visible focus ring; keep focus stable after add/delete/complete; return focus to logical neighbor.
- Semantics: ul/li list, labels for inputs, button elements for actions.
- Contrast and motion: WCAG AA for text and controls; respect prefers-reduced-motion.

### Responsiveness
- Mobile: sticky add input and filters; overflow actions to reduce width; 44px tap targets.
- Desktop: comfortable line height; clamp long titles to two lines.

### Visual direction (if no existing system)
- Base: warm neutral background with subtle texture; text in charcoal.
- Accent: muted teal for primary actions and focus ring; avoid purple hues.
- Type: "Space Grotesk" for headings, "IBM Plex Sans" for body; fallback to system if unavailable.
- Motion: quick fade/slide for add and undo toast; staggered list entry; disabled when reduced motion.

### Content guidelines
- Add input placeholder: "Add a task"
- Empty state: "No tasks yet. Add your first task to get started."
- Error banner: "Something went wrong. Try again."

### Risks and open questions
- Spec file missing; validate required fields (priority, tags, due date) and ordering rules.
- Completion ordering (keep order vs move to bottom) must be defined.
- Persistence requirements (offline, sync) may affect error and loading states.

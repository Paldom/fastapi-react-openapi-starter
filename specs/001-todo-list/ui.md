# UI Design Alternatives: Todo List

## Goals & Constraints
- Meet FR-001..FR-011 and user stories 1-4 from `specs/001-todo-list/spec.md`.
- Provide clear create, complete, delete, edit flows with instant feedback.
- Handle empty, loading, error, and validation states explicitly.
- Keep interactions fast for up to 100 items with basic pagination awareness.
- Keep to authenticated context (todos are private; no sharing).
- Use existing UI primitives (Button, Card, Alert) and spacing/typography tokens for consistency.

## Primary User Journeys (baseline across all alternatives)
1. **Create + view**: open page -> see list -> enter description -> submit -> new todo appears in order.
2. **Toggle complete**: click checkbox -> visual state updates immediately.
3. **Delete**: click delete -> confirm dialog -> item removed; cancel keeps item.
4. **Edit**: click edit -> inline input -> save/cancel; empty/too-long blocked.
5. **Edge cases**: empty list, long text (>500), special characters/emojis, network error, multi-tab refresh.

---

## Alternative A: Focused Single-Column “Command Bar”

### Layout & Navigation
- Top app nav remains; page title and short helper text.
- Single-column layout: input row at top (text field + Add button) with character count; list below.
- Sticky input row on scroll for fast creation.
- Per-item actions inline: checkbox (complete), edit icon, delete icon.

### Key Screens/States
- **Loading**: skeleton rows + disabled input (with spinner in Add button).
- **Empty**: friendly message with one-line guidance and focus on input.
- **Error**: inline banner at top with retry action; per-item errors show inline near item.
- **Validation**: field error text under input; character counter turns warning at 450 and error at 501.

### States & Interactions
- **Create**: Enter key or Add button submits; optimistic insert at top; input clears and refocuses.
- **Toggle**: Checkbox toggles completed state; show brief saving state on slow networks.
- **Edit**: Inline edit with Save/Cancel; Enter saves, Esc cancels; invalid input disables Save.
- **Delete**: Delete opens confirm dialog; confirm removes item, cancel keeps item.
- **Retry**: Inline retry for failed create/update/delete; banner retry for list load.
- **Pagination**: When total exceeds page size, show Next/Prev or "Load more" at list end.

### Component Inventory
- Page header (title + helper text)
- TodoInputBar (text input, add button, char count, inline errors)
- TodoList
- TodoListItem (checkbox, label, edit, delete)
- InlineEditField (text input, save/cancel)
- DeleteConfirmDialog
- EmptyState
- ErrorBanner (Alert)
- LoadingSkeleton
- PaginationControls (Next/Prev or Load more)

### A11y Criteria
- Form controls labeled; button text visible (not icon-only) or icon has aria-label.
- Checkbox toggles with keyboard; list items are semantic list (`ul/li`).
- Error messages referenced via `aria-describedby` and announced with `aria-live="polite"`.
- Dialog uses focus trap, ESC closes, confirm is primary action; focus returns to delete trigger.
- Visible focus states; 4.5:1 contrast for text and status indicators.
- Mark list container `aria-busy` during loading; error banner uses `role="alert"`.

### Responsiveness
- Mobile: input row stacks (input full-width, Add button below), list items wrap; actions in overflow menu.
- Tablet+: horizontal input row; actions visible inline.

### Tradeoffs
- **Pros**: fastest create flow; low cognitive load; easy scanning.
- **Cons**: inline edit can feel dense; many actions per row on desktop.

### Acceptance Criteria Mapping
- US1/FR-001/FR-002/FR-006: input + list + persistence on refresh.
- FR-007/FR-008: inline validation + counter.
- FR-009: EmptyState.
- US2/FR-003/FR-011: checkbox + completed styling.
- US3/FR-010: confirm dialog.
- US4: inline edit with save/cancel.

---

## Alternative B: Split-Pane List + Detail “Inspector”

### Layout & Navigation
- Two-column layout on desktop: list on left, detail/edit panel on right.
- Mobile collapses to single column; selecting a todo opens a full-screen panel.
- Add input sits above list; details panel shows edit form, status, delete.

### Key Screens/States
- **Loading**: list skeleton on left; detail panel placeholder.
- **Empty**: left panel shows empty message + add prompt; right panel shows tips.
- **Error**: toast/banner in right panel with retry; list shows error state row.
- **Validation**: errors appear in detail panel and input bar.

### States & Interactions
- **Create**: Input above list adds item and auto-selects it in the detail panel.
- **Select**: Click/arrow keys move selection; detail panel updates and announces selection.
- **Toggle**: Completion toggle in detail panel; list row updates immediately.
- **Edit**: Edit field in detail panel with Save/Cancel; Enter saves, Esc cancels.
- **Delete**: Delete action in panel opens confirm dialog; on confirm, selection moves to next item.
- **Pagination**: Left list uses Next/Prev or "Load more"; preserve selection on page change.

### Component Inventory
- SplitLayout
- TodoInputBar
- TodoList + TodoListRow (selected state)
- TodoDetailPanel (title, status toggle, edit field, delete)
- DeleteConfirmDialog
- EmptyState
- ErrorBanner/Toast (Alert)
- LoadingSkeleton
- PaginationControls

### A11y Criteria
- Left list uses roving tabindex; selection announced.
- Detail panel is a landmark region with clear heading.
- Mobile panel uses dialog semantics with focus trap.
- All inputs labeled; error text announced.
- Selected row uses `aria-selected` (or `aria-current`) to announce focus context.

### Responsiveness
- Desktop: persistent two-pane.
- Mobile: panel overlays list; back button to list.

### Tradeoffs
- **Pros**: clean list, spacious editing, good for long text.
- **Cons**: more navigation steps; heavier structure for simple todos.

### Acceptance Criteria Mapping
- Full coverage via list + detail panel controls; creation in left panel input, editing in right panel.

---

## Alternative C: Card Stack with Inline Actions

### Layout & Navigation
- Single-column card list; each todo is a card with checkbox, text, and action row.
- Add input sits as first card (“Add a todo…”).
- Cards include subtle status chips (Pending/Done).

### Key Screens/States
- **Loading**: card skeletons including “Add” card placeholder.
- **Empty**: single centered card with CTA to add first todo.
- **Error**: in-card error state on affected card; page-level error banner for list load.
- **Validation**: Add card shows inline error.

### States & Interactions
- **Create**: Add card submits on Enter or button; new card appears at top.
- **Toggle**: Checkbox toggles status chip and text style; optimistic update.
- **Edit**: Inline edit expands card with input and Save/Cancel buttons.
- **Delete**: Delete button opens confirm dialog; card collapses out on success.
- **Retry**: In-card retry for failed updates; banner retry for list load.
- **Pagination**: "Load more" button appears after last card when more items exist.

### Component Inventory
- TodoCard (checkbox, text, actions)
- AddTodoCard (input, add button, counter)
- TodoList
- DeleteConfirmDialog
- EmptyStateCard
- ErrorBanner (Alert)
- LoadingSkeleton
- PaginationControls

### A11y Criteria
- Card actions are buttons with labels; checkbox focusable.
- Cards are list items; keyboard navigation in DOM order.
- Error text connected to input with `aria-describedby`.
- Ensure chip colors meet contrast; avoid color-only status cues.

### Responsiveness
- Cards adapt to width; action row wraps on small screens.
- “Add” card remains first item for fast entry.

### Tradeoffs
- **Pros**: friendly, approachable, strong empty state.
- **Cons**: higher vertical space; more scrolling for 100 items.

### Acceptance Criteria Mapping
- All FRs and user stories mapped through card actions and dialogs; validation and empty state explicit.

---

## Recommendation
**Choose Alternative A (Focused Single-Column “Command Bar”).**
It prioritizes speed for create/toggle, keeps the flow minimal, and aligns with spec goals (under-5-second create, immediate feedback). It is simplest to implement without extra navigation overhead while remaining accessible and responsive.

---

# Production UI Brief (Selected Direction: Alternative A)

## Experience Summary
A fast, single-page todo list with a persistent input bar and clear list. Users can add, toggle, edit, and delete todos with immediate feedback, even on slower networks. Error and empty states are explicit and actionable.

## Layout & Navigation
- App nav remains consistent; add a “Todos” link in existing header.
- Page layout:
  1) Title + helper text (one line).
  2) Input bar (sticky after scroll).
  3) Todo list (ordered by creation time).
- Optional small “Last updated” text with refresh button for multi-tab sync awareness.

## Key Components & Behaviors
1. **TodoInputBar**
   - Text input with placeholder “Add a task…”.
   - Add button disabled when input empty/invalid.
   - Character counter (0–500). Warning at 450; error at 501.
   - On submit success: clear input, focus returns to input.
2. **TodoList + TodoListItem**
   - Semantic list with checkbox + text + actions.
   - Completed state: strikethrough + reduced opacity + “Completed” text badge.
   - Actions: Edit, Delete. Edit swaps text for inline input with save/cancel.
   - Long lists: show pagination or "Load more" when over 100 items; preserve scroll position on page change.
3. **InlineEditField**
   - Same validation rules as create.
   - Save disabled when invalid; cancel restores original text.
4. **DeleteConfirmDialog**
   - Title “Delete this todo?”; body copy “This action can’t be undone.”
   - Primary action: Delete; secondary: Cancel.
5. **System Feedback**
   - **Loading**: skeleton list rows; input disabled with spinner.
   - **Error**: page banner for list load; inline error on failed create/update/delete with retry.
   - **Empty**: message “No todos yet” + prompt “Add your first task above.”
6. **Design System Alignment**
   - Use shared `Button`, `Alert`, and `Card` primitives from `frontend/src/components/ui` where they fit.
   - Keep spacing/typography consistent with existing app pages; avoid new visual patterns.

## Flows & Acceptance Criteria Mapping
- **Create (US1/FR-001/FR-007/FR-008)**: input -> validate -> submit -> item appears in list in order.
- **View (US1/FR-002/FR-009)**: list displays on load; empty state if none.
- **Complete (US2/FR-003/FR-011)**: checkbox toggles; immediate visual update with optimistic UI.
- **Delete (US3/FR-004/FR-010)**: delete action -> confirm dialog -> remove item; cancel keeps item.
- **Edit (US4/FR-005/FR-007/FR-008)**: edit mode -> validation -> save/cancel -> update in place.
- **Edge cases**: long text blocked with error; emojis rendered; network failure shows error + retry.

## Error/Loading/Empty States
- **Loading list**: skeleton rows (4–6). Add bar disabled to prevent conflict.
- **Create/update/delete error**: inline message near item/input with “Retry” action.
- **Offline**: banner “Connection lost. Changes will retry when online.”
- **Empty**: friendly empty state with focus placed on input.

## Accessibility & Usability Requirements
- All inputs and buttons have visible labels or `aria-label`.
- Use `aria-live="polite"` for validation and network errors.
- Dialog uses focus trap, ESC closes, focus returns to trigger.
- Visible focus ring on all interactive elements.
- Minimum 4.5:1 contrast for text and status indicators.
- Touch targets >= 44x44 px.
- Use `aria-busy` on list container while loading; error banner uses `role="alert"`.

## Responsiveness
- **Mobile**: input + Add button stack; list item actions collapse to overflow menu.
- **Tablet/Desktop**: inline actions visible; sticky input bar after scroll.

## Content Guidance (microcopy)
- Title: “Todos”
- Helper text: “Keep track of tasks you want to finish.”
- Empty: “No todos yet. Add your first task above.”
- Error: “Something went wrong. Try again.”
- Delete dialog: “Delete this todo?” / “This action can’t be undone.”

## Analytics (optional, if existing patterns allow)
- Track create success/failure, delete confirm/cancel, and edit save/cancel to validate SC-003.

## Open Questions
- Should “completed” items remain in place or be grouped at the bottom? (Spec allows either; default to creation order.)
- Should list have manual refresh or rely on standard refetch on focus?

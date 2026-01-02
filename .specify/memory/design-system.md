# Design System (Tailwind + shadcn/ui)

**Audience:** UI designers, product designers, and engineers  
**Purpose:** A shared “source of truth” for how our product looks, feels, and behaves—so screens and components stay consistent as we scale.

This design system is **implemented** with Tailwind + shadcn/ui, but this document is written primarily for **designers**. (Developer notes live at the end.)

---

## Quick start (for designers)

When you start a new screen or flow:

1. **Start from a block/template** (sidebar shell, dashboard layout, login, etc.).
2. **Apply the theme** (light + dark) before polishing layout.
3. **Compose existing components** (buttons, inputs, cards, dialogs) before inventing new ones.
4. **Design all states** (loading, empty, error) as part of the first pass.
5. **Check accessibility** (focus visibility, contrast, keyboard).

---


## How this doc is meant to be used

- **Designers:** use it to make consistent choices quickly (especially when designing new screens).
- **Engineers:** use it to implement components and patterns consistently.
- **AI coding assistants:** this file is intentionally explicit (rules + recipes + checklists) so generated UI stays aligned across the codebase.

## 1) What this system is (and isn’t)

### This design system *is*
- A **visual language** (color, type, spacing, shape, motion).
- A **component library** (what components exist + how they’re used).
- A set of **patterns** (page layouts, navigation, tables, forms).
- A set of **quality bars** (accessibility, responsiveness, states).

### This design system is *not*
- A brand book (logos, marketing identity) — we reference brand assets elsewhere.
- A “pixel-perfect mandate” — it’s a framework for consistent decisions.

---

## 2) Our building blocks (where designs come from)

We rely on a small number of “starter blocks” and then customize them to match our product.

### A) Core component foundation: shadcn/ui
Treat shadcn/ui as our **baseline component set** (buttons, inputs, dialogs, etc.).

**Why it works well for design systems**
- It’s built to be **customized**—we can make it feel like *our* product instead of a generic theme.

### B) Screen starters: shadcn/ui Blocks
Use these as **starting points for real screens**, especially:
- **Sidebar app shells**
- **Dashboards**
- **Auth screens** (login, signup)
- **Calendar / scheduling** layouts

### C) Extra blocks (for faster exploration)
Useful when we need more variety or faster iteration:
- **Shadcnblocks**: a large library of blocks designed to be themeable using shadcn’s official theme variables (so light/dark + color changes propagate cleanly).
- Other block libraries: use for inspiration, then bring the result back into our system.

### D) Theme exploration tools (designer-friendly)
When exploring colors/typography quickly (especially light/dark mode), use:
- **shadcn/ui Themes** (fast base theme selection)
- **tweakcn** (visual, no-code theme editing for shadcn components)
- **Shadcn Theme Generator (shadcnstudio)** (real-time theme customization with contrast validation and theme export)

> **Rule of thumb:** Start with a block → set theme + typography → refine spacing → polish component hierarchy → then add delightful details.

---

## 3) Design principles (how it should feel)

These principles guide “taste” decisions when the rules don’t cover a case.

1. **Clarity over cleverness**  
   Make it easy to scan, understand, and act.
2. **Calm, modern, “quietly premium”**  
   Prefer clean spacing and typography over decoration.
3. **Consistency beats novelty**  
   Reuse patterns so users don’t have to relearn.
4. **Accessible by default**  
   Keyboard navigation and readable contrast are not optional.
5. **Fast interactions**  
   UI should feel responsive and lightweight (especially tables, filtering, navigation).

---

## 4) Foundations (the “tokens” designers care about)

Think of tokens as **named decisions**. Designers use them as guardrails so the UI stays coherent.

### 4.1 Color system (semantic, not decorative)

We design with **roles** instead of fixed colors. Each role gets a light and dark version.

**Surface roles**
- **Background**: main page background
- **Card / Panel**: surfaces that sit on top of the background
- **Muted**: subtle sections, secondary surfaces
- **Border**: separators and outlines

**Text roles**
- **Primary text**: main reading text
- **Secondary text**: helper text, metadata
- **Muted text**: placeholders, low emphasis
- **Inverse text**: text on strong/brand surfaces

**Action & status roles**
- **Primary**: the main “do the thing” action
- **Secondary**: alternative actions
- **Destructive**: delete/remove/irreversible actions
- **Success / Warning / Info**: status communication

**Rules**
- Use **Primary** sparingly: **1 primary action per view** is a good default.
- Don’t rely on color alone to communicate state (pair with text/icons).
- Always consider **light + dark mode** together.

### 4.2 Typography (rhythm + hierarchy)

**Default type vibe:** clean, modern, readable, slightly compact.

**Type scale (recommended)**
- **H1**: page title
- **H2**: major section headers
- **H3**: sub-sections / cards
- **Body**: default reading text
- **Small**: helper text, captions, metadata
- **Mono / tabular numerals**: code snippets, IDs, timestamps, table numbers

**Rules**
- Use fewer sizes, more consistently.
- Prefer hierarchy by **spacing + weight** before jumping to huge font sizes.
- For tables: use tabular numerals and keep line-height tight but readable.

### 4.3 Spacing & layout density (8pt grid)

We follow an **8pt grid** (with 4pt for fine adjustments). The goal is predictable rhythm.

**Recommended spacing steps (use consistently)**
- 4, 8, 12, 16, 24, 32, 40, 48, 64

**Rules**
- Use consistent vertical spacing: headings “own” the space above them.
- Prefer whitespace over borders for grouping, unless the UI is very dense.
- Avoid “random” spacing: if it feels slightly off, it probably is.

### 4.4 Shape (radius) & elevation (shadows)

**Corner radius cheat sheet**
- Inputs / buttons: **8px**
- Cards: **12px**
- Dialogs / sheets: **16px**
- Pills / badges: **9999px** (fully rounded)

**Shadows**
- Use shadows sparingly. Prefer borders and surface color differences.
- Elevation should communicate **layering** (e.g., popover above card above page).

### 4.5 Icons
**Rules**
- Use one icon style across the product (consistent stroke and weight).
- Icons should support text, not replace it (except very common patterns like “more”, “close”, “search”).

### 4.6 Motion (micro-interactions)

Motion should be subtle and purposeful.
- **Good:** hover/focus feedback, expand/collapse, modal transitions
- **Avoid:** big bouncy animations, constant movement

**Rules**
- Keep motion fast (roughly “instant” feeling).
- Use motion to confirm changes, not to decorate.

---

## 5) Layout patterns (what screens should look like)

### 5.1 App shell (default structure)

Our default product layout is an **app shell**:
- **Sidebar**: primary navigation and section grouping
- **Main content**: page title + actions + content
- **Optional top bar**: global search, notifications, profile

### Sidebar spec (designer-friendly)
- **Default width:** ~**256px** (comfortable for section labels)
- **Mobile width:** ~**288px** (more finger-friendly)
- **States:** expanded ↔ collapsed (icon-only), plus mobile off-canvas
- **Keyboard shortcut:** support a fast toggle (Cmd/Ctrl + **B**)

**Rules**
- Group navigation items by section (avoid long ungrouped lists).
- In collapsed state, show icons **with tooltips** and keep active state obvious.
- On mobile, sidebar becomes an **off-canvas panel** (sheet).

### 5.2 Page structure (recommended)

Most pages should follow this hierarchy:
1. **Page title** (what screen is this?)
2. **Primary action** (what’s the main thing to do?)
3. **Filters / search** (if it’s a list or table)
4. **Content** (tables, cards, forms)
5. **Secondary actions** (less common flows)

### 5.3 Responsive rules

Design from **desktop → tablet → mobile**, but ensure:
- Tables and sidebars adapt gracefully
- Primary actions remain discoverable
- Touch targets stay comfortable on mobile


### 5.4 Starter templates we reuse (recommended defaults)

These are reliable starting points that already match our “app shell + content” philosophy:

- **Dashboard overview**: start from *dashboard-01* (sidebar + charts + data table).
- **Sidebar navigation**:
  - *sidebar-01* for grouped navigation by section.
  - *sidebar-03* when you need submenus.
  - *sidebar-07* when you want an icon-collapsed experience.
- **Authentication**:
  - *login-01* for the simplest login.
  - *login-02* for a 2-column layout with a cover image (useful for enterprise/brand-heavy products).
  - *signup-01* and *otp-01* as the default signup + verification baselines.

> Tip: Don’t treat these as “final design.” Use them to inherit good spacing, alignment, and accessibility patterns—then apply our theme and product structure.
---

## 6) Component guidelines (how we use common UI)

> This section is written like a set of “recipes.” If you follow these patterns, the UI will look intentional.

### 6.1 Buttons
**Variants**
- **Primary:** the main action
- **Secondary:** alternative action
- **Ghost / Tertiary:** low emphasis (toolbars, subtle actions)
- **Destructive:** delete/remove

**Rules**
- One primary button per “decision area” (page header, modal footer).
- Use destructive styling only when the action is truly destructive.
- If an action needs explanation, it’s probably not a button—use inline help.

### 6.2 Forms (inputs, labels, errors)
**Anatomy**
- Label
- Input control
- Helper text (optional)
- Error text (only when needed)

**Rules**
- Labels should be clear nouns (“Email”, “Project name”).
- Error messages should explain *how to fix it*, not just what failed.
- Keep forms visually calm: align fields, keep spacing consistent.
- Prefer progressive disclosure: hide advanced settings by default.

### 6.3 Navigation (tabs, breadcrumbs, sidebar)
**Tabs**
- Use for switching views within the same context (not for global navigation).
- Keep tab labels short.

**Breadcrumbs**
- Use for deep hierarchies (admin settings, nested resources).
- Don’t add breadcrumbs if the sidebar already communicates location.

### 6.4 Cards
Cards are for:
- Grouping content into meaningful chunks
- Presenting “widgets” on dashboards
- Creating scannable layout blocks

**Rules**
- Don’t over-card everything. Too many borders = visual noise.
- Keep card headers consistent (title + optional description + actions).

### 6.5 Tables (data-heavy screens)
Tables are a core pattern in SaaS products—treat them as first-class UI.

**Recommended table features**
- Clear header labels
- Sorting (when it matters)
- Filtering and search (for large datasets)
- Row actions (edit, view, delete) that are easy to find
- Loading state (skeleton)
- Empty state (explain what to do next)

**Rules**
- Avoid overly tight row height—aim for scannability.
- If a row is clickable, make it obvious (hover + cursor + affordance).
- Use alignment intentionally: numbers right, text left, status centered.

### 6.6 Dialogs / drawers (confirmations & detail)
Use a **dialog** for:
- Confirming destructive actions
- Small focused forms

Use a **drawer/sheet** for:
- Secondary detail views
- Editing without losing table context

**Rules**
- Primary button on the right, secondary on the left (consistent).
- Destructive confirmations should be explicit (“Delete project”).

### 6.7 Feedback (toasts, inline alerts, banners)
**Rules**
- Toasts are for transient feedback (“Saved”), not for important decisions.
- Inline errors should appear next to the affected control.
- Use banners sparingly for truly global states.

---

## 7) States (what every component needs)

Every interactive component should have:
- **Default**
- **Hover**
- **Pressed**
- **Focus (keyboard-visible)**
- **Disabled**
- **Loading**
- **Error** (where relevant)
- **Empty** (for containers/lists)

**Rule:** If we haven’t designed the states, the component isn’t done.

---

## 8) Accessibility & inclusivity (non-negotiable)

**Minimum bar**
- Keyboard navigation works everywhere
- Focus states are visible and consistent
- Text contrast is readable in light + dark mode
- Form controls have labels and clear error messaging

**Design checks**
- Don’t encode meaning with color alone (pair with text/icons/patterns).
- Keep target sizes comfortable for touch.
- Use plain language for errors and confirmations.

---

## 9) Quality checklist (designer-friendly)

Before shipping a screen, check:
- [ ] Is the page title + primary action obvious within 3 seconds?
- [ ] Is spacing consistent with other screens?
- [ ] Are component states (loading/empty/error) designed?
- [ ] Does the screen work on mobile and tablet?
- [ ] Is keyboard focus visible and predictable?
- [ ] Are destructive actions clearly labeled and confirmed?

---

## 10) Governance (how the system evolves)

### When to add a new component
Add a new component only if:
- There’s a repeated need in multiple screens, and
- Existing components can’t be composed to solve it cleanly.

### When to add a new variant
Add a new variant only if:
- It represents a meaningful semantic difference (not “because it looks nicer”).

### Documentation rule
If we add or change a component:
- Update this doc (usage + do/don’t)
- Add or update examples in our component preview/playground (Storybook or equivalent)

---

## Appendix A: Helpful reference links (for designers)

- shadcn/ui Blocks (Sidebar): https://ui.shadcn.com/blocks/sidebar  
- shadcn/ui Blocks (all): https://ui.shadcn.com/blocks  
- shadcn/ui Themes: https://ui.shadcn.com/themes  
- tweakcn theme editor: https://tweakcn.com/editor/theme  
- Shadcn Theme Generator (shadcnstudio): https://shadcnstudio.com/theme-generator  
- Shadcnblocks blocks library: https://www.shadcnblocks.com/blocks  
- design-system-template starter repo: https://github.com/arevalolance/design-system-template  

---

## Appendix B: Developer notes (keep it short)

- Use shadcn/ui components as the baseline, and prefer composing them over inventing new primitives.
- Keep visual decisions consistent with the semantic roles above (background/card/border/text/primary/destructive/etc.).
- Maintain parity between design and implementation: if a new pattern appears in the UI, it should be documented here.
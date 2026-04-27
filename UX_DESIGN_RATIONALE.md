# UX Design Rationale — Agentic Developer Portal

## 1. Layout: Persistent Sidebar + Content Area

The interface uses a **two-panel layout** — a fixed sidebar for repository navigation and a main content area for details and agent interaction.

**Why:** Developers frequently switch between repositories. A persistent sidebar eliminates back-navigation and keeps the repo list always accessible. This mirrors patterns developers already know from VS Code, GitHub, and similar tools, reducing cognitive load.

The sidebar is fixed-width (340px) to give enough room for repo names and metadata without overwhelming the main workspace.

## 2. Repository List: Search + Language Filters

The repo list includes a search bar and language filter pills at the top.

**Why:** In real-world usage, teams manage dozens to hundreds of repositories. Free-text search handles the "I know what I'm looking for" case, while language filters support the "show me all Python repos" browsing case. Pill-style filters were chosen over a dropdown because they show all options at a glance and allow single-click switching — faster for a small, known set of categories.

Each repo card shows name, description, language, stars, and issue count. This gives developers enough context to identify the right repo without clicking into it.

## 3. Repository Overview: Metadata Cards + Task Grid

After selecting a repo, the main area shows metadata in a card grid followed by agent task buttons.

**Why:** The card grid (language, branch, stars, issues, last updated) provides a quick health snapshot. Cards were chosen over a table because they're scannable and visually distinct — each metric gets its own visual weight.

The agent task grid uses icon + label buttons in a responsive grid. This makes the available actions immediately discoverable. Icons provide quick visual recognition; labels ensure clarity. The grid layout scales naturally as tasks are added or removed.

## 4. Agent Execution: Streaming Logs + Status Badge

When a task is triggered, an execution panel appears below the overview with:
- A status badge (pending → running → success/failure)
- A streaming log area that auto-scrolls
- Action buttons (Retry, Details)

**Why:** Real-time feedback is critical for AI agent tasks that take seconds to minutes. The streaming log pattern (monospace font, timestamped lines, auto-scroll) mirrors terminal output that developers are comfortable with. The pulsing "Processing..." indicator provides reassurance that the agent is still working.

The status badge uses color coding (yellow=pending, blue=running, green=success, red=failure) following universal conventions. It's placed in the panel header for immediate visibility.

**Retry** appears only after completion, preventing accidental re-triggers during execution. Task buttons in the overview are disabled while an agent is running to prevent conflicting operations.

## 5. Details Modal

A modal overlay shows the full execution summary: task type, status, start time, and complete log history.

**Why:** The inline log panel has a max height to keep the page usable. The modal provides an expanded view for reviewing full output. A modal (vs. a drawer) was chosen because it focuses attention on a single execution's details without losing page context — the background remains visible but dimmed.

The modal closes on overlay click and via a close button, supporting both mouse and keyboard workflows.

## 6. Visual Design Decisions

- **Dark theme:** Matches developer tool conventions (terminals, IDEs). Reduces eye strain during extended use.
- **Minimal color palette:** Blue accent for interactive elements, green/red/yellow for status. Limited palette keeps the interface clean and ensures status colors stand out.
- **Monospace for logs:** Aligns with terminal conventions. Developers can scan structured output more easily in monospace.
- **Consistent spacing and border radius:** 8px radius and 12-16px padding throughout creates visual cohesion without feeling rigid.

## 7. Accessibility

- All interactive elements are keyboard-navigable (tabIndex, onKeyDown handlers)
- ARIA roles (listbox, option, dialog, log, live region) support screen readers
- Color is never the sole indicator — status text accompanies color badges
- Focus outlines are visible on all interactive elements
- Sufficient contrast ratios in the dark theme (light text on dark backgrounds)

## Summary

The design prioritizes **developer familiarity** (sidebar nav, terminal-style logs, dark theme), **progressive disclosure** (select repo → view details → run task → monitor), and **real-time feedback** (streaming logs, status transitions). Every screen in the workflow is reachable in 1-2 clicks, keeping the interaction model flat and predictable.

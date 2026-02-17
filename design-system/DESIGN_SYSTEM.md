# KodNest Premium Build System

A premium SaaS design system for B2C product quality. Calm, intentional, coherent, confident.

---

## Design philosophy

- **Calm** — No animation noise, no flashy effects.
- **Intentional** — Every spacing and color has a reason.
- **Coherent** — One visual language across all surfaces.
- **Confident** — Serif headlines, clear hierarchy, no hype copy.

**Do not use:** gradients, glassmorphism, neon colors, decorative fonts, random sizes, bounce/parallax, or hackathon-style UI.

---

## Color system (max 4 in use)

| Role      | Token        | Value     | Use                    |
|-----------|--------------|-----------|------------------------|
| Background| `--kn-bg`    | `#F7F6F3` | Page and card surface  |
| Primary   | `--kn-text`  | `#111111` | Headings and body      |
| Accent    | `--kn-accent`| `#8B0000` | Primary actions, focus |
| Success   | `--kn-success` | `#4a6741` | Shipped, done        |
| Warning   | `--kn-warning` | `#8b7355` | In progress, caution |

Derived: `--kn-text-muted`, `--kn-border`, `--kn-border-focus` (from the four).

---

## Typography

- **Headings:** Serif (`Georgia`), large, confident, generous letter-spacing. Use `h1` / `.kn-heading-1` and `h2` / `.kn-heading-2`.
- **Body:** Sans-serif, 17px, line-height 1.65. Max width for text blocks: **720px** (`.kn-prose`, `.kn-context-subtext`).
- No decorative fonts. No random sizes.

---

## Spacing scale (only these)

Use **only** these values: `8px`, `16px`, `24px`, `40px`, `64px`.

Tokens: `--kn-space-1` (8px) through `--kn-space-5` (64px). Never use values like 13px or 27px.

---

## Global layout structure

Every page must follow this order:

1. **Top Bar** — Left: project name. Center: progress (Step X / Y). Right: status badge (Not Started / In Progress / Shipped).
2. **Context Header** — One large serif headline, one-line subtext. Clear purpose, no hype.
3. **Primary Workspace (70%)** — Main product interaction. Clean cards, predictable components.
4. **Secondary Panel (30%)** — Step explanation, copyable prompt box, actions: Copy, Build in Lovable, It Worked, Error, Add Screenshot.
5. **Proof Footer** — Persistent. Checklist: □ UI Built □ Logic Working □ Test Passed □ Deployed. Each item needs user proof.

**Classes:** `.kn-app` → `.kn-topbar` → `.kn-context-header` → `.kn-main` (`.kn-workspace` + `.kn-panel`) → `.kn-proof-footer`.

---

## Components

| Component   | Rules |
|------------|--------|
| **Primary button** | Solid deep red (`kn-btn kn-btn--primary`). |
| **Secondary button** | Outlined (`kn-btn kn-btn--secondary`). |
| **Cards** | Subtle border, no drop shadow, padding from spacing scale (`kn-card`). |
| **Inputs** | Clean border, no heavy shadow, clear focus state (border accent). |
| **Badges** | `.kn-badge`, `.kn-badge--shipped`, `.kn-badge--progress`. |

Same border radius everywhere: `--kn-radius` (6px). Same hover: 150–200ms ease-in-out.

---

## Interaction

- **Transitions:** 150–200ms, ease-in-out. No bounce, no parallax.
- Token: `--kn-duration: 180ms`, `--kn-ease: ease-in-out`.

---

## Error and empty states

- **Errors:** Explain what went wrong and how to fix it. Never blame the user. Use `.kn-error`, `.kn-error__title`, `.kn-error__message`, `.kn-error__fix`.
- **Empty:** Provide the next action. Never leave the user with a dead screen. Use `.kn-empty`, `.kn-empty__title`, `.kn-empty__hint`, `.kn-empty__action`.

---

## File map

| File            | Purpose |
|-----------------|---------|
| `tokens.css`    | Colors, spacing, typography, radius, duration. |
| `base.css`      | Reset, body, headings, prose. |
| `layout.css`    | Top bar, context header, workspace + panel, proof footer. |
| `components.css`| Buttons, badges, cards, inputs, panel prompt box and actions. |
| `states.css`    | Error and empty state blocks. |
| `index.css`     | Single import for the full system. |

Use `index.css` as the single entry point. Everything should feel like one mind designed it. No visual drift.

# Job Notification App – Design System Foundation

This repository contains the visual and interaction foundation for a premium B2C Job Notification App. It is intentionally limited to the **design system only**—no product features or business logic are implemented yet.

## Philosophy

- **Calm and intentional**: generous whitespace, clear hierarchy, no visual noise.
- **Coherent and confident**: consistent typography, spacing, and components.
- **Production-grade, not playful**: no gradients, glassmorphism, neon colors, or gimmicks.

## Layout Structure

Every page follows the same structure:

- **Top Bar**: app name (left), progress indicator (center), status badge (right).
- **Context Header**: large serif headline, one-line subtext explaining the page purpose.
- **Primary Workspace (70%)**: cards for tokens, components, and states.
- **Secondary Panel (30%)**: step explanation, copyable prompt, consistent actions.
- **Proof Footer**: checklist with `UI Built`, `Logic Working`, `Test Passed`, `Deployed`.

## Design Tokens

- **Colors**
  - Background: `#F7F6F3`
  - Primary text: `#111111`
  - Accent: `#8B0000`
  - Success: muted green
  - Warning: muted amber
  - No gradients, glassmorphism, or neon.
- **Typography**
  - Headings: serif (`Georgia`, `Times New Roman`, `serif`), large and confident.
  - Body: sans-serif (`system-ui`, `Segoe UI`, `sans-serif`), 16–18px, line-height 1.6–1.8.
  - Text blocks constrained to a **max width of 720px** for readability.
- **Spacing**
  - Only use: `8px`, `16px`, `24px`, `40px`, `64px` (and multiples).
  - No ad-hoc spacing values like `13px` or `27px`.
- **Interaction**
  - Transitions: 150–200ms, `ease-in-out`.
  - No bounce, parallax, or excessive animation.

All of these are codified as CSS custom properties in `styles.css`.

## Components

Implemented in the initial system:

- **Buttons**
  - Primary: solid deep red (`#8B0000`).
  - Secondary: outlined, using the same accent color.
  - Ghost: minimal outline, shared radius and motion.
- **Inputs**
  - Consistent border radius, clear focus states, helpful hints.
  - Error variants explain what went wrong and how to fix it, without blaming the user.
- **Cards**
  - Subtle borders, no drop shadows, shared padding and radius.
- **States**
  - Empty state that guides the next action.
  - Error state that clearly explains recovery steps.
- **Status Badge**
  - Top-right of the top bar, with variants for Not Started, In Progress, and Shipped.

## Running the Design System Locally

You can open `index.html` directly in a modern browser, or run a simple static server:

```bash
npm install
npm run start
```

Then open the printed local URL (for example, `http://localhost:3000`) to view the design system page.

## Working With This System

- **Do not** introduce new colors, fonts, or spacing values.
- **Do** reuse the established layout and components when building future steps:
  - Top bar structure.
  - Context header pattern.
  - Primary / secondary layout.
  - Proof footer checklist.

This keeps the Job Notification App feeling like a single, coherent product across all future features.


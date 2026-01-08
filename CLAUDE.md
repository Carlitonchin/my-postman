# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A lightweight, 100% client-side API testing tool called "my-postman", built with React, TypeScript, and Vite. Uses persistent localStorage storage and a tab-based interface for managing multiple API requests.

## Common Commands

```bash
npm run dev      # Start Vite dev server with HMR (http://localhost:5173)
npm run build    # TypeScript compilation (tsc -b) + Vite production build to /dist
npm run lint     # Run ESLint on all files
npm run preview  # Preview production build locally
```

## Development Rules

**Never edit package.json directly.** Always update and install dependencies using the command line (e.g., `npm install <package>`, `npm install -D <dev-package>`, `npm uninstall <package>`). In cases where editing package.json directly is necessary, inform the user and wait for confirmation before proceeding.

**No test framework is currently configured.** When adding tests, consider Vitest for seamless Vite integration.

## Architecture

### Tech Stack
- **React** - Latest React
- **TypeScript** - Strict mode with additional safety checks
- **Vite** - Build tool and dev server
- **State Management** - React Context + useReducer (no external libraries)
- **Styling** - CSS variables + inline styles (no CSS-in-JS)

### Theme: "Neon Cyber-Laboratory"

The app uses a distinctive dark theme with:
- **Typography**: JetBrains Mono (display) + IBM Plex Sans (body) via Google Fonts
- **Palette**: Deep navy void (#0a0e1a), electric cyan (#00f0ff), hot coral (#ff6b4a), neon green (#39ff14)
- **Effects**: Animated grid background, glassmorphism, glow pulses, entrance animations

CSS variables are defined in `src/index.css`. Key variable groups:
- Backgrounds: `--bg-void`, `--bg-deep`, `--bg-card`, `--bg-elevated`, `--bg-hover`
- Text: `--text-bright`, `--text-primary`, `--text-secondary`, `--text-muted`, `--text-dim`
- Accents: `--cyan-primary`, `--coral-primary` (with glow/dim variants)
- Status: `--success`, `--warning`, `--error`, `--info` (with glow variants)
- JSON Syntax: `--json-string`, `--json-number`, `--json-boolean`, `--json-null`, `--json-key`
- Spacing: `--radius-sm` through `--radius-full`
- Animation: `--ease-out`, `--ease-spring`, `--transition-fast/medium/slow`

### State Management Pattern

**Location:** `src/context/RequestContext.tsx`

Uses React Context + useReducer. State shape:
```typescript
{
  requests: StoredRequest[],      // Array of all requests
  activeRequestId: string | null, // Currently selected tab
  isSending: boolean              // Request in progress flag
}
```

**Key Actions:**
- `LOAD_REQUESTS` - Load from localStorage on mount
- `ADD_REQUEST` - Create new request with defaults
- `UPDATE_REQUEST` - Update any request field (auto-sets `updatedAt`)
- `DELETE_REQUEST` - Remove request and auto-select next
- `SET_ACTIVE_REQUEST` - Switch active tab
- `SEND_REQUEST_START/SUCCESS/ERROR` - Request lifecycle

**Auto-save:** Every state change triggers localStorage persistence via `useEffect`. Access via `useRequestContext()` hook.

### Storage Schema

**localStorage Key:** `my-postman-requests`

All requests are persisted automatically. The `lastResponse` field is NOT persisted (runtime only) to save space. Storage utility includes quota monitoring (typical 5-10MB limit).

### TypeScript Configuration

Uses TypeScript project references:
- `tsconfig.json` - Root config
- `tsconfig.app.json` - App code (ES2022, DOM, strict mode)
- `tsconfig.node.json` - Node tooling for Vite config

### Linting

ESLint 9 with flat config. Targets `**/*.{ts,tsx}`, ignores `dist/`. Extends `js.configs.recommended`, `tseslint.configs.recommended` with React Hooks and React Refresh rules.

### CORS Considerations

As a 100% client-side app, CORS restrictions apply. The API being tested must have CORS enabled. The fetch utility (`src/utils/fetch.ts`) provides CORS-aware error messages.

### Component Layout

**Two-Panel Architecture:**
- **Left Panel:** Request configuration (tabs + editor sections)
- **Right Panel:** Response display (status, headers, body)

**Scroll Container:** ResponsePanel uses a `scrollableContent` div with `overflowY: 'auto'` for vertical scrolling. The container has `overflow: 'hidden'` and header has `flexShrink: 0`.

### Key Files

- `src/types/request.types.ts` - All type definitions
- `src/context/RequestContext.tsx` - State management, actions, auto-save
- `src/utils/fetch.ts` - HTTP request execution with timing
- `src/utils/storage.ts` - localStorage with quota detection
- `src/index.css` - Theme variables, animations, global styles

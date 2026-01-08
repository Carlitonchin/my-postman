# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React 19 + TypeScript single-page application called "my-postman", built with Vite. The project is in early development (v0.0.0) and currently uses the standard Vite + React template structure.

## Common Commands

```bash
npm run dev      # Start Vite dev server with HMR
npm run build    # TypeScript compilation (tsc -b) + Vite production build to /dist
npm run lint     # Run ESLint on all files
npm run preview  # Preview production build locally
```

## Development Rules

**Never edit package.json directly.** Always update and install dependencies using the command line (e.g., `npm install <package>`, `npm install -D <dev-package>`, `npm uninstall <package>`). In cases where editing package.json directly is necessary, inform the user and wait for confirmation before proceeding.

## Architecture

### Tech Stack
- **React 19.2** - Latest React with React Compiler support available (not enabled by default)
- **TypeScript ~5.9.3** - Strict mode enabled with additional safety checks
- **Vite 7.2.4** - Build tool and dev server with Fast Refresh

### Project Structure
```
src/
├── main.tsx      # Application entry point, renders <App /> into #root
├── App.tsx       # Main application component
├── App.css       # Component-specific styles
└── index.css     # Global styles
```

The application is a client-side only SPA with no backend in this repository.

### TypeScript Configuration
The project uses TypeScript project references with split configs:
- `tsconfig.json` - Root config (references app and node configs)
- `tsconfig.app.json` - App code (ES2022, DOM, strict mode)
- `tsconfig.node.json` - Node tooling for Vite config (ES2023)

Build order: `tsc -b` compiles TypeScript project references, then `vite build` bundles.

### Linting
ESLint 9 with flat config format. Target files: `**/*.{ts,tsx}`. The `dist/` directory is ignored.

**No test framework is currently configured.** When adding tests, consider Vitest for seamless Vite integration.

## React Compiler

React Compiler is not enabled by default due to dev/build performance impact. To enable, see [React Compiler installation docs](https://react.dev/learn/react-compiler/installation).

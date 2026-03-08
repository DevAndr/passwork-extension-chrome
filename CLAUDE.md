# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Passwork browser extension — a Chrome Extension (Manifest V3) built with React, TypeScript, and Vite using the `@crxjs/vite-plugin` for seamless CRX development.

## Commands

- `npm run dev` — Start Vite dev server (port 3035) with HMR for extension development
- `npm run build` — TypeScript check + production build (`tsc -b && vite build`)
- `npm run lint` — Run ESLint across the project
- `npm run preview` — Preview the production build

## Architecture

The extension follows the standard Chrome Extension Manifest V3 structure with three isolated execution contexts:

- **`src/manifest.ts`** — Extension manifest defined in TypeScript, processed by `@crxjs/vite-plugin` to generate the final `manifest.json`
- **`src/popup/`** — React popup UI. Entry point is `src/popup/main.tsx`, mounted via `index.html` in the project root
- **`src/background/background.ts`** — Background service worker (runs persistently in the extension process)
- **`src/content/content.ts`** — Content script injected into all web pages (runs in page context)

## Tech Stack

- **React 19** with react-router for navigation
- **TypeScript** (strict mode) targeting ES2022
- **Vite 7** with `@crxjs/vite-plugin` for Chrome Extension bundling
- **@tanstack/react-query** for async state management
- **axios** for HTTP requests
- **ESLint** with TypeScript and React plugins

## Key Details

- The manifest is defined programmatically in `src/manifest.ts` (not a static JSON file)
- Permissions: `storage`, `tabs`, `activeTab`
- Content scripts match all URLs (`<all_urls>`)
- Build output goes to `dist/`

## Архитектура проекта

- страница авторизации
- страница с паролями и поиском
- окно ввода мастер ключа
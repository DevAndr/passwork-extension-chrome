# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Passwork — Chrome Extension (Manifest V3) password manager with E2E encryption. Built with React, TypeScript, and Vite.

## Commands

- `npm run dev` — Start Vite dev server (port 3035) with HMR for extension development
- `npm run build` — TypeScript check + production build (`tsc -b && vite build`)
- `npm run lint` — Run ESLint across the project

## Architecture

### Extension Contexts

- **`src/manifest.ts`** — Extension manifest defined in TypeScript (not static JSON), processed by `@crxjs/vite-plugin`
- **`src/popup/`** — React popup UI (360x480px). Entry: `src/popup/main.tsx`, mounted via root `index.html`
- **`src/background/background.ts`** — Background service worker
- **`src/content/content.ts`** — Content script for autofill (injected into all pages)

### Popup Pages (MemoryRouter)

- `/login` — Email/password auth (login + registration)
- `/master-key` — Master key input to derive encryption key
- `/passwords` — Password list with search and autofill

### Core Layers

- **`src/api/`** — Axios client with JWT auth + auto-refresh interceptor. Backend: `http://localhost:3030/api`
- **`src/crypto/`** — E2E encryption (AES-256-GCM via Web Crypto, PBKDF2 key derivation from master key + salt)
- **`src/storage/`** — Chrome storage helpers. Tokens/salt in `chrome.storage.local`, master key in `chrome.storage.session` (cleared on browser close)
- **`src/hooks/`** — React Query hooks for auth and passwords

### E2E Encryption Flow

1. Login/register returns `accessToken`, `refreshToken`, `encryptionSalt`
2. User enters master key → stored in session storage (not persisted)
3. Passwords encrypted/decrypted client-side using PBKDF2(masterKey, salt) → AES-256-GCM

## Backend API (http://localhost:3030/api)

- **Auth**: POST `/auth/login`, `/auth/register`, `/auth/refresh`, `/auth/logout`; GET `/auth/me`
- **Passwords**: CRUD at `/passwords` (search via `?search=`). Fields: `title`, `url`, `username`, `encryptedPassword`, `encryptedNotes`, `folderId`, `tagIds`
- **Folders**: CRUD at `/folders` (nested via `parentId`)
- **Tags**: CRUD at `/tags`

## Tech Stack

- React 19, react-router (MemoryRouter), @tanstack/react-query, axios
- TypeScript (strict), Vite 7, @crxjs/vite-plugin
- Permissions: `storage`, `tabs`, `activeTab`, `clipboardWrite`
- Build output: `dist/`

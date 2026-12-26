# Abdullah Gomaa — Personal Portfolio

Bilingual (RTL/LTR) personal portfolio built with React 19, Vite, and Tailwind CSS v4, featuring dark/light theming, glassmorphic UI components, and direct contact channels.

## Features

- **5 Core Sections:** Hero, About, Services, Projects, and Contact.
- **Bilingual Support (RTL / LTR):** Centralized copy in `src/data/translations.js` with `Cairo` (Arabic) and `Inter` (English).
- **Theme & UI State:** Dark/light mode and navigation state managed via `zustand`.
- **Direct Contact:** Quick email copy action alongside direct links (email and GitHub: `https://github.com/Abdullah-Gomaa-1`).

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with `@theme` design tokens
- **react-router-dom** for client-side routing (`basename={import.meta.env.BASE_URL}`)
- **zustand** for global UI state (theme, language, navigation)
- **react-icons** for UI and social icons

## Getting Started

```bash
npm install
npm run dev
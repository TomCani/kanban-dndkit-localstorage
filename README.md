# Kanban DnD (dnd-kit + TypeScript)

A **TypeScript React** Kanban mini-board with drag & drop via **dnd-kit**, **Bootstrap** styling, and persistent state in **localStorage**. Built to be **dark-theme compatible** with a parent site (e.g., a portfolio hub) that controls `data-bs-theme` and stores the theme in `localStorage`.

## Features
- Drag & drop **columns** (horizontal) and **cards** (vertical)
- Move cards **between columns**
- **localStorage** persistence (`kanban:v1`)
- **Bootstrap 5.3+** styling with automatic dark-mode via `data-bs-theme`
- Minimal, readable **TypeScript** domain types (Board, Column, Card)

## Tech
- React + Vite + TypeScript
- @dnd-kit/core, @dnd-kit/sortable
- Bootstrap 5.3

## Scripts
```bash
npm install
npm run dev
npm run build
npm run preview

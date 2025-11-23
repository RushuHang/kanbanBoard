# Next.js Kanban Board

A clean, modern Kanban board built with **Next.js (App Router)** and **Redux Toolkit**, featuring drag-and-drop using **dnd-kit**, animated UI using **Framer Motion**, and modal-based task management.

## Features

### Core
- Three task columns: **To Do**, **In Progress**, **Done**
- Add new tasks via modal
- Edit tasks via modal
- Delete tasks instantly
- Persist tasks using `localStorage`
- Redux Toolkit slice for board state
- Clean separation between UI & state logic

### Drag & Drop
- Smooth drag between columns
- Drag preview overlay
- Prevent interaction conflicts with buttons
- dnd-kit drag handling

### Animations
- Card entry/exit animations
- Modal open/close transitions
- Smooth UI updates

### UI/UX
- Responsive layout
- Minimalist design
- Toast notifications
- Clean folder structure

## Tech Stack

- Next.js 14 (App Router)
- Redux Toolkit
- dnd-kit
- Framer Motion
- Tailwind CSS
- React-Toastify
- TypeScript


## Installation

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm start
```

## License

MIT License.

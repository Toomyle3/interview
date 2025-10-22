# Interview App (React + TypeScript)

Welcome 👋  
This repository is a minimal React + TypeScript app used for technical interviews.  
It includes a few reusable UI primitives (`Text`, `Icon`) and simple example components (`Counter`, `TodoList`) to help you work comfortably during the session.

---

## 🧭 Purpose

This environment is designed to assess how you:
- Approach front‑end problems
- Translate designs and user stories into code
- Use component composition and TypeScript types
- Communicate and reason about design and logic decisions
- Manage Git workflow (branching, commits, pull requests)

We’re more interested in your thought process than a perfectly finished UI.

---

## ⚙️ Pre‑Requisites

Before the interview, please make sure you have a minimal working development environment and a few basic tools ready.

### 🧰 Software Setup
You’ll need:
1. **Node.js ≥ 18**  
   Check with:  
   ```bash
   node --version
   ```
2. **npm ≥ 8** or **pnpm** (npm is fine).  
   Verify with:  
   ```bash
   npm --version
   ```
3. A **code editor** (VS Code recommended) with TypeScript and React syntax highlighting enabled.  
   → [Download VS Code](https://code.visualstudio.com)
4. A **modern browser** (Chrome / Edge / Safari) for running the dev server.
5. A **terminal** you can run basic git + npm commands in.

### 🧱 Local Development Basics
Please be comfortable with:
- Running basic CLI commands (`cd`, `npm install`, `npm run dev`)
- Editing files and saving changes
- Basic usage of **Git** (cloning, creating branches, committing)  
  _Example:_  
  ```bash
  git clone <repo-url>
  git checkout -b feature/add-category
  git commit -m "Add category field to todos"
  ```

### 💡 Knowledge Assumptions
You do **not** need to be a React expert.

However, you should already be comfortable with:
- Core **JavaScript** concepts (arrays, functions, objects, string methods)
- Basic **HTML & CSS** fundamentals (elements, classes, inline styles)
- Reading and understanding small code snippets  

---

> 🪴 *Tip*: If React or TypeScript are new to you, don’t worry—during the interview, we’ll walk through the parts you need. The goal is to see how you think and reason, not how well you memorize syntax.

---

## 🛠️ Setup

1. **Clone and install**
   ```bash
   git clone <repo-url>
   cd interview-app
   npm install
   ```

2. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173)  

---

## 🧩 Project Structure

```
src/
├── App.tsx
├── main.tsx
├── assets/              # PNG icons and other static files
├── theme/               # Design tokens (colors, typography)
│   └── tokens.ts
├── components/
│   ├── atoms/           # Reusable UI primitives
│   │   ├── icon/Icon.tsx
│   │   └── text/Text.tsx
│   └── TodoList.tsx
└── styles.css
```

---

## 🪄 Design System

You can use the built‑in **UI primitives** provided in `src/components/atoms/`:
- `<Text>` — used for consistent typography styles.
- `<Icon>` — renders icons from `assets` with a 24×24 size by default.

Example:

```tsx
<Text variant="subtitle" color="textSecondary">Health</Text>
<Icon name="heart" />
```

These components are small, but they demonstrate:
- A consistent API for UI elements
- Type‑safe design tokens
- Simple theme access and color usage

---

## 🧠 Interview Flow

The interviewer may guide you through steps such as:
1. Implementing a small feature or field (e.g., **add a Category field** for each todo item).
2. Using the design system components (`Text`, `Icon`).
3. Refactoring data structures or adding utility logic.
4. Handling a user story and breaking it into tasks.

This is not a speed test — it’s a chance to explore how you think, learn, and collaborate.

---

**Note:** We don’t expect pixel‑perfect implementation.  
We’re interested in *how* you think, collaborate, and adapt 🌱  
Good luck, and have fun building!

# 🎮 Tetris — React + TypeScript + SCSS

A classic Tetris game with levels, scoring, pause, and responsive controls.  
Built as a portfolio project to demonstrate front-end fundamentals: clean architecture, 
type safety, hand-written SCSS, and a readable git history.

**[▶ Play live](https://erep4.github.io/Tetris/)**  
**[📂 Source code](https://github.com/erep4/Tetris)**

![Game screenshot](./screenshot.jpeg)

---

## 📋 About

Tetris is a game where four-cell pieces fall onto a 10×20 board. The player moves 
and rotates them to fill horizontal rows; completed rows disappear. The game continues 
until a new piece cannot spawn.

The project is built as a **demonstration of front-end skills**: state management, 
side effects, pure functions, type safety, and responsive layout — everything relevant 
to a junior UI developer role.

---

## 🛠 Tech stack

| Technology | Role in the project |
|---|---|
| **React 18** | UI and state via custom hooks |
| **TypeScript** | Strict typing for game logic and components |
| **SCSS (BEM)** | Nesting, variables, modifiers, responsive styles |
| **Vite** | Build tool, dev server, HMR |
| **GitHub Actions** | CI/CD: auto-deploy to GitHub Pages on push to `main` |

---

## ✨ Features

### Game logic
- 7 tetrominoes (I, O, T, S, Z, J, L) with distinct colors
- Rotation with **wall-kick** (piece "pushes off" the wall)
- Collision detection against borders and occupied cells
- Piece merging, full-line clearing
- Scoring table: 100 / 300 / 500 / 800 for 1 / 2 / 3 / 4 lines × level
- Gravity acceleration with level (800 ms → 100 ms)
- Next-piece preview

### UI & UX
- **Responsive layout**: `clamp()` for cell sizing, media queries
- **Touch controls** for mobile (visible on screens ≤ 640px)
- Keyboard controls: arrows, space (hard drop), `P` (pause)
- Pause and game-over overlays with restart button
- Stats panel: score, level, lines
- Dark theme, visual feedback on interaction

### Engineering
- **Clean architecture**: game logic lives in `utils/` — pure functions, no React dependency
- **Type safety**: `import type`, `Record<K, V>`, union types, `Piece | null`
- **BEM naming** in SCSS (`.board__row`, `.app__stat`)
- **Readable git history**: conventional commits (`feat:`, `fix:`, `chore:`, `docs:`)
- **CI/CD**: GitHub Actions builds and deploys automatically

---

## 🏗 Architecture
src/
├── components/ # Presentational components
│ ├── Board/
│ │ ├── Board.tsx # Renders 20×10 grid + current piece
│ │ └── Board.scss
│ ├── Cell/
│ │ ├── Cell.tsx # Single cell (color by value)
│ │ └── Cell.scss
│ └── NextPiece/
│ ├── NextPiece.tsx # Next-piece preview
│ └── NextPiece.scss
├── hooks/
│ └── useTetris.ts # Game loop, state, effects
├── utils/
│ ├── board.ts # Pure functions: collisions, merge, clearing
│ └── tetrominoes.ts # Piece definitions, matrix rotation
├── types.ts # Shared types (Board, Piece, CellValue...)
├── App.tsx # UI composition
├── App.scss # Global styles + layout
└── main.tsx # Entry point


### Principles

**Functional core, imperative shell.**  
All game logic lives in `utils/` as pure functions: `isValidMove`, `mergePieceToBoard`, 
`clearFullRows`, `rotateMatrix`. They don't depend on React and are easy to test. 
The React layer (`useTetris`) only orchestrates calls and holds state.

**Immutability.**  
State is never mutated. `map`, spread (`{ ...piece }`), `filter` — instead of in-place 
changes. This is a React requirement and a safeguard against bugs.

**Separation of concerns.**  
`App` handles composition. `Board`, `Cell`, `NextPiece` are presentational components — 
they render what they're given. `useTetris` holds all logic and side effects.

---

## 🎮 Controls

| Key | Action |
|---|---|
| `←` `→` | Move left / right |
| `↑` | Rotate |
| `↓` | Soft drop |
| `Space` | Hard drop |
| `P` | Pause / resume |

On mobile devices — on-screen touch buttons below the board.

---

## 🚀 Run locally

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/tetris.git
cd tetris

# Install dependencies
npm install

# Dev server (http://localhost:5173)
npm run dev

# Production build into dist/
npm run build

# Preview the build (http://localhost:4173)
npm run preview

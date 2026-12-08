<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png">
    <img alt="ObjectLab: learn object-oriented programming in C#" src="docs/images/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://kylev202.github.io/objectlab/"><b>Live demo</b></a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="docs/teaching-design.md">Teaching design</a> ·
  <a href="docs/architecture.md">Architecture</a> ·
  <a href="docs/desktop.md">Desktop app</a>
</p>

<p align="center">
  <img alt="React 18" src="https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white">
  <img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white">
  <img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white">
  <img alt="546 tests" src="https://img.shields.io/badge/tests-546%20passing-2c7150?logo=vitest&logoColor=white">
  <a href="https://github.com/kylev202/objectlab/actions/workflows/deploy.yml"><img alt="Deploy" src="https://github.com/kylev202/objectlab/actions/workflows/deploy.yml/badge.svg"></a>
</p>

A learning app for object-oriented programming in C#, as a desktop
application or a static site. Theory and practice are one thing: every
concept arrives with code you can run, a diagram drawn from what you actually
wrote, and checks that say what is missing without handing over the answer.

<p align="center">
  <img alt="The ObjectLab home screen" src="docs/images/home.png" width="100%">
</p>

## Features

### Write real C#, run it in the browser

A C# interpreter runs your code on the spot, with no .NET install. Each lab step
has checks that say what is missing without giving away the answer.

<img alt="A lab step: the editor, its output and passing checks" src="docs/images/lab.png" width="100%">

### See the stack and the heap

Step through a run and watch the stack frames and heap objects change. Aliasing
stops being abstract once two references point at the same box.

<p align="center">
  <img alt="The memory view showing two array slots pointing at the same object" src="docs/images/memory.png" width="60%">
</p>

### Diagrams that match the code

UML class diagrams are drawn from the design, so the picture and the code
cannot disagree.

<img alt="A UML class diagram of an abstract Shape and three subclasses" src="docs/images/diagram.png" width="100%">

### Concept focus for exam revision

A readiness board tracks every concept. A wrong answer stays on the list until
you have read the note and answered two more questions on the same idea.

<img alt="The concept focus readiness board" src="docs/images/focus.png" width="100%">

### Light and dark

<img alt="The class diagram lesson in dark mode" src="docs/images/dark.png" width="100%">

## Quick start

Requires Node.js 18 or later.

```bash
git clone https://github.com/kylev202/objectlab.git
cd objectlab
npm install
npm run dev            # the site, at http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm test` | Run the test suite (Vitest) |
| `npm run build` | Type-check and build static output into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run dev:desktop` | The same app in the desktop shell, with hot reload |
| `npm run desktop:build` | Windows installer and portable exe in `release/` |

The web build deploys as static files to GitHub Pages, Netlify or Vercel; this
repo deploys to GitHub Pages on every push to `main`. The desktop build is the
same renderer in an Electron shell, so work is kept on disk instead of in a
browser's localStorage. See [docs/desktop.md](docs/desktop.md).

## Tech stack

- **UI:** React 18, TypeScript, CodeMirror 6
- **Engine:** a C# lexer, parser and generator-based interpreter written in TypeScript
- **Build and test:** Vite 5, Vitest 2
- **Desktop:** Electron, packaged with electron-builder

## Project layout

```
src/
  content/   lessons for each week, question banks and revision notes
  engine/    the C# lexer, parser, interpreter and checks
  tools/     UML layout, sequence diagrams, Parsons puzzles
  state/     progress, concept focus and desktop storage
  ui/        React components: lessons, workbench, editor, panels
docs/        design notes and screenshots
```

## Documentation

| Doc | What is in it |
|---|---|
| [Teaching design](docs/teaching-design.md) | Why it is built this way, concept lessons, concept focus, the tools, personalisation, content and checkpoints, adding a week |
| [Architecture](docs/architecture.md) | The C# engine and the editor |
| [Desktop app](docs/desktop.md) | Commands, where the work lives, moving between machines, shell details |
| [Visual design](docs/visual-design.md) | The look of it: type, colour, one scale and one set of components |

## Known limits

- The editor chunk is **523 KB (174 KB gzipped)**, mostly CodeMirror. It is
  lazy-loaded, so the first paint costs 338 KB (105 KB gzipped) and concept
  steps never pay for it — but a lab step on mobile data still does. The desktop
  build reads both off disk, so this only costs the web build anything.
- The interpreter is a **subset**. It is not a substitute for `dotnet build` —
  students still write and submit their real project in VS Code.
- `editable` regions on exercises are advisory, not enforced in the editor.
- The desktop build is unsigned. Windows SmartScreen will warn on first run
  until someone buys a code-signing certificate.
- Only Windows targets are built here. The macOS and Linux blocks in
  `electron-builder.yml` are written but have not been run.

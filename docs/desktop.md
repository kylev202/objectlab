# Desktop app

[← Back to README](../README.md)

## The desktop app

| Command | What it does |
|---|---|
| `npm run dev:desktop` | Vite dev server inside the Electron window; edits hot-reload |
| `npm run desktop:start` | The built app in the real shell — what a student will see |
| `npm run desktop:pack` | Unpacked app in `release/win-unpacked/`, no installer |
| `npm run desktop:build` | `ObjectLab <version>.exe` (NSIS installer) and a portable exe |
| `npm run icons` | Redraws `build/icon.ico` and `build/icon.png` from `scripts/make-icon.mjs` |

### Where the work lives

Everything a student does — their code on every step, completed steps, quiz
answers, hints they have spent, their profile, their last position — is one JSON
file:

| | |
|---|---|
| Windows | `%APPDATA%\ObjectLab\data\progress.json` |
| macOS | `~/Library/Application Support/ObjectLab/data/progress.json` |
| Linux | `~/.config/ObjectLab/data/progress.json` |

`desktop/store.cjs` guarantees three things about that file:

1. **Writes are atomic.** New contents go to a temp file which is then renamed
   over the real one, so a crash mid-write leaves the whole old file or the
   whole new one — never a half-written mixture.
2. **The last good copy is kept**, as `progress.backup.json`.
3. **A corrupt file is never silently dropped.** It is moved aside with a
   timestamp and the backup is promoted, so a student who has lost a week of
   work still has the evidence.

The uninstaller leaves the data folder alone.

Typing in the editor updates state on every keystroke, so the renderer hands
state to the main process and *the main process* debounces the disk write —
the editor never waits on the filesystem, and the last edit of a session is
flushed when the window closes.

### Moving between machines

**File → Export progress** (`Ctrl+Shift+E`) writes the whole store to a file the
student picks; **Import progress** (`Ctrl+Shift+I`) reads one back. Both are in
the command palette too, and in the sidebar footer under "Your work is saved".
There is no account and nothing is uploaded — that file is the only way work
moves, which is also the honest thing to tell a student before they rely on it.

### Shell details

- The title bar is the app's own topbar; Windows and Linux draw the window
  buttons over it, macOS keeps its traffic lights. Colours follow the in-app
  theme, because only the main process can set them.
- Window size, position and maximised state are remembered.
- Links to real documentation open in the student's browser; the window itself
  cannot navigate away from the app.
- The renderer is sandboxed with `contextIsolation` on. It gets a named list of
  things it may ask for (`desktop/preload.cjs`) and no Node access — no path
  from the renderer ever reaches the filesystem, and the export location comes
  from an OS dialog.

> **If the window never appears and you get a stack trace about `ipcMain`:**
> something in your environment exports `ELECTRON_RUN_AS_NODE=1` — VS Code's
> integrated terminal does. Both npm scripts strip it before launching; a bare
> `electron desktop/main.cjs` does not.

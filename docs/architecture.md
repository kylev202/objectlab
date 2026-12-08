# Architecture

[← Back to README](../README.md)

## The C# engine

A C# interpreter written in TypeScript (`src/engine/`), covering the subset
weeks 1–12 need: classes, fields, properties, constructors with `: this()` and
`: base()`, inheritance, `virtual`/`override`/`abstract`, interfaces, `List<T>`,
`Dictionary<K,V>`, arrays, exceptions, and generics-lite.

It is a tree-walking interpreter where **every eval function is a generator**.
That single decision is what makes the teaching tools possible:

| File | Role |
|---|---|
| `lexer.ts` | Tokens with 1-based line/col |
| `parser.ts` | Recursive descent with backtracking for C#'s three ambiguous spots |
| `values.ts` | Value/heap model — value types on the stack, reference types on the heap |
| `interpreter.ts` | Generator-based evaluator; yields a `Tick` before each unit of work |
| `builtins.ts` | Console, Math, string, collections, and an NUnit shim |
| `splashkit.ts` | SplashKit on an HTML canvas |
| `runner.ts` | Drives the generator; produces snapshots, call traces, test results |
| `checks.ts` | Evaluates a step's checks and writes the failure messages |

Because the driver holds the generator, one implementation gives:

- **Step-through debugging and time travel** — snapshot stack + heap per tick
- **A live SplashKit game loop** — `RefreshScreen()` yields, the driver resumes
  on `requestAnimationFrame`, so ShapeDrawer is genuinely interactive
- **Infinite-loop protection** — the budget lives in the driver, so a runaway
  loop reports *"is there a loop that never ends?"* instead of hanging the tab
- **Full stack/heap visibility** at any moment

Draining the generator in a tight loop is the fast path for running tests.

### Fidelity where it is assessed

The interpreter is deliberately correct on the things the course examines:

- `int` arithmetic **wraps at 32 bits** in an unchecked context, because the Counter task
  asks students to explain exactly that
- `7 / 2` is `3`; `7.0 / 2` is `3.5`
- `bool` prints as `True`/`False`, .NET style
- Strings are heap-allocated and interned, so the memory diagram tells the truth
  that Week 3 teaches
- Private fields are genuinely inaccessible from outside — encapsulation is
  enforced, not described
- `base.Property` dispatches **non-virtually** (a virtual re-resolve would
  recurse forever)
- C#'s "Color Color" rule works, because the ShapeDrawer task's UML requires
  `public Color Color { get; set; }` on `Shape`

### Error messages are teaching material

```
The name 'Total' does not exist here.
  → Did you mean 'total'? C# is case-sensitive.

'Go' is a method — did you forget the parentheses?
  → Write Go() to call it.

'GameObject' is abstract, so it cannot be created directly.
  → That is the point of 'abstract': GameObject describes what its children
    share, but is never a real object itself. Create one of its subclasses.

Your program ran for too long, so I stopped it.
  → This almost always means a loop never reaches its stopping condition.
```

---

## The editor

The workbench is laid out like the IDE the students move to next: a file tab, a
breadcrumb, the editor, a resizable results panel, a status bar. The parts that
matter are not chrome:

- **Completion is not a keyword list.** It re-runs the app's own parser on
  every pause and offers the classes, fields, properties and locals the student
  actually wrote. After a dot, the declared type of the receiver decides the
  list — and a `private` member is not offered from outside, because the
  interpreter would refuse it anyway.
- **Squiggles carry the teaching hint.** The linter and the last run both feed
  the same gutter, so *"Did you mean 'total'? C# is case-sensitive"* lands on
  the line that caused it.
- **Semantic colouring.** The grammar is Java's, which tags a class name and a
  local variable identically as one `Definition`. The symbol index knows the
  difference, so type names and call targets are coloured from the student's
  declarations by a decoration overlay — which also covers the dozen keywords
  C# has and Java does not.
- **Hovers** show a declaration signature; the **breadcrumb** answers "which
  method am I in?" without folding.

`Ctrl/Cmd+Enter` runs, `Ctrl/Cmd+K` opens a command palette over every lesson
and step, `Alt+←/→` changes step, and both dividers drag (and remember where
they were put).

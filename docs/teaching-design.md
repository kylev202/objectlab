# Teaching design

[← Back to README](../README.md)

## Why it is built this way

Lab task sheets are often pages of prose that interleave theory, UML, C#
syntax rules and instructions inside single numbered steps. Students hit them
before they have the concepts, and the personalised requirements ("the last four
digits of your student ID") are buried in sentences.

Three decisions follow from that:

**1. Two-minute steps.** Borrowed from freeCodeCamp: each step teaches exactly
one idea and should be finishable in about two minutes. The Counter task becomes eleven
steps instead of fifteen mixed-purpose ones.

**2. The tools do the explaining.** Rather than describing the stack and the
heap, the site draws them from the student's own run. Rather than asking them to
draw a UML diagram in Draw.io, it generates one from their code.

**3. No solutions, ever.** Each task is meant to be explained afterwards, in
your own words. Checks report what is missing; hints escalate from a nudge to a
structural description but never contain the answer. There is no reveal button.
`src/content/__tests__/week2.test.ts` asserts this — hints are pattern-checked
against the code they must not contain.

---


## Concept lessons

A lab step has a built-in reason to engage: the checks are red until you write
the code. A concept step has none, and the failure mode is a student who scrolls
to the bottom, presses **Mark as read**, and arrives at the Counter task having absorbed
nothing. Three block types exist to close that gap, and they share one rule:
**the page does not hand anything over until the student has committed.**

| Block | What it asks for | Why it is here |
|---|---|---|
| **predict** | Commit to what a program prints *before* it runs | A demo you scroll past teaches nothing. The same demo teaches a lot once you have been wrong about it — so there is no Run button until a prediction is on the record, and the result is shown next to what you said |
| **parsons** | Put scrambled lines into the right order | Ordering code exercises the same mental model as writing it without the syntax tax, which is what a concept lesson wants — it proves you know what a constructor is for without also loading the editor |
| **recall** | Write the explanation from memory, then mark it yourself against a checklist | Understanding shows when you can explain it. Recognising the right answer in a list of four is not that drill; producing it from a blank page is |

The `quiz` block also carries per-option feedback (`why[]`), because a student
who picked C needs to know what C *would* have been true of, not only that it
was not B.

**A concept step is finished when its questions are answered**, not when it has
been scrolled past. `Mark as read` only appears on steps that ask nothing; the
rest tick themselves off, and the step footer says how many are still open.

### Predict blocks cannot drift from reality

The worst bug this repo could ship is a predict block that claims a program
prints one thing while the engine prints another: the student commits, is told
they were wrong, and is taught something false. So every predict block declares
what really happens —

```ts
expect: { output: 'True\nFalse\nTrue' }      // or { errorContains: 'read-only' }
```

— and `week2.test.ts` runs the code through the interpreter and asserts it. The
same test checks that no *wrong* option is accidentally the real output, and
that a right option written as program output is exactly the program's output.
Parsons puzzles are parsed, so the solved order is real C#, and their scramble
(derived from the lines, not randomised) is asserted never to open solved.

---

## Concept focus — preparing for an exam

The lessons teach a week at a time, in order, with an editor open. An exam is
the opposite shape. The midsemester practice test is **10 multiple-choice
questions, 20 minutes, closed book, drawn from anywhere in Weeks
1&ndash;5**; preparing for it is not "do the lessons again" &mdash; it is
finding the handful of ideas you are still shaky on and fixing those. So
Concept Focus is a separate mode, indexed by **concept** rather than by week.

The mode is scoped by **which exam**. A segmented control at the top of its
rail picks between the **midsemester test** and the **final**, and the home
page carries both as cards plus a strip of chips straight into any week's
revision notes.

The final covers Weeks 1&ndash;11: theory from Weeks 6&ndash;11, and code
analysis from the whole course.

| Screen | What it is for |
|---|---|
| **Readiness board** | 34 concept tiles across five weeks, coloured by mastery, plus a single *do this next* recommendation. One instruction, not a menu &mdash; a student four days out does not need options |
| **Revision notes** | Condensed notes for each week, rendered with the same blocks the lessons use, so a comparison table looks identical to where it was first taught |
| **Weekly quiz** | Three lengths of sitting &mdash; one question per concept, three per concept, or the whole week. Immediate feedback, because a correction only lands while the reasoning is still in mind |
| **Mock paper** | Ten questions, a clock that does not pause, no feedback until you submit, and a marked paper with a per-week breakdown afterwards |

The bank behind all of this holds **353 questions** across the five weeks
(66&ndash;81 per week, at least six on every concept). It is deep enough that
the length of a sitting becomes the student's choice rather than the bank's,
and that re-sitting a week asks genuinely different questions: the draw is
seeded on how much of the week has already been attempted, and it round-robins
over concepts so every sitting covers the whole week before repeating an idea.

### The rule the mode turns on

**A wrong answer opens a fix-up against the concept it tested, and the fix-up
closes only when the student has (a) read the revision note for that concept
and (b) answered two further questions on it correctly.**

Both halves are deliberate. Without the reading requirement a student clears a
fix-up by guessing again until it lands, which teaches nothing. Without the
two-correct requirement, reading is enough &mdash; and reading something is not
evidence you understood it. Progress stays visible while the note is unread
(the streak counts up), so the requirement reads as a gate rather than a
punishment. A fresh miss reopens the gate even mid-streak: right, then wrong
again, is not evidence either.

Questions missed **on a mock paper** open fix-ups exactly like questions missed
in a drill. Questions left **blank** do not &mdash; running out of time is a
pacing problem, and filling the board with red the student cannot act on would
bury the mistakes that matter.

### What the mode refuses to do

- **It does not adapt the mock paper.** A practice paper that quietly asks only
  what you are bad at is useless as a score you can trust, and trusting the
  score is the whole point of sitting one. Every paper is two questions per
  week, with at least two harder than a revision-quiz question.
- **It does not show the concept name during a live paper.** "ENCAPSULATION"
  above the question narrows four options to one, and the real paper gives no
  such hint. The label appears only once the answer is out.
- **It does not re-ask the question you just had explained to you.** A fix-up
  draws unseen questions first, and every concept carries at least three &mdash;
  in practice six to twelve &mdash; so it never has to fall back.

Question lists are captured when a drill opens, not derived on each render.
Both derivations read the answers so far &mdash; a fix-up sorts by least
recently attempted, a weekly quiz seeds on how much of the week has been tried
&mdash; so deriving them live would reshuffle the list the instant an answer
landed, and question 2 would become a different question between reading it and
pressing Next.

## The tools

| Tool | What it does | Where it earns its keep |
|---|---|---|
| **Memory** | Stack frames and heap objects, scrubbable step by step, with reachability shading | The Counter task aliasing trap: `myCounters[2] = myCounters[0]` creates **two** objects, not three |
| **Diagram** | UML class diagram generated from the student's code | Association vs aggregation, drawn from their own fields |
| **Sequence** | UML sequence diagram recorded from a run | Week 3's lifelines and activation boxes, on their code |
| **Canvas** | SplashKit rendered to `<canvas>`, with live mouse/keyboard | ShapeDrawer runs before MSYS2 is installed |
| **Checks** | Per-requirement pass/fail with targeted failure messages | Replaces "it doesn't work" |
| **Editor** | Completion, hovers and squiggles driven by the student's own parse | Discovering `Console.WriteLine` without alt-tabbing to the docs |

---

## Personalisation

Enter a first name and student ID once. Every personalised task requirement is
derived and substituted into task text, seed code and generated checks.

| Task | Requirement | Derived |
|---|---|---|
| 2.1 #12 | reset to `21474836XXXX` | last four digits |
| 2.2 #4 | Azure if first name A–L, else Chocolate | first letter |
| 4.1 #12 | Azure if A–**K**, else Chocolate | note the different range |
| 4.1 #12 | `param` = `1XX` | last two digits |
| 5.1 #19 | outline `(5 + X)` px | last digit |
| 5.2 | `PrivilegeEscalation` pin | last four digits |

Stored in the app's data file on the desktop, in `localStorage` on the web.
Nothing is sent anywhere either way.

> The site flags that the Counter task's literal `21474836XXXX` exceeds `int.MaxValue`
> and cannot compile — then uses that as the way into the unchecked-overflow
> question the task is really asking.

---

## Content

Week 2 is complete and validated:

| Lesson | Kind | Steps |
|---|---|---|
| What an object actually is | concept | 6 |
| Build the Counter | lab | 11 |
| References: two names, one object | concept | 5 |
| Encapsulation, and why the compiler is on your side | concept | 6 |
| A Basic Shape | lab | 4 |
| Week 2 checkpoint | quiz | 10 |
| Lab interview drill | interview | 8 questions |

The references lesson sits **after** The Counter task on purpose. Students meet
`myCounters[2] = myCounters[0]` inside the lab, where it is a trap they fall
into; the concept lesson then generalises it into the rule it is an instance of
— value types versus reference types, what a method parameter really receives,
and what `null` is. Concrete first, then the rule.

Every exercise has a reference solution in the test suite that must pass its own
checks, **and** a near-miss solution that must fail — so a check that does not
actually catch the mistake it is about will fail CI.

### Checkpoints

Every week ends with a **checkpoint** lesson (`kind: 'quiz'`) sitting between
the last lab and the interview drill. It teaches nothing. It asks the week back
in five different shapes — free recall into a blank box, multiple choice, a
program to trace with the interpreter, a scrambled class to reorder, and a
closing set written the way the midterm writes them. The variety is the point:
picking the right option out of four is not the same as having the idea, and
the quickest way to find that out is to ask for it in a shape that was never
rehearsed.

The traces are not decoration. Every `predict` block is executed against the
real interpreter in the test suite, and its claimed output must match, so a
checkpoint can never quietly teach something false.

### Adding a week

Content is data (`src/content/week2.ts`), so a new week is one file plus a line
in `WEEKS` in `src/ui/App.tsx`. Blocks available: `text`, `callout`, `code`,
`runnable`, `compare`, `umlSpec`, `table`, `quiz`, `predict`, `parsons`,
`recall`. Checks available: `output`,
`outputContains`, `outputMatches`, `runsClean`, `structure`, `nunit`,
`expression`, `forbid`.

Markdown lives in template literals, so **escape inline-code backticks** as
`` \` ``.

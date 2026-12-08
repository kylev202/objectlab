# Visual design

[← Back to README](../README.md)

## The look of it

Three bundled typefaces, no network fetch: **Fraunces** for headings (a warm
serif with a SOFT axis — this is an app about reading and explaining code),
**Instrument Sans** for the interface, and **JetBrains Mono** for anything the
student types or the machine prints. They ship as latin-subset variable fonts,
about 190 KB in total, because a lab-room proxy is not something a first-year
should have to debug.

Colour is one warm paper-coloured neutral ramp plus a small set of meanings:
terracotta for "you are here", green for pass, red for fail, violet for the
heap. Radii mean something — pills for chips, small for controls, larger for
surfaces you read inside of — and borders do most of the separating, because a
page of soft-shadowed white rectangles reads as a template rather than as a
document. Callouts are a rule in the margin and a label, not five pastel slabs.

That distinction is load-bearing on a concept page, which mixes things to read
with things to do. **A rule in the left margin means read this; a full border
with a tinted band across the top means the page is waiting on you.** All three
ask blocks share that one grammar and differ only in the word on the band, so
none of them gets a colour of its own to be pretty with: terracotta means "your
turn" for the same reason it means "you are here" in the sidebar, and green and
amber stay reserved for how the answer turned out. Once an ask is settled its
band records the outcome instead of the invitation.

Both themes define `--on-fill`, the ink for text on a filled accent or pass/fail
surface: white in light, near-black in dark, because the dark theme's fills are
pale and a white label on mint green is the classic dark-mode mistake.

### One scale, one set of components

Concept focus has its own point of view &mdash; it is exam stationery, not more
lessons, so the board is hairline-ruled rather than carded and the mock paper's
clock is the loudest thing on it. It does **not** get its own type scale.

Every size in the mode comes from the steps the rest of the app already uses
(46 / 33 / 27 / 23 / 18 / 17 for serif, 15 down to 9.5 for the interface), with
letter-spacing tightening as size grows. Section rules are the small uppercase
sans of `.home-heading`, not serif headings. There are two button sizes in this
codebase &mdash; the base one for content actions and a small one for sidebar
chrome &mdash; and the mode uses those two, not a third.

Where an element is genuinely the same component, it wears the same class
rather than a look-alike rule: a focus question's stem, options and A&ndash;D
markers are `quiz-q`, `quiz-opt` and `quiz-marker`, the lesson quiz's own. Two
rules styled alike today drift apart the first time one is touched, and the
only state the mode adds is `picked` &mdash; an option chosen but not yet
marked, which a lesson quiz never has because it marks immediately.

The navigation panel is the same case, and was the worst offender before it was
fixed: focus mode had a `.focus-rail` that was a near-miss reimplementation of
the lesson sidebar &mdash; 216px against 274px, sunken against raised, its own
heading sizes, its own link sizes, and an inset box-shadow where the sidebar
uses a `::before` bar for the active marker. It is now built from the sidebar's
own parts: `.sidebar` for the box, a sticky `.side-week` header carrying a
progress bar, `.side-heading` for the group labels and `.lesson-link` for every
destination, with per-week readiness on `.lesson-bar` exactly as the lesson list
shows per-lesson completion. Switching between the two should feel like
changing what the panel lists, not like changing app. All that is left in the
mode's own stylesheet is the way back out and the count of outstanding
mistakes, and the count is a `kind-chip` dot rather than a badge, because five
bordered pills in a column is the look of a component library.

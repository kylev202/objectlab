/**
 * The exams Concept Focus prepares for.
 *
 * Two practice exams: a midsemester test over Weeks 1-5 (ten multiple-choice
 * questions, twenty minutes, closed book) and a final over Weeks 1-11 (twenty
 * questions, forty minutes, closed book). Each piece of revision material
 * says which exam it belongs to.
 *
 * The final is *not* Weeks 6-11 only: its theory comes from Weeks 6-11, but
 * its code-analysis questions come from the whole course. So the final's
 * `weeks` is every week, and the questions written for the midsemester are
 * not dead weight — they are the code-analysis half of the final.
 */

export type ExamId = 'midsem' | 'final';

export interface Exam {
  id: ExamId;
  /** Full name, for headings. */
  name: string;
  /** Two or three letters, for the tab. */
  short: string;
  /** When it happens, or what is known about when. */
  when: string;
  /** Format in one line, or what is known about the format. */
  format: string;
  /** One sentence for the card on the home page. */
  blurb: string;
  /**
   * Weeks the exam covers. For the final this is the course as a whole, which
   * runs past what the app has been built up to.
   */
  scope: string;
  /**
   * Weeks with revision notes and a question bank behind them. Empty means
   * the tab has nothing to study yet and says so.
   */
  weeks: number[];
  /**
   * Weeks the exam covers that have no revision material written. Shown on
   * the Final tab so the gap is visible rather than implied.
   */
  missing: number[];
  ready: boolean;
  /** How many questions a mock paper for this exam holds. */
  length: number;
  /** How long a mock paper for this exam allows, in minutes. */
  minutes: number;
  /**
   * How many of a mock paper's questions come from each week.
   *
   * Written out per week rather than computed, because the two papers are
   * shaped differently on purpose: the midsem spreads evenly over five
   * weeks, while the final is weighted toward Weeks 6-11, which is where its
   * theory comes from. Must sum to `length`.
   */
  blueprint: Record<number, number>;
}

export const EXAMS: Exam[] = [
  {
    id: 'midsem',
    name: 'Midsemester test',
    short: 'Midsem',
    when: 'after Week 5',
    format: '10 multiple-choice questions · 20 minutes · closed book',
    // Deliberately not a restatement of `format` — the card shows both, one
    // under the other, and saying "ten questions in twenty minutes" twice was
    // the first thing that looked wrong on screen.
    blurb:
      'Revision notes for all five weeks, a quiz per week, and mock papers under the clock — and anything you get wrong stays on a list until you have revised it and proved it.',
    scope: 'Weeks 1–5',
    weeks: [1, 2, 3, 4, 5],
    missing: [],
    ready: true,
    length: 10,
    minutes: 20,
    blueprint: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2 },
  },
  {
    id: 'final',
    name: 'Final-term test',
    short: 'Final',
    when: 'after Week 11',
    format: '20 questions · 40 minutes · closed book',
    blurb:
      'Twice the paper the midsemester was, over the whole course. Theory from Weeks 6–11, code analysis from anywhere in Weeks 1–11 — which is why the first half is still on it.',
    scope: 'Weeks 1–11',
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    missing: [],
    ready: true,
    length: 20,
    minutes: 40,
    /*
     * Twelve from Weeks 6-11, eight from Weeks 1-5.
     *
     * Theory from Weeks 6-11, code analysis from anywhere, made literal —
     * rather than twenty questions spread flat over eleven weeks, which would
     * have made the second half of the course a minority of its own paper.
     * Two per week for the theory weeks, and the earlier weeks share the
     * remaining eight, weighted to Weeks 3-5, where the code-analysis
     * material (memory, passing objects to methods) lives.
     */
    blueprint: { 1: 1, 2: 1, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2, 9: 2, 10: 2, 11: 2 },
  },
];

export const EXAM_BY_ID: Record<ExamId, Exam> = {
  midsem: EXAMS[0],
  final: EXAMS[1],
};

/** The exam a student should land on by default: the first one not yet sat. */
export const DEFAULT_EXAM: ExamId = 'midsem';

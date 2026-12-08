/**
 * Resolves the per-student values some tasks use.
 *
 * Several tasks have personalised requirements:
 *   the Counter task #12  reset to 21474836XXXX      (XXXX = last four of student ID)
 *   the Shape task #4   Azure if first name A-L, else Chocolate
 *   the ShapeDrawer task #12  Azure if first name A-K, else Chocolate; param = 1XX
 *   the multiple-shapes task #19  outline (5 + X) px wide    (X = last digit)
 *   the test-suite task      PrivilegeEscalation pin    (last four of student ID)
 *   the shape-kinds task #18  MyRectangle default (100+XX) square, MyCircle radius (50+XX)
 *   the shape-kinds task #26  up to X parallel lines     (X = last digit, 0 reads as 5)
 *
 * Students routinely get these wrong, or lose time re-deriving them. Entered
 * once, they render into every task statement, seed file and generated test.
 */

export interface StudentProfile {
  firstName: string;
  studentId: string;
}

export const DEFAULT_PROFILE: StudentProfile = { firstName: '', studentId: '' };

export interface ResolvedTokens {
  first: string;
  id: string;
  /** Last digit, last two, last four. */
  X: string;
  XX: string;
  XXXX: string;
  /** The Shape task rule: first letter A-L -> Azure, else Chocolate. */
  color2: string;
  /** The ShapeDrawer task rule: first letter A-K -> Azure, else Chocolate. */
  color4: string;
  /** The Shape task / 4.1 / 6.1: shape size argument — 1 followed by XX, i.e. 100 + XX. */
  shapeParam: string;
  /** The multiple-shapes task: black outline width in pixels. */
  outlineWidth: string;
  /** The shape-kinds task: MyCircle's default radius, 50 + XX. */
  circleRadius: string;
  /** The shape-kinds task: how many parallel lines the L key draws. X, but 0 reads as 5. */
  lineCount: string;
  /** The Counter task #12, exactly as the task writes it. */
  resetLiteral: string;
  /** Whether that literal actually fits in a C# int (it does not). */
  resetLiteralFitsInt: boolean;
}

const INT_MAX = 2147483647;

function digitsOf(studentId: string): string {
  const d = (studentId || '').replace(/\D/g, '');
  return d || '0000';
}

function initial(firstName: string): string {
  const c = (firstName || '').trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : 'A';
}

export function resolveTokens(profile: StudentProfile): ResolvedTokens {
  const digits = digitsOf(profile.studentId);
  const X = digits.slice(-1);
  const XX = digits.slice(-2).padStart(2, '0');
  const XXXX = digits.slice(-4).padStart(4, '0');
  const letter = initial(profile.firstName);

  const resetLiteral = `21474836${XXXX}`;

  return {
    first: profile.firstName.trim() || 'your name',
    id: profile.studentId.trim() || 'your student ID',
    X,
    XX,
    XXXX,
    color2: letter <= 'L' ? 'Azure' : 'Chocolate',
    color4: letter <= 'K' ? 'Azure' : 'Chocolate',
    shapeParam: `1${XX}`,
    outlineWidth: String(5 + Number(X)),
    circleRadius: String(50 + Number(XX)),
    lineCount: X === '0' ? '5' : X,
    resetLiteral,
    resetLiteralFitsInt: Number(resetLiteral) <= INT_MAX,
  };
}

const TOKEN = /\{\{(\w+)\}\}/g;

/** Substitute {{token}} placeholders anywhere in content or seed code. */
export function personalize(text: string, tokens: ResolvedTokens): string {
  return text.replace(TOKEN, (whole, key: string) => {
    const v = (tokens as unknown as Record<string, unknown>)[key];
    return v === undefined ? whole : String(v);
  });
}

/** True once the profile is complete enough to render personalised tasks. */
export function isProfileComplete(p: StudentProfile): boolean {
  return p.firstName.trim().length > 0 && digitsOf(p.studentId).length >= 4 && /\d/.test(p.studentId);
}

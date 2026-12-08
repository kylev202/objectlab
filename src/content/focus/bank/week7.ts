/**
 * Week 7 question bank — common implementation issues.
 *
 * A high-yield week for the final: debugging unknown errors, reading API
 * documentation and overloading rules all come up.
 */

import type { FocusQuestion } from '../types';

export const WEEK7: FocusQuestion[] = [
  // ------------------------------------------------------- overloading
  {
    id: 'w7-overload-invalid-names',
    conceptId: 'overloading',
    code: `public void Log(int level) {}
public void Log(int code) {}`,
    question: 'The compiler rejects these two methods. Why?',
    options: [
      'Parameter names aren\'t part of the signature, so both are `Log(int)`',
      'A class can never reuse a method name',
      'The parameter names need to be more different',
      'It\'s fine; C# uses the name at the call site',
    ],
    answer: 0,
    why: [
      '',
      'Reusing a name is what overloading is. These two just don\'t differ in a way that counts.',
      'Backwards: they fail *because* only the names differ.',
      'Named arguments exist, but they never make identical signatures distinct.',
    ],
    explain:
      'A signature is the method name plus the number, order and types of its parameters. `level` and `code` change none of those, so `Log(int)` is declared twice.',
  },
  {
    id: 'w7-overload-return-type',
    conceptId: 'overloading',
    code: `public void Scale(double factor) {}
public double Scale(double amount) {
    return amount * 2;
}`,
    question: 'What does the compiler say about this pair?',
    options: [
      '"Already defines a member": return types aren\'t part of the signature',
      'Nothing; different return types make valid overloads',
      'It compiles but fails at runtime',
      'It gives a warning and uses the first one',
    ],
    answer: 0,
    why: [
      '',
      'The usual wrong answer. Overload resolution never looks at the return type.',
      'It\'s caught at compile time.',
      'It\'s a hard error, not a warning.',
    ],
    explain:
      'Both are `Scale(double)`. If return types counted, `Scale(2.0);` on its own line would be ambiguous, which is roughly why the rule exists.',
  },
  {
    id: 'w7-overload-valid',
    conceptId: 'overloading',
    question: 'Which pair of methods can live in the same class?',
    options: [
      '`Save(string path)` and `Save(Stream output)`',
      '`Save(string path)` and `Save(string file)`',
      '`void Save(string p)` and `bool Save(string p)`',
      '`Save()` and `Save()`',
    ],
    answer: 0,
    why: [
      '',
      'Only the parameter name differs.',
      'Only the return type differs.',
      'Identical in every way.',
    ],
    explain:
      '`string` and `Stream` are different **types**, so the signatures really differ and the compiler can always tell which call is meant.',
  },
  {
    id: 'w7-overload-count',
    conceptId: 'overloading',
    question: 'Which pair is a legal overload?',
    options: [
      '`Greet(string name)` and `Greet(string name, string title)`',
      '`Greet(string name)` and `Greet(string who)`',
      '`string Greet(int n)` and `int Greet(int n)`',
      '`Greet(int a, int b)` and `Greet(int b, int a)`',
    ],
    answer: 0,
    why: [
      '',
      'Same single `string` parameter; only the name changed.',
      'Only the return type differs.',
      'Still `(int, int)` both times. Swapping names changes nothing.',
    ],
    explain:
      'A different **number** of parameters is one of the three ways to overload, along with different types and a different order of types.',
  },
  {
    id: 'w7-overload-three-ways',
    conceptId: 'overloading',
    question: 'Overloaded methods must differ in which of these?',
    options: [
      'The number, order or type of their parameters',
      'Their return type, parameter names, or access modifier',
      'The name of the method only',
      'The class they are declared in',
    ],
    answer: 0,
    why: [
      '',
      'None of these three is part of a signature. This option is the complete list of things that do *not* work.',
      'Overloads share a name by definition — that is what makes them overloads.',
      'Methods in different classes are unrelated and never conflict, so no overloading question arises.',
    ],
    explain:
      'Three things, and only these three: how many parameters, what types they are, and what order those types come in.',
  },

  // ------------------------------------------------------------- scope
  {
    id: 'w7-scope-duplicate',
    conceptId: 'scope',
    question: 'Inside one method, you write `int total = 0;` and later `int total = 5;` in the same block. What happens?',
    options: [
      'Compile error: `total` is already declared in this scope',
      'Runtime error when `total` is next read',
      'The second line silently replaces the first',
      'C# quietly renames one of them',
    ],
    answer: 0,
    why: [
      '',
      'It never gets to run; the compiler refuses.',
      'That\'s how assignment works. Declaring the same name twice in one scope isn\'t allowed.',
      'Nothing is renamed for you.',
    ],
    explain:
      'Each scope allows one variable of a given name, and the clash is caught before the program builds.',
  },
  {
    id: 'w7-scope-shadow',
    conceptId: 'scope',
    code: `public class Shop
{
    static int count = 7;

    static void Main()
    {
        int count = 3;
        Console.WriteLine(count);
    }
}`,
    question: 'What is printed?',
    options: [
      '`3`',
      '`7`',
      'A compile error, because `count` is declared twice',
      '`0`',
    ],
    answer: 0,
    why: [
      '',
      'The field is still 7, but the plain name `count` inside `Main` means the local.',
      'Tempting, but these are two **different** scopes, a field and a local, so there\'s no duplicate.',
      'Both are given values; nothing is left at a default.',
    ],
    explain:
      'This is legal **shadowing**: the local hides the field inside `Main`, and the nearest declaration wins. The field is still there as `Shop.count`.',
  },
  {
    id: 'w7-scope-local-visibility',
    conceptId: 'scope',
    question: 'Where is a variable declared inside a method visible?',
    options: [
      'Only inside that method',
      'Anywhere in the class that declares the method',
      'Anywhere in the same namespace',
      'Anywhere in the program, if it is declared `public`',
    ],
    answer: 0,
    why: [
      '',
      'That would make it a field. Where a variable is declared is what decides its scope.',
      'Namespaces group types, not variables.',
      'A local variable cannot be `public` at all — access modifiers apply to members, not locals.',
    ],
    explain:
      'Local scope. The variable comes into existence when the method runs and is gone when it returns — which is also why its value does not survive the call.',
  },
  {
    id: 'w7-scope-block',
    conceptId: 'scope',
    code: `for (int i = 0; i < 3; i++)
{
    int total = i * 2;
}

Console.WriteLine(total);`,
    question: 'What is wrong with this code?',
    options: [
      '`total` is declared inside the loop body, so it does not exist at the `WriteLine`',
      'Nothing — `total` holds 4 after the loop',
      '`i` cannot be declared inside the `for` statement',
      '`total` is declared three times, which is a duplicate declaration',
    ],
    answer: 0,
    why: [
      '',
      'It would hold 4 on the last iteration, but the variable is gone by the time the loop ends.',
      'Declaring the counter in the `for` is completely normal.',
      'Each iteration enters a fresh block, so there is never more than one `total` alive at once. This is not a duplicate.',
    ],
    explain:
      'A block `{ }` is a scope too, not just a method. To use a value after a loop, declare it before the loop.',
    stretch: true,
  },

  // ------------------------------------------------- reading error messages
  {
    id: 'w7-debug-practice',
    conceptId: 'reading-errors',
    question: 'Your program throws an exception you\'ve never seen before. What\'s the best first move?',
    options: [
      'Read the message and stack trace to find where it started',
      'Run it again and hope',
      'Delete lines at random until it stops',
      'Restart your editor',
    ],
    answer: 0,
    why: [
      '',
      'Running again doesn\'t change why it failed.',
      'That can hide a symptom without finding the cause, leaving a broken program and a false sense it\'s fixed.',
      'Restarting fixes tool problems, not bugs in your code.',
    ],
    explain:
      'The message and stack trace are free diagnostics. Read the trace from where the error surfaced back towards the call that caused it.',
  },
  {
    id: 'w7-stack-trace-line',
    conceptId: 'reading-errors',
    question: 'What does the line number reported with an exception tell you?',
    options: [
      'Where the symptom surfaced — the root cause may be several calls earlier',
      'Exactly which line contains the bug, always',
      'Which line the program will resume at after the exception',
      'The line where the variable involved was declared',
    ],
    answer: 0,
    why: [
      '',
      'Frequently it is where the bug is, which is why this trap works — but a null arriving from three calls away surfaces here, not where it was created.',
      'Execution does not resume after an unhandled exception; it unwinds looking for a `catch`.',
      'Nothing in the trace points at declarations.',
    ],
    explain:
      'A `NullReferenceException` fires where the null is *used*, not where it was produced. That gap is what reading the stack backwards closes.',
  },
  {
    id: 'w7-debug-reverse',
    conceptId: 'reading-errors',
    question: 'In what order should a stack trace be read when hunting a root cause?',
    options: [
      'Backwards — from the reported error towards the earlier calls that led to it',
      'Forwards — from the program’s entry point downwards',
      'Alphabetically by method name',
      'It does not matter; only the first line carries information',
    ],
    answer: 0,
    why: [
      '',
      'Reading from `Main` down tells you how the program started, which you already know.',
      'A stack trace is in call order, never alphabetical.',
      'The first line names the exception. The lines beneath it are the chain that got you there, and are usually where the answer is.',
    ],
    explain:
      "Trace it in reverse. The top frame is the symptom; the frame that passed in the bad value is the cause.",
  },

  // ---------------------------------------------- telling exceptions apart
  {
    id: 'w7-index-out-of-range',
    conceptId: 'common-exceptions',
    question: 'A loop throws `IndexOutOfRangeException`. What should you check first?',
    options: [
      'That every index used stays between `0` and `Length - 1`',
      'Whether the array is `null`',
      'Whether the elements were filled in',
      'Whether the array\'s type matches the values',
    ],
    answer: 0,
    why: [
      '',
      'A null array throws `NullReferenceException`, a different error.',
      'Unfilled elements just hold defaults; they don\'t throw.',
      'A type mismatch is a compile error.',
    ],
    explain:
      'The exception says exactly what\'s wrong: that index doesn\'t exist. It\'s usually an off-by-one, like looping to `<= Length` instead of `< Length`.',
  },
  {
    id: 'w7-null-reference',
    conceptId: 'common-exceptions',
    question: '`NullReferenceException` appears on the line `customer.Name.Length`. What does it tell you?',
    options: [
      'Something on that line was `null` when it was used',
      'An object was the wrong type',
      'An index was past the end of an array',
      'The garbage collector freed an object still in use',
    ],
    answer: 0,
    why: [
      '',
      'Wrong types give `InvalidCastException`.',
      'That\'s `IndexOutOfRangeException`, the one people confuse it with.',
      'The collector never frees anything still reachable.',
    ],
    explain:
      'It\'s always about using nothing: calling a method or reading a property on a `null` reference. Either it was never assigned, or something returned `null` and wasn\'t checked.',
  },
  {
    id: 'w7-exception-which',
    conceptId: 'common-exceptions',
    code: `string[] names = new string[3];
Console.WriteLine(names[0].Length);`,
    question: 'What does this throw, and why?',
    options: [
      '`NullReferenceException` — index 0 is valid, but the element is `null`',
      '`IndexOutOfRangeException` — the array is empty',
      'Nothing — it prints 0',
      '`IndexOutOfRangeException` — index 0 does not exist until something is assigned',
    ],
    answer: 0,
    why: [
      '',
      'The array has three slots; it is the slots that are empty, not the array.',
      '`.Length` on a null reference does not return 0, it throws.',
      'Index 0 is valid the moment the array is created with size 3.',
    ],
    explain:
      'A sharp distinction between the two exceptions. `new string[3]` creates three slots holding `null` — the index is fine, the *element* is not. `string` is a reference type, so its default is `null`, not `""`.',
    stretch: true,
  },

  // -------------------------------------------------------- documentation
  {
    id: 'w7-api-docs',
    conceptId: 'api-docs',
    question: 'Why read the documentation for a library class before using it?',
    options: [
      'To learn which methods exist, what they expect and how they\'re meant to be used',
      'To memorise every method name',
      'To hand it to the testers',
      'So you\'ll never need to debug',
    ],
    answer: 0,
    why: [
      '',
      'Docs are a reference so you *don\'t* have to memorise.',
      'Testers aren\'t the audience for API docs.',
      'Docs prevent some bugs, but debugging is still needed.',
    ],
    explain:
      'Three things: what operations exist, what each expects, and how it\'s meant to be used. Guessing signatures leads straight to overload and scope errors.',
  },
  {
    id: 'w7-prescribed-design',
    conceptId: 'api-docs',
    question:
      'A lab gives you a UML diagram with a prescribed design. What is the right approach?',
    options: [
      'Follow it step by step, and check your implementation against it',
      'Treat it as a suggestion and design your own if you prefer yours',
      'Implement it only after the code already works your way',
      'Ignore the diagram; only the written steps are graded',
    ],
    answer: 0,
    why: [
      '',
      'When a design is prescribed, deviating is how you fail a verification task that checks you against it.',
      'Retrofitting a design onto finished code is far more work than following it.',
      'The diagram *is* the specification — the verification interview asks about it directly.',
    ],
    explain:
      'The same instinct as reading the docs: a prescribed interface is information you have been handed, and matching it costs less than inventing an alternative and reconciling it later.',
  },
  {
    id: 'w7-docs-google',
    conceptId: 'api-docs',
    question:
      'You need a method you believe the .NET library already provides. What is the recommended approach?',
    options: [
      'Search for it and read the official documentation before writing your own',
      'Write your own immediately — it is faster than searching',
      'Ask on a forum and wait for a reply',
      'Copy any code snippet that compiles, without reading what it does',
    ],
    answer: 0,
    why: [
      '',
      'Reimplementing something the Base Class Library already has, correctly and tested, is wasted effort that you then have to maintain.',
      'Slower than reading the documentation, and the answer is already written down.',
      'Code you have not read is code you cannot debug — the same goes for AI-generated code.',
    ],
    explain:
      'The course calls it "Google-fu", and it belongs with the BCL idea from Week 2: the common task has usually been solved and documented already.',
  },
];

/**
 * Week 2 question bank — framework classes, unit testing, UML class diagrams.
 *
 * The lessons touch collections and NUnit only lightly, so the bank and the
 * revision notes carry that material.
 */

import type { FocusQuestion } from '../types';

export const WEEK2: FocusQuestion[] = [
  // ------------------------------------------------------- unit testing
  {
    id: 'w2-tests-per-class',
    conceptId: 'unit-test-why',
    question: 'A class has six public methods. How many unit tests can its test fixture contain?',
    options: [
      'As many as you need, often several per method',
      'Exactly one for the whole class',
      'Exactly one per method',
      'At most six, one per public member',
    ],
    answer: 0,
    why: [
      '',
      'There is no such limit. One test for a whole class would leave most of its behaviour unchecked.',
      'One per method is a habit some people have, not a rule. A method with edge cases deserves a test for each.',
      'Test count has nothing to do with member count.',
    ],
    explain:
      'One `[TestFixture]` class holds as many `[Test]` methods as you like. Each edge case gets its own test so a failure names exactly what broke.',
  },
  {
    id: 'w2-test-purpose',
    conceptId: 'unit-test-why',
    question: 'What job does a unit test do?',
    options: [
      'Checks one small piece of behaviour on its own',
      'Runs the full application from start to finish',
      'Times how long a method takes',
      'Catches typos before the code compiles',
    ],
    answer: 0,
    why: [
      '',
      'That is a system or end-to-end test. A *unit* test keeps the scope deliberately small.',
      'That is benchmarking.',
      'The compiler catches those. Tests only run once the code compiles.',
    ],
    explain:
      'A unit test exercises one component, usually a single class\'s methods, in isolation, so when it fails you know where to look.',
  },
  {
    id: 'w2-tdd',
    conceptId: 'unit-test-why',
    question: 'When can unit tests be written?',
    options: [
      'Before, during or after the code they test',
      'Only once the whole application is finished',
      'Only after the first bug is reported',
      'Only before any code exists',
    ],
    answer: 0,
    why: [
      '',
      'Waiting until the end throws away most of their value. Test-driven development writes them first.',
      'That is reacting to bugs, not testing.',
      'Writing them first is one style (TDD), but tests added later are still useful.',
    ],
    explain:
      'Written first, a test is a specification the code must meet. Written alongside or after, it is a safety net. Both are worthwhile.',
  },
  {
    id: 'w2-early-detection',
    conceptId: 'unit-test-why',
    question: 'What is the main benefit of finding a bug early?',
    options: [
      'It is far cheaper and quicker to fix',
      'The finished program ends up smaller',
      'Logic errors can be found no other way',
      'The code no longer needs a review',
    ],
    answer: 0,
    why: [
      '',
      'When a bug is found has no effect on the size of the program.',
      'Reading, debugging and running the program can also find logic errors; tests just find them sooner and repeatably.',
      'Reviews are still worth doing.',
    ],
    explain:
      'A bug caught by a unit test costs minutes. The same bug found after integration, or after release, costs many times more.',
  },
  {
    id: 'w2-test-steps',
    conceptId: 'test-anatomy',
    question: 'Put the parts of a unit test in the right order.',
    options: [
      'Prepare the object, run the operation, verify the result',
      'Verify the result, prepare the object, run the operation',
      'Run the operation, prepare the object, verify the result',
      'Prepare the object, verify the result, run the operation',
    ],
    answer: 0,
    why: [
      '',
      'There is nothing to verify before anything has happened.',
      'You cannot run an operation on an object that does not exist yet.',
      'The check judges the result, so it has to come after the operation.',
    ],
    explain:
      '**Setup**, **perform**, **check**. The same pattern is often called Arrange, Act, Assert.',
  },
  {
    id: 'w2-identify-steps',
    conceptId: 'test-anatomy',
    code: `[Test]
public void TestIncrement()
{
    Counter c = new Counter();     // A
    c.Increment();                 // B
    Assert.AreEqual(1, c.Count);   // C
}`,
    question: 'Which line is the **perform** step?',
    options: ['B', 'A', 'C', 'There is no perform step in this test'],
    answer: 0,
    why: [
      '',
      'A is the setup — it creates the object the test acts on.',
      'C is the check — the assertion judging the result.',
      'Every one of the three steps is present here.',
    ],
    explain:
      'Setup (A), perform (B), check (C). Being able to point at each line by name is what the question is really testing, and it is also how you write a test from scratch when the lab asks for one.',
  },
  {
    id: 'w2-nunit-package',
    conceptId: 'nunit',
    question: 'You are writing C# and want a testing framework built for .NET. Which do you install?',
    options: [
      'NUnit',
      'JUnit',
      'CPPUnit',
      'PyTest',
    ],
    answer: 0,
    why: [
      '',
      'JUnit is for Java.',
      'CPPUnit is for C++.',
      'PyTest is for Python.',
    ],
    explain:
      'These frameworks share one design, so it helps to know which belongs to which language: NUnit for C#/.NET, JUnit for Java, CPPUnit for C++.',
  },
  {
    id: 'w2-testfixture',
    conceptId: 'nunit',
    question: 'In NUnit, what goes above the class that holds your tests?',
    options: [
      '`[TestFixture]`',
      '`[Test]`',
      '`[TestClass]`',
      '`[Assert]`',
    ],
    answer: 0,
    why: [
      '',
      '`[Test]` goes on each test *method*, not the class around them.',
      '`[TestClass]` is MSTest\'s attribute, not NUnit\'s.',
      '`Assert` is a class you call inside a test, not an attribute.',
    ],
    explain:
      '`[TestFixture]` on the class, `[Test]` on each method. They are easy to swap by mistake.',
  },
  {
    id: 'w2-assert-bool',
    conceptId: 'nunit',
    question: '`door.IsLocked` should be `true` after calling `door.Lock()`. Which assertion states that most clearly?',
    options: [
      '`Assert.IsTrue(door.IsLocked);`',
      '`Assert.AreEqual(door.IsLocked, true);`',
      '`Assert.IsNotNull(door.IsLocked);`',
      '`Assert.Pass();`',
    ],
    answer: 0,
    why: [
      '',
      'It works, but the arguments are reversed and a boolean assertion says the intent more directly.',
      '`IsNotNull` checks a reference exists. A `bool` can never be null.',
      '`Assert.Pass()` ends the test as passed without checking anything.',
    ],
    explain:
      '`Assert.IsTrue(condition)` and `Assert.IsFalse(condition)` are the direct way to check a boolean.',
  },
  {
    id: 'w2-areequal',
    conceptId: 'nunit',
    question: 'What happens when `Assert.AreEqual(expected, actual)` runs?',
    options: [
      'The test fails if the two values differ',
      '`actual` is overwritten with `expected`',
      'Both values are written to the console',
      'It checks that both names refer to the same object',
    ],
    answer: 0,
    why: [
      '',
      'An assertion never changes what it inspects.',
      'Values only appear in the report when the assertion fails.',
      'That is reference identity, which `Assert.AreSame` checks. `AreEqual` compares values.',
    ],
    explain:
      'Expected first, actual second. Swapping them doesn\'t change pass or fail, but it makes the failure message read backwards.',
  },
  {
    id: 'w2-assert-purpose',
    conceptId: 'nunit',
    question: 'Inside a test, what is `Assert` used for?',
    options: [
      'Checking the result and failing the test if it is wrong',
      'Building the objects the test needs',
      'Recording how long the test ran',
      'Telling the runner which methods are tests',
    ],
    answer: 0,
    why: [
      '',
      'Setup is ordinary C#, usually `new`.',
      'Timing is the test runner\'s job.',
      'That is what the `[Test]` attribute does.',
    ],
    explain:
      '`Assert` offers `AreEqual`, `IsTrue`, `IsNotNull` and more. A false check fails the assertion, and that fails the test.',
  },
  {
    id: 'w2-test-trace',
    conceptId: 'nunit',
    code: `[Test]
public void OddNumberCheck()
{
    bool isEven = (9 % 2 == 0);
    Assert.IsTrue(isEven, "Expected an even number");
}`,
    question: 'Will this test pass?',
    options: [
      'No: `9 % 2` is 1, so `isEven` is false',
      'Yes: `9 % 2` is 0, so `isEven` is true',
      'No: `IsTrue` cannot take a message',
      'Yes: the message makes the assertion succeed',
    ],
    answer: 0,
    why: [
      '',
      '`%` gives the remainder, not the quotient. 9 divided by 2 leaves 1.',
      'A message is a legal second argument; it is shown when the check fails.',
      'The message never changes the result, it only explains a failure.',
    ],
    explain:
      '`9 % 2 == 1`, so `isEven` is `false`, and `Assert.IsTrue(false)` fails. Mixing up `%` and `/` is a common slip.',
  },

  // ------------------------------------------------------------ UML
  {
    id: 'w2-class-diagram',
    conceptId: 'uml-class',
    question: 'Which UML diagram would you draw to show a class\'s fields and methods?',
    options: [
      'Class diagram',
      'Sequence diagram',
      'Use case diagram',
      'Activity diagram',
    ],
    answer: 0,
    why: [
      '',
      'A sequence diagram shows messages between objects **over time**, not a class\'s members.',
      'A use case diagram shows what users want from the system, at a much higher level.',
      'An activity diagram shows a flow of steps and decisions.',
    ],
    explain:
      'The class diagram is the static-structure diagram: classes, their attributes and methods, and how they relate.',
  },
  {
    id: 'w2-private-symbol',
    conceptId: 'uml-class',
    question: 'In a UML class box, `- balance: decimal` has a leading minus sign. What does it mean?',
    options: [
      '`balance` is private',
      '`balance` is public',
      '`balance` is protected',
      '`balance` is internal',
    ],
    answer: 0,
    why: [
      '',
      'Public is `+`.',
      'Protected is `#`.',
      'Internal (package) is `~`.',
    ],
    explain:
      'Minus for private, plus for public, hash for protected, tilde for internal. It is not subtraction.',
  },
  {
    id: 'w2-uml-compartments',
    conceptId: 'uml-class',
    question: 'What do the three compartments of a UML class box hold, top to bottom?',
    options: [
      'Class name, attributes, methods',
      'Class name, methods, attributes',
      'Attributes, methods, relationships',
      'Class name, constructors, everything else',
    ],
    answer: 0,
    why: [
      '',
      'Attributes come first — what it knows, then what it does.',
      'Relationships are drawn as lines *between* boxes, never inside one.',
      'Constructors sit with the other methods; they get no compartment of their own.',
    ],
    explain:
      'Name, then attributes, then methods. The lab is graded on producing these, so the order matters as much as the content.',
  },
  {
    id: 'w2-uml-purpose',
    conceptId: 'uml-purpose',
    question: 'Why do developers draw UML diagrams?',
    options: [
      'To picture and record a design before and alongside the code',
      'To have the finished program generated for them',
      'To find bugs in running code',
      'To measure performance',
    ],
    answer: 0,
    why: [
      '',
      'Some tools can sketch code from a diagram, but UML itself is a design notation.',
      'Finding bugs is what tests are for.',
      'UML says nothing about speed.',
    ],
    explain:
      'UML is a standard way to draw a system so a design can be discussed and documented.',
  },
  {
    id: 'w2-structure-diagrams',
    conceptId: 'uml-purpose',
    question: 'What does a UML **structure** diagram show?',
    options: [
      'What parts the system has and how they relate, independent of time',
      'Messages passed between objects as a program runs',
      'The steps a user takes to finish a task',
      'How memory is laid out at runtime',
    ],
    answer: 0,
    why: [
      '',
      'That is a **behaviour** diagram; the sequence diagram is the usual example.',
      'That is closer to an activity or use case diagram.',
      'No UML diagram describes memory layout.',
    ],
    explain:
      'Structure diagrams (class, component, deployment) show static layout. Behaviour diagrams (sequence, activity, state) show what happens over time.',
  },

  // ------------------------------------------- framework and collections
  {
    id: 'w2-bcl-def',
    conceptId: 'bcl',
    question: 'What is the .NET Base Class Library?',
    options: [
      'A set of reusable classes, interfaces and value types providing fundamental functionality',
      'The compiler that turns C# into machine code',
      'The base class every C# class must inherit from',
      'A package manager for downloading third-party libraries',
    ],
    answer: 0,
    why: [
      '',
      'That is the compiler and runtime, which are separate from the library they ship beside.',
      'Every class does implicitly derive from `object`, but a single base class is not what "Base Class Library" names.',
      'That is NuGet.',
    ],
    explain:
      'The BCL is the standard library: file I/O, collections, dates, drawing, networking. It exists so nobody rewrites a list or a file reader ever again.',
  },
  {
    id: 'w2-bcl-benefit',
    conceptId: 'bcl',
    question: 'What do you actually get from the .NET Base Class Library?',
    options: [
      'Well-tested, ready-made classes for everyday jobs like collections and files',
      'Diagrams generated from your code',
      'Proof that your own code is bug-free',
      'Faster compiles for your own classes',
    ],
    answer: 0,
    why: [
      '',
      'Some IDEs can draw diagrams; that is not a library feature.',
      'Nothing proves that. The BCL only means the *library* is well tested.',
      'Compile speed is unrelated.',
    ],
    explain:
      'Most programs need lists, dates, strings and file access. The BCL means nobody writes those again, and the versions you get are used by millions of programs.',
  },
  {
    id: 'w2-list-add',
    conceptId: 'collections',
    code: `List<int> scores = new List<int>();`,
    question: 'Which line puts `42` at the end of this list?',
    options: [
      '`scores.Add(42);`',
      '`scores.Append(42);`',
      '`scores[0] = 42;`',
      '`scores.Push(42);`',
    ],
    answer: 0,
    why: [
      '',
      'LINQ\'s `Append` returns a new sequence; the list itself is unchanged.',
      'Assigning by index replaces an existing element. On an empty list it throws.',
      '`Push` belongs to `Stack<T>`.',
    ],
    explain:
      '`List<T>.Add()` appends to the end and grows the list when needed. That growth is part of why a list lives on the heap.',
  },
  {
    id: 'w2-dictionary-when',
    conceptId: 'collections',
    question: 'Which situation calls for a `Dictionary<K,V>` rather than a `List<T>`?',
    options: [
      'Finding entries by a unique key',
      'Keeping entries in the order they were added',
      'Only ever adding to the end',
      'Holding a small number of items',
    ],
    answer: 0,
    why: [
      '',
      'Keeping order is what a `List` does; a `Dictionary` doesn\'t promise it.',
      'Appending is a `List`\'s strength.',
      'Size isn\'t the deciding factor; how you look items up is.',
    ],
    explain:
      'A `Dictionary` stores key/value pairs and finds one by key in roughly constant time. A `List` has to search unless you already know the index.',
  },
  {
    id: 'w2-collection-choice',
    conceptId: 'collections',
    stretch: true,
    question:
      'Text Adventure\'s `Inventory` holds items the player picks up, and the player fetches one by typing its name. Which collection fits, and why?',
    options: [
      'Either works, but a `List<Item>` is what the lab uses — items are few and each `Item` already knows its own identifiers',
      'A `Dictionary<string, Item>`, because a `List` cannot be searched at all',
      'An array, because the number of items never changes',
      'A `Stack<Item>`, because the last item picked up is the first one used',
    ],
    answer: 0,
    why: [
      '',
      'A `List` searches fine — `Fetch` just walks it calling `AreYou`. The dictionary\'s advantage is speed at scale, which a handful of items does not need.',
      'The whole point of an inventory is that things are added and removed while the game runs, so a fixed array is wrong.',
      'Nothing in the spec says items are used in reverse order of pickup.',
    ],
    explain:
      'A real design question rather than a keyword one: the lookup key here is not a plain string but "does this item answer to that identifier", which is `Item`\'s own job. That is why `Inventory` keeps a `List<Item>` and asks each one, instead of a dictionary keyed on a single name.',
  },

  // Third questions — see the note in week1.ts for why every concept has one.
  {
    id: 'w2-bcl-examples',
    conceptId: 'bcl',
    question: 'Which of these comes from the .NET Base Class Library?',
    options: ['`List<T>`', '`Inventory`', '`SplashKit`', '`NUnit`'],
    answer: 0,
    why: [
      '',
      'That is a class you write yourself in the Inventory task.',
      'SplashKit is a third-party library added to the project, not part of .NET.',
      'NUnit is also a package you install — a very common one, but not the BCL.',
    ],
    explain:
      'The BCL is what arrives with the framework itself: collections, file I/O, dates, strings. Anything you install or write is not part of it.',
  },
  {
    id: 'w2-missing-check',
    conceptId: 'test-anatomy',
    code: `[Test]
public void TestReset()
{
    Counter c = new Counter();
    c.Increment();
    c.Reset();
}`,
    question: 'What is wrong with this test?',
    options: [
      'It never checks anything, so it passes whatever `Reset` does',
      'It is missing the `[TestFixture]` attribute',
      'It performs two operations, and a test may only perform one',
      'Nothing — running without throwing is enough',
    ],
    answer: 0,
    why: [
      '',
      '`[TestFixture]` goes on the class, and would be a separate problem from this one.',
      'A test may do as much setup and performing as the scenario needs.',
      'A test with no assertion passes as long as nothing throws, which means it is not testing anything.',
    ],
    explain:
      'Setup and perform are here; **check** is missing. Without `Assert.AreEqual(0, c.Count)` the test would keep passing even if `Reset` did nothing at all.',
  },
  {
    id: 'w2-which-diagram',
    conceptId: 'uml-purpose',
    question:
      'You want to document the order in which `Game`, `Deck` and `Player` call each other while a hand is dealt. Which diagram?',
    options: [
      'A sequence diagram — a behaviour diagram',
      'A class diagram — a structure diagram',
      'A component diagram',
      'A deployment diagram',
    ],
    answer: 0,
    why: [
      '',
      'A class diagram shows what the classes *are*, not the order they talk in.',
      'A component diagram shows how the system is packaged — also structure.',
      'A deployment diagram shows what runs on which machine.',
    ],
    explain:
      'Anything about **order or time** is a behaviour diagram; anything about **what exists and how it is connected** is a structure diagram. Three of these four are structure.',
  },

  // ==========================================================================
  // Depth pass — the same material asked more ways.
  //
  // Week 2 is the week most likely to be under-revised, because no lab needed
  // NUnit and no lab needed a Dictionary: it is examined but never typed. So
  // these lean on recognition — of an attribute, of an Assert method, of a
  // visibility symbol in a class box — which is exactly what a closed-book
  // multiple-choice paper can test and a lab cannot.
  // ==========================================================================

  // --------------------------------------------------------- why unit test
  {
    id: 'w2-test-isolation',
    conceptId: 'unit-test-why',
    question: 'A test is described as running "in isolation". What does that mean?',
    options: [
      'It checks one class or method by itself, not the whole system',
      'It must run on a computer with no network',
      'No other test may run at the same time',
      'The class under test must have no fields',
    ],
    answer: 0,
    why: [
      '',
      'Isolation is about how much of your code is involved, not about the machine.',
      'Test runners run hundreds of tests and report each one separately.',
      'Fields are fine; the test sets them up and checks the result.',
    ],
    explain:
      'Isolation makes a failure useful: when a small test fails, the fault is in the small thing it covers.',
  },
  {
    id: 'w2-cost-curve',
    conceptId: 'unit-test-why',
    question: 'Why does a bug cost less to fix when a unit test finds it?',
    options: [
      'The code is fresh in your mind, the fault is local, and nothing depends on it yet',
      'Running tests is free but servers cost money',
      'Bugs found later are always worse bugs',
      'Compilers charge for late fixes',
    ],
    answer: 0,
    why: [
      '',
      'Running cost is tiny either way. The cost that matters is developer time.',
      'Severity doesn\'t depend on when it is found; the *cost to fix* does.',
      'Not a real thing.',
    ],
    explain:
      'After release you also pay for reproducing the bug, support, a patch, and anything already built on the broken behaviour.',
  },
  {
    id: 'w2-tdd-order',
    conceptId: 'unit-test-why',
    question: 'What order does test-driven development follow?',
    options: [
      'Failing test first, then just enough code to pass, then clean up',
      'Whole class first, then tests, then release',
      'Release first, then tests once bugs come in',
      'Tests only for the parts that broke',
    ],
    answer: 0,
    why: [
      '',
      'That is the usual order, which is fine, but it is not TDD.',
      'That isn\'t a testing strategy.',
      'That is regression testing after the fact.',
    ],
    explain:
      'Writing the test first makes you say what "working" means before you can define it as "whatever my code does".',
  },
  {
    id: 'w2-tests-not-only-after',
    conceptId: 'unit-test-why',
    question: 'A teammate says unit tests are pointless until the app is finished. What is wrong with that?',
    options: [
      'Tests written early define what the code should do and catch mistakes as you go',
      'Nothing, tests only make sense on finished code',
      'Tests should only be written by a separate QA team',
      'Early tests slow the program down',
    ],
    answer: 0,
    why: [
      '',
      'Waiting until the end loses the main benefit, and test-driven development writes tests first on purpose.',
      'Developers write unit tests for their own code.',
      'Tests don\'t ship with the program and don\'t affect its speed.',
    ],
    explain:
      'Tests can come before, during or after the code. First, they are a specification; after, a safety net.',
  },
  {
    id: 'w2-many-tests-one-class',
    conceptId: 'unit-test-why',
    question:
      'A `Counter` class has `Increment()`, `Reset()` and a `Count` property. How many unit tests should it have?',
    options: [
      'As many as it takes to cover each behaviour and its edge cases — typically several',
      'Exactly one, because a class may only have one test',
      'Exactly three, one per member',
      'None — properties cannot be tested',
    ],
    answer: 0,
    why: [
      '',
      'The one-test-per-class idea is a trap. There is no such limit.',
      'A useful count, but not a rule: `Increment()` alone deserves a test for one call and one for several.',
      'A property is read in a test exactly like a field, and Week 2\'s task does precisely that.',
    ],
    explain:
      'One test per *behaviour you care about*, not per class and not per member. Week 2\'s `Counter` gets tests for a fresh counter, one increment, several increments, and reset.',
  },
  {
    id: 'w2-test-what-it-proves',
    conceptId: 'unit-test-why',
    question: 'A test suite passes. What has that actually proved?',
    options: [
      'The behaviours the tests describe are working — nothing about behaviours nobody tested',
      'The program has no bugs',
      'Every method in the project runs correctly',
      'The design is correct',
    ],
    answer: 0,
    why: [
      '',
      'Passing tests are evidence about the cases covered, never proof of the absence of bugs.',
      'Only the ones a test actually calls.',
      'Tests check behaviour, not whether the class breakdown was a good idea.',
    ],
    explain:
      'A test suite is exactly as good as the cases in it. That is why "how many tests" is really the question "what could go wrong here".',
    stretch: true,
  },

  // ------------------------------------------------------- test anatomy
  {
    id: 'w2-aaa-names',
    conceptId: 'test-anatomy',
    question: 'Setup, perform and check are the same three steps as…',
    options: [
      'Arrange, Act, Assert',
      'Compile, Link, Run',
      'Input, Process, Output',
      'Plan, Build, Ship',
    ],
    answer: 0,
    why: [
      '',
      'Those are build stages.',
      'That describes any program, not a test.',
      'That describes a project, not a test.',
    ],
    explain:
      'Set up the object, perform the operation, check the result. Every test has these three parts in this order.',
  },
  {
    id: 'w2-identify-setup',
    conceptId: 'test-anatomy',
    code: `[Test]
public void TestIncrement()
{
    Counter c = new Counter("test");
    c.Increment();
    Assert.AreEqual(1, c.Count);
}`,
    question: 'Which line is the **setup** step?',
    options: [
      '`Counter c = new Counter("test");`',
      '`c.Increment();`',
      '`Assert.AreEqual(1, c.Count);`',
      '`[Test]`',
    ],
    answer: 0,
    why: [
      '',
      'That is the *perform* step — the operation being tested.',
      'That is the *check* step.',
      'That is an attribute telling NUnit this method is a test, not one of the three steps.',
    ],
    explain:
      'Setup puts the object in a known state, perform does the one thing under test, check states what should now be true. Three lines, three jobs.',
  },
  {
    id: 'w2-test-one-thing',
    conceptId: 'test-anatomy',
    question: 'Why does a unit test usually perform just one operation before asserting?',
    options: [
      'So that when it fails, you know which operation broke',
      'Because NUnit only allows one method call per test',
      'Because more than one call makes the test run too slowly',
      'Because `Assert` may only be called once per test',
    ],
    answer: 0,
    why: [
      '',
      'There is no such limit — a test that increments three times is completely normal.',
      'Speed is not a consideration at this scale.',
      'Multiple asserts in one test are allowed, though each extra one is another reason the test could fail.',
    ],
    explain:
      'A focused test is a diagnosis. A test that does eight things and fails tells you only that one of eight things is wrong.',
  },
  {
    id: 'w2-missing-perform',
    conceptId: 'test-anatomy',
    code: `[Test]
public void TestReset()
{
    Counter c = new Counter("test");
    Assert.AreEqual(0, c.Count);
}`,
    question: 'What is wrong with this test, given its name?',
    options: [
      'It never calls `Reset()` — the perform step is missing, so it tests the constructor instead',
      'It is missing the `[TestFixture]` attribute',
      '`Assert.AreEqual` has its arguments the wrong way round',
      'Nothing — it will pass',
    ],
    answer: 0,
    why: [
      '',
      '`[TestFixture]` goes on the *class*, and this is a method. It may well be there already.',
      '`AreEqual(expected, actual)` is the correct order, and this matches it.',
      'It will pass — which is the problem. A test that passes without exercising `Reset()` proves nothing about `Reset()`.',
    ],
    explain:
      'A test that skips the perform step is worse than no test: it reports green for code it never ran.',
    stretch: true,
  },
  {
    id: 'w2-arrange-fresh',
    conceptId: 'test-anatomy',
    question: 'Why does each test usually construct its own fresh object in the setup step?',
    options: [
      'So one test cannot leave state behind that changes the result of another',
      'Because objects can only be used once',
      'Because NUnit deletes objects between assertions',
      'To make the test file longer and more thorough',
    ],
    answer: 0,
    why: [
      '',
      'Objects can be used as often as you like.',
      'NUnit does not touch your objects; the garbage collector reclaims them when nothing references them.',
      'Length is not a virtue.',
    ],
    explain:
      'Shared, mutated state is how a test suite becomes order-dependent — passing on your machine and failing in the marker\'s. A fresh object per test removes the possibility.',
  },

  // ------------------------------------------------------------------ NUnit
  {
    id: 'w2-test-attribute',
    conceptId: 'nunit',
    question: 'In NUnit, what goes above each individual test method?',
    options: [
      '`[Test]`',
      '`[TestFixture]`',
      '`[TestMethod]`',
      '`[Assert]`',
    ],
    answer: 0,
    why: [
      '',
      'That one goes on the **class** containing the tests.',
      '`[TestMethod]` is MSTest, not NUnit.',
      '`Assert` is a class you call, not an attribute.',
    ],
    explain:
      '`[TestFixture]` on the class, `[Test]` on each method.',
  },
  {
    id: 'w2-nunit-vs-junit',
    conceptId: 'nunit',
    question: 'Match each testing framework to its language.',
    options: [
      'NUnit: C#, JUnit: Java, CPPUnit: C++',
      'NUnit: Java, JUnit: C#, CPPUnit: Python',
      'NUnit: C++, JUnit: C#, CPPUnit: Java',
      'All three work with any .NET language',
    ],
    answer: 0,
    why: [
      '',
      'Reversed. The N stands for .NET and the J for Java.',
      'Also reversed, and CPPUnit is C++ by its name.',
      'Only NUnit (along with MSTest and xUnit) targets .NET.',
    ],
    explain:
      'The names are the hint: N for .NET, J for Java, CPP for C++. They all come from the same xUnit design.',
  },
  {
    id: 'w2-assert-areequal-order',
    conceptId: 'nunit',
    code: `Assert.AreEqual(2, cart.ItemCount);`,
    question: 'In this line, which value is expected and which is actual?',
    options: [
      '`2` is expected, `cart.ItemCount` is actual',
      '`cart.ItemCount` is expected, `2` is actual',
      'Order is irrelevant in every way',
      'Both are expected values',
    ],
    answer: 0,
    why: [
      '',
      'Reversed. The signature is `AreEqual(expected, actual)`.',
      'Pass or fail is the same either way, but the failure message says "Expected: ... But was: ...", and swapped arguments make it misleading.',
      'There is no inference; you pass both.',
    ],
    explain:
      'Expected first, actual second. It only changes the failure message, and the failure message is what you read when something breaks.',
    stretch: true,
  },
  {
    id: 'w2-assert-choose',
    conceptId: 'nunit',
    question: 'You want to confirm `order.IsPaid` is `false`. Which assertion is clearest?',
    options: [
      '`Assert.IsFalse(order.IsPaid);`',
      '`Assert.AreEqual(order.IsPaid, false);`',
      '`Assert.IsNotNull(order.IsPaid);`',
      '`Assert.Fail(order.IsPaid);`',
    ],
    answer: 0,
    why: [
      '',
      'It works, but the arguments are reversed and a boolean check reads better.',
      'A `bool` is never null, so this checks nothing useful.',
      '`Assert.Fail` always fails; it is for code that should never be reached.',
    ],
    explain:
      '`IsTrue`/`IsFalse` for booleans, `AreEqual` for values, `IsNull`/`IsNotNull` for references. A specific assertion gives a specific failure message.',
  },
  {
    id: 'w2-assert-fails-what-happens',
    conceptId: 'nunit',
    question: 'What happens to a test method when one of its assertions fails?',
    options: [
      'That test is reported as failed and its remaining lines do not run',
      'The whole test run stops immediately',
      'The assertion is skipped and the test carries on to the next line',
      'The test is reported as passed with a warning',
    ],
    answer: 0,
    why: [
      '',
      'Other tests still run — that is why a run can report "3 failed, 27 passed".',
      'A failed assertion throws, so nothing after it in that method executes.',
      'A failed assertion is a failure, never a warning.',
    ],
    explain:
      'An assertion failure throws an exception that NUnit catches and records against that one test. It is why a second assert after a failed one tells you nothing.',
  },
  {
    id: 'w2-modulo-trace',
    conceptId: 'nunit',
    code: `[Test]
public void TestEven()
{
    bool isEven = (9 % 2 == 0);
    Assert.IsTrue(isEven, "The number is even");
}`,
    question: 'Does this test pass or fail?',
    options: [
      'Fail — `9 % 2` is `1`, so `isEven` is `false`',
      'Pass — 9 divided by 2 has no remainder',
      'Fail — the message argument is not allowed',
      'Pass — the message makes the assertion true',
    ],
    answer: 0,
    why: [
      '',
      '`%` is the **remainder** operator, and 9 leaves 1.',
      'A message is an optional second argument, and it is good practice.',
      'The message is only shown *when it fails*. It cannot change the outcome.',
    ],
    explain:
      '`Assert.IsTrue(false)` fails. The message is what you read in the report afterwards — it never affects whether the assertion holds.',
  },
  {
    id: 'w2-assert-purpose-2',
    conceptId: 'nunit',
    question: 'What turns "running the code" into "testing the code"?',
    options: [
      'An `Assert` that fails the test when the result is wrong',
      'A `Console.WriteLine` of the result',
      'Creating the object with `new`',
      'Putting `[TestFixture]` on the class',
    ],
    answer: 0,
    why: [
      '',
      'Printing shows a value but never fails a test.',
      'That is setup.',
      'That only tells the runner where tests are.',
    ],
    explain:
      'Without an assertion, a test only proves the code didn\'t crash. The assertion is the check.',
  },

  // ---------------------------------------------------- UML class diagrams
  {
    id: 'w2-uml-symbols-table',
    conceptId: 'uml-class',
    question: 'In a UML class diagram, what does `#` before a member mean?',
    options: ['Protected', 'Private', 'Public', 'Static'],
    answer: 0,
    why: [
      '',
      'Private is `-`.',
      'Public is `+`.',
      'Static is shown by <u>underlining</u> the member, not by a prefix symbol.',
    ],
    explain: 'The four to know: `+` public, `-` private, `#` protected, `~` internal/package.',
  },
  {
    id: 'w2-uml-read-box',
    conceptId: 'uml-class',
    code: `+---------------------------+
|          Counter          |
+---------------------------+
| - _count : int            |
| - _name : string          |
+---------------------------+
| + Increment() : void      |
| + Reset() : void          |
| + Count : int  <<get>>    |
+---------------------------+`,
    question: 'Reading this class box, which statement is true?',
    options: [
      '`_count` is private and `Increment()` is public',
      '`_count` is public and `Increment()` is private',
      'Both `_count` and `Increment()` are private',
      'The diagram does not show visibility',
    ],
    answer: 0,
    why: [
      '',
      'Reversed — `-` is private and `+` is public.',
      '`Increment()` carries a `+`.',
      'The prefix symbols are exactly how visibility is shown.',
    ],
    explain:
      'Hidden data, public behaviour — an encapsulated class has a `-` compartment above a `+` compartment, and you can see the design at a glance.',
  },
  {
    id: 'w2-uml-compartment-order',
    conceptId: 'uml-class',
    question: 'What do the three compartments of a UML class box hold, top to bottom?',
    options: [
      'Class name, attributes, methods',
      'Class name, methods, attributes',
      'Attributes, methods, relationships',
      'Package, class name, constructor',
    ],
    answer: 0,
    why: [
      '',
      'The order is fixed, and attributes come first.',
      'Relationships are drawn as lines *between* boxes, not inside one.',
      'Constructors sit in the methods compartment like any other operation.',
    ],
    explain:
      'Name, then what it knows, then what it does — the same knows/does split as the class itself, drawn top to bottom.',
  },
  {
    id: 'w2-uml-type-notation',
    conceptId: 'uml-class',
    question: 'How is the type of an attribute written in UML?',
    options: [
      'After the name, following a colon: `- _count : int`',
      'Before the name, as in C#: `- int _count`',
      'In brackets after the name: `- _count (int)`',
      'Types are not shown in class diagrams',
    ],
    answer: 0,
    why: [
      '',
      'That is C# order. UML deliberately puts the name first because the name is what a reader is looking for.',
      'Not UML notation.',
      'They are shown, in the attributes and the return position of operations.',
    ],
    explain:
      'Name first, type after a colon — for attributes and for the return type of an operation: `+ Area() : double`.',
  },
  {
    id: 'w2-uml-static-underline',
    conceptId: 'uml-class',
    question: 'How does a UML class diagram show that a member is static?',
    options: [
      'The member is underlined',
      'The member is written in italics',
      'The member is prefixed with `$`',
      'Static members are omitted from class diagrams',
    ],
    answer: 0,
    why: [
      '',
      'Italics mean **abstract** — a class name in italics is an abstract class. That matters in Week 4.',
      'That is a UML profile convention from other tools, not standard UML.',
      'They are shown like any other member, just underlined.',
    ],
    explain:
      'Underline = static, *italics* = abstract. Two formatting conventions that carry real meaning and are easy to overlook.',
    stretch: true,
  },
  {
    id: 'w2-uml-what-it-is-not',
    conceptId: 'uml-class',
    question: 'Which of these does a **class diagram** not show?',
    options: [
      'The order in which methods are called at runtime',
      'The attributes of each class',
      'The visibility of each member',
      'The relationships between classes',
    ],
    answer: 0,
    why: [
      '',
      'The second compartment is exactly that.',
      'The `+`/`-`/`#` prefixes.',
      'Drawn as lines: association, aggregation, inheritance and so on.',
    ],
    explain:
      'A class diagram is a **structure** diagram — a snapshot of the design with no time axis. Call order is what a **sequence** diagram is for, which is Week 3.',
  },
  {
    id: 'w2-uml-from-code',
    conceptId: 'uml-class',
    code: `public class Account
{
    private double _balance;
    public double Balance { get { return _balance; } }
    public void Deposit(double amount) { }
}`,
    question: 'Which class box matches this code?',
    options: [
      '`- _balance : double`, `+ Balance : double`, `+ Deposit(amount : double) : void`',
      '`+ _balance : double`, `- Balance : double`, `- Deposit(amount : double) : void`',
      '`- _balance : double`, `- Balance : double`, `- Deposit() : double`',
      '`+ Account : class`, `+ balance`, `+ deposit`',
    ],
    answer: 0,
    why: [
      '',
      'Every visibility is inverted.',
      '`Balance` and `Deposit` are both `public` in the code, and `Deposit` returns `void`.',
      'The class name belongs in the top compartment, not the attribute list, and the casing has been changed.',
    ],
    explain:
      'Translating between code and a class box in both directions is the skill Week 2\'s task practises and the paper can ask about — visibility, name, type, in that layout.',
  },

  // -------------------------------------------------------- what UML is for
  {
    id: 'w2-uml-audience',
    conceptId: 'uml-purpose',
    question: 'What is the main value of UML?',
    options: [
      'A shared notation for showing and recording a design',
      'It generates the finished program',
      'It measures runtime speed',
      'It removes the need to write code',
    ],
    answer: 0,
    why: [
      '',
      'Some tools generate skeletons, but that\'s a tool feature, not UML\'s purpose.',
      'That is profiling.',
      'A diagram is a plan; someone still writes the code.',
    ],
    explain:
      'A class box means the same thing to you, your teammates and you in six months. That shared reading is the point.',
  },
  {
    id: 'w2-structure-vs-behaviour',
    conceptId: 'uml-purpose',
    question: 'How are UML diagrams split into two families?',
    options: [
      'Structure diagrams show static layout; behaviour diagrams show change over time',
      'Structure diagrams show runtime messages; behaviour diagrams show class layout',
      'Structure diagrams model databases; behaviour diagrams model code',
      'There is just one family',
    ],
    answer: 0,
    why: [
      '',
      'Reversed. Messages over time are behaviour.',
      'Database schemas use ER diagrams, not UML structure diagrams.',
      'Sequence diagrams are behaviour diagrams, so there are at least two families.',
    ],
    explain:
      'Class, component and deployment diagrams show structure. Sequence, activity and state diagrams show behaviour.',
  },
  {
    id: 'w2-which-diagram-scenario',
    conceptId: 'uml-purpose',
    question: 'You need a picture of which classes exist, what each stores, and how they connect. What do you draw?',
    options: [
      'A class diagram',
      'A sequence diagram',
      'A deployment diagram',
      'An activity diagram',
    ],
    answer: 0,
    why: [
      '',
      'That shows messages between objects over time.',
      'That shows where components run.',
      'That shows a workflow.',
    ],
    explain:
      '"What exists and how is it connected" is a structure question, and the class diagram answers it.',
  },
  {
    id: 'w2-diagram-for-interaction',
    conceptId: 'uml-purpose',
    question:
      'You need to document the order in which `Player`, `Inventory` and `Item` talk to each other while an item is picked up. Which diagram?',
    options: ['Sequence diagram', 'Class diagram', 'Component diagram', 'Object diagram'],
    answer: 0,
    why: [
      '',
      'It would show the three classes and their relationships, but nothing about order.',
      'That shows deployable units of the system, at a much coarser grain.',
      'That shows objects and their values at a single moment, still with no time axis.',
    ],
    explain:
      'The word "order" decides it. Anything with a time axis is a behaviour diagram, and the one this course uses is the sequence diagram.',
  },
  {
    id: 'w2-uml-before-code',
    conceptId: 'uml-purpose',
    question: 'Why draw a class diagram before writing the classes?',
    options: [
      'Relationships and responsibilities are far cheaper to move on a diagram than in code',
      'The compiler requires a diagram file',
      'A diagram runs faster than code',
      'It is the only way to find syntax errors',
    ],
    answer: 0,
    why: [
      '',
      'No compiler has ever asked for one.',
      'A diagram does not run at all.',
      'Syntax errors are a compiler\'s job, and a diagram has no syntax to get wrong in that sense.',
    ],
    explain:
      'Same argument as identifying relationships early: rework is cheapest before anything depends on the decision.',
  },

  // ------------------------------------------------------------------- BCL
  {
    id: 'w2-bcl-what',
    conceptId: 'bcl',
    question: 'Which description fits the .NET Base Class Library?',
    options: [
      'A large set of ready-made types for common programming tasks',
      'The single class every C# class inherits from',
      'The compiler that turns C# into machine code',
      'An add-on you download before C# will work',
    ],
    answer: 0,
    why: [
      '',
      'That is `System.Object`, one type inside the BCL. The similar name is misleading.',
      'The compiler is a separate part of the toolchain.',
      'It comes with .NET.',
    ],
    explain:
      'Ready-made, tested code for what every program needs: collections, file I/O, strings, dates and maths.',
  },
  {
    id: 'w2-bcl-why-use',
    conceptId: 'bcl',
    question: 'Why reach for a BCL class instead of writing your own version?',
    options: [
      'It is already written, tuned and heavily tested',
      'BCL classes can never have bugs',
      'C# doesn\'t allow custom classes',
      'BCL objects skip garbage collection',
    ],
    answer: 0,
    why: [
      '',
      'They occasionally do, but far less often than a first attempt would.',
      'You write your own classes all the time.',
      'They are ordinary managed objects.',
    ],
    explain:
      'You wouldn\'t write your own `List<T>`. The BCL has already solved the common, easy-to-get-wrong code.',
  },
  {
    id: 'w2-bcl-belongs',
    conceptId: 'bcl',
    question: 'Which of these is **not** part of what the BCL provides?',
    options: [
      'The classes your assignment defines, such as `Item` and `Inventory`',
      'File input and output',
      'Collections such as `List<T>` and `Dictionary<K,V>`',
      'Fundamental value types such as `int` and `double`',
    ],
    answer: 0,
    why: [
      '',
      'The `System.IO` namespace is part of it.',
      '`System.Collections.Generic` is part of it.',
      '`System.Int32` and `System.Double` are BCL types — `int` and `double` are just C# aliases for them.',
    ],
    explain:
      'The BCL is the library that comes *with* the platform. Your own domain classes sit on top of it.',
  },
  {
    id: 'w2-bcl-int-alias',
    conceptId: 'bcl',
    question: 'What is the relationship between `int` and `System.Int32`?',
    options: [
      '`int` is a C# alias for the BCL type `System.Int32` — the same type, two spellings',
      '`int` is faster because it avoids the BCL',
      '`System.Int32` is a class and `int` is a value type, so they behave differently',
      'They are unrelated types that happen to hold whole numbers',
    ],
    answer: 0,
    why: [
      '',
      'They compile to identical code; there is nothing to avoid.',
      'Both are `System.Int32`, which is a struct — a value type.',
      'They are literally the same type.',
    ],
    explain:
      'Even the primitives come from the library. It is a small thing, but it is why "everything in C# is an object" is closer to true than it first looks.',
    stretch: true,
  },

  // ---------------------------------------------------------- collections
  {
    id: 'w2-list-declare',
    conceptId: 'collections',
    question: 'Which line correctly creates an empty list of strings?',
    options: [
      '`List<string> names = new List<string>();`',
      '`List names = new List();`',
      '`string[] names = new List<string>();`',
      '`List<string> names = new string[0];`',
    ],
    answer: 0,
    why: [
      '',
      '`List<T>` is generic — it needs its element type in angle brackets on both sides.',
      'An array and a `List<string>` are different types; neither converts to the other implicitly.',
      'Same problem in the other direction.',
    ],
    explain:
      'The type argument in `List<string>` is what lets the compiler reject `names.Add(7)` before the program ever runs.',
  },
  {
    id: 'w2-list-vs-array',
    conceptId: 'collections',
    question: 'What does `List<T>` give you that a plain array does not?',
    options: [
      'It grows and shrinks as you add and remove items',
      'It can hold objects, which an array cannot',
      'It stores its items on the stack',
      'It guarantees the items stay sorted',
    ],
    answer: 0,
    why: [
      '',
      'Arrays hold objects perfectly well — `Shape[] shapes` is an array of objects.',
      'Both the list and its contents live on the heap. Week 3 covers why.',
      'Nothing sorts for you. `List<T>` keeps insertion order until you call `Sort()`.',
    ],
    explain:
      'A fixed size decided up front is the array\'s limitation. `Add` and `Remove` on a `List<T>` are why every lab in this course uses one.',
  },
  {
    id: 'w2-dictionary-lookup',
    conceptId: 'collections',
    code: `Dictionary<string, double> prices = new Dictionary<string, double>();
prices["apple"] = 1.50;
Console.WriteLine(prices["apple"]);`,
    question: 'What is `"apple"` acting as here?',
    options: [
      'The key the value is stored and looked up under',
      'The index position in the collection, like `list[0]`',
      'The value being stored',
      'The name of the dictionary',
    ],
    answer: 0,
    why: [
      '',
      'A `List<T>` indexes by position. A `Dictionary` indexes by whatever key type you declared — here, a `string`.',
      '`1.50` is the value.',
      '`prices` is the variable name.',
    ],
    explain:
      '`Dictionary<K,V>` maps key → value. Reaching an item by a meaningful key rather than a position is the entire reason to choose one.',
  },
  {
    id: 'w2-collection-scenario-names',
    conceptId: 'collections',
    question: 'A library stores how many books each member has borrowed and needs to look a member up by card number. Which collection fits?',
    options: [
      '`Dictionary<string, int>` keyed on card number',
      '`List<int>` in the order members joined',
      '`List<string>` with card number and count joined into one string',
      'Two `List`s side by side, one for card numbers and one for counts',
    ],
    answer: 0,
    why: [
      '',
      'You\'d have to scan the list, and join order isn\'t the card number.',
      'Every read has to split the string apart, and nothing stops a malformed entry.',
      'Works until the two lists fall out of step, which a dictionary makes impossible.',
    ],
    explain:
      'Look up by a unique key: `Dictionary`. Walk in order or reach by position: `List`. Ask how the data will be read.',
  },
  {
    id: 'w2-list-order-scenario',
    conceptId: 'collections',
    question:
      'A `Drawing` holds the shapes the user has added, and must draw them in the order they were added. Which collection?',
    options: [
      '`List<Shape>` — it preserves insertion order and can be iterated',
      '`Dictionary<int, Shape>` keyed on a counter',
      'A single `Shape` field, replaced each time',
      'An array sized 10, because a drawing rarely has more shapes than that',
    ],
    answer: 0,
    why: [
      '',
      'It would work, but you would be hand-maintaining an index that a list already gives you.',
      'That is Week 4\'s starting point and precisely what the multiple-shapes task replaces.',
      'The eleventh shape breaks it, and picking a magic number is the array problem in miniature.',
    ],
    explain:
      'Ordered, growable, iterated front to back — that is `List<T>`, and it is why `Drawing` in Week 5 holds one.',
  },
  {
    id: 'w2-list-add-method',
    conceptId: 'collections',
    question: 'How do you add `7` to the end of `List<int> values`?',
    options: [
      '`values.Add(7);`',
      '`values.Append(7);`',
      '`values[values.Count] = 7;`',
      '`values += 7;`',
    ],
    answer: 0,
    why: [
      '',
      'LINQ\'s `Append` returns a new sequence instead of changing the list.',
      'The indexer only replaces existing positions; past the end it throws.',
      '`+=` isn\'t defined for `List<T>`.',
    ],
    explain:
      '`Add` for one item, `AddRange` for several, `Insert` for a specific position.',
  },
  {
    id: 'w2-dictionary-duplicate-key',
    conceptId: 'collections',
    question: 'What is true of the keys in a `Dictionary<K,V>`?',
    options: [
      'Each key is unique — adding the same key twice with `Add` throws',
      'Keys may repeat, like items in a list',
      'Keys must be integers',
      'Keys must be sorted before insertion',
    ],
    answer: 0,
    why: [
      '',
      'Uniqueness is the guarantee the fast lookup depends on.',
      'Any type can be a key — `string` keys are the most common.',
      'A `Dictionary` is unordered; `SortedDictionary` is the one that keeps order.',
    ],
    explain:
      'Unique keys are what make "give me the value for this key" a single unambiguous answer, and what makes it fast.',
    stretch: true,
  },
];

/**
 * Week 5 question bank — interfaces and exceptions.
 *
 * The last weeks covered by the midsemester test.
 */

import type { FocusQuestion } from '../types';

export const WEEK5: FocusQuestion[] = [
  // -------------------------------------------------------- interfaces
  {
    id: 'w5-declare-interface',
    conceptId: 'interfaces',
    question: 'Which line declares an interface named `IPlayable`?',
    options: [
      '`public interface IPlayable {}`',
      '`public abstract class IPlayable {}`',
      '`public class IPlayable {}`',
      '`public struct IPlayable {}`',
    ],
    answer: 0,
    why: [
      '',
      'That\'s an abstract class: it can hold state and method bodies, and a class can only inherit one.',
      'An ordinary class. The leading `I` is a naming habit, not a keyword.',
      'A struct, which is a value type.',
    ],
    explain:
      'The `interface` keyword, and by convention a name starting with `I`. Calling a class `IPlayable` fools readers, not the compiler.',
  },
  {
    id: 'w5-interface-dispatch',
    conceptId: 'interfaces',
    code: `public interface IGreeter {
    void Greet();
}

public class Friendly : IGreeter {
    public void Greet() {
        Console.WriteLine("Hello there");
    }
}

IGreeter g = new Friendly();
g.Greet();`,
    question: 'What is printed?',
    options: [
      '`Hello there`',
      'Nothing, because interfaces have no code to run',
      'A compile error, since `g` is typed `IGreeter`',
      'A compile error, since `Greet` needs `override`',
    ],
    answer: 0,
    why: [
      '',
      'The interface has no body, but the object behind `g` is a `Friendly`, and it does.',
      'Storing a `Friendly` in an `IGreeter` variable is exactly what implementing the interface allows.',
      '`override` is for `virtual`/`abstract` base members. Interface members are implemented, not overridden.',
    ],
    explain:
      'The same polymorphism as with base classes, but through a contract. The variable\'s type says what may be called; the object decides what runs.',
  },
  {
    id: 'w5-incomplete-implementation',
    conceptId: 'interfaces',
    question: 'A concrete class lists an interface but leaves one of its methods out. What happens?',
    options: [
      'A compile error, unless the class is made `abstract`',
      'The missing method gets an empty body automatically',
      'It compiles but throws when that method is called',
      'The interface is quietly dropped from the class',
    ],
    answer: 0,
    why: [
      '',
      'Nothing is filled in for you. (Newer C# lets the *interface* define a default, but nothing appears by itself.)',
      'It\'s caught at compile time; checking before the program runs is the point of a contract.',
      'Nothing is removed silently.',
    ],
    explain:
      'A concrete class must honour the whole contract. Marking it `abstract` passes the job on to a concrete subclass.',
  },
  {
    id: 'w5-interface-poly',
    conceptId: 'interface-vs-inherit',
    question: 'Which statement about interfaces is correct?',
    options: [
      'An object can be used through any interface type its class implements',
      'You can create an interface instance with `new`',
      'Interfaces stop polymorphism from working',
      'Only interfaces, never base classes, give polymorphism',
    ],
    answer: 0,
    why: [
      '',
      'There\'s nothing to create: an interface has no state or bodies.',
      'They enable it, even for classes with no common parent.',
      'Base classes do it too.',
    ],
    explain:
      'Any class implementing `IComparable` can go wherever an `IComparable` is expected, whatever else it is. That\'s polymorphism across unrelated hierarchies.',
  },
  {
    id: 'w5-why-interfaces',
    conceptId: 'interface-vs-inherit',
    question: 'What makes interfaces valuable in object-oriented design?',
    options: [
      'They let unrelated classes be used the same way through a shared contract',
      'They make classes unnecessary',
      'They give C# multiple class inheritance',
      'They are only there for sorting',
    ],
    answer: 0,
    why: [
      '',
      'An interface has no implementation, so a class is still needed.',
      'A class can implement many interfaces but still has one base class.',
      'Sorting is one use among many.',
    ],
    explain:
      'A `Song` and a `Podcast` share no parent, but both can be playable. "Playable" is a **capability**, not an ancestry, and that\'s the gap interfaces fill.',
  },
  {
    id: 'w5-interface-vs-abstract',
    conceptId: 'interface-vs-inherit',
    stretch: true,
    question:
      'You need `Rectangle` and `Circle` to share drawing code, and you also need `Shape` and `Student` — unrelated types — to be sortable by the same sorter. What do you use?',
    options: [
      'A base class for the shared drawing code, and an interface for sortability',
      'Interfaces for both',
      'Base classes for both',
      'A base class for both, with `Student` inheriting from `Shape`',
    ],
    answer: 0,
    why: [
      '',
      'An interface carries no implementation, so the shared drawing code would have to be written twice.',
      '`Student` cannot inherit from `Shape` — there is no is-a relationship, and C# allows only one base class anyway.',
      'Making a student a kind of shape to get sorting is exactly the abuse interfaces exist to prevent.',
    ],
    explain:
      'Inheritance shares **ancestry and code**; an interface shares **capability only**. When the answer is "these things are related", reach for a base class. When it is "these things can both do X", reach for an interface.',
  },
  {
    id: 'w5-icomparable',
    conceptId: 'standard-interfaces',
    question: 'You want a list of `Employee` objects to sort by salary. Which interface should `Employee` implement?',
    options: [
      '`IComparable`',
      '`IEnumerable`',
      '`IDisposable`',
      '`ICloneable`',
    ],
    answer: 0,
    why: [
      '',
      '`IEnumerable` lets you loop over something, but says nothing about order.',
      '`IDisposable` is for releasing resources.',
      '`ICloneable` is for copying objects.',
    ],
    explain:
      '`IComparable` requires `CompareTo`, which is what sorting calls. Implement it and your type works with sorting code written long before it.',
  },

  {
    id: 'w5-sortable-unrelated',
    conceptId: 'standard-interfaces',
    question:
      'A `Sorter` must sort `Student` objects by graduation year and `Chef` objects by rank. The two classes share no parent. What does `Sorter` accept?',
    options: [
      '`IComparable`, which both classes implement',
      'A common base class the two are refactored to share',
      '`object`, casting each item at runtime',
      'Two overloads, one per type',
    ],
    answer: 0,
    why: [
      '',
      'There is no honest is-a relationship between a student and a chef to build a base class from.',
      'Casting at runtime puts the type checking back in the sorter, which is exactly what the interface removes.',
      'That works for two types and collapses on the third — which is the same if/else problem polymorphism exists to solve.',
    ],
    explain:
      '`IComparable` requires only `CompareTo`. Each class decides what "comes first" means for itself, and the sorter never learns what it is sorting — the course\'s own example of why interfaces beat inheritance here.',
  },

  // -------------------------------------------------------- exceptions
  {
    id: 'w5-exception-object',
    conceptId: 'exceptions-why',
    question: 'What is an exception in C#?',
    options: [
      'An object, deriving from `System.Exception`, that carries details of an error',
      'A special keyword that stops the program',
      'A compiler warning',
      'A number returned from `Main`',
    ],
    answer: 0,
    why: [
      '',
      'It\'s a full object with a `Message`, a `StackTrace` and possibly an inner exception.',
      'Compiler warnings appear before the program runs; exceptions happen while it runs.',
      'That\'s an exit code, a different thing.',
    ],
    explain:
      'Because an exception is an object, you can catch it by type, read its `Message`, and write your own by inheriting from `Exception`.',
  },
  {
    id: 'w5-not-compile-errors',
    conceptId: 'exceptions-why',
    question: 'Can a `try`/`catch` block catch a missing semicolon?',
    options: [
      'No: that\'s a compile error, and the program never runs',
      'Yes, with `catch (SyntaxException)`',
      'Yes, with a plain `catch`',
      'Only in debug builds',
    ],
    answer: 0,
    why: [
      '',
      'There\'s no such exception; syntax errors stop the build.',
      'A program that doesn\'t compile can\'t run any `catch`.',
      'Build type doesn\'t matter.',
    ],
    explain:
      'The compiler catches syntax and type errors before the program starts. Exceptions are for **runtime** problems: a missing file, a null reference, dividing by zero.',
  },
  {
    id: 'w5-not-control-flow',
    conceptId: 'exceptions-why',
    question: 'Which is a poor use of exceptions?',
    options: [
      'Leaving a loop normally once it finds what it wants',
      'Reporting a file that unexpectedly can\'t be opened',
      'Signalling a failed call to an unreliable web service',
      'Reporting a failure the method can\'t recover from',
    ],
    answer: 0,
    why: [
      '',
      'That\'s what they\'re for.',
      'A standard use: networks fail unpredictably.',
      'Also a proper use.',
    ],
    explain:
      'Using exceptions for expected situations is slow and hides intent. If it\'s expected, an `if` says so honestly.',
  },
  {
    id: 'w5-null-trace',
    conceptId: 'try-catch',
    code: `try {
    string word = null;
    Console.WriteLine(word.ToUpper());
} catch (NullReferenceException) {
    Console.WriteLine("Caught a null.");
} finally {
    Console.WriteLine("Done.");
}`,
    question: 'What does this print?',
    options: [
      'Caught a null. / Done.',
      'Caught a null.',
      'Done.',
      'Nothing, because the program crashes',
    ],
    answer: 0,
    why: [
      '',
      '`finally` runs after the catch, every time.',
      'The catch type matches, so its line runs first.',
      'The exception is caught, so there\'s no crash.',
    ],
    explain:
      'Calling `.ToUpper()` on a null reference throws `NullReferenceException`; the matching catch handles it, then `finally` runs. Code after the throw inside the `try` never runs.',
  },
  {
    id: 'w5-divide-trace',
    conceptId: 'try-catch',
    code: `int total = 12, parts = 0;
try {
    int each = total / parts;
} catch (DivideByZeroException) {
    Console.WriteLine("Can't share by zero.");
} finally {
    Console.WriteLine("Finished.");
}`,
    question: 'What does this print when `parts` is 0?',
    options: [
      'Can\'t share by zero. / Finished.',
      'Finished.',
      'Can\'t share by zero.',
      'Nothing, it\'s a compile error',
    ],
    answer: 0,
    why: [
      '',
      'The catch matches, so it runs before `finally`.',
      '`finally` runs whether or not anything was caught.',
      'Dividing by a variable that happens to be zero compiles fine; it throws at runtime.',
    ],
    explain:
      'Integer division by zero throws `DivideByZeroException`. Matching catch first, then `finally`, then the code after the block.',
  },
  {
    id: 'w5-finally',
    conceptId: 'try-catch',
    question: 'When does a `finally` block run?',
    options: [
      'Every time, whether or not an exception happened',
      'Only after an exception',
      'Only when nothing went wrong',
      'Before the `catch` block',
    ],
    answer: 0,
    why: [
      '',
      'That describes `catch`.',
      'Then it would be useless for cleanup, which matters most when something fails.',
      'The order is try, catch, finally.',
    ],
    explain:
      'If you write a `finally`, it always runs. That\'s why closing files or connections belongs there, not at the end of the `try`.',
  },
  {
    id: 'w5-no-matching-catch',
    conceptId: 'exception-flow',
    question: 'An exception is thrown and nothing anywhere catches it. What is the result?',
    options: [
      'The program crashes',
      'It\'s ignored and execution carries on',
      'A default value is used instead',
      'The `try` block runs again',
    ],
    answer: 0,
    why: [
      '',
      'Nothing is swallowed silently; an unhandled exception is loud on purpose.',
      'The runtime has no idea what a sensible value would be.',
      'Nothing retries automatically.',
    ],
    explain:
      'The exception travels up the call stack looking for a handler. If it reaches the top without one, the process ends.',
  },
  {
    id: 'w5-propagation',
    conceptId: 'exception-flow',
    stretch: true,
    code: `static void Inner() {
    throw new InvalidOperationException("bad");
}

static void Middle() {
    Inner();
    Console.WriteLine("after Inner");
}

static void Main() {
    try {
        Middle();
    } catch (InvalidOperationException) {
        Console.WriteLine("caught in Main");
    }
}`,
    question: 'What does this print?',
    options: [
      '`caught in Main`',
      '`after Inner` then `caught in Main`',
      '`caught in Main` then `after Inner`',
      'Nothing — the program crashes in `Inner`',
    ],
    answer: 0,
    why: [
      '',
      '`Middle` never gets past the call to `Inner` — the throw abandons the rest of the method.',
      'Once a method is unwound it is not resumed; execution continues after the `catch`, in `Main`.',
      'A handler does exist. It just is not in the method that threw.',
    ],
    explain:
      'The exception unwinds `Inner`, then `Middle` — abandoning `"after Inner"` — and is caught in `Main`. A handler does not have to be near the throw, which is precisely what makes exceptions more useful than returning an error code from every method in the chain.',
  },
  {
    id: 'w5-custom-exception',
    conceptId: 'exceptions-why',
    code: `class OutOfStockException : Exception {
    public OutOfStockException(string message) : base(message) { }
}`,
    question: 'Why is this a valid custom exception?',
    options: [
      'It inherits from `Exception` and hands its message to the base constructor',
      'Its name ends with `Exception`',
      'It\'s declared without an access modifier',
      'It has only one constructor',
    ],
    answer: 0,
    why: [
      '',
      'A good convention, but the compiler ignores names. `Oops : Exception` is just as throwable.',
      'Accessibility doesn\'t affect whether it can be thrown.',
      'Constructor count doesn\'t matter.',
    ],
    explain:
      'Only objects deriving from `System.Exception` can be thrown, and `: base(message)` makes `.Message` carry your text.',
  },

  // Third questions — see the note in week1.ts for why every concept has one.
  {
    id: 'w5-idisposable',
    conceptId: 'standard-interfaces',
    question: 'Which interface does a type implement so that `foreach` can walk it?',
    options: ['`IEnumerable`', '`IComparable`', '`IDisposable`', '`IEquatable`'],
    answer: 0,
    why: [
      '',
      '`IComparable` is about ordering — which of two comes first.',
      '`IDisposable` is about releasing unmanaged resources when you are done.',
      '`IEquatable` is about whether two instances count as equal.',
    ],
    explain:
      'Four standard interfaces, four separate questions: can I iterate it, can I order it, can I clean it up, are these two the same. The exam picks one and offers the other three as distractors.',
  },
  {
    id: 'w5-wrong-catch-type',
    conceptId: 'exception-flow',
    code: `try {
    int x = 5 / 0;
} catch (NullReferenceException) {
    Console.WriteLine("caught");
}
Console.WriteLine("done");`,
    question: 'What happens?',
    options: [
      'The program crashes — the catch does not match the thrown type',
      '`caught` then `done`',
      '`done` only — the exception is skipped',
      'Nothing is printed, but the program exits normally',
    ],
    answer: 0,
    why: [
      '',
      'A `catch` only handles the type it names, and a `DivideByZeroException` is not a `NullReferenceException`.',
      'An unhandled exception does not let execution continue past it.',
      'It exits, but not normally — it terminates on an unhandled exception.',
    ],
    explain:
      'Having *a* catch is not the same as having a **matching** one. With no handler for the type anywhere up the stack, the exception is unhandled and the program terminates — `done` is never reached.',
  },

  // ==========================================================================
  // Depth pass.
  //
  // Week 5 is unusually code-heavy — many questions are traces of a
  // try/catch/finally block — so this section is too. The output
  // of a `finally` is the single most reliably examined thing in Week 5, and
  // it is asked in enough shapes here that recognising the shape is not the
  // same as knowing the rule.
  // ==========================================================================

  // ------------------------------------------------------------- interfaces
  {
    id: 'w5-interface-no-body',
    conceptId: 'interfaces',
    code: `public interface IShape
{
    double Area();
}`,
    question: 'What does `IShape` guarantee about any class that implements it?',
    options: [
      'That the class supplies a public `Area()` returning a `double`',
      'That the class inherits an implementation of `Area()`',
      'That the class cannot have any other members',
      'That the class is abstract',
    ],
    answer: 0,
    why: [
      '',
      'There is nothing to inherit — the interface declares the member and supplies no body.',
      'The implementing class may have as many extra members as it likes.',
      'It has to be abstract only if it *fails* to implement everything.',
    ],
    explain:
      'An interface is a contract of signatures. It says what a class must be able to do, and says nothing at all about how.',
  },
  {
    id: 'w5-interface-cannot-instantiate',
    conceptId: 'interfaces',
    code: `IShape s = new IShape();`,
    question: 'What is wrong with this line?',
    options: [
      'An interface cannot be instantiated — only a class that implements it can',
      'Nothing — this creates an empty shape',
      'The variable must be named after the interface',
      'Interfaces may only be used as method parameters',
    ],
    answer: 0,
    why: [
      '',
      'There is no implementation to run, so there is nothing to create.',
      'Variable names are free.',
      'An interface can type a variable, a field, a parameter or a return value.',
    ],
    explain:
      '`IShape s = new Circle();` is the legal form: an interface-typed variable holding a concrete object. The type on the left is the contract; the thing on the right is what fulfils it.',
  },
  {
    id: 'w5-interface-multiple',
    conceptId: 'interfaces',
    code: `public class Robot : Machine, IMovable, ISpeaker
{
}`,
    question: 'What can you conclude from this declaration?',
    options: [
      '`Machine` is a class and `IMovable` and `ISpeaker` are interfaces',
      'All three are classes, so `Robot` has three base classes',
      'All three are interfaces',
      'It will not compile — only one name may follow the colon',
    ],
    answer: 0,
    why: [
      '',
      'C# allows only one base class, so the other two cannot be classes.',
      'If `Machine` were an interface the code would still compile, but the convention of a leading `I` — and the position — says otherwise.',
      'Any number of names may follow, provided at most one is a class and it comes first.',
    ],
    explain:
      'One base class, listed first, then as many interfaces as you like. That ordering is a language rule, not a style choice.',
  },
  {
    id: 'w5-interface-partial-implementation',
    conceptId: 'interfaces',
    code: `public interface IPlayer
{
    void Play();
    void Stop();
}

public class Radio : IPlayer
{
    public void Play() { Console.WriteLine("Playing"); }
}`,
    question: 'What happens with this code?',
    options: [
      'Compile error: `Radio` must implement `Stop()` or be marked `abstract`',
      'It compiles, and `Stop()` gets an empty default',
      'It compiles, but calling `Stop()` throws',
      'It compiles, because one method is enough',
    ],
    answer: 0,
    why: [
      '',
      'These interfaces give no defaults, so there\'s nothing to inherit.',
      'The compiler stops it long before runtime.',
      'The contract is all members or none.',
    ],
    explain:
      'Implementing an interface promises **every** member. The compiler enforces it, which is what makes calling through an interface variable safe.',
  },
  {
    id: 'w5-interface-members-public',
    conceptId: 'interfaces',
    code: `public class Dog : IAnimal
{
    private void Speak() { }
}`,
    question: 'Why does this fail to implement `IAnimal.Speak()`?',
    options: [
      'An interface member must be implemented as `public`',
      'The method needs a return value',
      'A class may not have private methods',
      '`Speak` must be renamed to `ISpeak`',
    ],
    answer: 0,
    why: [
      '',
      '`void` matches the interface\'s own signature.',
      'Private methods are ordinary and useful; this one just cannot serve as the implementation.',
      'The names must match exactly, and the `I` prefix belongs to the interface.',
    ],
    explain:
      'The interface is the public contract, so the implementation has to be reachable through it. A private method cannot be called through an `IAnimal` reference, so it cannot be the implementation.',
    stretch: true,
  },
  {
    id: 'w5-interface-naming',
    conceptId: 'interfaces',
    question: 'What is the C# naming convention for interfaces?',
    options: [
      'A capital `I` prefix, as in `IComparable`',
      'A `Base` suffix, as in `ShapeBase`',
      'An `Interface` suffix, as in `ShapeInterface`',
      'All lower case, as in `ishape`',
    ],
    answer: 0,
    why: [
      '',
      'That names an abstract base class, which is a different construct.',
      'Java-ish, and not what .NET does.',
      'C# types are PascalCase.',
    ],
    explain:
      'It is only a convention, but the whole library follows it — so a type starting with `I` and a capital second letter is almost always an interface.',
  },
  {
    id: 'w5-interface-declaration-keyword',
    conceptId: 'interfaces',
    question: 'Which of these is an interface?',
    options: [
      '`public interface ISaveable { }`',
      '`public abstract class ISaveable { }`',
      '`public struct ISaveable { }`',
      '`public class ISaveable { }`',
    ],
    answer: 0,
    why: [
      '',
      'The `I` is a hint, but the keyword makes it an abstract **class**.',
      '`struct` declares a value type.',
      'A class, whatever it\'s called.',
    ],
    explain:
      'The keyword decides, never the name.',
  },
  {
    id: 'w5-interface-typed-variable',
    conceptId: 'interfaces',
    code: `public interface IAnimal { void Speak(); }

public class Dog : IAnimal
{
    public void Speak() { Console.WriteLine("Woof!"); }
    public void Fetch() { }
}

IAnimal a = new Dog();
a.Speak();`,
    question: 'What does this print, and could you also call `a.Fetch()`?',
    options: [
      '`Woof!` — and no, `IAnimal` does not declare `Fetch()`',
      '`Woof!` — and yes, because the object is really a `Dog`',
      'Nothing — an interface reference cannot call methods',
      'A compile error on the assignment',
    ],
    answer: 0,
    why: [
      '',
      'The object being a `Dog` decides which `Speak` runs; the *declared* type decides what may be called at all.',
      'Calling through an interface reference is the entire purpose of one.',
      '`Dog` implements `IAnimal`, so the assignment is exactly what the contract allows.',
    ],
    explain:
      'Same two rules as inheritance: declared type limits what you can call, actual object decides which implementation runs.',
  },
  {
    id: 'w5-interface-properties',
    conceptId: 'interfaces',
    question: 'Can an interface declare properties as well as methods?',
    options: [
      'Yes — it can declare properties, methods, events and indexers, all without bodies',
      'No — an interface may only declare methods',
      'Yes, but only read-only properties',
      'Only if the interface is marked `abstract`',
    ],
    answer: 0,
    why: [
      '',
      'Properties in interfaces are extremely common — `IIdentifiable { string Id { get; } }`.',
      'Both `get;` and `set;` may be required.',
      'Interfaces are implicitly abstract; the keyword is not written.',
    ],
    explain:
      'Anything that is a *member signature* can go in an interface. What cannot go in one, in this course, is a body or a field.',
  },

  // ------------------------------------------------- interface vs inheritance
  {
    id: 'w5-can-do-vs-is-a',
    conceptId: 'interface-vs-inherit',
    question: 'Which sentence goes with an interface rather than with inheritance?',
    options: [
      '"A `Bird` **can** fly, and so can a `Plane`"',
      '"A `Car` **is a** `Vehicle`"',
      '"A `Manager` **is an** `Employee`"',
      '"A `Circle` **is a** `Shape`"',
    ],
    answer: 0,
    why: [
      '',
      'Is-a, and one shared ancestry — a base class.',
      'Is-a again.',
      'Is-a again.',
    ],
    explain:
      '"Is-a" → inheritance. "Can-do" → interface. A bird and a plane share no sensible ancestor, but they share a capability, and that is exactly the case a base class cannot express.',
  },
  {
    id: 'w5-interface-unrelated-classes',
    conceptId: 'interface-vs-inherit',
    question: 'A `Kettle` and a `Laptop` both need a `TurnOn()` method callable through one variable type. Why use an interface?',
    options: [
      'They don\'t share a sensible parent, but they share a capability',
      'Interfaces are faster than base classes',
      'A base class can\'t declare `TurnOn`',
      'Interfaces avoid writing `override`',
    ],
    answer: 0,
    why: [
      '',
      'There\'s no meaningful speed difference.',
      'It could, but a made-up `TurnOnAbleThing` parent for a kettle and a laptop is a nonsense hierarchy.',
      'That\'s a syntax detail, not a design reason.',
    ],
    explain:
      'Inheritance claims two things are the same kind of thing. An interface only claims they can both do something, which is often the only true statement.',
  },
  {
    id: 'w5-interface-no-state',
    conceptId: 'interface-vs-inherit',
    question: 'What can an abstract class provide that an interface cannot?',
    options: [
      'Fields holding state, and method bodies subclasses inherit',
      'A method signature children must implement',
      'A type a variable can be declared as',
      'Polymorphic dispatch',
    ],
    answer: 0,
    why: [
      '',
      'Both can require a member — that is what `abstract` and an interface member have in common.',
      'Both work perfectly well as a declared type.',
      'Both give you it.',
    ],
    explain:
      'State and shared implementation are the abstract class\'s advantage. Freedom from single inheritance is the interface\'s. That trade is the whole comparison.',
  },
  {
    id: 'w5-choose-interface-or-base',
    conceptId: 'interface-vs-inherit',
    question:
      'Five classes need the same three-line implementation of a method, and they are all kinds of `GameObject`. Interface or base class?',
    options: [
      'Base class — the shared implementation is the whole point',
      'Interface — it avoids single inheritance',
      'Both, so the code is available twice',
      'Neither — copy the three lines into each class',
    ],
    answer: 0,
    why: [
      '',
      'An interface would force you to write the same three lines five times.',
      'Declaring it twice does not remove the duplication.',
      'That is the duplication a hierarchy exists to prevent.',
    ],
    explain:
      'Shared *implementation* → base class. Shared *capability* across unrelated types → interface. Ask which you actually have.',
  },
  {
    id: 'w5-interface-and-base-together',
    conceptId: 'interface-vs-inherit',
    question: 'Can a class inherit from a base class **and** implement interfaces at the same time?',
    options: [
      'Yes — one base class, and as many interfaces as needed',
      'No — you must choose one approach',
      'Yes, but only one interface',
      'Only if the base class implements the same interfaces',
    ],
    answer: 0,
    why: [
      '',
      'Combining them is normal, and the .NET library does it everywhere.',
      'There is no limit on the number of interfaces.',
      'The base class need know nothing about them.',
    ],
    explain:
      '`public class Item : GameObject, IComparable` is the ordinary shape: inherit the family, then declare the extra capabilities.',
  },
  {
    id: 'w5-interface-not-multiple-inheritance',
    conceptId: 'interface-vs-inherit',
    question:
      'Does implementing two interfaces give a class multiple inheritance?',
    options: [
      'No — it inherits no implementation, only obligations to fulfil',
      'Yes — it is C#\'s way of doing multiple inheritance',
      'Yes, but only for properties',
      'No, because a class may implement only one interface',
    ],
    answer: 0,
    why: [
      '',
      'The problem with multiple inheritance is *inheriting two implementations of the same thing*. Interfaces supply none, so the problem does not arise.',
      'Nothing is inherited either way.',
      'A class may implement as many as it likes.',
    ],
    explain:
      'Multiple **interface** implementation, yes. Multiple **inheritance**, no — and the distinction is exactly what keeps the language unambiguous.',
    stretch: true,
  },
  {
    id: 'w5-interface-poly-benefit',
    conceptId: 'interface-vs-inherit',
    question: 'Which is true of interfaces?',
    options: [
      'An object can be treated as any interface its class implements',
      'They block polymorphism',
      'You can instantiate them directly',
      'An implementing class may skip some members',
    ],
    answer: 0,
    why: [
      '',
      'They *enable* it, even across types with no common parent.',
      'Only implementing classes can be instantiated.',
      'Every member must be implemented, or the class must be abstract.',
    ],
    explain:
      'An interface is a type. A `List<IDrawable>` can hold a shape, a sprite and a label, and call `Draw()` on each.',
  },
  {
    id: 'w5-interface-change-cost',
    conceptId: 'interface-vs-inherit',
    question:
      'You add a new method to an interface that six classes already implement. What happens?',
    options: [
      'All six stop compiling until each supplies the new member',
      'The six classes inherit an empty version automatically',
      'Only classes created after the change are affected',
      'Nothing — interfaces are not checked at compile time',
    ],
    answer: 0,
    why: [
      '',
      'There is nothing to inherit from an interface.',
      'The contract applies to every implementer, old and new.',
      'They are checked strictly at compile time.',
    ],
    explain:
      'The strength of the contract is also its cost: widening an interface is a breaking change for everything that implements it. Adding a `virtual` method to a base class is not.',
    stretch: true,
  },

  // -------------------------------------------------- library interfaces
  {
    id: 'w5-icomparable-method',
    conceptId: 'standard-interfaces',
    question: 'Implementing `IComparable` requires which method?',
    options: [
      '`CompareTo`',
      '`Equals`',
      '`Sort`',
      '`GetHashCode`',
    ],
    answer: 0,
    why: [
      '',
      '`Equals` asks "are these the same?", not "which comes first?".',
      '`Sort` belongs to the collection; your class supplies the comparison it uses.',
      '`GetHashCode` is for hashing in dictionaries and sets.',
    ],
    explain:
      '`CompareTo` returns a negative number, zero or a positive number. That one method is all sorting needs from your type.',
  },
  {
    id: 'w5-which-interface-iteration',
    conceptId: 'standard-interfaces',
    question: 'Which interface lets an object be used in a `foreach` loop?',
    options: ['`IEnumerable`', '`IComparable`', '`IDisposable`', '`IDrawable`'],
    answer: 0,
    why: [
      '',
      'That is for ordering, which is the pairing the quiz deliberately tests.',
      'That is for releasing resources deterministically.',
      'Not a library interface at all — it is a name from the drawing examples.',
    ],
    explain:
      'Sorting → `IComparable`. Iterating → `IEnumerable`. Cleaning up → `IDisposable`. Keeping the three apart is a question in itself.',
  },
  {
    id: 'w5-icomparable-why-interface',
    conceptId: 'standard-interfaces',
    question: 'Why does `List<T>.Sort()` rely on an interface rather than on a base class?',
    options: [
      'Anything can be sortable, whatever hierarchy it already belongs to',
      'Interfaces sort faster than base classes',
      'A base class cannot declare a comparison method',
      'Because sorting is done by the compiler',
    ],
    answer: 0,
    why: [
      '',
      'The sorting algorithm is identical either way.',
      'It could, but then every sortable type would have to inherit from it — and each type gets only one base class.',
      'Sorting happens at runtime, in library code.',
    ],
    explain:
      'A base class would demand your one inheritance slot. An interface asks only for a method, which is why the whole library is built out of them.',
    stretch: true,
  },
  {
    id: 'w5-idisposable-purpose',
    conceptId: 'standard-interfaces',
    question: 'What is `IDisposable` for?',
    options: [
      'Releasing resources such as files and connections promptly, rather than waiting for the collector',
      'Deleting an object from memory immediately',
      'Making an object sortable',
      'Marking a class as no longer in use',
    ],
    answer: 0,
    why: [
      '',
      'You cannot free managed memory by hand; the collector still owns that decision.',
      'That is `IComparable`.',
      'There is no such marker.',
    ],
    explain:
      'The garbage collector is non-deterministic, so anything that must be closed *now* — a file handle, a socket — needs an explicit release. That is what `Dispose()` and `using` are for.',
  },
  {
    id: 'w5-interface-scenario-choose',
    conceptId: 'standard-interfaces',
    question:
      'You want `List<Item>.Sort()` to order items by name. What do you do?',
    options: [
      'Make `Item` implement `IComparable` and write `CompareTo` to compare names',
      'Add a `Sort()` method to `Item`',
      'Make `Item` inherit from `List<Item>`',
      'Nothing — `Sort()` orders objects by name automatically',
    ],
    answer: 0,
    why: [
      '',
      'Sorting is the collection\'s job; the item only has to say how two of them compare.',
      'An item is not a list of items.',
      'The library cannot guess which field ordering should be based on.',
    ],
    explain:
      'The library supplies the algorithm and asks your type for one thing: the comparison. That division is what makes a general-purpose sort possible at all.',
  },
  {
    id: 'w5-interfaces-in-bcl',
    conceptId: 'standard-interfaces',
    question: 'Why is so much of the .NET library defined in terms of interfaces?',
    options: [
      'So library code can work with types that did not exist when it was written',
      'Because interfaces compile to smaller assemblies',
      'Because classes cannot be used as parameters',
      'To prevent programmers from writing their own classes',
    ],
    answer: 0,
    why: [
      '',
      'Size is not the motivation.',
      'Classes are used as parameters constantly.',
      'The opposite — it is what lets your classes join in.',
    ],
    explain:
      '`Sort` was written years before your `Item` class. It works on it because it asks for a capability, not for a particular ancestry.',
  },

  // ------------------------------------------------------- exceptions: why
  {
    id: 'w5-exception-is-object',
    conceptId: 'exceptions-why',
    question: 'Which statement about exceptions is correct?',
    options: [
      'They are objects that carry information about what went wrong',
      'They are plain strings',
      'They are integer error codes',
      'They exist only at compile time',
    ],
    answer: 0,
    why: [
      '',
      'They\'re instances of classes deriving from `System.Exception`, with a `Message`, a `StackTrace` and more.',
      'Error codes are a different, older approach.',
      'They happen while the program runs.',
    ],
    explain:
      'Because it\'s an object, an exception can be caught by type, carry structured detail and be defined by you.',
  },
  {
    id: 'w5-exception-not-compile',
    conceptId: 'exceptions-why',
    question: 'Exceptions exist to handle which kind of problem?',
    options: [
      'Problems that happen while the program runs',
      'Syntax mistakes found while building',
      'Type mismatches the compiler reports',
      'A poorly designed class hierarchy',
    ],
    answer: 0,
    why: [
      '',
      'The compiler rejects those; the program never runs.',
      'Also caught at compile time.',
      'Design problems aren\'t errors the language can raise.',
    ],
    explain:
      'The compiler catches what it can see. Exceptions cover what can\'t be known until runtime: a missing file, a null reference, a bad division.',
  },
  {
    id: 'w5-exception-control-flow',
    conceptId: 'exceptions-why',
    code: `try
{
    while (true)
    {
        item = list[i];
        i++;
    }
}
catch (IndexOutOfRangeException)
{
    // reached the end
}`,
    question: 'What is wrong with using an exception to end this loop?',
    options: [
      'It uses an exception for ordinary control flow, which is slow and hides the real intent',
      'You cannot catch `IndexOutOfRangeException`',
      'A `try` block may not contain a loop',
      'Nothing — this is the idiomatic way to iterate',
    ],
    answer: 0,
    why: [
      '',
      'It can be caught; that is not the objection.',
      'A `try` block may contain anything.',
      'The idiomatic way is `for (int i = 0; i < list.Count; i++)`, which says what it means.',
    ],
    explain:
      'Exceptions are for the **exceptional**. Reaching the end of a list is expected, so it should be a condition, not a thrown object and a stack unwind.',
  },
  {
    id: 'w5-when-to-throw',
    conceptId: 'exceptions-why',
    question: 'Which situation justifies throwing an exception?',
    options: [
      'A method receives an argument it can\'t work with at all',
      'A user types a name in lower case',
      'A loop gets to its last element',
      'A search finds nothing, which happens often',
    ],
    answer: 0,
    why: [
      '',
      'That\'s formatting, handled with normal code.',
      'Expected, and the loop condition already handles it.',
      '"Not found" is a normal result; return `null` or a `bool`.',
    ],
    explain:
      'Ask whether the caller could reasonably expect this. If yes, use a return value. If the method genuinely can\'t do its job, throw.',
  },
  {
    id: 'w5-custom-exception-base',
    conceptId: 'exceptions-why',
    code: `class BadPasswordException : Exception
{
    public BadPasswordException(string message) : base(message) { }
}`,
    question: 'What makes this a working custom exception?',
    options: [
      'It derives from `Exception` and passes the message with `: base(message)`',
      'Its name ends with `Exception`',
      'It\'s in the same file as the code that throws it',
      'It has exactly one constructor',
    ],
    answer: 0,
    why: [
      '',
      'Good convention, but the compiler doesn\'t check names.',
      'File layout doesn\'t matter.',
      'It can have as many as it likes.',
    ],
    explain:
      'Only `System.Exception` types can be thrown. Passing the message to the base constructor makes `.Message` work.',
  },
  {
    id: 'w5-throw-non-exception',
    conceptId: 'exceptions-why',
    question: 'Can you `throw new string("something went wrong");`?',
    options: [
      'No — only objects deriving from `System.Exception` can be thrown',
      'Yes — any object can be thrown in C#',
      'Yes, but only inside a `try` block',
      'Only if the string is not null',
    ],
    answer: 0,
    why: [
      '',
      'Some languages allow it; C# does not.',
      'Location makes no difference to the rule.',
      'Nullness is unrelated.',
    ],
    explain:
      'The restriction is what makes `catch (SomeType)` meaningful — every thrown thing is guaranteed to carry a message and a stack trace.',
  },
  {
    id: 'w5-exception-message',
    conceptId: 'exceptions-why',
    code: `catch (Exception ex)
{
    Console.WriteLine(ex.Message);
}`,
    question: 'What does `ex.Message` give you?',
    options: [
      'The text describing what went wrong, set when the exception was created',
      'The line number the error occurred on',
      'The name of the exception class',
      'The value that caused the problem',
    ],
    answer: 0,
    why: [
      '',
      'Line numbers are in the `StackTrace`, not the `Message`.',
      'That is `ex.GetType().Name`.',
      'Only if whoever threw it put that value into the message text.',
    ],
    explain:
      'The message is only as useful as the person who wrote it. That is why a custom exception takes one and passes it to `base(message)`.',
  },

  // ------------------------------------------------ try / catch / finally
  {
    id: 'w5-finally-no-exception',
    conceptId: 'try-catch',
    code: `try
{
    Console.WriteLine("A");
}
catch (Exception)
{
    Console.WriteLine("B");
}
finally
{
    Console.WriteLine("C");
}`,
    question: 'What is the output?',
    options: ['`A` then `C`', '`A` then `B` then `C`', '`A` only', '`A` then `B`'],
    answer: 0,
    why: [
      '',
      'The `catch` runs only if something is thrown, and nothing here throws.',
      '`finally` runs whether or not there was an exception — that is the whole rule.',
      'The `catch` is skipped, not the `finally`.',
    ],
    explain:
      '`finally` runs **unconditionally**. The most common wrong answer to this shape of question is assuming it only runs after a `catch`.',
  },
  {
    id: 'w5-finally-with-return',
    conceptId: 'try-catch',
    code: `int Get()
{
    try
    {
        return 1;
    }
    finally
    {
        Console.WriteLine("cleanup");
    }
}

Console.WriteLine(Get());`,
    question: 'What is the output?',
    options: ['`cleanup` then `1`', '`1` then `cleanup`', '`1` only', '`cleanup` only'],
    answer: 0,
    why: [
      '',
      'The `finally` runs *before* control actually leaves the method, so its output comes first.',
      '`finally` runs even on the way out through a `return`.',
      'The method still returns 1, and the caller still prints it.',
    ],
    explain:
      '"Always" includes leaving via `return`. The return value is computed, the `finally` runs, then control leaves — which is precisely why cleanup belongs there.',
    stretch: true,
  },
  {
    id: 'w5-catch-order',
    conceptId: 'try-catch',
    code: `try
{
    int x = 5 / 0;
}
catch (Exception)
{
    Console.WriteLine("general");
}
catch (DivideByZeroException)
{
    Console.WriteLine("specific");
}`,
    question: 'What happens with this code?',
    options: [
      'A compile error — the general `catch` makes the specific one unreachable',
      'It prints `general`',
      'It prints `specific`',
      'It prints both',
    ],
    answer: 0,
    why: [
      '',
      'The compiler refuses to build it, so nothing runs.',
      'The specific handler can never be reached, and C# treats that as an error rather than a warning.',
      'At most one `catch` ever runs.',
    ],
    explain:
      'Catch blocks are tried top to bottom, so the **specific type must come first**. Putting `Exception` first would swallow everything below it.',
  },
  {
    id: 'w5-catch-specific-first',
    conceptId: 'try-catch',
    code: `try
{
    string s = null;
    Console.WriteLine(s.Length);
}
catch (DivideByZeroException)
{
    Console.WriteLine("divide");
}
catch (Exception)
{
    Console.WriteLine("general");
}
finally
{
    Console.WriteLine("done");
}`,
    question: 'What is the output?',
    options: ['`general` then `done`', '`divide` then `done`', '`done` only', '`general` only'],
    answer: 0,
    why: [
      '',
      'A `NullReferenceException` is not a `DivideByZeroException`, so that handler does not match.',
      'A matching handler was found, so it runs before the `finally`.',
      '`finally` always runs.',
    ],
    explain:
      'Each `catch` is checked for a type match in order. The first that matches runs, the rest are skipped, and `finally` runs afterwards regardless.',
  },
  {
    id: 'w5-after-catch-continues',
    conceptId: 'try-catch',
    code: `try
{
    int x = 5 / 0;
    Console.WriteLine("A");
}
catch (DivideByZeroException)
{
    Console.WriteLine("B");
}
Console.WriteLine("C");`,
    question: 'What is the output?',
    options: ['`B` then `C`', '`A` then `B` then `C`', '`B` only', '`A` then `C`'],
    answer: 0,
    why: [
      '',
      '`A` is never reached — the exception is thrown on the line above it.',
      'Once the exception is handled, execution carries on after the whole try/catch.',
      'The division throws before `A` can print.',
    ],
    explain:
      'Two things at once: the **rest of the `try` block is abandoned**, and once a handler has run the program continues normally after the block.',
  },
  {
    id: 'w5-finally-optional',
    conceptId: 'try-catch',
    question: 'Which statement about `finally` is correct?',
    options: [
      'You don\'t have to write one, but if you do, it always runs',
      'Every `try` needs one',
      'It only runs after an exception',
      'It only runs when nothing failed',
    ],
    answer: 0,
    why: [
      '',
      '`try`/`catch` without `finally` is valid.',
      'That\'s the most common misunderstanding.',
      'It runs in both cases, which is the point.',
    ],
    explain:
      'Optional to write, guaranteed once written. Cleanup that must happen either way goes there.',
  },
  {
    id: 'w5-try-scope',
    conceptId: 'try-catch',
    code: `try
{
    int result = 10 / 2;
}
catch (Exception)
{
}
Console.WriteLine(result);`,
    question: 'Why does this not compile?',
    options: [
      '`result` is declared inside the `try` block, so it does not exist outside it',
      '`10 / 2` cannot throw, so the `try` is invalid',
      'An empty `catch` block is not allowed',
      '`Console.WriteLine` cannot be used after a `catch`',
    ],
    answer: 0,
    why: [
      '',
      'You may guard code that cannot throw; it is pointless, not illegal.',
      'An empty `catch` compiles — it is bad practice, not an error.',
      'Code after a try/catch is completely normal.',
    ],
    explain:
      'A `try` block is a scope like any other. Declare the variable before the `try` when you need it afterwards.',
    stretch: true,
  },
  {
    id: 'w5-catch-variable',
    conceptId: 'try-catch',
    question: 'What is the difference between `catch (Exception)` and `catch (Exception ex)`?',
    options: [
      'The second names the exception object so you can read `ex.Message`',
      'The first catches more exception types than the second',
      'The second catches only exceptions that have a message',
      'There is no difference at all in what is caught',
    ],
    answer: 0,
    why: [
      '',
      'Both catch exactly the same set — the type decides that.',
      'Every exception has a `Message`.',
      'What is caught is identical; what you can *do* with it is not.',
    ],
    explain:
      'Name it when you need the detail, leave it unnamed when the type alone is the information. Most traces use the unnamed form.',
  },
  {
    id: 'w5-nested-try',
    conceptId: 'try-catch',
    code: `try
{
    try
    {
        int x = 5 / 0;
    }
    finally
    {
        Console.WriteLine("inner finally");
    }
}
catch (DivideByZeroException)
{
    Console.WriteLine("outer catch");
}`,
    question: 'What is the output?',
    options: [
      '`inner finally` then `outer catch`',
      '`outer catch` then `inner finally`',
      '`outer catch` only',
      '`inner finally` only',
    ],
    answer: 0,
    why: [
      '',
      'The inner `finally` runs as the exception passes through it, on its way out.',
      'The `finally` runs even though the inner block has no `catch` of its own.',
      'The exception is unhandled inside, so it propagates and the outer handler catches it.',
    ],
    explain:
      'An inner `try` with only a `finally` is a way of guaranteeing cleanup while letting the exception continue outwards to whoever is equipped to handle it.',
    stretch: true,
  },
  {
    id: 'w5-null-length-trace',
    conceptId: 'try-catch',
    code: `try
{
    string data = null;
    Console.WriteLine(data.Trim());
    Console.WriteLine("next");
}
catch (NullReferenceException)
{
    Console.WriteLine("Missing data.");
}
finally
{
    Console.WriteLine("Closing.");
}`,
    question: 'What is printed?',
    options: [
      '`Missing data.` then `Closing.`',
      '`next` then `Closing.`',
      'Only `Missing data.`',
      '`next`, `Missing data.`, `Closing.`',
    ],
    answer: 0,
    why: [
      '',
      '`data.Trim()` throws before `"next"` is reached.',
      '`finally` still runs after the handler.',
      'Everything after the throwing line inside the `try` is skipped.',
    ],
    explain:
      'Throw, skip the rest of the `try`, run the matching `catch`, then `finally`.',
  },

  // ------------------------------------------------------- exception flow
  {
    id: 'w5-propagate-two-levels',
    conceptId: 'exception-flow',
    code: `void C() { throw new InvalidOperationException(); }
void B() { C(); Console.WriteLine("B done"); }
void A()
{
    try { B(); }
    catch (InvalidOperationException) { Console.WriteLine("caught in A"); }
}

A();`,
    question: 'What is the output?',
    options: [
      '`caught in A`',
      '`B done` then `caught in A`',
      '`caught in A` then `B done`',
      'Nothing — the program crashes',
    ],
    answer: 0,
    why: [
      '',
      '`B` never resumes: the exception was thrown by `C()` and abandoned the rest of `B` on its way out.',
      'Once an exception has unwound past `B`, there is nothing to go back to.',
      '`A` has a matching handler, so it does not crash.',
    ],
    explain:
      'An exception unwinds frame by frame looking for a handler, abandoning the rest of every method it passes through. Only the frame that catches it carries on.',
  },
  {
    id: 'w5-unhandled-result',
    conceptId: 'exception-flow',
    question: 'No `catch` up the whole call stack matches a thrown exception. What happens?',
    options: [
      'The program stops with an unhandled exception',
      'It\'s ignored and the program continues',
      'A default value is substituted',
      'The compiler would have refused to build it',
    ],
    answer: 0,
    why: [
      '',
      'Nothing ignores it; that\'s what "unhandled" means.',
      'There\'s no default to use.',
      'The compiler can\'t know which exceptions happen at runtime.',
    ],
    explain:
      'The search runs out of frames and the runtime ends the process. That\'s why real applications usually catch broadly at the top level and log.',
  },
  {
    id: 'w5-catch-wrong-type',
    conceptId: 'exception-flow',
    code: `try
{
    int x = 5 / 0;
}
catch (NullReferenceException)
{
    Console.WriteLine("caught");
}
Console.WriteLine("after");`,
    question: 'What happens?',
    options: [
      'The `DivideByZeroException` is not caught, and it propagates out of this block',
      'It prints `caught` then `after`',
      'It prints `after` only',
      'The `catch` matches anyway, because both derive from `Exception`',
    ],
    answer: 0,
    why: [
      '',
      'The handler is for a different type entirely.',
      'The exception is still in flight; execution does not resume after the block.',
      'Deriving from a common base does not make two sibling types match each other.',
    ],
    explain:
      'A `catch` matches its declared type **or a subtype of it**. `NullReferenceException` is neither a `DivideByZeroException` nor a base of one, so the search continues outwards.',
  },
  {
    id: 'w5-catch-base-matches',
    conceptId: 'exception-flow',
    code: `try
{
    int x = 5 / 0;
}
catch (Exception)
{
    Console.WriteLine("caught");
}`,
    question: 'Does this catch the exception?',
    options: [
      'Yes — `DivideByZeroException` derives from `Exception`, so the handler matches',
      'No — the types must match exactly',
      'Only if the exception is rethrown',
      'Only if a `finally` block is added',
    ],
    answer: 0,
    why: [
      '',
      'Subtype matching is exactly how handler selection works.',
      'Rethrowing sends it further out, not into this handler.',
      '`finally` has nothing to do with matching.',
    ],
    explain:
      'This is polymorphism again: a handler for a base type catches every derived type. It is also why `catch (Exception)` must come last.',
  },
  {
    id: 'w5-where-to-handle',
    conceptId: 'exception-flow',
    question:
      'A low-level method cannot open a configuration file. Where should the exception be handled?',
    options: [
      'Wherever there is enough context to do something useful about it',
      'Immediately, in the method that discovered the problem',
      'In `Main`, always',
      'Nowhere — let it crash',
    ],
    answer: 0,
    why: [
      '',
      'That method usually knows what went wrong but not what to do about it.',
      'Sometimes right, but it is not a rule — a retry might belong much lower.',
      'Fine for a prototype, not for anything a user runs.',
    ],
    explain:
      'Exceptions travel so that detection and handling can happen in different places. The whole design is "throw where it goes wrong, catch where you can respond".',
    stretch: true,
  },
  {
    id: 'w5-finally-during-propagation',
    conceptId: 'exception-flow',
    code: `void Risky()
{
    try
    {
        throw new InvalidOperationException();
    }
    finally
    {
        Console.WriteLine("cleanup");
    }
}

try { Risky(); }
catch (InvalidOperationException) { Console.WriteLine("handled"); }`,
    question: 'What is the output?',
    options: ['`cleanup` then `handled`', '`handled` then `cleanup`', '`handled` only', '`cleanup` only'],
    answer: 0,
    why: [
      '',
      'The inner frame\'s `finally` runs as the exception leaves it — before the outer handler is reached.',
      'The `finally` runs even though this frame has no `catch`.',
      'The outer `catch` does match and does run.',
    ],
    explain:
      'Unwinding runs the `finally` of every frame it leaves, in order, on the way out. That is what makes `finally` a reliable place for cleanup.',
    stretch: true,
  },
  {
    id: 'w5-exception-abandons-rest',
    conceptId: 'exception-flow',
    code: `try
{
    Console.WriteLine("1");
    int x = 5 / 0;
    Console.WriteLine("2");
}
catch (DivideByZeroException)
{
    Console.WriteLine("3");
}`,
    question: 'What is the output?',
    options: ['`1` then `3`', '`1`, `2`, `3`', '`1` then `2`', '`3` only'],
    answer: 0,
    why: [
      '',
      '`2` is never reached — the throw abandons the remainder of the `try`.',
      'The exception is caught, so `3` prints.',
      '`1` printed before anything went wrong.',
    ],
    explain:
      'A `try` block is abandoned at the point of the throw, not at the end. Everything before it has already happened; nothing after it will.',
  },
  {
    id: 'w5-rethrow',
    conceptId: 'exception-flow',
    code: `catch (IOException)
{
    Console.WriteLine("logging");
    throw;
}`,
    question: 'What does the bare `throw;` do?',
    options: [
      'Rethrows the same exception so an outer handler can deal with it too',
      'Throws a brand-new exception of the same type',
      'Ends the program immediately',
      'Cancels the exception',
    ],
    answer: 0,
    why: [
      '',
      'That would be `throw new IOException(...)`, which loses the original stack trace.',
      'Only if nothing further out catches it.',
      'A `catch` that does nothing cancels it; `throw;` deliberately does not.',
    ],
    explain:
      'Handle what you can, pass on what you cannot. A bare `throw;` preserves the original stack trace, which `throw ex;` would reset.',
    stretch: true,
  },
];

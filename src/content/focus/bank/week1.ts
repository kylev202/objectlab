/**
 * Week 1 question bank — objects, classes, encapsulation, constructors.
 *
 * Distractors are not filler. Each one is a specific, common confusion, so
 * `why` can say what that answer would have been true of.
 */

import type { FocusQuestion } from '../types';

export const WEEK1: FocusQuestion[] = [
  {
    id: 'w1-attr-vs-behaviour',
    conceptId: 'attr-behaviour',
    question: 'A `Lamp` class is being designed. Which member describes something a lamp **does**, not something it has?',
    options: [
      '`SwitchOn()`',
      '`Brightness`',
      '`Wattage`',
      '`ShadeColour`',
    ],
    answer: 0,
    why: [
      '',
      'Brightness is a value the lamp holds, so it is an attribute. `Dim()` would be the behaviour that changes it.',
      'Wattage is a fixed fact about the lamp: an attribute.',
      'The colour of the shade is something the lamp *has*: an attribute.',
    ],
    explain:
      'Attributes are what an object **knows**; behaviours are what it **can do**. A verb with parentheses is usually behaviour.',
  },
  {
    id: 'w1-knows-vs-does',
    conceptId: 'attr-behaviour',
    question:
      'A `Student` class is described as knowing its name and grade, and being able to enrol and apply for graduation. Which pair are its **attributes**?',
    options: [
      '`Name` and `Grade`',
      '`Enrol()` and `ApplyForGraduation()`',
      '`Name` and `Enrol()`',
      '`Student` and `Grade`',
    ],
    answer: 0,
    why: [
      '',
      'Those are the two behaviours — the things it can do.',
      'One of each. `Enrol()` is behaviour.',
      '`Student` is the class itself, not one of its members.',
    ],
    explain:
      'Attributes are the nouns an object carries; behaviours are the verbs it performs. Splitting a specification into these two lists is the first move of any class design.',
  },
  {
    id: 'w1-class-def',
    conceptId: 'class-object',
    question: 'Which description fits a **class**?',
    options: [
      'The plan that every object of a kind is built from',
      'One concrete thing in memory with its own values',
      'The block of code that runs when `new` is used',
      'A named slot in an object that holds part of its state',
    ],
    answer: 0,
    why: [
      '',
      'That is an **object**: the instance, not the plan.',
      'That is a **constructor**.',
      'That is a **field**.',
    ],
    explain:
      'One class, many objects. The class says what every object of that kind knows and can do; each object then carries its own values.',
  },
  {
    id: 'w1-object-def',
    conceptId: 'class-object',
    question:
      'A course has 260 enrolled students, all modelled by one `Student` class. How many objects is that?',
    options: [
      '260 — one object per student',
      '1 — the class is the object',
      '260 classes and 1 object',
      'It depends how many attributes `Student` has',
    ],
    answer: 0,
    why: [
      '',
      'The class is the blueprint. A blueprint is not one of the things it describes.',
      'Backwards: one class describes many objects, not the other way round.',
      'The number of objects has nothing to do with how many attributes the class declares.',
    ],
    explain:
      'Every student is *distinct* — different name, transcript, major — but they all share the same **metadata structure**. Same class, 260 instances.',
  },
  {
    id: 'w1-why-oop',
    conceptId: 'oop-why',
    question: 'What is the main reason teams pick object-oriented design for big systems?',
    options: [
      'It splits a large problem into small, self-contained pieces',
      'Object-oriented code always executes faster',
      'Objects need less memory than plain variables',
      'Well-designed objects never need testing',
    ],
    answer: 0,
    why: [
      '',
      'OOP is a design approach, not a speed trick. An OO program is not inherently faster.',
      'Objects live on the heap and carry their own state; memory saving is not the reason.',
      'Objects still need tests. Unit testing exists precisely because each object can be checked on its own.',
    ],
    explain:
      'Divide and conquer. Each object owns a small slice of the problem, which keeps a big system traceable and testable.',
  },
  {
    id: 'w1-proc-vs-oo',
    conceptId: 'oop-why',
    question:
      'In the Blackjack example, what is the main problem with the *procedural* approach?',
    options: [
      'Card logic is scattered across many standalone functions, so bugs are hard to trace',
      'Procedural code cannot use loops or arrays',
      'Procedural code cannot read user input',
      'C# does not allow standalone functions at all',
    ],
    answer: 0,
    why: [
      '',
      'Procedural code has loops and arrays; the complaint is about *where the logic lives*, not what the language can express.',
      'Input is unrelated to the comparison.',
      'C# does allow static methods — Week 1 Task 4 is exactly that. The point is about design, not legality.',
    ],
    explain:
      'The OO version gives each idea an owner: a `Game` owns a `Deck`, the `Deck` owns 52 `Card` objects, each `Player` tracks its own score. When a score is wrong you know which object to look inside.',
  },
  {
    id: 'w1-bundle',
    conceptId: 'encapsulation',
    question: 'An object keeps which two things together?',
    options: [
      'Its state and the operations on that state',
      'A parent class and a child class',
      'Stack memory and heap memory',
      'Interfaces and the classes behind them',
    ],
    answer: 0,
    why: [
      '',
      'That is inheritance, a relationship between classes, not what one object holds.',
      'Those are where things are stored, not what an object is made of.',
      'Those are kinds of types, not the contents of an object.',
    ],
    explain:
      'Fields (what it knows) plus methods (what it does), in one unit. That bundling is the first half of encapsulation.',
  },
  {
    id: 'w1-hide-fields',
    conceptId: 'encapsulation',
    question: 'You want only the `Wallet` class itself to read its `_cash` field. What do you write?',
    options: [
      'Mark `_cash` as `private`',
      'Mark `_cash` as `public`',
      'Set `_cash` inside the constructor',
      'Leave the class without a constructor',
    ],
    answer: 0,
    why: [
      '',
      '`public` does the reverse: any code anywhere can read and change it.',
      'A constructor gives the starting value; it does not decide who can see it later.',
      'Whether a constructor exists has nothing to do with visibility.',
    ],
    explain:
      '`private` limits access to code inside the same class. Everyone else has to go through a property or method you chose to expose.',
  },
  {
    id: 'w1-encap-def',
    conceptId: 'encapsulation',
    question: 'Which principle is about stopping outside code from changing an object\'s data directly?',
    options: [
      'Encapsulation',
      'Inheritance',
      'Polymorphism',
      'Abstraction',
    ],
    answer: 0,
    why: [
      '',
      'Inheritance lets a child class reuse a parent\'s members.',
      'Polymorphism lets one call behave differently depending on the object\'s type.',
      'Abstraction is deciding which details matter enough to model at all.',
    ],
    explain:
      'Encapsulation bundles data with the methods that act on it, and uses access modifiers to block direct access. It is the enforcement side.',
  },
  {
    id: 'w1-abstraction-def',
    conceptId: 'abstraction',
    question: 'Modelling a library book, you keep the title, author and loan status but ignore the paper weight. Which principle is that?',
    options: [
      'Abstraction',
      'Encapsulation',
      'Instantiation',
      'Multiple inheritance',
    ],
    answer: 0,
    why: [
      '',
      'Encapsulation is about restricting access to data you already decided to keep.',
      'Instantiation is creating an object from a class.',
      'C# does not allow a class to inherit from more than one parent.',
    ],
    explain:
      'Abstraction is choosing the essential characteristics and leaving out the rest: which classes you need, and the smallest set of attributes and behaviours each one carries.',
  },
  {
    id: 'w1-abstraction-vs-encap',
    conceptId: 'abstraction',
    stretch: true,
    question:
      'A `Patient` class models only name, DOB and allergies — not eye colour or favourite film — and keeps them all `private`. Which part of that is abstraction?',
    options: [
      'Choosing to model only name, DOB and allergies',
      'Marking all three fields `private`',
      'Both, equally — the terms mean the same thing',
      'Neither; both are examples of encapsulation',
    ],
    answer: 0,
    why: [
      '',
      'That is the encapsulation half — enforcing *how* it is hidden.',
      'They are distinct. Mixing them up is a classic trap.',
      'The modelling decision is not encapsulation.',
    ],
    explain:
      '**Abstraction** = deciding *what* to show (design-level simplification). **Encapsulation** = enforcing *how* it is hidden (`private`, properties). One is a judgement call, the other is a keyword.',
  },
  {
    id: 'w1-property-purpose',
    conceptId: 'properties',
    question: 'A field is private, but other classes need to read it safely. What do you usually add?',
    options: [
      'A property',
      'A namespace',
      'A second constructor',
      'Make the field public instead',
    ],
    answer: 0,
    why: [
      '',
      'A namespace groups type names; it does not give access to data.',
      'A constructor runs once at creation, not every time someone wants the value.',
      'That gives access, but with no control at all, which throws away the encapsulation.',
    ],
    explain:
      'A property is a public get/set pair over a private field. The data stays hidden and every read or write passes through code you control.',
  },
  {
    id: 'w1-property-code',
    conceptId: 'properties',
    code: `private string model;

public string Model
{
    get { return model; }
    set { model = value; }
}`,
    question: 'In this property, what is `value`?',
    options: [
      'The value being assigned, supplied automatically inside `set`',
      'A field that has to be declared elsewhere in the class',
      'The current contents of `model` before the assignment',
      'A keyword that makes the property read-only',
    ],
    answer: 0,
    why: [
      '',
      'You never declare it. `value` is a contextual keyword the compiler provides inside a setter.',
      'That is `model` itself. `value` is what is arriving, not what is already there.',
      'A read-only property is one written with no `set` accessor at all.',
    ],
    explain:
      'Writing `car.Model = "Corolla"` calls the setter with `value` bound to `"Corolla"`. That is the hook where a guard clause goes — reject a negative price, trim a name — which is the whole reason to prefer a property over a public field.',
  },
  {
    id: 'w1-not-a-modifier',
    conceptId: 'access-modifiers',
    question: 'Three of these words are C# access modifiers. Which one is made up?',
    options: [
      '`general`',
      '`private`',
      '`public`',
      '`protected`',
    ],
    answer: 0,
    why: [
      '',
      'Real: same class only.',
      'Real: any code, anywhere.',
      'Real: same class plus derived classes.',
    ],
    explain:
      'C# has no `general` keyword. The everyday ones are `public`, `private` and `protected`.',
  },
  {
    id: 'w1-default-access',
    conceptId: 'access-modifiers',
    code: `class Thermostat
{
    double target;        // nothing written before it

    void Raise(double by) { target += by; }
}`,
    question: 'Who can use `target` and `Raise` in this class?',
    options: [
      'Only code inside `Thermostat`',
      'Any class at all',
      'Subclasses only',
      '`target` is hidden but `Raise` is visible everywhere',
    ],
    answer: 0,
    why: [
      '',
      'That would need `public`. C# never makes a member public by default.',
      '`protected` is never a default; you have to write it.',
      'Fields and methods get the same default, so they cannot differ here.',
    ],
    explain:
      'A class member with no access modifier is **private** in C#. The language picks the safest option so nothing leaks by accident.',
  },
  {
    id: 'w1-protected-who',
    conceptId: 'access-modifiers',
    question: 'Who can reach a `protected` member?',
    options: [
      'The class that declares it and any class derived from it',
      'Only the class that declares it',
      'Any code, anywhere',
      'Any class in the same file',
    ],
    answer: 0,
    why: [
      '',
      'That is `private`.',
      'That is `public`.',
      'C# accessibility is per class and per assembly, never per file.',
    ],
    explain:
      '`protected` is the middle setting, and it is what a base class uses for state its children legitimately need — Week 4\'s `Shape` keeps `x`, `y` and `colour` protected so `Rectangle` can draw with them.',
  },
  {
    id: 'w1-ctor-signature',
    conceptId: 'constructors',
    question: 'How does the compiler recognise a constructor?',
    options: [
      'It shares the class\'s name and declares no return type',
      'It is called `Init` and returns nothing',
      'It shares the class\'s name and is declared with `void`',
      'It can have any name as long as it returns the class type',
    ],
    answer: 0,
    why: [
      '',
      'C# has no special `Init` name for constructors.',
      'Adding `void` turns it into an ordinary method that just happens to share the class name.',
      'A method that builds and returns an instance is a factory method, not a constructor.',
    ],
    explain:
      'Exact class name, no return type, not even `void`. That pair is how a constructor is told apart from a method.',
  },
  {
    id: 'w1-ctor-role',
    conceptId: 'constructors',
    question: 'Which part of a class sets up a brand-new object\'s starting values?',
    options: [
      'Its constructor',
      'Its properties',
      'The `Main` method',
      'The garbage collector',
    ],
    answer: 0,
    why: [
      '',
      'Properties give access to data once the object already exists.',
      '`Main` is where the program starts. It may use `new`, but it is not what initialises the object.',
      'The garbage collector works at the other end, freeing objects nothing refers to any more.',
    ],
    explain:
      '`new` runs the constructor automatically, and its job is to leave the object in a valid starting state.',
  },
  {
    id: 'w1-default-ctor',
    conceptId: 'constructors',
    question: 'What happens if a class defines no constructor at all?',
    options: [
      'A parameterless default constructor is provided for you',
      'The class cannot be instantiated',
      'The compiler reports an error',
      'Its fields are left uninitialised and reading one crashes',
    ],
    answer: 0,
    why: [
      '',
      '`new MyClass()` still works — that is exactly what the free default constructor is for.',
      'No constructor is not an error; it is the common case for a small data class.',
      'Fields get their type\'s default value (`0`, `false`, `null`), which is not the same as a crash.',
    ],
    explain:
      'You get a free parameterless constructor **only while you write none of your own**. Define any constructor — even one taking parameters — and the free one disappears.',
  },
  {
    id: 'w1-ctor-disappears',
    conceptId: 'constructors',
    code: `class Timer
{
    private int seconds;
    public Timer(int start) { seconds = start; }
}

// somewhere else:
Timer t = new Timer();`,
    question: 'What happens with the last line?',
    options: [
      'It does not compile: `Timer` has no constructor without parameters',
      'It compiles and `seconds` starts at 0',
      'It compiles using the automatic empty constructor',
      'It compiles, but `seconds` holds garbage',
    ],
    answer: 0,
    why: [
      '',
      'C# does not make up arguments. An optional parameter (`int start = 0`) would, but there is none here.',
      'That automatic constructor disappears as soon as you write any constructor yourself.',
      'The program never gets that far.',
    ],
    explain:
      'Declaring `Timer(int start)` removed the compiler\'s free `Timer()`. If you want both, write both: constructor overloading, with each one taking a different parameter list.',
    stretch: true,
  },
  {
    id: 'w1-ctor-count',
    conceptId: 'constructors',
    question: 'Is there a limit on how many constructors a class may have?',
    options: [
      'No, as long as no two share a parameter list',
      'Yes, one per class',
      'Yes, two: one empty and one with parameters',
      'No, and two may even share a parameter list',
    ],
    answer: 0,
    why: [
      '',
      'One is common, but it is not a cap. Classes often offer several ways to be built.',
      'There is no such rule.',
      'Two constructors with the same parameters could not be told apart at the call site, so the compiler rejects it.',
    ],
    explain:
      'Constructor overloading: as many as you like, each with a distinct parameter list.',
  },
  {
    id: 'w1-ctor-output',
    conceptId: 'constructors',
    code: `class Pet
{
    public string Name;

    public Pet()
    {
        Name = "Unnamed";
    }
}

class Program
{
    static void Main()
    {
        Pet p = new Pet();
        Console.WriteLine(p.Name);
    }
}`,
    question: 'What appears on the console?',
    options: [
      '`Unnamed`',
      '`null`',
      'A blank line',
      'A compile error',
    ],
    answer: 0,
    why: [
      '',
      'A `string` field starts as `null`, but the constructor replaces that before the print.',
      'It would be blank only if nothing had been assigned, and the constructor assigns a value.',
      'This compiles without problems.',
    ],
    explain:
      '`new Pet()` runs the constructor, which sets `Name` to `"Unnamed"`; the next line prints it. Trace constructors first: they run before anything else touches the object.',
  },
  {
    id: 'w1-phone-type',
    conceptId: 'datatypes',
    question: 'A form collects mobile numbers like `0412 345 678` and `+61 412 345 678`. Which type should hold them?',
    options: [
      '`string`',
      '`int`',
      '`long`',
      '`decimal`',
    ],
    answer: 0,
    why: [
      '',
      'An `int` loses the leading zero, can\'t hold `+` or spaces, and overflows on long numbers.',
      'More range, but the leading zero, `+` and spaces are still lost.',
      'A numeric type with decimals adds nothing and still drops the formatting.',
    ],
    explain:
      'A phone number is an **identifier**, not a quantity: you never add two together. Leading zeros, country codes and spaces must survive. If you would never do maths on it, use a `string`.',
  },
  {
    id: 'w1-id-type',
    conceptId: 'datatypes',
    question:
      'A student ID is always exactly nine digits and is never used in a calculation. What should store it?',
    options: [
      '`string`',
      '`int`',
      '`double`',
      '`char`',
    ],
    answer: 0,
    why: [
      '',
      'Nine digits fits in an `int`, but the moment an ID starts with 0 the value is wrong, and you have invited arithmetic on something that is not a number.',
      'A `double` adds rounding to a value that must be exact.',
      'A `char` holds a single character.',
    ],
    explain:
      'Same rule as the phone number: it is an **identifier**, not a quantity. Fixed length does not make it numeric — it makes it a fixed-length string.',
  },

  /*
   * Third questions.
   *
   * Every concept carries at least three, so that a fix-up — which needs two
   * correct answers to close — can always be cleared on questions the student
   * has not just been shown the answer to. Two would force a re-run of the
   * very question they missed, which tests recall of an answer rather than
   * understanding of the idea.
   */
  {
    id: 'w1-instance-independence',
    conceptId: 'class-object',
    code: `Counter a = new Counter();
Counter b = new Counter();
a.Increment();`,
    question: 'What is true after this runs?',
    options: [
      '`a` and `b` are separate objects, and only `a`\'s count changed',
      'Both counts changed, because they share the class\'s data',
      '`b` is a copy of `a`, so both are at 1',
      'Only one `Counter` object exists',
    ],
    answer: 0,
    why: [
      '',
      'Ordinary fields belong to the object, not the class. (A `static` field would be shared — but that is a different thing you have to ask for.)',
      '`new` builds a fresh object; it copies nothing.',
      'Two `new` expressions make two objects.',
    ],
    explain:
      'One class, many objects, each with its own data. That independence is the whole reason 260 students can be modelled by one `Student` class.',
  },
  {
    id: 'w1-spec-to-members',
    conceptId: 'attr-behaviour',
    question:
      '"A `BankAccount` has an account number and a balance, and money can be deposited into it." How many attributes and behaviours does that describe?',
    options: [
      'Two attributes, one behaviour',
      'Three attributes, no behaviours',
      'One attribute, two behaviours',
      'Two attributes, two behaviours',
    ],
    answer: 0,
    why: [
      '',
      '"Money can be deposited" is an action, not a piece of stored data.',
      'The account number and the balance are both things the account *knows*.',
      'Only one action is described. Withdrawing is not mentioned.',
    ],
    explain:
      'Reading a specification and splitting it into "what it knows" and "what it does" is the first step of every lab in this course — and what the nouns and verbs of the sentence are telling you.',
  },
  {
    id: 'w1-abstraction-workflow',
    conceptId: 'abstraction',
    question:
      'You are handed a client specification. According to the Week 1 workflow, what comes immediately after identifying the real-world entities?',
    options: [
      'Abstract each entity into a class — its attributes and behaviours',
      'Write the constructors',
      'Draw the sequence diagram',
      'Choose a design pattern',
    ],
    answer: 0,
    why: [
      '',
      'Constructors come once you know what the class holds.',
      'Sequence diagrams describe interaction, which needs classes to exist first.',
      'Design patterns are the last step, and a later week.',
    ],
    explain:
      'Entities → classes → relationships → objects → patterns. Abstraction is the second step: deciding the minimal set of attributes and behaviours each entity actually needs.',
  },
  {
    id: 'w1-field-vs-property',
    conceptId: 'properties',
    question: 'What can a property do that a `public` field cannot?',
    options: [
      'Run code when the value is read or written — a guard, a trim, a rejection',
      'Store the value',
      'Be given a type',
      'Be accessed from another class',
    ],
    answer: 0,
    why: [
      '',
      'A field stores; a property is usually a gateway to a field that stores.',
      'Both are typed.',
      'A `public` field can be reached from anywhere too. That is exactly the problem with it.',
    ],
    explain:
      'The getter and setter are ordinary method bodies. That is where "a price may not be negative" lives — and there is nowhere to put that rule on a public field.',
  },
  {
    id: 'w1-money-type',
    conceptId: 'datatypes',
    question: 'Which of these genuinely wants a numeric type rather than a `string`?',
    options: [
      'An account balance',
      'A postcode',
      'A product code such as `SKU-0043`',
      'A student ID',
    ],
    answer: 0,
    why: [
      '',
      'Australian postcodes such as `0800` lose their leading zero as a number, and nobody adds two postcodes together.',
      'It has letters and a hyphen in it — it could not be numeric even if you wanted it to be.',
      'An identifier, not a quantity.',
    ],
    explain:
      'Apply the test in both directions: a balance is added to, subtracted from and compared, so it is a number. Everything else here is a label that happens to contain digits.',
  },
  {
    id: 'w1-oop-still-matters',
    conceptId: 'oop-why',
    question:
      'The course gives several reasons OOP still matters even with AI coding tools. Which one is **not** among them?',
    options: [
      'AI cannot write object-oriented code',
      'You need the mindset to spot and fix bugs in AI-generated code',
      'Technical interviews test your own core coding ability',
      'Confidential projects cannot risk sending code to third-party tools',
    ],
    answer: 0,
    why: [
      '',
      'This is one of the reasons given — generated code still has bugs, and fixing them needs the mindset.',
      'Also given: employers are not hiring people to type prompts quickly.',
      'Also given: IP and patent exposure on confidential work.',
    ],
    explain:
      'The argument is never that the tools cannot produce OO code. It is that *you* need the design mindset to read it, fix it, work without it, and be interviewed on it.',
  },

  // ==========================================================================
  // Depth pass — added so a week's quiz can be sat several times without
  // repeating itself, and so every concept has enough questions for a paper
  // to draw a different one each time.
  //
  // These come from the same material asked a different way: the same idea
  // in code, as a scenario, as the false statement in a list, or pushed one
  // step past what the revision quiz asked. Sources still say where the idea
  // is from, so a student can tell a likely-to-reappear question from a
  // deliberately harder one.
  // ==========================================================================

  // ---------------------------------------------------------------- why OOP
  {
    id: 'w1-oop-how',
    conceptId: 'oop-why',
    question: 'In a large codebase, what does splitting work into objects actually buy you?',
    options: [
      'Each object owns a small part, so a change stays local',
      'Faster compiled code than procedural style',
      'Freedom from writing tests',
      'Everything sits in one file, so it is easy to find',
    ],
    answer: 0,
    why: [
      '',
      'Speed is not the point; OO code can even be slightly slower. The gain is how much a person can hold in their head.',
      'Objects still need testing; unit tests exist for exactly that.',
      'One huge file is the problem objects are meant to break up.',
    ],
    explain:
      'Divide and conquer. Each object is a small, self-contained piece of the problem, so you can reason about a change without reading everything else.',
  },
  {
    id: 'w1-oop-not-a-benefit',
    conceptId: 'oop-why',
    question: 'Which of these is **NOT** a reason to choose an object-oriented design?',
    options: [
      'It guarantees the program will run faster than the procedural version',
      'Data and the code that acts on it stay together in one place',
      'A large problem can be split across a team, one class at a time',
      'A change inside one object need not ripple through the whole program',
    ],
    answer: 0,
    why: [
      '',
      'That is exactly what an object is — bundled data *and* functionality.',
      'True, and it is a large part of why industry uses it.',
      'True — that is what encapsulation buys you.',
    ],
    explain:
      'Every benefit of OOP is about **managing complexity**, not about raw execution speed. If someone offers you performance as the reason, they are selling something else.',
  },
  {
    id: 'w1-oop-design-order',
    conceptId: 'oop-why',
    question:
      'You are handed a written specification for a system. What is the **first** thing an object-oriented design asks you to find in it?',
    options: [
      'The nouns — the things the system talks about, which become candidate classes',
      'The loops — how many times each step has to repeat',
      'The file format the data will be saved in',
      'The user interface layout',
    ],
    answer: 0,
    why: [
      '',
      'Loops are an implementation detail inside one method. They tell you nothing about how to divide the system up.',
      'Storage is a late decision. It cannot be made before you know what you are storing.',
      'The interface is what sits *on top of* the objects, and changes far more often than they do.',
    ],
    explain:
      'Nouns first: candidate classes. Then, for each, what it **knows** (attributes) and what it **can do** (behaviours). That split is the whole first move of OO design.',
  },
  {
    id: 'w1-oop-vs-procedural-change',
    conceptId: 'oop-why',
    question:
      'A procedural program keeps student marks in a global array and has twelve functions that read it. What goes wrong when the marks have to become weighted?',
    options: [
      'Every one of the twelve functions is a place the change might have to be made',
      'The array will run out of memory',
      'Global variables cannot store decimals',
      'Nothing — procedural code is easier to change than object-oriented code',
    ],
    answer: 0,
    why: [
      '',
      'Capacity is not the issue. The issue is how many places know the internal shape of the data.',
      'They can. The type is unrelated to the design problem here.',
      'It is the reverse: the more code that touches shared data directly, the harder the change.',
    ],
    explain:
      'When data is public property, every piece of code that reads it becomes part of its definition. An object hides the data so there is exactly **one** place that understands its shape.',
    stretch: true,
  },
  {
    id: 'w1-oop-object-count',
    conceptId: 'oop-why',
    question:
      'Which statement best captures the relationship between a problem and the objects you design for it?',
    options: [
      'Each object models one thing in the problem and owns the data and behaviour for it',
      'One object should be created per line of the specification',
      'Objects should be as large as possible so there are fewer of them',
      'Objects only exist to store data; behaviour belongs in a separate manager class',
    ],
    answer: 0,
    why: [
      '',
      'A specification line is not a design unit. Several lines usually describe one object.',
      'The opposite. A class that does everything is the same unmanageable blob a procedural program was.',
      'That is the anti-pattern OOP replaces — data with no behaviour is a record, not an object.',
    ],
    explain:
      'An object bundles **data and functionality** for one thing in the problem domain. Data with the behaviour stripped out and put elsewhere gives up the main benefit.',
  },

  // -------------------------------------------------------- class vs object
  {
    id: 'w1-new-keyword',
    conceptId: 'class-object',
    question: 'Which keyword creates an object from a class in C#?',
    options: ['`new`', '`class`', '`create`', '`object`'],
    answer: 0,
    why: [
      '',
      '`class` *declares* the blueprint. It does not build anything.',
      'There is no `create` keyword in C#.',
      '`object` is a type (the root of every type), not an instruction to build one.',
    ],
    explain:
      '`new ClassName(...)` does two things: allocates the object on the heap and runs the constructor on it.',
  },
  {
    id: 'w1-two-instances-output',
    conceptId: 'class-object',
    code: `Car a = new Car();
Car b = new Car();
a.Model = "Mustang";
b.Model = "Falcon";
Console.WriteLine(a.Model);`,
    question: 'What does this print?',
    options: ['`Mustang`', '`Falcon`', '`Mustang Falcon`', 'Nothing — `a` and `b` share one `Model`'],
    answer: 0,
    why: [
      '',
      'That is `b`\'s model. Setting `b.Model` cannot reach into `a`.',
      'Two separate `WriteLine` calls would be needed, and each object holds only one model.',
      'They do not share it. Each object built with `new` gets its own copy of every field.',
    ],
    explain:
      'One class, many objects — and **each object carries its own data**. The class says every `Car` has a `Model`; each `Car` decides what its own model is.',
  },
  {
    id: 'w1-same-values-identity',
    conceptId: 'class-object',
    question:
      'Two `Point` objects are both created with x = 3 and y = 4. How many objects are on the heap?',
    options: [
      'Two — identical values do not make them the same object',
      'One — C# merges objects that hold the same values',
      'Two, but they share a single copy of `x` and `y`',
      'None until one of them is used',
    ],
    answer: 0,
    why: [
      '',
      'Nothing merges them. Each `new` allocates fresh memory.',
      'Fields are per-object. Sharing one copy is what `static` would mean, and neither field is static.',
      'The allocation happens at `new`, not at first use.',
    ],
    explain:
      'Every `new` produces a distinct object with its own identity, even when the values inside are equal. Equality of contents and identity of objects are different questions.',
    stretch: true,
  },
  {
    id: 'w1-class-false-statement',
    conceptId: 'class-object',
    question: 'Which statement about classes is **FALSE**?',
    options: [
      'A class holds the data for each of its objects',
      'A class defines what attributes its objects will have',
      'A class defines what behaviours its objects will have',
      'Many objects can be created from one class',
    ],
    answer: 0,
    why: [
      '',
      'True — the class is where the attribute list is declared.',
      'True — methods are declared once on the class.',
      'True, and it is the point of having a class at all.',
    ],
    explain:
      'The class is the **plan**; the object holds the **data**. Confusing the two is the most common slip — a class describes `Model`, an object is the one that says `"Mustang"`.',
  },
  {
    id: 'w1-object-bundles',
    conceptId: 'class-object',
    question: 'Finish the sentence: an object is a unit that combines…',
    options: [
      'fields that hold data with methods that act on it',
      'a source file with its compiled output',
      'a class with its parent class',
      'a stack frame with a heap block',
    ],
    answer: 0,
    why: [
      '',
      'That is the build process, not what an object contains.',
      'That is inheritance, a relationship between classes.',
      'Those are storage areas, not the parts of an object.',
    ],
    explain:
      'This is the one-line definition of an object, and the definition of encapsulation builds directly on it.',
  },
  {
    id: 'w1-class-instance-terms',
    conceptId: 'class-object',
    question: 'In `Student s = new Student();`, which part is the **instance**?',
    options: [
      'The object built by `new Student()`, which `s` refers to',
      'The word `Student` on the left',
      'The variable name `s`',
      'The whole line, including the semicolon',
    ],
    answer: 0,
    why: [
      '',
      'That is the type of the variable — the class, the blueprint.',
      '`s` is a *reference* to the instance, not the instance itself. Week 3 makes a lot of this distinction.',
      'The line is a statement; the instance is the thing it produces.',
    ],
    explain:
      'Class on the left as a type, instance produced on the right by `new`, reference stored in the variable. Three different things on one line.',
  },

  // ------------------------------------------------- attributes vs behaviour
  {
    id: 'w1-bank-behaviour',
    conceptId: 'attr-behaviour',
    question:
      'A `BankAccount` knows its balance and account number, and can deposit and withdraw. Which of these is a **behaviour**?',
    options: ['`Withdraw(amount)`', '`Balance`', '`AccountNumber`', '`Owner`'],
    answer: 0,
    why: [
      '',
      'A value the account holds — an attribute. `Deposit()` is the behaviour that changes it.',
      'Data the account knows about itself — an attribute.',
      'Also something it knows, so an attribute.',
    ],
    explain:
      'Split the specification into two lists: what it **knows** and what it **can do**. Verbs with parentheses land in the second list.',
  },
  {
    id: 'w1-behaviour-changes-attribute',
    conceptId: 'attr-behaviour',
    question:
      'A `Car` has an attribute `Speed` and a behaviour `Accelerate()`. What is the relationship between them?',
    options: [
      '`Accelerate()` is the behaviour that changes the value `Speed` holds',
      '`Speed` calls `Accelerate()` when it is read',
      'They are the same member written two ways',
      '`Speed` must be `public` for `Accelerate()` to work',
    ],
    answer: 0,
    why: [
      '',
      'Attributes do not call anything. They are values, not code.',
      'They are different kinds of member: one stores, one acts.',
      'The reverse — `Accelerate()` is a method *of the same class*, so it can reach a `private` `Speed` freely. That is the point of keeping it private.',
    ],
    explain:
      'Behaviours are the only things that should change attributes. That is encapsulation stated in terms of the knows/does split.',
  },
  {
    id: 'w1-odd-one-out-book',
    conceptId: 'attr-behaviour',
    question:
      'A `Book` class has `Title`, `Author`, `Pages` and `Borrow()`. Which is the odd one out, and why?',
    options: [
      '`Borrow()` — the only behaviour among three attributes',
      '`Pages` — the only number among three strings',
      '`Title` — the only one a user types in',
      '`Author` — the only one that could be another object',
    ],
    answer: 0,
    why: [
      '',
      'True as a fact about types, but the question is about the knows/does split, which is the design distinction.',
      'Where a value comes from is not a member category.',
      'It could be, but that does not separate it from the other attributes.',
    ],
    explain:
      'The useful cut through a class\'s members is always attributes versus behaviours. Data types and origins matter later.',
  },
  {
    id: 'w1-attribute-in-code',
    conceptId: 'attr-behaviour',
    question: 'In C#, an attribute of a class is written in code as…',
    options: [
      'A field (usually `private`), often exposed through a property',
      'A method with no parameters',
      'A constructor',
      'A separate class',
    ],
    answer: 0,
    why: [
      '',
      'A method is a behaviour, even when it takes no arguments.',
      'A constructor initialises the attributes; it is not one.',
      'A class is the whole blueprint, not one thing inside it.',
    ],
    explain:
      'Attribute is the design word; **field** is the C# word for where the value lives, and **property** is the controlled way other classes reach it.',
  },
  {
    id: 'w1-spec-both-lists',
    conceptId: 'attr-behaviour',
    question:
      '"A `Timer` records how many seconds have elapsed, and can be started, stopped and reset." How many attributes and how many behaviours does that sentence describe?',
    options: [
      '1 attribute, 3 behaviours',
      '3 attributes, 1 behaviour',
      '4 attributes, 0 behaviours',
      '0 attributes, 4 behaviours',
    ],
    answer: 0,
    why: [
      '',
      'Reversed. "Started", "stopped" and "reset" are all things the timer *does*.',
      '"Can be started" is not something the timer knows.',
      '"Records how many seconds have elapsed" is data it holds.',
    ],
    explain:
      'Reading a specification is mostly this exercise: verbs on one side, nouns on the other. The elapsed seconds is the state; start/stop/reset are the operations on that state.',
  },

  // -------------------------------------------------------- encapsulation
  {
    id: 'w1-encap-benefit',
    conceptId: 'encapsulation',
    question:
      'A class stores a temperature in Celsius in a `private` field and exposes it through a property. Later it has to store Fahrenheit internally. What does encapsulation buy you?',
    options: [
      'The internals can change without any other class needing to be edited',
      'The program runs faster after the change',
      'The compiler converts the units automatically',
      'The field no longer needs a type',
    ],
    answer: 0,
    why: [
      '',
      'Nothing about hiding a field affects speed.',
      'Nothing converts units for you — the property does, and it can, precisely because callers go through it.',
      'Every field has a type regardless of visibility.',
    ],
    explain:
      'Hiding the field means no other class ever depended on its shape, so the change stops at the class boundary. That is what "restricting direct access" is *for*.',
    stretch: true,
  },
  {
    id: 'w1-encap-fix-the-code',
    conceptId: 'encapsulation',
    code: `public class Account
{
    public double balance;
}`,
    question: 'What is wrong with this class, from an encapsulation point of view?',
    options: [
      '`balance` is public, so any code anywhere can set it to any value — including a negative one',
      'It has no methods, so it cannot be compiled',
      '`double` is the wrong type for money',
      'The class is missing the `private` keyword before `class`',
    ],
    answer: 0,
    why: [
      '',
      'A class with only fields compiles fine. It is a design problem, not a compile error.',
      'Arguably true in real systems, but it is not the encapsulation failure the question is about.',
      'Top-level classes cannot be `private`, and their visibility is not the issue here.',
    ],
    explain:
      'A public field is an open door: the class can no longer guarantee anything about its own state. Make it `private` and add a property (or methods) that enforce the rules.',
  },
  {
    id: 'w1-encap-validation',
    conceptId: 'encapsulation',
    code: `private int _age;

public int Age
{
    get { return _age; }
    set { if (value >= 0) _age = value; }
}`,
    question: 'What does writing the class this way make possible that a public field would not?',
    options: [
      'The class can reject values that would leave it in an invalid state',
      'The value can be read faster',
      'The field no longer takes up memory',
      'Other classes can now change `_age` directly',
    ],
    answer: 0,
    why: [
      '',
      'A property call is if anything a fraction slower. Correctness is the reason, not speed.',
      'The field is still there holding the value.',
      'The exact opposite — `_age` is `private`, so the setter is the only way in.',
    ],
    explain:
      'This is the practical payoff of encapsulation: there is exactly one door into the data, so a rule written at that door holds for the whole program.',
  },
  {
    id: 'w1-encap-which-not',
    conceptId: 'encapsulation',
    question: 'Which of these **works against** encapsulation?',
    options: [
      'Making every field `public` so other classes can read them conveniently',
      'Marking fields `private` and adding properties for the ones that must be visible',
      'Keeping the methods that change a field in the same class as the field',
      'Validating a new value inside a property setter',
    ],
    answer: 0,
    why: [
      '',
      'That is the textbook shape of an encapsulated class.',
      'Data and the behaviour that acts on it living together *is* encapsulation.',
      'Validating at the boundary is exactly what the boundary is for.',
    ],
    explain:
      'Convenience for the caller is the usual excuse for breaking encapsulation, and the usual regret. Expose what must be exposed, through a gate you control.',
  },
  {
    id: 'w1-encap-single-unit',
    conceptId: 'encapsulation',
    question: 'Which sentence describes encapsulation?',
    options: [
      'Keeping data and its methods together and blocking direct access to the data',
      'Leaving out details of a real-world thing that do not matter',
      'One class taking on the members of another',
      'Picking the right data type for each value',
    ],
    answer: 0,
    why: [
      '',
      'That is **abstraction**. The two are easy to mix up.',
      'That is inheritance.',
      'That is a data-type choice, unrelated.',
    ],
    explain:
      'Two halves, and both matter: **bundle** data with behaviour, and **restrict** direct access with access modifiers.',
  },
  {
    id: 'w1-encap-public-risk',
    conceptId: 'encapsulation',
    question:
      'Six classes read and write a public `Score` field directly. A bug appears where a score goes negative. Why is this hard to track down?',
    options: [
      'Any of the six could have written the bad value — there is no single place to check',
      'Public fields cannot be inspected in a debugger',
      'The compiler will not report the line number of a public field',
      'Negative numbers cannot be stored in a public field',
    ],
    answer: 0,
    why: [
      '',
      'They can be inspected perfectly well. The problem is how many writers there are.',
      'Line numbers are unaffected by visibility.',
      'The type decides what values fit, not the modifier.',
    ],
    explain:
      'The number of places that can change a value is the number of suspects. Encapsulation reduces that number to one — which is a debugging argument as much as a design one.',
    stretch: true,
  },
  {
    id: 'w1-encap-method-access',
    conceptId: 'encapsulation',
    code: `public class Counter
{
    private int _count;

    public void Increment()
    {
        _count++;
    }
}`,
    question: 'Is `Increment()` allowed to touch `_count`, given that `_count` is `private`?',
    options: [
      'Yes — `private` means "this class only", and `Increment()` is in this class',
      'No — `private` means nothing outside the method that declared it can see it',
      'Only if `_count` is also marked `public`',
      'Only if `Increment()` is marked `private` too',
    ],
    answer: 0,
    why: [
      '',
      '`private` is scoped to the **class**, not to a single method.',
      'Making it public would be the mistake — the class would then lose control of it.',
      'The visibility of the method is a separate decision. `Increment()` is meant to be callable from outside.',
    ],
    explain:
      'This is the shape every encapsulated class takes: hidden data, public behaviour that is the only way to change it.',
  },

  // ------------------------------------------------------------ abstraction
  {
    id: 'w1-abstraction-choose',
    conceptId: 'abstraction',
    question:
      'You are modelling a `Student` for a university enrolment system. Which detail does abstraction tell you to leave out?',
    options: [
      'Their favourite colour',
      'Their student ID',
      'The units they are enrolled in',
      'Their name',
    ],
    answer: 0,
    why: [
      '',
      'The identifier the whole system is keyed on — essential.',
      'Enrolment is the point of the system.',
      'Needed on every list and transcript the system prints.',
    ],
    explain:
      'Abstraction is a decision about **what matters for this system**. The same real student modelled for a social app would keep entirely different attributes.',
  },
  {
    id: 'w1-abstraction-vs-encap-level',
    conceptId: 'abstraction',
    question:
      'Which sentence correctly separates abstraction from encapsulation?',
    options: [
      'Abstraction decides *what* to show; encapsulation enforces *how* it is hidden',
      'Abstraction hides data; encapsulation hides methods',
      'Abstraction is a C# keyword; encapsulation is a design idea',
      'They are two names for the same thing',
    ],
    answer: 0,
    why: [
      '',
      'Encapsulation hides data and exposes behaviour. Abstraction is not about hiding data at all.',
      '`abstract` is a keyword, but *abstraction* is the design idea — and encapsulation is enforced by real keywords (`private`, `protected`).',
      'They are examined precisely because they are not.',
    ],
    explain:
      'Abstraction is design-level simplification: which characteristics are essential. Encapsulation is the language mechanism that keeps the hidden parts hidden.',
  },
  {
    id: 'w1-abstraction-false',
    conceptId: 'abstraction',
    question: 'Which statement about abstraction is **FALSE**?',
    options: [
      'Abstraction is achieved in C# by marking fields `private`',
      'Abstraction focuses on the essential characteristics of a thing',
      'Abstraction suppresses irrelevant detail to reduce complexity',
      'The same real-world thing may be abstracted differently in two different systems',
    ],
    answer: 0,
    why: [
      '',
      'True — that is the definition.',
      'True, and it is why two systems model the same object differently.',
      'True: a `Car` in a racing game and a `Car` at a dealership share almost no attributes.',
    ],
    explain:
      '`private` is the tool of **encapsulation**. Abstraction happens earlier, on paper, when you decide which attributes exist at all.',
  },
  {
    id: 'w1-abstraction-uml-link',
    conceptId: 'abstraction',
    question:
      'Why do two teams modelling the same real-world `Car` end up with different class diagrams?',
    options: [
      'Each abstracts the car for its own purpose, keeping only what its system needs',
      'One of them has made a mistake — there is one correct model of a car',
      'UML allows only one class per diagram, so they had to split it differently',
      'Class diagrams cannot show attributes, so the difference is cosmetic',
    ],
    answer: 0,
    why: [
      '',
      'There is no single true model. A model is always a model *of something, for something*.',
      'A class diagram happily holds many classes.',
      'Attributes are the second compartment of every class box — Week 2 covers this.',
    ],
    explain:
      'Abstraction is purpose-relative. A racing game needs `TopSpeed` and `Grip`; a dealership needs `Price` and `VIN`. Neither is wrong.',
    stretch: true,
  },

  // ------------------------------------------------------- access modifiers
  {
    id: 'w1-modifier-derived',
    conceptId: 'access-modifiers',
    question:
      'Which access modifier lets the class itself **and its derived classes** use a member, but nothing else?',
    options: ['`protected`', '`private`', '`public`', '`internal`'],
    answer: 0,
    why: [
      '',
      '`private` shuts derived classes out too — they inherit the member but cannot touch it.',
      '`public` lets *everything* in, which is more than was asked for.',
      '`internal` is about the assembly (project), not the inheritance chain.',
    ],
    explain:
      'The three examined regularly: `public` = anywhere, `private` = this class only, `protected` = this class plus anything that inherits from it. Week 4 leans on `protected` heavily.',
  },
  {
    id: 'w1-no-modifier-code',
    conceptId: 'access-modifiers',
    code: `public class Basket
{
    decimal _total;
}`,
    question: 'How visible is `_total`?',
    options: [
      '`private`, the default for members of a class',
      '`public`, because nothing restricts it',
      '`internal`, the C# default',
      '`protected`, so only subclasses see it',
    ],
    answer: 0,
    why: [
      '',
      'C# never defaults a member to public; that would make encapsulation opt-in.',
      '`internal` is the default for a **top-level class**, not for a member inside it. That is the catch.',
      '`protected` is never the default; you must write it.',
    ],
    explain:
      'Members default to `private`; top-level classes default to `internal`. Mixing those two up is a very common mistake.',
  },
  {
    id: 'w1-modifier-public-means',
    conceptId: 'access-modifiers',
    question: '`public` on a member means it can be used by…',
    options: [
      'Any code, anywhere it can reach the object',
      'Only code in the same class',
      'Only code in the same file',
      'Only derived classes',
    ],
    answer: 0,
    why: [
      '',
      'That is `private`.',
      'C# visibility is not file-based; that is a C++ header habit.',
      'That is `protected`.',
    ],
    explain:
      'Being public is a promise you have to keep: anything public becomes part of the contract other code is allowed to rely on.',
  },
  {
    id: 'w1-private-other-class',
    conceptId: 'access-modifiers',
    code: `public class Wallet
{
    private double _cash;
}

public class Thief
{
    public void Steal(Wallet w)
    {
        w._cash = 0;
    }
}`,
    question: 'What happens with this code?',
    options: [
      'It fails to compile — `_cash` is private to `Wallet`',
      'It compiles and sets the wallet to zero',
      'It compiles but silently does nothing',
      'It compiles only if `Thief` is in the same file as `Wallet`',
    ],
    answer: 0,
    why: [
      '',
      '`private` is enforced by the compiler, not by convention.',
      'C# has no silent no-op for a visibility violation — it is an error.',
      'Same file makes no difference. `private` means *same class*.',
    ],
    explain:
      '`private` is class-scoped, so even code holding a reference to the object cannot reach inside it. That guarantee is what makes hidden state trustworthy.',
  },
  {
    id: 'w1-modifier-choose',
    conceptId: 'access-modifiers',
    question:
      'You are writing a base class `Shape` with a field that every subclass needs to read, but no outside code should touch. Which modifier?',
    options: ['`protected`', '`public`', '`private`', 'No modifier at all'],
    answer: 0,
    why: [
      '',
      'That opens it to the entire program, not just subclasses.',
      '`private` shuts the subclasses out — they would inherit the field but be unable to use it.',
      'No modifier means `private`, which has the same problem.',
    ],
    explain:
      'This is the exact situation `protected` exists for, and it is why the `Shape`/`Circle` hierarchy in Week 4 uses it.',
  },
  {
    id: 'w1-not-a-modifier-2',
    conceptId: 'access-modifiers',
    question: 'Only one of these is an access modifier you can write in C#. Which?',
    options: [
      '`internal`',
      '`shared`',
      '`global`',
      '`general`',
    ],
    answer: 0,
    why: [
      '',
      '`shared` is Visual Basic\'s word for `static`, and `static` is not an access modifier anyway.',
      'Not a modifier. `global::` is a namespace qualifier, a different thing.',
      'Not a C# keyword in any version.',
    ],
    explain:
      '`public`, `private`, `protected`, `internal`, plus the pairs `protected internal` and `private protected`. Anything else is invented.',
  },
  {
    id: 'w1-modifier-static-trap',
    conceptId: 'access-modifiers',
    question: 'Is `static` an access modifier?',
    options: [
      'No — it says the member belongs to the class rather than to an instance',
      'Yes — it is the fourth one after public, private and protected',
      'Yes — it means "visible everywhere"',
      'No — it is only valid on classes, never on members',
    ],
    answer: 0,
    why: [
      '',
      'It is a *modifier*, but not an **access** modifier: it changes ownership, not visibility.',
      'That is `public`. A `static` member can still be `private`.',
      '`static` is used on fields, methods and properties all the time.',
    ],
    explain:
      'Visibility and instance-versus-class are independent choices: `private static`, `public static` and plain `public` are all perfectly ordinary.',
    stretch: true,
  },

  // ----------------------------------------------------------- constructors
  {
    id: 'w1-ctor-void-trap',
    conceptId: 'constructors',
    code: `public class Car
{
    public void Car()
    {
        Console.WriteLine("built");
    }
}`,
    question: 'Is `Car()` here a constructor?',
    options: [
      'No — it has a return type (`void`), so it is an ordinary method that happens to share the class name',
      'Yes — the name matches the class, which is all that is required',
      'Yes, and it will print "built" when `new Car()` runs',
      'No — a constructor may not print anything',
    ],
    answer: 0,
    why: [
      '',
      'The name is only half the rule. **No return type at all** is the other half.',
      'It will not run on `new`. You would have to call `myCar.Car()` yourself.',
      'A constructor can print, log, or do anything else a method can.',
    ],
    explain:
      'Same name as the class **and no return type — not even `void`**. Writing `void` quietly turns it into a method, and the class silently gets the free default constructor instead.',
    stretch: true,
  },
  {
    id: 'w1-ctor-overload-which',
    conceptId: 'constructors',
    code: `public class Ticket
{
    private string _seat;

    public Ticket()
    {
        _seat = "GA";
    }

    public Ticket(string seat)
    {
        _seat = seat;
    }
}

Ticket t = new Ticket("B12");`,
    question: 'After the last line, which constructor ran and what is `_seat`?',
    options: [
      'Only the string one, so `_seat` is `"B12"`',
      'Only the empty one, so `_seat` is `"GA"`',
      'The empty one, then the string one, so `_seat` is `"B12"`',
      'A compile error, because a class can\'t have two constructors',
    ],
    answer: 0,
    why: [
      '',
      'The argument `"B12"` matches the overload that takes a string, not the empty one.',
      'Constructors don\'t chain on their own. Exactly one runs unless you write `: this(...)`.',
      'Overloaded constructors are legal and very common.',
    ],
    explain:
      'Constructor overloading picks by the argument list, exactly like method overloading.',
  },
  {
    id: 'w1-ctor-chaining',
    conceptId: 'constructors',
    code: `public Shape() : this("green")
{
}

public Shape(string colour)
{
    _colour = colour;
}`,
    question: 'What does `: this("green")` do?',
    options: [
      'Calls the other constructor in the same class before this one\'s body runs',
      'Calls the base class constructor',
      'Creates a second `Shape` object',
      'Sets a field named `this` to `"green"`',
    ],
    answer: 0,
    why: [
      '',
      'That is `: base(...)`. `this` means *this class*; `base` means the parent.',
      'One `new` makes one object. Chaining just routes the initialisation through another constructor.',
      '`this` is the current object, never a field name.',
    ],
    explain:
      'Constructor chaining keeps the initialisation logic in one place: the general constructor does the work, and the convenient ones supply defaults. The multiple-shapes task requires exactly this.',
    stretch: true,
  },
  {
    id: 'w1-ctor-field-before',
    conceptId: 'constructors',
    code: `public class Box
{
    private int _size;
    private string _label;

    public Box()
    {
        Console.WriteLine(_size);
        Console.WriteLine(_label == null);
    }
}

Box b = new Box();`,
    question: 'What does creating this `Box` print?',
    options: ['`0` then `True`', '`0` then `False`', 'Nothing — the fields are uninitialised', 'A compile error about using unassigned fields'],
    answer: 0,
    why: [
      '',
      '`_label` was never assigned, so it is still `null` and the comparison is `True`.',
      'Fields always have a value; only *local variables* are unusable before assignment.',
      'That error applies to locals, not to fields. Fields get their type\'s default first.',
    ],
    explain:
      'Fields start at their type\'s default — `0` for numbers, `false` for `bool`, `null` for references — *before* the constructor body runs. The constructor\'s job is to replace those defaults with something meaningful.',
    stretch: true,
  },
  {
    id: 'w1-ctor-name-mismatch',
    conceptId: 'constructors',
    code: `public class Rectangle
{
    public Rect(int w, int h)
    {
    }
}`,
    question: 'Why does this class not compile?',
    options: [
      '`Rect` does not match the class name `Rectangle`, so it reads as a method with no return type',
      'A constructor may not take two parameters',
      'The constructor body may not be empty',
      'Constructors must be `private`',
    ],
    answer: 0,
    why: [
      '',
      'Constructors take as many parameters as you like.',
      'An empty body is legal and common, especially when chaining.',
      'Constructors are normally `public` — a `private` one is a deliberate, unusual choice.',
    ],
    explain:
      'The compiler sees a member with no return type whose name is not the class name, and has no rule that fits. The name must match **exactly**, including case.',
  },
  {
    id: 'w1-ctor-param-output',
    conceptId: 'constructors',
    code: `public class Dog
{
    public string Name;

    public Dog(string name)
    {
        Name = name;
    }
}

Dog d = new Dog("Rex");
Console.WriteLine(d.Name);`,
    question: 'What does this print?',
    options: ['`Rex`', '`name`', '`Unknown`', 'Nothing — `Name` is never initialised'],
    answer: 0,
    why: [
      '',
      '`name` is the parameter\'s *name*; `"Rex"` is its value.',
      'Nothing in this class mentions `"Unknown"` — that was a different class.',
      'The constructor initialises it on the way in, which is what constructors are for.',
    ],
    explain:
      'A parameterised constructor is how an object is born already valid, instead of being created empty and filled in afterwards by whoever remembers to.',
  },
  {
    id: 'w1-ctor-when-runs',
    conceptId: 'constructors',
    question: 'At what moment does a constructor execute?',
    options: [
      'Once, automatically, when `new` creates the object',
      'Every time a method on the object is called',
      'Only when you call it by name',
      'When the object is cleaned up',
    ],
    answer: 0,
    why: [
      '',
      'It runs once at creation, not before each call.',
      'Code outside never calls a constructor by name; `new` does it.',
      'That would be a finaliser, which is a different feature.',
    ],
    explain:
      'Automatic invocation is the point: you cannot get an object that skipped its own setup.',
  },

  // ------------------------------------------------------------- properties
  {
    id: 'w1-property-value-keyword',
    conceptId: 'properties',
    code: `public string Name
{
    get { return _name; }
    set { _name = value; }
}`,
    question: 'Where does `value` come from in the setter?',
    options: [
      'It is a keyword holding whatever was assigned to the property',
      'It is a field that must be declared in the class',
      'It is the property\'s previous value',
      'It is a parameter you have to add to the setter',
    ],
    answer: 0,
    why: [
      '',
      'You never declare it. The compiler supplies it inside every `set` block.',
      'The old value is still in `_name` until you overwrite it. `value` is the incoming one.',
      'A setter takes no written parameter list — `value` is the implicit one.',
    ],
    explain:
      '`obj.Name = "Amy";` compiles into a call to the setter with `value` bound to `"Amy"`. That is why validation goes in the setter and reads `value`.',
  },
  {
    id: 'w1-property-readonly',
    conceptId: 'properties',
    code: `private readonly int _id;

public int Id
{
    get { return _id; }
}`,
    question: 'What does a property with a getter and no setter give you?',
    options: [
      'Other classes can read the value but cannot change it',
      'Other classes can change the value but cannot read it',
      'The property is invisible outside the class',
      'A compile error — every property needs both',
    ],
    answer: 0,
    why: [
      '',
      'That would be a set-only property, which is legal but almost never useful.',
      'The property is `public`; it is only the *writing* that is missing.',
      'Get-only properties are common and perfectly legal.',
    ],
    explain:
      'Read-only from the outside, writable from the inside. It is the usual way to expose an identifier or a computed total without letting anyone tamper with it.',
  },
  {
    id: 'w1-auto-property',
    conceptId: 'properties',
    code: `public string Name { get; set; }`,
    question: 'What is this shorthand called, and what does it do?',
    options: [
      'An auto-implemented property — the compiler creates the hidden backing field for you',
      'An abstract property — a child class must implement it',
      'An interface member — it has no body',
      'A field with an unusual syntax — no property is involved',
    ],
    answer: 0,
    why: [
      '',
      'Nothing here says `abstract`, and an abstract member cannot be used until a child overrides it.',
      'Interfaces do declare properties this way, but inside a class this is a full implementation.',
      'It is genuinely a property: it compiles to a getter and a setter method pair.',
    ],
    explain:
      'Use it when the property does nothing but store a value. The moment you need validation, expand it into a real backing field plus a `set` block — the callers never notice.',
  },
  {
    id: 'w1-property-call-syntax',
    conceptId: 'properties',
    question:
      'A class exposes `Name` as a property. How does calling code use it?',
    options: [
      '`p.Name = "Amy";` and `string n = p.Name;` — like a field, but it runs your code',
      '`p.Name();` — properties are called like methods',
      '`p.SetName("Amy");` — the compiler renames it',
      '`p.get_Name;` — the getter must be named explicitly',
    ],
    answer: 0,
    why: [
      '',
      'Parentheses make it a method call, and a property is not a method to its caller.',
      'You *could* write `SetName`/`GetName` methods instead — that is the Java style — but a C# property is used with assignment syntax.',
      'Those method names exist in the compiled output, but you never write them.',
    ],
    explain:
      'A property looks like a field at the call site and behaves like a method inside. That is exactly why it can be swapped in later without breaking any caller.',
  },
  {
    id: 'w1-property-naming',
    conceptId: 'properties',
    question: 'Which naming pairs a private field with its property in the usual C# style?',
    options: [
      '`private string _name;` with `public string Name`',
      '`private string Name;` with `public string Name`',
      '`private string name;` with `public string name`',
      '`private string GetName;` with `public string Name`',
    ],
    answer: 0,
    why: [
      '',
      'Two members with the identical name in one class is a compile error.',
      'C# is case sensitive so this compiles, but a lower-case public member breaks the convention every marker expects.',
      '`GetName` as a *field* name describes a behaviour, which is misleading — and the pair still has to differ from the property.',
    ],
    explain:
      'Fields camelCase (often with a leading underscore), properties PascalCase. Consistency here is part of what a lab interview is looking at.',
  },
  {
    id: 'w1-property-output',
    conceptId: 'properties',
    code: `public class Person
{
    private string _name = "unset";

    public string Name
    {
        get { return _name.ToUpper(); }
        set { _name = value; }
    }
}

Person p = new Person();
p.Name = "amy";
Console.WriteLine(p.Name);`,
    question: 'What does this print?',
    options: ['`AMY`', '`amy`', '`unset`', '`UNSET`'],
    answer: 0,
    why: [
      '',
      'The setter stored `"amy"` unchanged, but the **getter** is what runs on the way out, and it upper-cases.',
      '`"unset"` was overwritten by the setter.',
      'Same — the field no longer holds `"unset"` by the time it is read.',
    ],
    explain:
      'The stored value and the exposed value need not be the same. A property is a pair of methods, and each side can do work.',
    stretch: true,
  },

  // ------------------------------------------------------------- data types
  {
    id: 'w1-postcode-type',
    conceptId: 'datatypes',
    question: 'What is the best type for an Australian postcode such as `0800`?',
    options: [
      '`string` — the leading zero is part of the value',
      '`int` — postcodes are numbers',
      '`double` — it may need decimals later',
      '`char` — it is only four characters',
    ],
    answer: 0,
    why: [
      '',
      '`int` would store `800` and print it that way. The Northern Territory would not thank you.',
      'A postcode never has a fractional part, and `double` still drops the leading zero.',
      '`char` holds exactly one character, not four.',
    ],
    explain:
      'Same rule as the phone number: if you would never do arithmetic on it, it is an **identifier**, and identifiers are strings.',
  },
  {
    id: 'w1-flag-type',
    conceptId: 'datatypes',
    question: 'A `Light` needs to record whether it is currently on. Which type?',
    options: ['`bool`', '`string` holding `"on"` or `"off"`', '`int` holding 0 or 1', '`char` holding `Y` or `N`'],
    answer: 0,
    why: [
      '',
      'Now every comparison is a string comparison, and `"On"`, `"ON"` and `" on"` all become bugs.',
      'Works, but nothing stops someone storing 7, and every reader must know your convention.',
      'Same problem as the string, with less room.',
    ],
    explain:
      'Pick the type that makes the invalid states impossible to represent. A `bool` has exactly the two values the domain has.',
  },
  {
    id: 'w1-average-type',
    conceptId: 'datatypes',
    code: `int total = 7;
int count = 2;
Console.WriteLine(total / count);`,
    question: 'What does this print?',
    options: ['`3`', '`3.5`', '`4`', '`3.50`'],
    answer: 0,
    why: [
      '',
      'That would need at least one side to be a `double`. Two `int`s divide as integers.',
      'Integer division truncates towards zero — it does not round.',
      'Same issue, plus formatting the result would not change the arithmetic.',
    ],
    explain:
      'Integer division throws away the remainder. If a value can be fractional, its **type** has to allow it — `double total` would print `3.5`.',
    stretch: true,
  },
  {
    id: 'w1-type-rule',
    conceptId: 'datatypes',
    question: 'A value is all digits. What should decide whether it is stored as a number or a string?',
    options: [
      'Whether you would ever do arithmetic with it',
      'Whether it came from user input',
      'How many characters it has',
      'Whether it contains any digits',
    ],
    answer: 0,
    why: [
      '',
      'Everything comes from a user eventually; an entered age is still an `int`.',
      'Length is irrelevant: a four-digit postcode is still a string.',
      'Postcodes, IDs and card numbers are all digits and all strings.',
    ],
    explain:
      'Ask what the value *is*: a quantity you calculate with, or an identifier you show and compare. Identifiers keep their leading zeros, `+` signs and spaces.',
  },
];

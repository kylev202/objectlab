/**
 * Week 6 question bank — responsibility-driven design.
 *
 * Not on the midsemester test; on the final it is the first of the six theory
 * weeks.
 */

import type { FocusQuestion } from '../types';

export const WEEK6: FocusQuestion[] = [
  // ------------------------------------------------------- the RDD process
  {
    id: 'w6-rdd-first-step',
    conceptId: 'rdd-steps',
    question: 'You\'re starting a Responsibility-Driven Design for a new app. What do you do first?',
    options: [
      'List the roles the program needs',
      'Write the C# classes',
      'Sketch the database tables',
      'Tune for performance',
    ],
    answer: 0,
    why: [
      '',
      'Code comes much later. RDD is modelling done before any code.',
      'Storage is a late implementation detail; CRC cards come before any database design.',
      'There\'s nothing to tune before a design exists.',
    ],
    explain:
      'Roles first. RDD works top-down: roles, then responsibilities, then collaborations, before any low-level detail.',
  },
  {
    id: 'w6-rdd-step2',
    conceptId: 'rdd-steps',
    question: 'Once the roles are known, what does the second step of RDD work out?',
    options: [
      'What each role knows and does',
      'Which roles exist',
      'Which design patterns to use',
      'How objects get saved to disk',
    ],
    answer: 0,
    why: [
      '',
      'That was the first step, already done.',
      'Patterns aren\'t one of RDD\'s three steps.',
      'Persistence is an implementation concern for much later.',
    ],
    explain:
      'Step 2 decides what each role **knows** and **does**, and gives each responsibility to the role that owns it.',
  },
  {
    id: 'w6-rdd-step3',
    conceptId: 'rdd-steps',
    question: 'What does the third step of Responsibility-Driven Design concentrate on?',
    options: [
      'How objects work together to carry out their responsibilities',
      'Handing responsibilities to roles',
      'Naming the roles in the domain',
      'Writing each class\'s unit tests',
    ],
    answer: 0,
    why: [
      '',
      'That\'s step 2; by step 3 each role already has its responsibilities.',
      'That\'s step 1.',
      'Testing isn\'t one of the three steps.',
    ],
    explain:
      'Step 3 is collaboration: which object asks which other object for what, as client and supplier.',
  },
  {
    id: 'w6-rdd-order',
    conceptId: 'rdd-steps',
    question: 'Which ordering of the three RDD steps is correct?',
    options: [
      'Roles → responsibilities → collaborations',
      'Responsibilities → roles → collaborations',
      'Collaborations → roles → responsibilities',
      'Roles → collaborations → responsibilities',
    ],
    answer: 0,
    why: [
      '',
      'You cannot assign a responsibility before you know what you are assigning it to.',
      'Collaboration is between things that already have jobs — it cannot come first.',
      'Objects collaborate *to fulfil* responsibilities, so the responsibilities have to exist first.',
    ],
    explain:
      'Find the roles, give each one its knows and does, then work out who has to talk to whom. Each step needs the one before it.',
  },

  // ----------------------------------------------------------------- roles
  {
    id: 'w6-what-is-role',
    conceptId: 'rdd-role',
    question: 'In RDD, what is a "role"?',
    options: [
      'A purpose or set of related responsibilities an object can take on',
      'One particular class in the finished code',
      'One object instance at runtime',
      'One method on an interface',
    ],
    answer: 0,
    why: [
      '',
      'A role isn\'t tied to a single class; keeping them separate is the point.',
      'An instance exists at runtime; a role is a design idea.',
      'A role is a cohesive *set* of responsibilities, not one method.',
    ],
    explain:
      'A role is a behavioural contract an object can adopt. Keeping it separate from any one class lets the code change without the model changing.',
  },
  {
    id: 'w6-not-a-role',
    conceptId: 'rdd-role',
    question: 'Designing a card game, which of these would **not** be a sensible role?',
    options: [
      'While Loop',
      'Dealer',
      'Deck',
      'Scorekeeper',
    ],
    answer: 0,
    why: [
      '',
      'A good role: someone has to hand out cards.',
      'A core domain object that knows its cards.',
      'Also a good role: something has to keep track of points.',
    ],
    explain:
      'Roles come from the **problem domain**, not the programming language. A while loop is control flow, not part of the card game.',
  },
  {
    id: 'w6-role-vs-class',
    conceptId: 'rdd-role',
    question: 'A role and an implementation class are related how?',
    options: [
      'One role may be fulfilled by different classes, and one class may play several roles',
      'Every role becomes exactly one class, one for one',
      'A class is a role once it has been written in C#',
      'Roles replace classes — a design using roles has no classes',
    ],
    answer: 0,
    why: [
      '',
      'Tempting and often roughly true in a small design, but it is not the definition, and treating it as a rule is what collapses roles into classes.',
      'Writing it down in a language does not change what it is. The distinction is conceptual, not syntactic.',
      'Roles are a modelling device on the way to classes, not a substitute for them.',
    ],
    explain:
      'The separation buys flexibility: because a role is a contract rather than a class, you can change which class fulfils it without changing the model of what the system does.',
    stretch: true,
  },

  // ------------------------------------------------------------ CRC cards
  {
    id: 'w6-crc-benefit',
    conceptId: 'crc-cards',
    question: 'What do CRC cards help a design team do?',
    options: [
      'Work out and refine roles and responsibilities over several passes',
      'Produce C# files automatically',
      'Plan database tables before coding',
      'Benchmark each class',
    ],
    answer: 0,
    why: [
      '',
      'They\'re index cards; nothing is generated.',
      'CRC work comes well before database design.',
      'There\'s no code yet to measure.',
    ],
    explain:
      'CRC cards are cheap to write and cheap to throw away, so a team can walk through scenarios and rework roles many times before building anything.',
  },
  {
    id: 'w6-crc-stands-for',
    conceptId: 'crc-cards',
    question: 'What does CRC stand for on a CRC card?',
    options: [
      'Candidate role, Responsibility, Collaboration',
      'Class, Reference, Container',
      'Create, Read, Change',
      'Cohesion, Responsibility, Coupling',
    ],
    answer: 0,
    why: [
      '',
      'Not the expansion, and it misses the point: the card is about behaviour, not structure.',
      'That is a database CRUD-style list, unrelated.',
      'Cohesion and coupling are Week 6 ideas, but they are not what the three letters stand for.',
    ],
    explain:
      'The three things on the card are exactly the three steps of RDD, one per column — which is why the card is the tool for the process.',
  },
  {
    id: 'w6-crc-when',
    conceptId: 'crc-cards',
    question: 'When in a project are CRC cards most useful?',
    options: [
      'Early, while the design is still being worked out',
      'After coding, as documentation',
      'During testing, to log failures',
      'At deployment',
    ],
    answer: 0,
    why: [
      '',
      'Documenting afterwards is a different job; CRC cards are for *shaping* a design while change is cheap.',
      'Unrelated to testing.',
      'Unrelated to deployment.',
    ],
    explain:
      'Their value is that changing your mind still costs nothing.',
  },

  // ----------------------------------------------------- knows and does
  {
    id: 'w6-knows-does',
    conceptId: 'knows-does',
    question: 'In RDD, responsibilities are split into which two kinds?',
    options: [
      'What the object knows, and what the object does',
      'What is public, and what is private',
      'What is inherited, and what is overridden',
      'What is static, and what is instance-level',
    ],
    answer: 0,
    why: [
      '',
      'Access modifiers are an implementation concern. RDD is modelling behaviour, not visibility.',
      'Inheritance is a later, structural question.',
      'Also an implementation detail.',
    ],
    explain:
      '"Knows" becomes attributes and "does" becomes methods, but at this stage they are still statements about the role, not about C#.',
  },
  {
    id: 'w6-encapsulation-resp',
    conceptId: 'knows-does',
    code: `// Gym booking system
// Roles: Member, Room, Receptionist, Gym

class Member
{
    public void ReserveRoom(Room r) { /* ... */ }
}`,
    question: '`Member` is given the `ReserveRoom()` responsibility because it holds the member\'s booking details. Which RDD principle is that?',
    options: [
      'Encapsulation of responsibilities',
      'Inheritance of responsibilities',
      'Polymorphic dispatch',
      'Loose coupling',
    ],
    answer: 0,
    why: [
      '',
      'Nothing is inherited; there\'s no base class here.',
      'No overriding or runtime type choice is involved.',
      'Coupling is about dependencies *between* classes; this is about what lives *inside* one.',
    ],
    explain:
      'Putting a behaviour in the class that owns the relevant data is encapsulation of responsibilities: the data and the methods on it, together in the owner.',
  },
  {
    id: 'w6-book-responsibility',
    conceptId: 'knows-does',
    question: 'In a cinema booking system, what should the `Seat` class be responsible for?',
    options: [
      'Knowing its row, number and whether it\'s taken, and updating that status',
      'Managing customer accounts',
      'Processing ticket payments',
      'Setting the cinema\'s opening hours',
    ],
    answer: 0,
    why: [
      '',
      'That\'s `Customer` or `Cinema`; a seat knows nothing about accounts.',
      'Payment is a booking-level transaction, not something a seat owns.',
      'Opening hours belong to the `Cinema`.',
    ],
    explain:
      'An object manages its own data. A `Seat` holds its position and availability, so it\'s the expert on those, and nothing else.',
  },
  {
    id: 'w6-piece-responsibility',
    conceptId: 'knows-does',
    question: 'In a tower-defence game, which responsibility belongs on the `Tower` class?',
    options: [
      'Working out which enemies are in its own range',
      'Deciding when the next wave starts',
      'Saving the game to disk',
      'Showing the main menu',
    ],
    answer: 0,
    why: [
      '',
      'Wave timing is game-level coordination, not one tower\'s job.',
      'Persistence doesn\'t belong on a domain object; a separate class should handle it.',
      'The menu is UI, a separate concern.',
    ],
    explain:
      'A tower holds its own position and range, so it\'s the one object that can answer "what can I hit?". The rest is coordination above the towers.',
  },

  // -------------------------------------------------- information expert
  {
    id: 'w6-expert-definition',
    conceptId: 'info-expert',
    question: 'What does the information expert principle say?',
    options: [
      'Give a responsibility to the object that holds the data needed to carry it out',
      'Give every responsibility to a dedicated manager class',
      'Give a responsibility to whichever class has the fewest methods so far',
      'Give a responsibility to the class the user interacts with first',
    ],
    answer: 0,
    why: [
      '',
      'A manager class that owns everything is the God-class failure mode — the opposite of what this produces.',
      'Balancing method counts is not a design principle; it ignores what the data actually is.',
      'That is the controller idea, and it is about *events*, not about who owns the data.',
    ],
    explain:
      'The data and the behaviour that needs it belong together. Separating them forces one class to reach into another, which raises coupling for no gain.',
  },
  {
    id: 'w6-library-collaboration',
    conceptId: 'info-expert',
    question: 'A customer books a seat. How should `Customer` and `Cinema` collaborate?',
    options: [
      'The customer asks; the `Cinema` checks availability and records the booking',
      'The customer sets the seat\'s `IsTaken` field directly',
      'The `Seat` marks itself taken and tells nobody',
      'A `Clerk` object writes into the customer\'s private fields',
    ],
    answer: 0,
    why: [
      '',
      'That skips the system meant to record bookings. The seat looks taken with no record of who took it.',
      'A seat can\'t know who booked it or whether they were allowed.',
      'Reaching into another object\'s private state is what encapsulation forbids.',
    ],
    explain:
      '`Cinema` holds the bookings, so it\'s the expert for system-level transactions. The customer requests; the cinema decides and records.',
  },
  {
    id: 'w6-expert-chess-board',
    conceptId: 'info-expert',
    question:
      'In the chess example, which class should be responsible for creating the pieces on the board?',
    options: [
      'The `Board`, because it knows the grid size and which positions are valid',
      'Each `Piece`, because it knows what kind of piece it is',
      'The `Player`, because the pieces belong to a player',
      'A static helper class, so no object owns the job',
    ],
    answer: 0,
    why: [
      '',
      'A piece cannot create itself before it exists, and it does not know where it belongs on an empty board.',
      'A player owns pieces in the game’s fiction, but holds none of the grid information needed to place them.',
      'Making it static just hides the question of who should own it.',
    ],
    explain:
      'The board knows how many cells there are and which positions are legal, so it is the information expert on board setup.',
  },

  // -------------------------------------------------------------- cohesion
  {
    id: 'w6-cohesion-benefit',
    conceptId: 'cohesion',
    question: 'What does high cohesion do for a design?',
    options: [
      'Makes maintenance easier by keeping related behaviour in one class',
      'Stops classes needing to collaborate',
      'Copies logic into every class so each stands alone',
      'Makes the program run faster',
    ],
    answer: 0,
    why: [
      '',
      'Collaboration is part of good design; it doesn\'t go away.',
      'Duplication is a cost, and high cohesion helps avoid it.',
      'Cohesion is about maintainability, not speed.',
    ],
    explain:
      'A class built around one related set of responsibilities is easier to understand, test and reuse, and there\'s one place to go when that topic changes.',
  },
  {
    id: 'w6-not-cohesion',
    conceptId: 'cohesion',
    question: 'Which of these is a sign of **low** cohesion?',
    options: [
      'One class handles several unrelated jobs',
      'A class sticks to one clear set of responsibilities',
      'Everything in a class is closely related',
      'A class is easy to test and reuse',
    ],
    answer: 0,
    why: [
      '',
      'That\'s high cohesion.',
      'Also high cohesion.',
      'Those are the benefits of high cohesion.',
    ],
    explain:
      'Unrelated jobs in one class is low cohesion, sometimes called a God class. Test it: can the class honestly say "I know everything about one topic"?',
  },
  {
    id: 'w6-cohesion-split',
    conceptId: 'cohesion',
    code: `class EmployeeRecord
{
    private string _name;
    private int _id;
    private double _salary;
    private string _taskFeedback;

    public double CalculateKPI() { /* ... */ }
    public double CalculateSalary() { /* ... */ }
}`,
    question: 'What is the cohesion problem here, and the fix taught in the course?',
    options: [
      'It both stores employee data and performs payroll calculation — split it into `Employee` (data) and `Payroll` (calculations)',
      'It has too many fields — move some of them into a base class',
      'Its methods are public — make them private',
      'Nothing is wrong; keeping data and the code that uses it together is high cohesion',
    ],
    answer: 0,
    why: [
      '',
      'Field count is not the issue. All four fields are genuinely about one employee.',
      'Visibility is unrelated to cohesion.',
      'A tempting trap, because "data with the code that uses it" *is* a real principle. But KPI and salary calculation are a separate topic from being an employee, and the course splits them for exactly that reason.',
    ],
    explain:
      'Two topics in one class: identity and calculation. `Employee` keeps the data; `Payroll` takes `CalculateKPI(Employee)` and `CalculateSalary(Employee)` and uses it.',
    stretch: true,
  },

  // -------------------------------------------------------------- coupling
  {
    id: 'w6-loose-coupling',
    conceptId: 'coupling',
    question: 'What does loose coupling mean?',
    options: [
      'Classes depend on each other as little as possible',
      'Classes never talk to each other',
      'Every class inherits one shared base class',
      'All classes live in one file',
    ],
    answer: 0,
    why: [
      '',
      'An over-correction. Objects must collaborate; the goal is not depending on each other\'s *internals*.',
      'A shared base class is itself a dependency and often raises coupling.',
      'File layout is unrelated.',
    ],
    explain:
      'Loose coupling means a change in one class is unlikely to break others. Depending on an interface is still a dependency, but a stable one.',
  },
  {
    id: 'w6-coupling-interface',
    conceptId: 'coupling',
    question:
      'An end-user class currently depends directly on a concrete `MusicPlayer` class. What lowers the coupling?',
    options: [
      'Make `MusicPlayer` an interface, with `CDPlayer` and `VoiceRecorder` implementing it',
      'Make every member of `MusicPlayer` public so the user class can reach what it needs',
      'Move the end-user code inside `MusicPlayer`',
      'Give `MusicPlayer` more methods so the user class needs fewer other classes',
    ],
    answer: 0,
    why: [
      '',
      'Widening access increases what the user class can depend on, which is the wrong direction entirely.',
      'That removes the dependency by removing the separation — and destroys cohesion in the process.',
      'A bigger class does not mean a less coupled one; it means a less cohesive one.',
    ],
    explain:
      'Depending on an abstraction means the concrete implementation can be swapped without the dependent class noticing. This is the course’s own music-player example, and the shape of GRASP’s low coupling in Week 9.',
  },
  {
    id: 'w6-coupling-cohesion-tension',
    conceptId: 'coupling',
    question: 'What is the relationship between coupling and cohesion?',
    options: [
      'They trade off — pushing a class to do more can raise its coupling, and stripping dependencies can thin its cohesion, so good design balances them',
      'They are the same property measured two ways',
      'Maximising cohesion automatically minimises coupling',
      'They are independent; changing one never affects the other',
    ],
    answer: 0,
    why: [
      '',
      'They are genuinely different: cohesion is *within* a class, coupling is *between* classes.',
      'The appealing wrong answer. A class that does more also tends to know about more, which raises coupling.',
      'They interact constantly — that interaction is the whole difficulty of design.',
    ],
    explain:
      'The course calls it a see-saw and says there is no free lunch. "Low coupling and high cohesion" is a balance to aim for, not two dials to turn to maximum independently.',
    stretch: true,
  },

  // ------------------------------------------------------ UML relationships
  {
    id: 'w6-uml-static',
    conceptId: 'uml-relations',
    question: 'Which diagram would you use to show classes and how they relate, independent of time?',
    options: [
      'Class diagram',
      'Sequence diagram',
      'Activity diagram',
      'Use case diagram',
    ],
    answer: 0,
    why: [
      '',
      'A sequence diagram shows interaction over *time*.',
      'An activity diagram shows flow of control, also dynamic.',
      'A use case diagram shows what users can do, not how classes relate.',
    ],
    explain:
      'Classes, attributes, operations and relationships: the output of RDD steps 1 and 2. Step 3\'s collaborations go on a sequence diagram.',
  },
  {
    id: 'w6-uml-aggregation',
    conceptId: 'uml-relations',
    question: 'A `Zoo` keeps many `Animal` objects, and an animal can be moved to another zoo. Which UML relationship is that?',
    options: [
      'Aggregation',
      'Dependency',
      'Composition',
      'Realisation',
    ],
    answer: 0,
    why: [
      '',
      'A dependency is a *temporary* use. The zoo keeps its animals.',
      'Composition would mean the animals are destroyed with the zoo.',
      'Realisation is a class implementing an interface.',
    ],
    explain:
      'Aggregation: a solid line with an **open** diamond at the whole\'s end. A lasting whole-part link where the parts can exist on their own.',
  },
  {
    id: 'w6-uml-diamond',
    conceptId: 'uml-relations',
    question: 'What distinguishes composition from aggregation in a UML class diagram?',
    options: [
      'Composition has a filled diamond and the parts are destroyed with the whole; aggregation has an open diamond and the parts can outlive it',
      'Composition has an open diamond; aggregation has a filled one',
      'Composition uses a dashed line; aggregation uses a solid one',
      'They are two names for the same relationship',
    ],
    answer: 0,
    why: [
      '',
      'The diamonds are the right way round in option A — this reverses them, which is the single most common slip.',
      'Both use a solid line. A dashed line with an open arrowhead is a dependency.',
      'They differ precisely on lifetime, which is a real design decision.',
    ],
    explain:
      'Filled = owned = dies with the whole. Open = held = outlives the whole. Remember it by weight: the filled diamond is the heavier commitment.',
  },
  {
    id: 'w6-uml-dependency',
    conceptId: 'uml-relations',
    code: `public class ReportPrinter
{
    public void Print(Invoice invoice)
    {
        Console.WriteLine(invoice.Total);
    }
}`,
    question: 'What is the relationship between `ReportPrinter` and `Invoice`?',
    options: [
      'Dependency — it is used as a parameter and not held',
      'Aggregation — `ReportPrinter` contains an `Invoice`',
      'Composition — the `Invoice` dies with the `ReportPrinter`',
      'Inheritance — one is a kind of the other',
    ],
    answer: 0,
    why: [
      '',
      'Aggregation needs a *field*. `ReportPrinter` keeps no reference once `Print` returns.',
      'Nothing is owned here. The invoice existed before the call and survives it.',
      'There is no `:` and no is-a relationship.',
    ],
    explain:
      'A parameter, a local variable or a return type gives a **dependency** — a dashed arrow, "temporarily uses". A field gives an association or aggregation. Look for where the reference is stored.',
    stretch: true,
  },
];

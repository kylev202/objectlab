/**
 * Week 3 question bank — object collaboration, memory, sequence diagrams.
 *
 * Aggregation vs association vs dependency, and what actually goes on the
 * stack, are worth extra attention: both are easy to get subtly wrong.
 */

import type { FocusQuestion } from '../types';

export const WEEK3: FocusQuestion[] = [
  // ------------------------------------------------------ relationships
  {
    id: 'w3-dependency',
    conceptId: 'relationships',
    question: 'A `Printer.Print(Document d)` method uses the document it is given and keeps no reference afterwards. What relationship is that?',
    options: [
      'Dependency: a brief use that ends with the call',
      'Association: a lasting reference held in a field',
      'Composition: the document is a part owned by the printer',
      'Inheritance: the printer is a kind of document',
    ],
    answer: 0,
    why: [
      '',
      'An association keeps the reference beyond one call, usually in a field.',
      'Composition means the part can\'t exist without the whole. A document clearly can.',
      'Inheritance is an is-a relationship between classes, not objects working together.',
    ],
    explain:
      'A dependency is usually a parameter or a local: used for the length of a method, then forgotten.',
  },
  {
    id: 'w3-composition',
    conceptId: 'relationships',
    question: 'Which of these is **composition**?',
    options: [
      'A `House` and its `Room`s, which stop existing when the house is demolished',
      'A `Team` and the `Player`s who can move to other teams',
      'A `Customer` holding a reference to their `Bank`',
      'A `Calculator` given a `Logger` for one method call',
    ],
    answer: 0,
    why: [
      '',
      'Players outlive the team, so that is **aggregation**.',
      'Two independent objects linked by a lasting reference: **association**.',
      'Used for one call, then gone: **dependency**.',
    ],
    explain:
      'Composition is the strongest containment: the whole owns its parts, and destroying it destroys them. Ask whether the part could exist on its own.',
  },
  {
    id: 'w3-aggregation',
    conceptId: 'relationships',
    question: 'A `Playlist` holds many `Song` objects, and the songs still exist if the playlist is deleted. Which relationship is that?',
    options: [
      'Aggregation',
      'Association',
      'Dependency',
      'Inheritance',
    ],
    answer: 0,
    why: [
      '',
      'Association is the general has-a link. One object acting as a **container** of many independent ones is specifically aggregation.',
      'A dependency is temporary; a playlist keeps its songs.',
      'A playlist is not a kind of song.',
    ],
    explain:
      'Aggregation is the container relationship: a collection of parts that can outlive the whole.',
  },
  {
    id: 'w3-association',
    conceptId: 'relationships',
    question: 'Which of these is an **association**?',
    options: [
      'A `Driver` object keeps a reference to the `Car` they drive',
      'A `Tree` owns `Leaf` objects that are destroyed with it',
      'A `Formatter` method takes a `Report` parameter for one call',
      'A `Square` class inherits from `Rectangle`',
    ],
    answer: 0,
    why: [
      '',
      'Parts destroyed with the whole: **composition**.',
      'Used for one call only: **dependency**.',
      'That is inheritance.',
    ],
    explain:
      'An association is a lasting has-a link between two objects that each exist independently. It is the default reading of "this class has a field of that class\'s type".',
  },
  {
    id: 'w3-blackjack-deck',
    conceptId: 'relationships',
    code: `public class Checkout
{
    private PaymentGateway _gateway;

    public Checkout(PaymentGateway gateway)
    {
        _gateway = gateway;
    }
}`,
    question: 'What relationship exists between `Checkout` and `PaymentGateway`?',
    options: [
      'Association',
      'Composition',
      'Dependency',
      'Inheritance',
    ],
    answer: 0,
    why: [
      '',
      'Composition would mean `Checkout` creates the gateway and it dies with it. Here it is passed in from outside and can outlive the checkout.',
      'A dependency would use the gateway inside one method and let go. This one is kept in a field.',
      'A checkout is not a kind of payment gateway.',
    ],
    explain:
      'The gateway comes in through the constructor and is stored: a lasting link between two separately created objects. Look at *lifetime*: `new PaymentGateway()` inside the constructor would make this composition.',
    stretch: true,
  },
  {
    id: 'w3-why-relationships-early',
    conceptId: 'relationships',
    question: 'What do you gain by working out how objects relate before writing code?',
    options: [
      'Less wasted implementation and less rework later',
      'A faster program at runtime',
      'Code that compiles more quickly',
      'No further need for unit tests',
    ],
    answer: 0,
    why: [
      '',
      'Relationships are a design matter, not a performance setting.',
      'The compiler doesn\'t look at your diagrams.',
      'Tests are still needed however good the design is.',
    ],
    explain:
      'Wrong relationships are the expensive mistakes: finding out late that a class should own its parts instead of borrowing them means rewriting everything that touched it.',
  },

  // ------------------------------------------------------------- memory
  {
    id: 'w3-method-finishes',
    conceptId: 'call-stack',
    question: 'A method reaches its closing brace. What happens next?',
    options: [
      'Its stack frame is popped and the caller carries on',
      'Its frame waits for the garbage collector',
      'Every object it created is deleted on the spot',
      'Its locals are copied to the heap',
    ],
    answer: 0,
    why: [
      '',
      'The stack isn\'t garbage collected. Frames are removed the moment the method returns.',
      'Heap objects survive. Only the stack references disappear; the collector handles objects later, if nothing else points to them.',
      'Nothing is moved on return.',
    ],
    explain:
      'A call pushes a frame and a return pops it. That\'s why a local can\'t outlive its method, while a returned reference is fine: the object was never in the frame.',
  },
  {
    id: 'w3-int-on-stack',
    conceptId: 'stack-heap',
    question: 'Which variable holds its value directly in the stack frame?',
    options: [
      '`double price = 9.5;`',
      '`string label = "Tea";`',
      '`List<double> prices = new List<double>();`',
      '`Product item = new Product();`',
    ],
    answer: 0,
    why: [
      '',
      '`string` is a reference type: the reference is on the stack, the characters on the heap.',
      'A list grows at runtime, so it has to be on the heap.',
      'Anything created with `new` lives on the heap.',
    ],
    explain:
      'The stack holds value types with a fixed size known at compile time. Anything that can grow or be shared goes on the heap.',
  },
  {
    id: 'w3-stack-frame-locals',
    conceptId: 'call-stack',
    code: `static int Total(int a, int b)
{
    int sum = a + b;
    return sum;
}`,
    question: 'Where do `a`, `b` and `sum` live while `Total` is running, and what happens to them after?',
    options: [
      'On `Total`\'s stack frame, which is discarded when it returns',
      'On the heap, until the garbage collector reclaims them',
      'On the stack, but they persist until `Main` ends',
      'On the heap, because they are method parameters',
    ],
    answer: 0,
    why: [
      '',
      '`int` is a value type of known size — it goes on the stack, and the collector never sees it.',
      'A frame is discarded on return, not at the end of the program.',
      'Being a parameter says nothing about where a value lives; its **type** does.',
    ],
    explain:
      'One frame per call, holding that call\'s locals and parameters. Return pops the frame — which is why a local cannot outlive its method, and why recursion has a depth limit.',
  },
  {
    id: 'w3-heap-which',
    conceptId: 'stack-heap',
    question: 'Only one of these does **not** put anything on the heap. Which?',
    options: [
      '`char grade = \'A\';`',
      '`string city = "Perth";`',
      '`new Dictionary<string, int>()`',
      '`new Invoice()`',
    ],
    answer: 0,
    why: [
      '',
      '`string` is a reference type, so its characters live on the heap even though the literal looks simple.',
      'A dictionary grows at runtime, so it can\'t fit in a fixed stack slot.',
      'Everything created with `new` is on the heap.',
    ],
    explain:
      'The split isn\'t simple versus complicated. It is **fixed size known at compile time** versus anything that can grow or be shared. `char` is on one side; `string` is on the other, which is the part people miss.',
  },
  {
    id: 'w3-passing-objects',
    conceptId: 'value-ref',
    question: 'You call `Paint(myShape)`. What does `Paint` actually receive?',
    options: [
      'A copy of the reference, pointing at the same object',
      'A full copy of the shape',
      'The shape itself, moved out of the caller',
      'Nothing; objects can\'t be method arguments',
    ],
    answer: 0,
    why: [
      '',
      'If it were a copy, changes inside `Paint` would be invisible to the caller. They aren\'t.',
      'Objects never move; both sides end up pointing at one object.',
      'Objects are passed to methods all the time.',
    ],
    explain:
      'The reference is copied, not the object. So the method can change the caller\'s object, which is aliasing again.',
  },
  {
    id: 'w3-value-vs-ref',
    conceptId: 'value-ref',
    question: 'What really separates a value type from a reference type?',
    options: [
      'A value type holds its data; a reference type holds a pointer to data on the heap',
      'Reference types are always faster',
      'Value types can\'t be passed to methods',
      'Reference types can never be `null`',
    ],
    answer: 0,
    why: [
      '',
      'Speed isn\'t the defining difference, and stack access is usually the cheaper one anyway.',
      'Value types are passed to methods constantly.',
      'Reversed: a reference type can be `null`, a plain value type can\'t.',
    ],
    explain:
      'Where the data lives decides the rest: whether assignment copies the value or shares the object, and whether the variable can be `null`.',
  },
  {
    id: 'w3-person-memory',
    conceptId: 'value-ref',
    code: `Order order = new Order(1042);`,
    question: 'After this line, where are `order` and the `Order` object?',
    options: [
      '`order` is a reference in the stack frame; the `Order` object is on the heap',
      'Both are in the stack frame',
      'Both are on the heap',
      '`order` is on the heap; the object is in the stack frame',
    ],
    answer: 0,
    why: [
      '',
      'Only the reference is small and fixed in size. The object isn\'t.',
      'The local `order` is a slot in the current frame.',
      'Exactly reversed: locals go on the stack, `new` allocates on the heap.',
    ],
    explain:
      'One variable, two places. Drawing this split makes aliasing obvious: assigning `order` to another variable copies the arrow, not the box.',
  },
  {
    id: 'w3-aliasing',
    conceptId: 'value-ref',
    stretch: true,
    code: `Counter a = new Counter();
Counter b = a;
b.Increment();

Console.WriteLine(a.Count);`,
    question: 'What does this print, assuming a fresh `Counter` starts at 0?',
    options: ['`1`', '`0`', '`2`', 'It throws a null reference exception'],
    answer: 0,
    why: [
      '',
      'That would be the answer if `Counter` were a value type and `b = a` copied it. It is a class, so it is not.',
      '`Increment` was called once, on one object.',
      'Both variables refer to a real object; neither is null.',
    ],
    explain:
      '`b = a` copies the **reference**, so `a` and `b` are two names for one object on the heap. Incrementing through either is visible through both.',
  },
  {
    id: 'w3-gc',
    conceptId: 'gc',
    question: 'What does the C# garbage collector do?',
    options: [
      'Frees heap objects once nothing refers to them',
      'Empties stack frames when methods return',
      'Strips unused code during compilation',
      'Waits for you to call `delete`',
    ],
    answer: 0,
    why: [
      '',
      'Frames pop on their own when a method returns.',
      'It works at runtime, not compile time.',
      'C# has no `delete`. That is C++, and the difference is the point.',
    ],
    explain:
      'C# and Java reclaim memory automatically; C++ makes you free it yourself. That\'s why an unreferenced object is harmless in C# and a leak in C++.',
  },

  {
    id: 'w3-gc-vs-cpp',
    conceptId: 'gc',
    question:
      'A heap object that nothing refers to any more. What do you have to write in C# to free it?',
    options: [
      'Nothing — the garbage collector reclaims it',
      '`delete obj;`',
      '`obj.Free();`',
      '`obj = null;`, which frees it immediately',
    ],
    answer: 0,
    why: [
      '',
      '`delete` is C++. C# has no such statement.',
      'There is no `Free` on `object`.',
      'Setting the variable to `null` **drops a reference**, which may make the object collectable, but it does not free anything itself.',
    ],
    explain:
      'Automatic memory management is the difference this question exists to test. C# and Java collect; C++ makes you free memory yourself, and forgetting to is a leak.',
  },

  // -------------------------------------------------- sequence diagrams
  {
    id: 'w3-seq-purpose',
    conceptId: 'uml-sequence',
    question: 'When would you draw a UML sequence diagram?',
    options: [
      'To show objects calling each other in order over time',
      'To list each class\'s fields and methods',
      'To show which classes inherit from which',
      'To show memory layout',
    ],
    answer: 0,
    why: [
      '',
      'That\'s a class diagram, a structure diagram.',
      'Inheritance also belongs on a class diagram.',
      'No UML diagram shows memory layout.',
    ],
    explain:
      'A sequence diagram is a **behaviour** diagram. It answers "what calls what, and in what order", which a class diagram can\'t.',
  },
  {
    id: 'w3-activation-box',
    conceptId: 'uml-sequence',
    question: 'On a sequence diagram, what does a thin rectangle on a lifeline mean?',
    options: [
      'That object is busy running an operation during that span',
      'The object is being created',
      'The object is being destroyed',
      'A message being sent',
    ],
    answer: 0,
    why: [
      '',
      'Creation is shown by where the lifeline starts, or by a create message.',
      'Destruction is an X at the bottom of the lifeline.',
      'A message is the arrow between lifelines.',
    ],
    explain:
      'The activation box means "this object is working right now". Stacked boxes mean a call made while an earlier one is still running.',
  },
  {
    id: 'w3-lifeline',
    conceptId: 'uml-sequence',
    question: 'What does a dashed vertical line under an object in a sequence diagram show?',
    options: [
      'How long that object exists in the scenario',
      'The order the classes were written',
      'An inheritance link',
      'Data moving down through the system',
    ],
    answer: 0,
    why: [
      '',
      'Left-to-right placement is just layout.',
      'Inheritance is a class-diagram idea.',
      'Data moves along the arrows, not the lines.',
    ],
    explain:
      'Time runs down the page, and the lifeline shows how long the object is around in the scenario.',
  },
  {
    id: 'w3-call-arrow',
    conceptId: 'uml-sequence',
    question: 'How is a call from one object to another drawn on a sequence diagram?',
    options: [
      'Solid line, filled arrowhead',
      'Dashed line, open arrowhead',
      'Solid line, hollow triangle',
      'Dashed line, hollow triangle',
    ],
    answer: 0,
    why: [
      '',
      'That is the **return** arrow.',
      'That is inheritance, on a class diagram.',
      'That is interface implementation, also on a class diagram.',
    ],
    explain:
      'Solid and filled going out, dashed and open coming back. Triangles belong to class diagrams.',
  },

  // Third questions — see the note in week1.ts for why every concept has one.
  {
    id: 'w3-why-heap',
    conceptId: 'stack-heap',
    question: 'Why can a `List<int>` not live on the stack?',
    options: [
      'Its size can change while the program runs, and a stack slot is fixed',
      'Lists are always shared between threads',
      'The stack can only hold one item at a time',
      'Only the garbage collector is allowed to create lists',
    ],
    answer: 0,
    why: [
      '',
      'Sharing is a consequence of being a reference type, not the reason for it.',
      'A stack frame holds all of a method\'s locals at once.',
      'You create a list with `new`, like any other object.',
    ],
    explain:
      'The stack is laid out at compile time, in frames of known size. Anything that can grow needs the heap, where allocations happen while the program runs.',
  },
  {
    id: 'w3-return-value',
    conceptId: 'call-stack',
    code: `static Person Make()
{
    Person p = new Person("Amy");
    return p;
}`,
    question: 'The frame for `Make` is destroyed when it returns. Is the returned `Person` still valid?',
    options: [
      'Yes — the object was always on the heap; only the reference `p` was on the frame',
      'No — it was created inside `Make`, so it dies with the frame',
      'Only if `Person` is a value type',
      'Only until the garbage collector next runs',
    ],
    answer: 0,
    why: [
      '',
      'That would be true if the object itself lived on the frame. It never did.',
      'A value type would be *copied* out, which also works — but it is not why this one survives.',
      'The collector only reclaims objects nothing refers to, and the caller now refers to this one.',
    ],
    explain:
      'This is the payoff of splitting the two: the reference is stack-shaped and short-lived, the object is heap-shaped and lives as long as something points at it.',
  },
  {
    id: 'w3-gc-when',
    conceptId: 'gc',
    question: 'What makes a heap object eligible for garbage collection?',
    options: [
      'Nothing refers to it any more',
      'The method that created it has returned',
      'It has not been used for a set period of time',
      'Its variable has gone out of scope, even if something else still refers to it',
    ],
    answer: 0,
    why: [
      '',
      'The creating method returning drops one reference. If another object still holds it, it stays.',
      'The collector tracks reachability, not idleness.',
      'One reference going away is not the same as all of them going away — that is exactly the aliasing case.',
    ],
    explain:
      'Reachability, not scope. An object put into a `List` outlives the method that made it, because the list is still holding a reference to it.',
  },

  // ==========================================================================
  // Depth pass.
  //
  // Two clusters carry most of Week 3's exam weight and both are pattern
  // recognition rather than recall: telling four object relationships apart
  // from a one-sentence scenario, and saying where a given thing lives in
  // memory. So most of what follows is scenarios and code, deliberately mixed
  // so that no single wording becomes the cue.
  // ==========================================================================

  // -------------------------------------------------- object relationships
  {
    id: 'w3-rel-four-way',
    conceptId: 'relationships',
    question: 'Which list puts the four relationships in order from weakest to strongest?',
    options: [
      'Dependency → association → aggregation → composition',
      'Composition → aggregation → association → dependency',
      'Association → dependency → composition → aggregation',
      'Aggregation → composition → dependency → association',
    ],
    answer: 0,
    why: [
      '',
      'That is the same order reversed — strongest first.',
      'A dependency is weaker than an association, not stronger: it does not survive the method call.',
      'Composition is the strongest of the four, so it cannot sit second.',
    ],
    explain:
      'Strength = how long the link lasts and how much ownership it implies. Dependency lasts one call; composition lasts the whole life of the owner and ends with it.',
  },
  {
    id: 'w3-rel-parameter',
    conceptId: 'relationships',
    code: `public class Printer
{
    public void Print(Document doc)
    {
        Console.WriteLine(doc.Text);
    }
}`,
    question: 'What relationship does `Printer` have with `Document`?',
    options: ['Dependency', 'Association', 'Aggregation', 'Composition'],
    answer: 0,
    why: [
      '',
      'An association needs a **field**. `Printer` forgets the document the moment `Print` returns.',
      'Aggregation is a whole–part relationship held over time; nothing is being held here.',
      'Composition would mean `Printer` created and owned the document\'s lifetime.',
    ],
    explain:
      'Parameter, local variable or return value → **dependency**. It is a "uses-a" link that exists only for the duration of the call.',
  },
  {
    id: 'w3-rel-field-vs-param',
    conceptId: 'relationships',
    question: 'What is the single clearest signal that a relationship is an association rather than a dependency?',
    options: [
      'The other object is stored in a **field**, so it outlives any one method call',
      'The other object is created with `new`',
      'The other class is in the same file',
      'The other object is passed as a parameter',
    ],
    answer: 0,
    why: [
      '',
      'Where the object was created does not decide how long the link lasts — the field does.',
      'File layout means nothing to the design.',
      'A parameter is the classic marker of the *other* answer: dependency.',
    ],
    explain:
      'Look for the field. Field → association (or a stronger form of it). Parameter/local/return → dependency. This one test answers most of these questions.',
  },
  {
    id: 'w3-rel-scenario-house',
    conceptId: 'relationships',
    question:
      'A `House` object contains `Room` objects. Demolish the house and the rooms are gone too. Which relationship?',
    options: ['Composition', 'Aggregation', 'Dependency', 'Inheritance'],
    answer: 0,
    why: [
      '',
      'Aggregation is the version where the parts *survive* — a library\'s books outlive the library.',
      'The rooms are held for the whole life of the house, not used for one call.',
      'A room is not a kind of house.',
    ],
    explain:
      'The test is always the same: destroy the whole — do the parts die? Yes → composition. No → aggregation.',
  },
  {
    id: 'w3-rel-scenario-playlist',
    conceptId: 'relationships',
    question:
      'A `Playlist` holds `Song` objects. Delete the playlist and the songs remain in the library. Which relationship?',
    options: ['Aggregation', 'Composition', 'Dependency', 'Association only, with no whole–part meaning'],
    answer: 0,
    why: [
      '',
      'Composition would require the songs to be destroyed with the playlist.',
      'The songs are held long-term in a collection, not used for one call.',
      'It *is* an association — but the question asks for the specific whole–part flavour, and containment where parts survive is aggregation.',
    ],
    explain:
      'Aggregation is the weak whole–part: the container groups parts it does not own. Songs, books, students in a club — all independently existing things.',
  },
  {
    id: 'w3-rel-scenario-order',
    conceptId: 'relationships',
    question:
      'An `Order` creates its own `OrderLine` objects in its constructor, and they are meaningless without it. Which relationship?',
    options: ['Composition', 'Aggregation', 'Dependency', 'Generalisation'],
    answer: 0,
    why: [
      '',
      'Aggregation implies the lines could exist on their own, and an order line without an order is nonsense.',
      'They are held for the whole life of the order, in a field.',
      'Generalisation is inheritance — an order line is not a kind of order.',
    ],
    explain:
      'Created by the whole, meaningless without the whole, destroyed with the whole. That is composition, and creating the part inside the constructor is its usual code signature.',
  },
  {
    id: 'w3-rel-local-variable',
    conceptId: 'relationships',
    code: `public class Report
{
    public void Generate()
    {
        Formatter f = new Formatter();
        Console.WriteLine(f.Format("done"));
    }
}`,
    question: 'What relationship does `Report` have with `Formatter`?',
    options: [
      'Dependency — the formatter is a local variable, gone when the method returns',
      'Composition — `Report` creates it with `new`, so it owns it',
      'Association — `Report` refers to a `Formatter`',
      'None — creating an object is not a relationship',
    ],
    answer: 0,
    why: [
      '',
      '`new` alone does not make composition; the object also has to be **kept**. This one is discarded at the closing brace.',
      'An association needs a field that persists between calls.',
      'It is a relationship — the weakest of the four, but a real one that belongs on a diagram.',
    ],
    explain:
      'Ask how long the link lives, not who created the object. A local variable dies with its stack frame, so the relationship dies with it too.',
    stretch: true,
  },
  {
    id: 'w3-rel-uml-diamonds',
    conceptId: 'relationships',
    question: 'In a UML class diagram, what does a **filled** diamond at one end of a line mean?',
    options: [
      'Composition — the class at the diamond end owns the parts',
      'Aggregation — the parts can exist independently',
      'Inheritance — the class at the diamond end is the parent',
      'Dependency — a temporary use',
    ],
    answer: 0,
    why: [
      '',
      'That is the **hollow** diamond. Filled is the strong one.',
      'Inheritance is a hollow *triangle*, not a diamond.',
      'Dependency is a dashed line with an open arrowhead and no diamond at all.',
    ],
    explain:
      'Hollow diamond = aggregation, filled diamond = composition, and the diamond always sits at the **whole** end. Hollow triangle = inheritance.',
  },
  {
    id: 'w3-rel-inheritance-not',
    conceptId: 'relationships',
    question:
      'Which of these is **not** one of the has-a/uses-a relationships Week 3 is about?',
    options: [
      'A `Manager` is a kind of `Employee`',
      'A `Car` has an `Engine`',
      'A `Cart` holds `Product` objects',
      'A `Validator` is passed a `Form` to check',
    ],
    answer: 0,
    why: [
      '',
      'Association or composition, depending on ownership — a has-a.',
      'Aggregation — products exist outside the cart.',
      'Dependency — used for the length of the call.',
    ],
    explain:
      '"Is-a" is **inheritance**, which is Week 4. Week 3 is about the four ways objects *collaborate* rather than the way they are *related by type*.',
  },
  {
    id: 'w3-rel-early-design',
    conceptId: 'relationships',
    question: 'What is the payoff of deciding object relationships at the design stage?',
    options: [
      'Less implementation effort and less refactoring later',
      'No need for documentation',
      'No need for testing',
      'You can skip OOP principles',
    ],
    answer: 0,
    why: [
      '',
      'Clear structure helps, but documentation is still needed.',
      'Design never replaces testing.',
      'Choosing relationships is *applying* those principles: coupling, cohesion, encapsulation.',
    ],
    explain:
      'Changing "the order owns its line items" to "the order only refers to them" after many classes depend on it is costly. On a diagram it is one line.',
  },
  {
    id: 'w3-rel-collection-field',
    conceptId: 'relationships',
    code: `public class Team
{
    private List<Player> _players = new List<Player>();

    public void Add(Player p)
    {
        _players.Add(p);
    }
}`,
    question:
      'Players are created elsewhere and added to the team. What relationship does this code show?',
    options: [
      'Aggregation — the team holds players it did not create and does not own',
      'Composition — the team holds the only references to its players',
      'Dependency — `Add` takes a `Player` parameter',
      'Inheritance — `Team` extends `Player`',
    ],
    answer: 0,
    why: [
      '',
      'Composition would mean the team creates its players and they die with it; here they arrive from outside and can outlive it.',
      '`Add` does take a parameter, but the player is then **stored**, which is exactly what lifts it above a dependency.',
      'There is no `:` and no base class.',
    ],
    explain:
      'A collection field holding externally created objects is the standard shape of aggregation — and the standard shape of half the classes in Text Adventure.',
  },
  {
    id: 'w3-rel-two-way',
    conceptId: 'relationships',
    question:
      'A `Player` has a field referring to its `Game`, and the `Game` has a list of its `Player`s. What is this called?',
    options: [
      'A bidirectional association — each holds a reference to the other',
      'Composition, because two links are stronger than one',
      'Inheritance, because the two classes now share data',
      'Illegal in C# — two classes cannot refer to each other',
    ],
    answer: 0,
    why: [
      '',
      'Direction and strength are separate questions. Two-way does not mean ownership.',
      'Sharing a reference is not sharing a type. Nothing here is an is-a.',
      'Mutual references are completely legal and very common.',
    ],
    explain:
      'Associations have a direction, and can point both ways. It is worth noticing because each direction is another link you have to keep consistent.',
    stretch: true,
  },

  // ------------------------------------------------------------ stack/heap
  {
    id: 'w3-where-object-lives',
    conceptId: 'stack-heap',
    code: `void Draw()
{
    int width = 5;
    Shape s = new Shape();
}`,
    question: 'Where do `width`, `s`, and the `Shape` object itself live?',
    options: [
      '`width` on the stack, `s` on the stack, the `Shape` object on the heap',
      'All three on the stack',
      'All three on the heap',
      '`width` on the heap, `s` and the `Shape` on the stack',
    ],
    answer: 0,
    why: [
      '',
      'Anything built with `new` is on the heap. Only the reference to it is a local.',
      '`int` locals and reference variables are both stack slots inside the method\'s frame.',
      'Exactly backwards — value-type locals are the stack case, objects the heap case.',
    ],
    explain:
      'Two separate questions: where the **variable** lives (a local → the stack) and where the **object** lives (built with `new` → the heap). `s` is a stack slot holding an address into the heap.',
  },
  {
    id: 'w3-why-two-regions',
    conceptId: 'stack-heap',
    question: 'Why does the runtime keep two separate memory regions at all?',
    options: [
      'The stack suits things whose size and lifetime are known in advance; the heap suits things that are not',
      'The stack is for the program and the heap is for the operating system',
      'The stack holds code and the heap holds data',
      'The heap is only used once the stack is full',
    ],
    answer: 0,
    why: [
      '',
      'Both belong to your process.',
      'Compiled code lives in its own region; both stack and heap hold data.',
      'They are used for different *kinds* of thing from the start, not in sequence.',
    ],
    explain:
      'A stack frame can be pushed and popped in one instruction because its size is fixed at compile time. An object that could grow, or outlive the method that made it, needs the heap.',
    stretch: true,
  },
  {
    id: 'w3-string-where',
    conceptId: 'stack-heap',
    question: 'A local variable `string name = "Amy";` — where does the text live?',
    options: [
      'On the heap; the stack slot holds a reference to it',
      'Entirely on the stack, because it is a local variable',
      'Entirely on the heap, including the variable `name`',
      'Nowhere — string literals are compiled away',
    ],
    answer: 0,
    why: [
      '',
      '`string` is a **reference type** in C#, no matter that it often behaves like a value.',
      'The variable `name` is a local, so its slot is in the stack frame.',
      'The literal has to exist somewhere at runtime for the reference to point at.',
    ],
    explain:
      '`string` is the reference type that most often gets misfiled as a value type, because it is immutable and compares by value. Its data is still on the heap.',
  },
  {
    id: 'w3-field-value-type',
    conceptId: 'stack-heap',
    code: `public class Counter
{
    private int _count;
}

Counter c = new Counter();`,
    question: 'Where does `_count` live?',
    options: [
      'On the heap, inside the `Counter` object',
      'On the stack, because `int` is a value type',
      'On the stack, in `Main`\'s frame next to `c`',
      'It has no storage until it is assigned',
    ],
    answer: 0,
    why: [
      '',
      'Being a value type decides *how* it stores its data, not *where*. A field goes wherever its object goes.',
      'Only `c` — the reference — is in the frame.',
      'Fields are allocated as part of the object and start at their type\'s default.',
    ],
    explain:
      'The classic trap: value types are on the stack **as locals**. As fields inside an object, they live in that object, on the heap.',
    stretch: true,
  },
  {
    id: 'w3-list-where',
    conceptId: 'stack-heap',
    question: 'A method declares `List<int> scores = new List<int>();`. What is on the stack?',
    options: [
      'Only the reference `scores` — the list object and its numbers are on the heap',
      'The whole list, since `int` is a value type',
      'Nothing — the entire statement is heap-allocated',
      'The list, with the numbers on the heap',
    ],
    answer: 0,
    why: [
      '',
      'The element type does not move the collection. `List<T>` is a class, so the object is on the heap.',
      'The local variable `scores` is a stack slot in the current frame.',
      'The list and its internal array are one heap structure; the list does not sit on the stack.',
    ],
    explain:
      'Reference variable on the stack, object on the heap, every time. The list can grow at runtime, which is exactly why it cannot live in a fixed-size frame.',
  },
  {
    id: 'w3-stack-size',
    conceptId: 'stack-heap',
    question: 'Which is true of the stack compared with the heap?',
    options: [
      'It is smaller, and memory on it is reclaimed automatically as methods return',
      'It is larger, and needs the garbage collector to reclaim it',
      'It stores every object created with `new`',
      'It survives after the method that created it returns',
    ],
    answer: 0,
    why: [
      '',
      'Backwards on both counts — that describes the heap.',
      '`new` always allocates on the heap.',
      'A frame is popped the moment its method returns.',
    ],
    explain:
      'Small, fast, automatic, short-lived: the stack. Large, flexible, garbage-collected, longer-lived: the heap.',
  },
  {
    id: 'w3-heap-lifetime',
    conceptId: 'stack-heap',
    code: `Shape Make()
{
    Shape s = new Shape();
    return s;
}`,
    question: 'The frame for `Make` is popped when it returns. What happens to the `Shape`?',
    options: [
      'It survives — it is on the heap, and the returned reference keeps it reachable',
      'It is destroyed with the frame, so the caller gets an invalid reference',
      'It is copied into the caller\'s frame',
      'It is copied to the heap on return',
    ],
    answer: 0,
    why: [
      '',
      'This is the C++ dangling-pointer instinct, and it is exactly what heap allocation and the GC prevent.',
      'The *reference* is copied back; the object never moves.',
      'It was already on the heap — `new` put it there.',
    ],
    explain:
      'This is the reason objects are on the heap at all: they must be able to outlive the method that created them.',
  },
  {
    id: 'w3-value-in-object',
    conceptId: 'stack-heap',
    question: 'Which statement about value types is correct?',
    options: [
      'A value type holds its data directly, wherever the variable or field itself happens to live',
      'A value type is always on the stack, no matter where it is declared',
      'A value type is always on the heap',
      'A value type is a reference to a small object',
    ],
    answer: 0,
    why: [
      '',
      'Only true for locals. As a field it is inside its object, on the heap.',
      'Locals are the common case and they are on the stack.',
      'Holding data directly is precisely what makes it *not* a reference.',
    ],
    explain:
      'Value versus reference is about **what the storage contains** — the data itself, or an address. Stack versus heap is about **where that storage is**. Two independent questions.',
  },

  // ----------------------------------------------------- value vs reference
  {
    id: 'w3-assign-value-type',
    conceptId: 'value-ref',
    code: `int a = 5;
int b = a;
b = 10;
Console.WriteLine(a);`,
    question: 'What does this print?',
    options: ['`5`', '`10`', '`15`', 'Nothing — `a` was overwritten'],
    answer: 0,
    why: [
      '',
      'That is `b`. Assigning a value type copies the value, so the two are independent afterwards.',
      'Nothing adds them.',
      '`a` is never assigned again.',
    ],
    explain:
      'Value type assignment copies the **data**. Change the copy and the original is untouched — which is exactly what does *not* happen with objects.',
  },
  {
    id: 'w3-assign-reference-type',
    conceptId: 'value-ref',
    code: `Counter a = new Counter();
Counter b = a;
b.Increment();
Console.WriteLine(a.Count);`,
    question: 'Assuming a fresh counter starts at 0, what does this print?',
    options: ['`1`', '`0`', '`2`', 'A null reference error'],
    answer: 0,
    why: [
      '',
      'It would be 0 if `b = a` had copied the object. It copies the **reference**, so both names point at one counter.',
      'Only one `Increment()` call happens.',
      '`a` refers to a real object throughout.',
    ],
    explain:
      'Two variables, one object. This is aliasing, and it is the single most common source of surprise when moving from value thinking to reference thinking.',
  },
  {
    id: 'w3-param-mutation',
    conceptId: 'value-ref',
    code: `void AddCoin(PiggyBank b)
{
    b.Deposit();
}

PiggyBank pot = new PiggyBank();
AddCoin(pot);
Console.WriteLine(pot.Coins);`,
    question: 'What is printed?',
    options: [
      '`1`',
      '`0`',
      'A compile error',
      'It is undefined',
    ],
    answer: 0,
    why: [
      '',
      'The method got a copy of the *reference*, still pointing at `pot`, so the change shows.',
      'Passing objects to methods is normal.',
      'The behaviour is fully defined.',
    ],
    explain:
      'A copy of the reference is passed, not the object. Both sides see the same heap object, so changes through the parameter stick.',
  },
  {
    id: 'w3-param-reassign',
    conceptId: 'value-ref',
    code: `void Replace(Counter c)
{
    c = new Counter();
    c.Increment();
}

Counter mine = new Counter();
Replace(mine);
Console.WriteLine(mine.Count);`,
    question: 'What does this print?',
    options: ['`0`', '`1`', '`2`', 'A null reference error'],
    answer: 0,
    why: [
      '',
      'The increment happened on the *new* counter, which only `c` inside the method could see.',
      'Nothing increments `mine` at all.',
      '`mine` still refers to its original object.',
    ],
    explain:
      'You can change the object a reference points to, and the caller sees it. **Reassigning the parameter itself** only changes the method\'s own copy of the reference. That is the difference between "by reference" and "a reference passed by value".',
    stretch: true,
  },
  {
    id: 'w3-which-are-value-types',
    conceptId: 'value-ref',
    question: 'Which group is made up entirely of **value** types?',
    options: [
      '`int`, `bool`, `double`, `struct`',
      '`int`, `string`, `bool`, `double`',
      '`string`, `object`, `List<int>`, `int[]`',
      '`class`, `interface`, `int`, `bool`',
    ],
    answer: 0,
    why: [
      '',
      '`string` is a reference type. It is the one that catches people out.',
      'That group is entirely reference types.',
      'Classes and interfaces produce reference types.',
    ],
    explain:
      'Value: the numeric types, `bool`, `char`, and any `struct` or `enum`. Reference: classes, interfaces, arrays, delegates — and `string`.',
  },
  {
    id: 'w3-null-meaning',
    conceptId: 'value-ref',
    question: 'What does it mean for a reference variable to be `null`?',
    options: [
      'It currently refers to no object at all',
      'It refers to an object whose fields are all zero',
      'It refers to an empty object created for you',
      'It is an uninitialised value type',
    ],
    answer: 0,
    why: [
      '',
      'That would be a real object with default fields, which is a different thing entirely.',
      'Nothing is created. `null` is the absence of a reference.',
      'Value types cannot be null unless explicitly made nullable (`int?`).',
    ],
    explain:
      'Only a reference can be null, and using one is what raises `NullReferenceException` — which is Week 5\'s most-traced exception.',
  },
  {
    id: 'w3-copy-vs-alias',
    conceptId: 'value-ref',
    question:
      'You want a genuinely independent copy of an object, so that changing one does not affect the other. Does `b = a;` do it?',
    options: [
      'No — that copies the reference. You need a method that builds and returns a new object',
      'Yes — assignment always copies the object',
      'Yes, but only for classes with no fields',
      'No — copying objects is impossible in C#',
    ],
    answer: 0,
    why: [
      '',
      'It copies the reference for a reference type. Only value types are copied wholesale.',
      'Field count changes nothing about how assignment works.',
      'It is perfectly possible; you just have to write the copying yourself.',
    ],
    explain:
      'C# gives you no free deep copy. If you need one, a constructor taking the original, or a `Clone` method, is how you write it.',
    stretch: true,
  },

  // ------------------------------------------------------------ call stack
  {
    id: 'w3-frame-contents',
    conceptId: 'call-stack',
    question: 'What does a stack frame hold?',
    options: [
      'The method\'s parameters and local variables, plus where to return to',
      'Every object the method creates',
      'The method\'s compiled code',
      'The whole program\'s variables',
    ],
    answer: 0,
    why: [
      '',
      'Objects go on the heap; the frame holds only the references to them.',
      'Code lives in its own region and is shared by every call.',
      'Each frame holds one call\'s locals — that is why recursion works at all.',
    ],
    explain:
      'One frame per call in progress. It is why two calls to the same method never tread on each other\'s variables.',
  },
  {
    id: 'w3-nested-calls',
    conceptId: 'call-stack',
    code: `void A() { B(); Console.WriteLine("A done"); }
void B() { C(); Console.WriteLine("B done"); }
void C() { Console.WriteLine("C done"); }

A();`,
    question: 'What is the output?',
    options: [
      '`C done`, `B done`, `A done`',
      '`A done`, `B done`, `C done`',
      '`A done`, `C done`, `B done`',
      '`C done` only',
    ],
    answer: 0,
    why: [
      '',
      'Each method calls the next *before* printing, so no outer method can finish first.',
      '`B` cannot print before `C` returns to it.',
      'Every method resumes after its callee returns.',
    ],
    explain:
      'Calls stack up and unwind in reverse. The last frame pushed is the first popped — which is also exactly how an exception searches for a handler in Week 5.',
  },
  {
    id: 'w3-locals-gone',
    conceptId: 'call-stack',
    question: 'What becomes of a method\'s local variables after it returns?',
    options: [
      'They disappear with the frame straight away',
      'They wait for the garbage collector',
      'They are moved to the heap',
      'They keep their values for the next call',
    ],
    answer: 0,
    why: [
      '',
      'The collector manages the heap; stack space is reclaimed instantly.',
      'Nothing moves. Only objects they pointed to were ever on the heap.',
      'Each call gets fresh locals. A `static` field is what persists.',
    ],
    explain:
      'Popping a frame is a single pointer move. That\'s why stack memory is cheap and why nothing on it outlives its method.',
  },
  {
    id: 'w3-return-control',
    conceptId: 'call-stack',
    question: 'Once a called method returns, where does the program continue?',
    options: [
      'In the caller, right after the call',
      'At the top of the caller',
      'At the top of `Main`',
      'In the next method in the file',
    ],
    answer: 0,
    why: [
      '',
      'The caller resumes, it doesn\'t restart; its locals are as it left them.',
      'Only if `Main` was the caller.',
      'File order has no effect on execution.',
    ],
    explain:
      'The return address is stored in the frame, so the runtime knows exactly where to resume.',
  },
  {
    id: 'w3-recursion-frames',
    conceptId: 'call-stack',
    question: 'A method calls itself four times before stopping. How many frames exist at the deepest point?',
    options: [
      'Five — the original call plus four nested ones',
      'One — a method has a single frame however many times it is called',
      'Four',
      'None — recursion does not use the stack',
    ],
    answer: 0,
    why: [
      '',
      'Frames belong to *calls*, not to methods. That is the whole reason recursion works.',
      'Count the first call too.',
      'Recursion is the clearest demonstration that it does.',
    ],
    explain:
      'Each call gets its own locals in its own frame. Run out of room for frames and you get the familiar `StackOverflowException`.',
    stretch: true,
  },
  {
    id: 'w3-heap-not-cleared',
    conceptId: 'call-stack',
    question:
      'A method creates three objects and returns without returning any of them. What happens at the moment it returns?',
    options: [
      'The frame is popped; the objects stay on the heap until the collector reclaims them',
      'The three objects are destroyed immediately along with the frame',
      'The objects are moved onto the caller\'s frame',
      'The runtime raises an error about leaked memory',
    ],
    answer: 0,
    why: [
      '',
      'Nothing is destroyed at return. They become *unreachable*, which is a different thing from being freed.',
      'Objects never move onto the stack.',
      'Unreachable objects are routine, not an error.',
    ],
    explain:
      'Returning drops the last references, so the objects become collectable. Collection then happens whenever the GC decides — not at the closing brace.',
    stretch: true,
  },

  // ------------------------------------------------------ garbage collection
  {
    id: 'w3-gc-what-it-manages',
    conceptId: 'gc',
    question: 'Which area of memory needs the garbage collector?',
    options: [
      'The heap',
      'The stack',
      'Both',
      'Neither; it manages the CPU cache',
    ],
    answer: 0,
    why: [
      '',
      'Stack frames clean themselves up as methods return.',
      'Only the heap needs collecting, because heap lifetimes aren\'t tied to a method.',
      'Caches are hardware.',
    ],
    explain:
      'The stack manages itself because its lifetimes are nested. The heap\'s aren\'t, so it needs a collector.',
  },
  {
    id: 'w3-gc-when-collectable',
    conceptId: 'gc',
    question: 'When does an object become eligible for collection?',
    options: [
      'When nothing in the running program can reach it any more',
      'As soon as the method that created it returns',
      'As soon as you set one variable referring to it to `null`',
      'Exactly one second after its last use',
    ],
    answer: 0,
    why: [
      '',
      'Only if no reference escaped — the object may have been stored or returned.',
      'Only if that was the *last* reference. Another variable may still hold it.',
      'There is no timer.',
    ],
    explain:
      'Reachability, not scope and not a clock. If no chain of references from a live variable reaches the object, it is garbage.',
  },
  {
    id: 'w3-gc-nondeterministic',
    conceptId: 'gc',
    question: 'Why can you not predict exactly when an unreachable object\'s memory is reclaimed?',
    options: [
      'Collection is non-deterministic — it runs on the runtime\'s own thresholds',
      'The object is never actually reclaimed',
      'Reclaiming happens only when the program exits',
      'It depends on the order fields were declared in',
    ],
    answer: 0,
    why: [
      '',
      'It is reclaimed; you just do not control when.',
      'That would be no collector at all — a long-running server would exhaust memory.',
      'Declaration order has nothing to do with it.',
    ],
    explain:
      'The GC runs when allocation pressure warrants it. Correct code never depends on *when* — which is why `finally` and `IDisposable` exist for things that must be released promptly.',
  },
  {
    id: 'w3-gc-no-delete',
    conceptId: 'gc',
    question: 'Why does C# have no `delete` keyword when C++ does?',
    options: [
      'The collector frees unreachable heap objects for you, so freeing by hand is unnecessary and unsafe',
      'C# programs never allocate heap memory',
      'C# objects are all on the stack',
      'C# leaks memory by design',
    ],
    answer: 0,
    why: [
      '',
      'Every `new` allocates on the heap.',
      'Only value-type locals are.',
      'The collector exists precisely to prevent that.',
    ],
    explain:
      'Manual freeing invites the two classic bugs — freeing twice, and using memory after freeing it. Handing the job to the runtime removes both.',
  },
  {
    id: 'w3-gc-still-leak',
    conceptId: 'gc',
    question: 'Can a C# program still hold on to memory it no longer needs?',
    options: [
      'Yes — an object referenced by a long-lived list is reachable, so it is never collected',
      'No — the collector reclaims everything eventually',
      'No — C# checks whether objects are still useful',
      'Only if the program uses `unsafe` code',
    ],
    answer: 0,
    why: [
      '',
      'It reclaims everything *unreachable*. A forgotten reference keeps an object reachable forever.',
      'The runtime cannot know what "useful" means; it only knows what is reachable.',
      '`unsafe` is not required to forget a reference.',
    ],
    explain:
      'The collector answers "can this be reached?", not "does anyone still want this?". A cache nobody clears is the usual real-world version of this.',
    stretch: true,
  },

  // ------------------------------------------------- UML sequence diagrams
  {
    id: 'w3-seq-family',
    conceptId: 'uml-sequence',
    question: 'A sequence diagram belongs to which family of UML diagrams?',
    options: [
      'Behaviour diagrams — it shows what happens over time',
      'Structure diagrams — it shows how classes are laid out',
      'Deployment diagrams — it shows where code runs',
      'It is not a UML diagram',
    ],
    answer: 0,
    why: [
      '',
      'Class, component and deployment diagrams are the structure family.',
      'Deployment is its own structure diagram, about hardware and processes.',
      'It is one of the most used diagrams in UML.',
    ],
    explain:
      'The time axis is the tell. Anything with one is behaviour; anything without one is structure.',
  },
  {
    id: 'w3-seq-time-direction',
    conceptId: 'uml-sequence',
    question: 'In a sequence diagram, which way does time run?',
    options: [
      'Downwards — messages lower on the page happen later',
      'Left to right across the participants',
      'Right to left, following the return arrows',
      'Time is not represented at all',
    ],
    answer: 0,
    why: [
      '',
      'Horizontal position identifies *who*, not *when*.',
      'Returns point back to the caller, but they are still ordered top to bottom.',
      'Time is the diagram\'s entire vertical axis.',
    ],
    explain:
      'Participants across the top, time down the page. Reading one is simply reading the arrows top to bottom.',
  },
  {
    id: 'w3-seq-lifeline-vs-activation',
    conceptId: 'uml-sequence',
    question: 'What is the difference between a lifeline and an activation box?',
    options: [
      'The lifeline is the object\'s whole lifespan; the activation box is the stretch where it is executing',
      'The lifeline shows execution; the activation box shows the object\'s lifespan',
      'They are two names for the same dashed line',
      'The lifeline shows inheritance; the activation box shows composition',
    ],
    answer: 0,
    why: [
      '',
      'Exactly reversed — this is the pairing that most often gets mixed up.',
      'One is a dashed line, the other a narrow rectangle drawn on it.',
      'Neither has anything to do with class relationships.',
    ],
    explain:
      'Dashed vertical line = the object exists. Narrow rectangle on it = the object is busy doing something right now.',
  },
  {
    id: 'w3-seq-return-arrow',
    conceptId: 'uml-sequence',
    question: 'Which arrow shows a value coming **back** from a call?',
    options: [
      'Dashed line, open arrowhead',
      'Solid line, filled arrowhead',
      'Solid line, hollow triangle',
      'Dashed line, filled diamond',
    ],
    answer: 0,
    why: [
      '',
      'That is a call, where the caller waits.',
      'A triangle is inheritance on a class diagram.',
      'A diamond is aggregation or composition on a class diagram.',
    ],
    explain:
      'Solid with a filled head is a call. Dashed with an open head is a return. Diamonds and triangles belong on other diagrams.',
  },
  {
    id: 'w3-seq-x',
    conceptId: 'uml-sequence',
    question: 'What does a large **X** at the bottom of a lifeline mean?',
    options: [
      'The object is destroyed at that point',
      'The message failed',
      'An exception was thrown',
      'The diagram continues on another page',
    ],
    answer: 0,
    why: [
      '',
      'A failed message has no special standard notation here.',
      'Exceptions are usually shown as an ordinary message or a note.',
      'That would be a frame or a note, not an X.',
    ],
    explain:
      'The X marks the end of that object\'s existence — the counterpart to the lifeline\'s start.',
  },
  {
    id: 'w3-seq-read-scenario',
    conceptId: 'uml-sequence',
    code: `Player        Inventory        Item
  |               |               |
  |--Fetch(id)--->|               |
  |               |--AreYou(id)-->|
  |               |<---- true ----|
  |<--- item -----|               |`,
    question: 'Reading this fragment, which statement is true?',
    options: [
      '`Inventory` calls `AreYou` on `Item`, and `Item` returns `true`',
      '`Player` calls `AreYou` directly on `Item`',
      '`Item` calls `Fetch` on `Inventory`',
      'All three calls happen at the same time',
    ],
    answer: 0,
    why: [
      '',
      'The arrow for `AreYou` starts at `Inventory`, not at `Player`.',
      'The arrowhead on `Fetch` points at `Inventory`, so `Player` is the caller.',
      'Time runs downwards, so they are strictly ordered.',
    ],
    explain:
      'An arrow reads "from caller to receiver", and the dashed return reads back the other way. Follow the heads and the whole collaboration is legible.',
  },
  {
    id: 'w3-seq-what-it-cannot',
    conceptId: 'uml-sequence',
    question: 'What can a sequence diagram **not** tell you?',
    options: [
      'What fields each class declares and with what visibility',
      'Which object calls which',
      'The order the calls happen in',
      'Which object is executing at a given moment',
    ],
    answer: 0,
    why: [
      '',
      'That is what the arrows are.',
      'That is the vertical axis.',
      'That is what the activation boxes show.',
    ],
    explain:
      'Structure questions go to the class diagram, behaviour questions to the sequence diagram. Neither answers the other\'s questions, which is why the course teaches both.',
  },
  {
    id: 'w3-seq-participant-boxes',
    conceptId: 'uml-sequence',
    question: 'What do the boxes across the top of a sequence diagram represent?',
    options: [
      'The objects (or roles) taking part in this interaction',
      'The classes in the whole system',
      'The methods that will be called',
      'The steps of the algorithm, in order',
    ],
    answer: 0,
    why: [
      '',
      'Only the participants in *this* scenario appear, not every class you have.',
      'Methods are the arrows between the boxes.',
      'Steps run down the page, not across it.',
    ],
    explain:
      'A sequence diagram documents **one scenario**. That focus is what makes it readable where a diagram of the whole system would not be.',
  },
];

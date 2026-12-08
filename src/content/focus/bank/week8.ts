/**
 * Week 8 question bank — good OO design.
 *
 * The four design goals — lazy, antisocial, conformist, plus the smells — are
 * worth learning as that set of words, because questions ask for them by those
 * names.
 */

import type { FocusQuestion } from '../types';

export const WEEK8: FocusQuestion[] = [
  // ----------------------------------------------------------- lazy classes
  {
    id: 'w8-lazy-meaning',
    conceptId: 'lazy-class',
    question: 'In OO design, a class is called "lazy". What does that mean?',
    options: [
      'It does as little as it can and hands work to objects better placed to do it',
      'It waits until the program ends to do its work',
      'It isn\'t created until something needs it',
      'It leaves fields unset until first read',
    ],
    answer: 0,
    why: [
      '',
      'It\'s not about *when* work happens, but **whose** work it is.',
      'That\'s lazy instantiation, a different technique that shares the word.',
      'That\'s lazy initialisation, also different.',
    ],
    explain:
      'A lazy class passes a job to whichever object already has the data for it. It\'s the information expert idea seen from the other side: "why am I doing this?"',
  },
  {
    id: 'w8-lazy-delegate',
    conceptId: 'lazy-class',
    code: `public class Order
{
    private List<Item> _items;

    public double Total()
    {
        double sum = 0;
        foreach (Item i in _items)
            sum += i.UnitPrice * i.Quantity * (1 - i.DiscountRate);
        return sum;
    }
}`,
    question: 'What would a "lazier" `Order` do here?',
    options: [
      'Ask each `Item` for its own subtotal and add those up',
      'Make `_items` public so callers can total it themselves',
      'Cache the total so it is only calculated once',
      'Move `Total` into a static utility class',
    ],
    answer: 0,
    why: [
      '',
      'Exposing the field is the opposite of good design — it raises coupling and breaks encapsulation.',
      'Caching is a performance change. The question is about where the responsibility belongs.',
      'A static helper reaching into item internals keeps the same problem and adds a class.',
    ],
    explain:
      '`Order` is reaching into every `Item` for three fields to do arithmetic the `Item` could do itself. `sum += i.Subtotal()` delegates to the information expert and stops `Order` knowing how pricing works.',
    stretch: true,
  },
  {
    id: 'w8-lazy-vs-expert',
    conceptId: 'lazy-class',
    question: 'Laziness and the information expert principle relate how?',
    options: [
      'They are the same rule from two directions — delegate to whoever owns the data',
      'They conflict: one says do less, the other says take on more',
      'Laziness applies to classes, information expert applies only to interfaces',
      'They are unrelated; laziness is about performance',
    ],
    answer: 0,
    why: [
      '',
      'Information expert does not say "take on more" — it says take on what your *data* makes you the right owner of.',
      'Both are about classes and responsibilities.',
      'Laziness is a design principle, with no performance meaning here.',
    ],
    explain:
      'Information expert asks "who should own this?" and laziness asks "should this be mine?". Both land on the object that holds the data.',
  },

  // ----------------------------------------------------- antisocial classes
  {
    id: 'w8-antisocial',
    conceptId: 'antisocial-class',
    question: 'Why make a class "antisocial"?',
    options: [
      'To keep its interactions with other objects few and well defined, so dependencies stay low',
      'To create as few objects as possible',
      'So objects can freely edit each other\'s private data',
      'To add more dependencies',
    ],
    answer: 0,
    why: [
      '',
      'Object count is unrelated.',
      'The opposite: reaching into another object\'s internals is what it forbids.',
      'The opposite of the goal.',
    ],
    explain:
      'An antisocial class talks to as few others as it needs to, in narrow ways. Fewer dependencies means a change here is less likely to break something elsewhere.',
  },
  {
    id: 'w8-antisocial-blackjack',
    conceptId: 'antisocial-class',
    question:
      'In the blackjack example, why should a random `Player` object not be able to ask the `Deck` for the card at an arbitrary index?',
    options: [
      'It exposes information the player has no business knowing, and couples the player to how the deck stores cards',
      'Indexing a list is too slow to do during a game',
      'The index might be out of range',
      'Only one object at a time may read from a collection',
    ],
    answer: 0,
    why: [
      '',
      'Performance is not the concern; this is about what should be reachable at all.',
      'A real risk, but a separate one — a bounds check would not make the design acceptable.',
      'No such rule exists.',
    ],
    explain:
      'Two problems at once: a player who can read any card can cheat, and code depending on the deck being index-addressable breaks the moment the deck stores cards differently. Antisociality is information hiding applied between objects.',
  },
  {
    id: 'w8-antisocial-coupling',
    conceptId: 'antisocial-class',
    question: 'Keeping classes antisocial mainly improves which quality?',
    options: [
      'Low coupling',
      'High cohesion',
      'Polymorphism',
      'Hierarchy depth',
    ],
    answer: 0,
    why: [
      '',
      'Cohesion is about what\'s inside one class. Antisociality is about traffic *between* classes.',
      'Polymorphism is about behaviour varying by type.',
      'Unrelated to hierarchy depth.',
    ],
    explain:
      'Fewer and narrower conversations between objects is what lower coupling means.',
  },

  // ------------------------------------------------------------ conformity
  {
    id: 'w8-poor-conformity',
    conceptId: 'conformity',
    question: 'Which design breaks conformity?',
    options: [
      'A `Penguin` that inherits `Fly()` from `Bird` and throws when it\'s called',
      'A `Dog` that inherits from `Animal` and overrides `Speak`',
      'A class that implements two interfaces',
      'An abstract class with no abstract members',
    ],
    answer: 0,
    why: [
      '',
      'Normal inheritance: a dog is an animal and speaking varies by animal.',
      'Legal and common.',
      'Unusual, but it breaks no promise.',
    ],
    explain:
      '`Bird` promises `Fly()` works. A `Penguin` can\'t keep that promise, so code holding a `Bird` can fail without doing anything wrong. That\'s a Liskov Substitution violation.',
  },
  {
    id: 'w8-liskov',
    conceptId: 'conformity',
    question: 'What does the Liskov Substitution Principle ask of a subclass?',
    options: [
      'It can stand in for its base class anywhere without breaking correct behaviour',
      'It overrides every base method',
      'Its base class is abstract',
      'It adds no new members',
    ],
    answer: 0,
    why: [
      '',
      'Overriding everything isn\'t required; inheriting unchanged is normal.',
      'Many sound hierarchies have concrete base classes.',
      'Adding members is what subclasses are for.',
    ],
    explain:
      'The test is about behaviour: swap the subclass in and check that code written for the base class still works. If it can be surprised, conformity is broken.',
  },
  {
    id: 'w8-conformity-contract',
    conceptId: 'conformity',
    code: `public class Bird
{
    public virtual void Fly() { /* ... */ }
}

public class Penguin : Bird
{
    public override void Fly()
    {
        throw new NotSupportedException("Penguins cannot fly");
    }
}`,
    question: 'What is the conformity problem here?',
    options: [
      '`Penguin` breaks the contract — code treating it as a `Bird` and calling `Fly` now crashes',
      'Nothing — throwing is a valid way to override a method',
      '`Fly` should not have been `virtual`',
      '`Penguin` should not inherit from `Bird`, because it has fewer fields',
    ],
    answer: 0,
    why: [
      '',
      'It compiles, which is the trap. Conformity is about behaviour, not whether the compiler objects.',
      '`virtual` is right for behaviour that varies by type; the problem is a subclass that cannot provide any version of it.',
      'Field count is irrelevant. A penguin genuinely is a bird — the error is putting `Fly` on `Bird`.',
    ],
    explain:
      'Same shape as Square/Rectangle: the base class promised something this subclass cannot deliver. The fix is in the hierarchy, not the override — `Fly` belongs on a narrower type like `IFlyingBird`.',
    stretch: true,
  },

  // ------------------------------------------------------------------- MVC
  {
    id: 'w8-mvc-advantage',
    conceptId: 'mvc',
    question: 'What\'s a benefit of Model-View-Controller?',
    options: [
      'Changing one part has little effect on the others',
      'Data, display and logic all go in one class',
      'It removes the need for a UI',
      'It speeds the program up',
    ],
    answer: 0,
    why: [
      '',
      'The opposite: separating those three is the whole pattern.',
      'The View *is* the UI; MVC organises it.',
      'It\'s about organisation, not speed.',
    ],
    explain:
      'The Model holds the data, the View presents it, and the Controller connects them. Because each has its own job, you can change how data looks without touching how it\'s stored.',
  },
  {
    id: 'w8-mvc-parts',
    conceptId: 'mvc',
    question: 'In MVC, which component validates user input?',
    options: [
      'The Controller',
      'The Model, since it owns the data being validated',
      'The View, since that is where input arrives',
      'Whichever is convenient — MVC does not assign this',
    ],
    answer: 0,
    why: [
      '',
      'Letting the data/model class handle raw user input is bad practice.',
      'The View collects input and displays results; deciding whether input is acceptable is logic.',
      'MVC assigns it quite clearly, which is why the GRASP Controller principle is named after it.',
    ],
    explain:
      'The Controller is the layer that interacts with the user and validates what arrives. This is GRASP’s Controller principle a week early, and the two questions are answered the same way.',
  },
  {
    id: 'w8-mvc-which-part',
    conceptId: 'mvc',
    question: 'In MVC, which part owns the data and business rules and contains no UI code?',
    options: [
      'The Model',
      'The View',
      'The Controller',
      'None of them',
    ],
    answer: 0,
    why: [
      '',
      'The View is presentation only.',
      'The Controller connects; it doesn\'t own the data.',
      'Data is exactly what the Model is.',
    ],
    explain:
      'The Model is what the application knows. A good sign the split is right: the Model compiles with no reference to any UI type.',
  },

  // --------------------------------------------------------- design smells
  {
    id: 'w8-deep-hierarchy',
    conceptId: 'design-smells',
    question: 'What\'s the problem with very deep inheritance chains?',
    options: [
      'A change near the top ripples down through every level, making maintenance hard',
      'C# stops at three levels',
      'They always run slower',
      'They stop you using interfaces',
    ],
    answer: 0,
    why: [
      '',
      'C# has no depth limit; the restriction is on *multiple* inheritance.',
      'Speed isn\'t the issue.',
      'Interfaces work at any depth.',
    ],
    explain:
      'Every level is another place behaviour can be changed, so tracing the effect of a change gets harder. Flatter hierarchies, or composition, are easier to reason about.',
  },
  {
    id: 'w8-poly-over-ifelse',
    conceptId: 'design-smells',
    question: 'A method has a long `switch` on an object\'s type. Which principle replaces it?',
    options: [
      'Polymorphism',
      'Encapsulation',
      'Abstraction',
      'Composition',
    ],
    answer: 0,
    why: [
      '',
      'Encapsulation hides data; it doesn\'t remove type checks.',
      'Abstraction is about what to model, not how calls are dispatched.',
      'Composition is an alternative to inheritance, not a fix for type switches.',
    ],
    explain:
      'Each subclass provides its own version of a shared method and the runtime picks by actual type. Adding a new type means adding a class, not editing the switch.',
  },
  {
    id: 'w8-smell-switch',
    conceptId: 'design-smells',
    code: `public double Area(Shape s)
{
    if (s.Kind == "circle")    return 3.14159 * s.R * s.R;
    else if (s.Kind == "rect") return s.W * s.H;
    else if (s.Kind == "tri")  return 0.5 * s.W * s.H;
    return 0;
}`,
    question: 'What is the smell, and what fixes it?',
    options: [
      'Branching on a type tag — give `Shape` an abstract `Area()` and let each subclass override it',
      'The magic number 3.14159 — replace it with `Math.PI`',
      'The method returns 0 instead of throwing on an unknown kind',
      'Nothing is wrong; a switch on type is the normal OO approach',
    ],
    answer: 0,
    why: [
      '',
      'Worth doing, but cosmetic next to the structural problem, and it leaves the chain intact.',
      'Also a real flaw, and also not the smell being asked about — the right design has no unknown kind to reach.',
      'This is precisely the pattern to replace.',
    ],
    explain:
      'A string type tag plus a branch per type is polymorphism done by hand. Adding a shape means editing this method; with overriding, it means adding a class and leaving every existing one alone — the open/closed principle.',
    stretch: true,
  },

  // ----------------------------------------------------------- class size
  {
    id: 'w8-class-size',
    conceptId: 'class-size',
    question: 'Complete it: a class that\'s too ___ is tied to one problem and can\'t be reused; a class that\'s too ___ is so general it doesn\'t reduce complexity.',
    options: [
      'small, large',
      'large, small',
      'abstract, concrete',
      'private, public',
    ],
    answer: 0,
    why: [
      '',
      'Reversed. The narrowly tailored class is the one you can\'t reuse.',
      'Abstractness is a different matter.',
      'Access modifiers have nothing to do with size.',
    ],
    explain:
      'Both extremes fail. Too small is over-fitted to one situation; too large tries to cover everything and encapsulates nothing.',
  },
  {
    id: 'w8-god-class',
    conceptId: 'class-size',
    question: 'What is a "God class"?',
    options: [
      'One class that has absorbed many unrelated responsibilities, with low cohesion',
      'A base class every other class inherits from',
      'A static class holding constants shared across the program',
      'A class that may only be instantiated once',
    ],
    answer: 0,
    why: [
      '',
      'A common root class may be unwise, but it is a different problem — this one is about responsibilities, not ancestry.',
      'A constants holder is small and focused. Not this.',
      'That is a Singleton, which is a deliberate pattern rather than a smell.',
    ],
    explain:
      'The failure mode at the large end of class size, and what low cohesion looks like when it has been left alone too long: one class that knows about everything, which nothing can change safely.',
  },
  {
    id: 'w8-class-size-judgement',
    conceptId: 'class-size',
    question: 'What is the practical test for whether a class has grown too large?',
    options: [
      'Whether its responsibilities are still all about one topic',
      'Whether it exceeds 200 lines',
      'Whether it has more than ten methods',
      'Whether it has more fields than any other class',
    ],
    answer: 0,
    why: [
      '',
      'Line counts are a rough signal at best, and nothing in the course sets a threshold.',
      'A cohesive class may well need more than ten methods.',
      'Field count relative to other classes means nothing on its own.',
    ],
    explain:
      'Cohesion is the test, not size. Ask whether the class can still say "I know everything about one specific topic" — if describing it needs an "and", that is the split.',
  },

  // ------------------------------------------------------------- composite
  {
    id: 'w8-composite-bag',
    conceptId: 'composite-idea',
    question: 'In Text Adventure, what makes `Bag` a composite?',
    options: [
      'A `Bag` is an `Item` that also holds an inventory of `Item`s, so bags can nest inside bags',
      'A `Bag` holds several different types at once',
      'A `Bag` is built from several smaller classes',
      'A `Bag` can be converted into an `Item` when needed',
    ],
    answer: 0,
    why: [
      '',
      'Holding a mixture of types is just a collection, not a composite.',
      '"Composed of parts" in the ordinary sense is not the same as the composite shape.',
      'No conversion happens. A `Bag` **is** an `Item`, permanently, by inheritance.',
    ],
    explain:
      'The defining trick: the container is itself one of the things it contains. That is what lets a bag go inside a bag, and what lets code that handles an item handle a whole tree of them without knowing.',
  },
  {
    id: 'w8-composite-uniform',
    conceptId: 'composite-idea',
    question: 'What does the composite shape buy a client that uses it?',
    options: [
      'It can treat one object and a whole tree of objects identically',
      'It makes objects use less memory',
      'It removes the need for inheritance',
      'It guarantees the tree stays only one level deep',
    ],
    answer: 0,
    why: [
      '',
      'Nothing to do with memory.',
      'The composite is usually *built* with inheritance or an interface — the shared component type is what makes it work.',
      'The opposite: arbitrary depth is the point.',
    ],
    explain:
      '`Locate("sword")` is written once and works whether the thing holding the sword is a player, a bag, or a bag inside a bag. The client never asks how deep the tree goes.',
  },
  {
    id: 'w8-composite-recursive',
    conceptId: 'composite-idea',
    code: `public GameObject Locate(string id)
{
    if (AreYou(id)) return this;

    foreach (Item i in _items)
        if (i.AreYou(id)) return i;

    return null;
}`,
    question: 'Why does this `Bag.Locate` fail to find an item inside a nested bag?',
    options: [
      'It only asks each item whether it *is* the target, never asking a contained bag to search inside itself',
      '`AreYou` does not work on nested objects',
      '`_items` cannot hold a `Bag`',
      'It returns `null` too early, before the loop finishes',
    ],
    answer: 0,
    why: [
      '',
      '`AreYou` works fine; it is simply being asked the wrong question of a bag.',
      'It can, because `Bag` is an `Item` — that is exactly what makes the composite work and the bug possible.',
      'The `return null` is after the loop. The loop completes normally.',
    ],
    explain:
      'The search is one level deep. A bag in the list is asked "are you the sword?" and says no, when it should be asked `Locate(id)` so it can search its own contents. The fix is recursion — the deliberately failing test from Week 8.',
    stretch: true,
  },
];

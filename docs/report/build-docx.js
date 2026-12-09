/*
 * Builds the submission Word document from the report sections.
 *
 * The prose here is kept identical to the Markdown files in this folder; this
 * script adds only what Word has to supply: a cover page, a table of contents,
 * a table of figures, numbered headings, the fourteen captioned figures and a
 * single font throughout. Everything that decides how a page looks lives in
 * docx-common.js, which the Uzbek translation is built from as well.
 *
 * Usage, from the repository root:
 *   NODE_PATH=<folder holding node_modules> node docs/report/build-docx.js
 *
 * The word count printed on the cover page is passed in as the first argument
 * so that it always comes from wordcount.sh rather than from this file.
 */

const common = require('./docx-common');
const {
  p, h1, h2, cell, table, coverLine, write,
  Paragraph, TextRun, PageBreak, Table, TableRow, WidthType,
} = common;

const WORDS = process.argv[2] || 'see wordcount.sh';

// Captions in this document are numbered as "Figure n".
const figure = (file, width, height, caption) =>
  common.figure('Figure', file, width, height, caption);

const cover = [
  new Paragraph({ text: '', spacing: { after: 900 } }),
  coverLine('A Single-Player Battleship Game in Java', { bold: true, size: 36 }),
  coverLine('Design, Implementation and Testing', { bold: true, size: 36 }),
  new Paragraph({ text: '', spacing: { after: 1200 } }),

  coverLine('Mavlonbek Sultonbekov', { bold: true, size: 26 }),
  new Paragraph({ text: '', spacing: { after: 120 } }),
  coverLine('SID: 2413667', { bold: true, size: 24 }),
  new Paragraph({ text: '', spacing: { after: 240 } }),
  coverLine('Course: BEng Computer Science', { size: 24, smallCaps: true }),
  new Paragraph({ text: '', spacing: { after: 240 } }),
  coverLine('Module Leader:', { bold: true, size: 24 }),
  new Paragraph({ text: '', spacing: { after: 1200 } }),

  coverLine('A report submitted in fulfilment of the requirements', { size: 22, smallCaps: true }),
  coverLine('for the module MOD004883 Advanced Object-Oriented Programming', { size: 22, smallCaps: true }),
  coverLine('Element 010, Component 2', { size: 22, smallCaps: true }),
  new Paragraph({ text: '', spacing: { after: 450 } }),

  coverLine('School of Computing and Information Science', { size: 22, smallCaps: true }),
  coverLine('Anglia Ruskin University', { size: 22, smallCaps: true }),
  coverLine('11/12/2026', { size: 22 }),
  new Paragraph({ text: '', spacing: { after: 450 } }),

  coverLine('Word count, sections 1 to 8: ' + WORDS, { size: 20 }),
  coverLine('(excluding figure captions, references and appendices)', { size: 18, italics: true }),
  new Paragraph({ children: [new PageBreak()] }),
];

const frontMatter = common.frontMatter('Table of Contents', 'Table of Figures', 'Figure');

/* ---------- the report --------------------------------------------------- */

const body = [];

body.push(h1('1. Introduction'));
body.push(p('This report describes the planning, design, implementation and testing of a single-player Battleship game written in Java for module MOD004883. The player fires at a grid hiding a computer-placed fleet of six ships. The standard board is ten squares by ten and the game ends when every ship is sunk; a difficulty setting varies the grid and limits the shots, so a game can also be lost.'));
body.push(p('The report follows the order the work was carried out in: requirements, the plan written before any code existed, the design decisions, the testing, and an evaluation.'));

body.push(h1('2. Requirements and Planning'));
body.push(h2('2.1 Requirements taken from the brief'));
body.push(p('The brief fixes the rules, treated here as non-negotiable: a ten by ten grid hiding one Battleship of four squares, two Cruisers of three and three Destroyers of two, no two overlapping and no two touching; blue for a miss and red for a hit; and an end once every ship is sunk.'));
body.push(p('The brief also lists extensions that lift a submission above a basic game of fixed positions and typed coordinates. Random placement and a mouse-controlled interface were chosen at this stage; difficulty levels and two-player play were deferred, because a smaller application that works completely was judged more valuable than a larger unfinished one. Difficulty was in fact added later, as section 4.4 records.'));
body.push(p('Two points required a decision. The brief says ships must not touch but not whether meeting at a corner counts; this project treats diagonal contact as touching. The Week 3 lecture illustrates the same game with a differently named fleet; the brief is authoritative, so its composition was followed.'));

body.push(h2('2.2 How the work was planned'));
body.push(p('As the work of one person, development followed a waterfall sequence rather than an iterative team process, as the Week 5 lecture advises. A planning document was produced before any application code existed, recording the requirements, separating what the brief demands from what this project added, and setting out an initial architecture. It has been preserved unchanged, so section 4.4 can show the differences between plan and outcome honestly.'));

body.push(h2('2.3 Initial use case model'));
body.push(p('The only actor is the human player, who starts a game, selects a target, sees hit or miss feedback, sees victory and restarts. Random placement is included by starting and by restarting rather than done by the player, which is why it is drawn inside the system.'));
body.push(...figure('docs/diagrams/figure-B-use-case-model.png', 340, 416, 'Initial use case model. The player is the only actor; random placement is included by starting and restarting a game.'));

body.push(h2('2.4 Initial sequence model'));
body.push(p('The diagram follows one shot: the player clicks a square, the window asks the controller to shoot, and the controller either refuses because the game is over or passes the coordinate to the board, which answers with one of four outcomes. Both alternatives are shown because the duplicate-shot rule and the end of the game are where most of the controller lives.'));
body.push(...figure('docs/diagrams/figure-C-sequence-model.png', 330, 494, 'Initial sequence model for a single shot, including the duplicate-shot and game-over alternatives.'));

body.push(h2('2.5 Initial class model'));
body.push(p('This is the model as planned, not the finished code: `Board` composes six ships, a ship is made of coordinates, a placer fills a board and a controller drives both.'));
body.push(...figure('docs/diagrams/figure-A-initial-class-model.png', 560, 336, 'Initial class model, as planned before any code was written.'));

body.push(h1('3. Design Decisions and Justification'));
body.push(p('The application is divided into four layers: a model holding the state and the rules, a service generating a fleet, a controller running the lifecycle of a game, and an interface drawing it. This follows the Model-View-Controller pattern from the Week 6 lecture, chosen so the rules can be tested without opening a window.'));
body.push(p('The three kinds of ship are not subclasses: the brief distinguishes them only by length, and a subclass adding no behaviour its parent lacks adds complexity without meaning, so one `Ship` class holds a `ShipType` enum. Only `Board` decides whether a placement is legal, the generator never judging the positions it chooses, so the rule about ships not touching appears in exactly one method. That is the DRY principle from the Week 7 lecture.'));
body.push(p('`Board` never hands out its ships and the controller offers no route to it, so the interface receives only the board size, the outcome of every square fired at, the counts and whether the game is over: enough to draw the grid, not enough to expose where the ships are. `Board` reduces each ship to a `ShipStatus`, so the enemy fleet is listed without its positions leaving the model.'));
body.push(p('The difficulty setting changes the grid size and the number of shots and nothing else, since the brief fixes the fleet. Both belong in the model, as a `Difficulty` enum, but the shot limit is enforced by the controller, because the shots allowed are a fact about one session while the board knows only squares and ships. The cross-platform look and feel is requested at start-up, because some native ones ignore a button background colour while the brief requires blue and red squares.'));

body.push(h1('4. Implementation'));
body.push(h2('4.1 How the application is built'));
body.push(p('Fourteen classes, 1,866 lines of Java, sit in the four layers described in section 3. `Coordinate` is an immutable square location overriding `equals` and `hashCode`, without which a repeated shot would not be recognised. The `Ship` constructor rejects anything that is not a straight unbroken line of the right length. `Board` owns the ships and the shot history and is the sole authority on placement, rejecting any square out of bounds or within one row and one column of an existing ship: that is how the diagonal rule is enforced.'));
body.push(p('`RandomShipPlacer` builds a fleet longest ship first, since placing the four-square Battleship on an empty board wastes far fewer attempts. It allows a ship two hundred attempts and the whole fleet a hundred restarts, and raises an exception when those run out rather than looping. `GameController` passes shots to the board, counts shots and hits, and decides whether a game has been won, lost on the shot limit, or neither. In the interface, `CellStyle` returns the colour and mark for one square and touches no component, so the required colours can be checked with no display, while `BoardPanel` draws the labelled grid and reports a click through a listener interface of its own.'));
body.push(h2('4.2 Object-oriented concepts'));
body.push(p('The brief lists fourteen concepts and expects most of them. Thirteen are demonstrated; the table below names where each appears, and the one that is absent is explained in section 7.4.'));
body.push(table([1800, 7000], [
  ['Concept', 'Where it appears in this project'],
  ['Encapsulation', 'Every field private; collections copied in and returned unmodifiable; ships never exposed, even when the fleet is listed'],
  ['Abstraction', '`ShipType`, `ShotResult` and `Difficulty` name what the program needs without revealing storage'],
  ['Inheritance', '`GameWindow` extends `JFrame`'],
  ['Polymorphism', 'Swing handles listeners and components through their declared types'],
  ['Interfaces', '`BoardPanel` declares its own `ShotListener`, so the grid reports a click without knowing what one means'],
  ['State', 'A ship’s hits, and the board’s shot history'],
  ['Constructors', 'Used to guarantee validity: an invalid `Ship` cannot be created'],
  ['Overloading', 'Two `Board` constructors, two `createBoard` methods and two `newGame` methods'],
  ['Overriding', '`equals`, `hashCode` and `toString` on `Coordinate`; `toString` on `Difficulty` so a combo box needs no renderer'],
  ['Accessor methods', 'Nearly all of `GameController` reads the game rather than changes it, so the interface can draw a game without being handed one; the matching mutators are absent on purpose'],
  ['Design pattern', 'Observer: `BoardPanel` announces a click through `ShotListener` and never learns who is listening or what it means'],
  ['Architectural pattern', 'Model-View-Controller across the four packages'],
  ['Collections', 'A list for positions (order matters), a set for hits (a square is struck once), a map for history (the duplicate rule is key presence)'],
  ['Exceptions', 'Invalid arguments, a shot at a finished game and an exhausted generator are all refused'],
]));
body.push(new Paragraph({ text: '', spacing: { after: 160 } }));
body.push(h2('4.3 Final class model'));
body.push(...figure('docs/diagrams/figure-D-final-class-model.png', 540, 506, 'Class model of the final code. Compare with Figure 3: eight classes were added, and every dependency still points inwards.'));
body.push(p('The finished model has fourteen classes where the plan had six. Every dependency still runs inwards, and nothing in the model knows about Swing.'));
body.push(h2('4.4 Differences from the initial plan'));
body.push(p('Five changes were made. Ship types became one class composed with an enum rather than subclasses. JUnit gave way to plain Java harnesses, at the cost given in section 7.3. The game-over guard went to the controller, once the difference between a session fact and a grid rule became clear. The interface, planned as one class, became four. The fifth is the change the plan argued against: difficulty levels, deferred in section 2.1, were added once the rest was finished, because `Board` already took its size as a constructor argument that was already tested.'));

body.push(h1('5. Annotated Screenshots'));
body.push(p('The figures below were captured from the running application by driving it through its own buttons. The fleet generator is given a random source seeded with 2026, so the same images can be produced again; the application itself seeds from the clock.'));
body.push(...figure('docs/screenshots/01-new-game.png', 300, 270, 'A new game. All hundred squares unexplored, the fleet listed beside the grid and the counters at nought, seventy shots and sixteen ship squares. Nothing distinguishes a square holding a ship from water.'));
body.push(...figure('docs/screenshots/02-in-progress.png', 300, 270, 'A game in progress. Misses are blue and carry a small dot, hits are red and carry a cross. A square already fired at is disabled, so a second click does nothing. One Destroyer has already gone down and is crossed off in the list.'));
body.push(...figure('docs/screenshots/03-ship-sunk.png', 300, 270, 'Half the fleet sunk. Twenty shots in, three ships are crossed off. The square that completes a sinking turns a darker red and carries a filled square instead of a cross; the earlier hits on that ship stay the lighter red, because each square records the outcome of the shot that struck it.'));
body.push(...figure('docs/screenshots/04-victory-board.png', 300, 270, 'Victory. The fleet is destroyed in fifty-six of the seventy shots. All sixteen ship squares are now red and can be counted on screen: one line of four, two of three and three of two, none touching at an edge or a corner. The grey squares are the ones never fired at.'));
body.push(...figure('docs/screenshots/05-victory-message.png', 240, 94, 'The victory message. A dialog reports the end of the game and the number of shots.'));
body.push(...figure('docs/screenshots/06-after-restart.png', 300, 270, 'After New Game. The board and both counters are cleared. The image is indistinguishable from Figure 5, which is the point: nothing of the finished game remains and the new fleet is hidden again.'));
body.push(...figure('docs/screenshots/07-second-victory-board.png', 300, 270, 'The second game, won. Because a cleared board looks exactly like one that has never been played, the second game was played out as well. Its fleet lies in different squares and took fifty-nine shots, which is what shows that the ships really were placed again rather than reused.'));
body.push(...figure('docs/screenshots/08-easy-board.png', 300, 274, 'The Easy setting. Choosing a different setting rebuilds the grid. The board is twelve by twelve, the labels run to L and to 12, and a hundred and forty-four shots are allowed: one per square, so this setting cannot be lost.'));
body.push(...figure('docs/screenshots/09-hard-out-of-shots.png', 290, 257, 'Losing on Hard. The board is eight by eight and only forty shots are allowed. Here they were fired in order rather than hunted, and they ran out with three ships still afloat and the bottom three rows never touched.'));
body.push(...figure('docs/screenshots/10-out-of-shots-message.png', 290, 90, 'The out-of-shots message. The dialog names the limit that was reached and how much of the fleet survived.'));

body.push(h1('6. Testing'));
body.push(h2('6.1 Unit testing'));
body.push(p('Testing ran alongside development: each class was checked before the next was written, and each check was watched failing first, because a check that has never failed may test the wrong thing. The checks are plain Java classes rather than JUnit tests. They were run on OpenJDK 23.0.2 under macOS, where `javac -Xlint:all` and `javadoc` both report nothing.'));
body.push(p('Three hundred and sixteen checks pass, covering valid and invalid construction, the four boundaries, overlap, contact in all eight directions, hits, misses, repeated shots, sinking, victory, defeat and restart. The mark colour is measured against each cell colour and must clear the three-to-one contrast ratio the Web Content Accessibility Guidelines ask of large text: white reaches 3.68 on a miss, 4.23 on a hit and 9.01 on a sunk square. The grey a disabled button would otherwise use reaches only 1.29, 1.48 and 3.16, which is why the colour is set explicitly.'));
body.push(p('The generator posed a problem. `Board` hides where the ships are, correctly for a game, but that left no simple way to check a generated fleet. Rather than weaken the class with an accessor only tests would use, the checks fire at every square and rebuild the ships as groups of touching hits; six groups of sizes four, three, three, two, two and two prove composition, absence of overlap and the separation rule at once.'));
body.push(p('Whether a game can really be lost cannot be settled by one example, so the controller is played out on Hard against ten seeds. Writing checks first also found a defect: a board too small for the Battleship reached `Random.nextInt` with a non-positive bound and threw from inside the Java library; the generator now refuses a ship longer than the board.'));
body.push(h2('6.2 Functional testing'));
body.push(p('Unit checks cannot show that the interface behaves correctly, so the finished game was played by hand. The fifteen cases below were each carried out at the keyboard against the running application, and the result was read off the screen rather than out of the code. Five of them cover the difficulty setting, including the one where the interface has to protect the player from itself, by asking before a change of setting throws away a game in progress.'));
body.push(table([700, 2600, 3100, 2400], [
  ['#', 'Action', 'Expected', 'Observed'],
  ['F1', 'Start the application', '100 unexplored squares, no shots, six ships', 'Pass, Figure 5'],
  ['F2', 'Click an empty square', 'Blue; shots +1, hits unchanged', 'Pass, Figure 6'],
  ['F3', 'Click a ship square', 'Red; shots +1, hits +1', 'Pass, Figure 6'],
  ['F4', 'Click a square already fired at', 'Nothing changes', 'Pass; square disabled'],
  ['F5', 'Hit the last square of a ship', 'Dark red, the ship crossed off', 'Pass, Figures 6 and 7'],
  ['F6', 'Sink the whole fleet', 'Victory dialog and total shots', 'Pass, Figures 8 and 9'],
  ['F7', 'Click after victory', 'Nothing happens', 'Pass; grid disabled'],
  ['F8', 'Press New Game', 'Board and counters cleared, new fleet', 'Pass, Figure 10'],
  ['F9', 'Count the revealed fleet', 'One 4, two 3s, three 2s, none touching', 'Pass, Figure 8'],
  ['F10', 'Win a second game', 'A different fleet in different squares', 'Pass, Figure 11'],
  ['F11', 'Choose Easy', 'Grid rebuilt 12 by 12, 144 shots', 'Pass, Figure 12'],
  ['F12', 'Choose Hard', 'Grid rebuilt 8 by 8, 40 shots', 'Pass; 64 squares, 0 / 40'],
  ['F13', 'Use every shot on Hard', 'Out-of-shots dialog, grid disabled', 'Pass, Figures 13 and 14'],
  ['F14', 'Change the setting mid-game', 'Asks first; declining changes nothing', 'Pass; still Hard at 2 / 40'],
  ['F15', 'Press Rules', 'Explains fleet, colours and shot limit', 'Pass'],
]));
body.push(new Paragraph({ text: '', spacing: { after: 160 } }));
body.push(p('F10 exists because Figure 10 is indistinguishable from Figure 5: only playing a second game out makes the new positions visible.'));
body.push(p('Two defects were found this way, both invisible to every automated check. The first interface drew a typographic symbol on each fired-at square and every one appeared as an empty box, because the look and feel font had no glyph for them. Switching to plain ASCII revealed a second fault: the marks showed as three dots, because a Swing button wide default margin left too little room for one character. The symbols were later restored, the grid now asking the font first.'));

body.push(h1('7. Critical Evaluation'));
body.push(h2('7.1 Does the application meet the requirements?'));
body.push(p('Every requirement from the brief is met, and three of the extensions it lists work: random placement, a mouse-controlled interface and difficulty levels. The strongest evidence for the placement rules is Figure 8: when the fleet is destroyed its sixteen squares can be counted on screen, confirming by eye what is otherwise visible only to automated checks. Figures 11, 13 and 14 cover random placement and a game lost on the shot limit.'));
body.push(p('One requirement was interpreted rather than simply met: the brief does not say whether ships meeting at a corner are touching. Treating diagonal contact as touching is the stricter reading, so every layout produced would also be legal under the looser one.'));
body.push(h2('7.2 Was a plan made, and was it followed?'));
body.push(p('A planning document was written before any code existed and preserved unchanged, and the order of work followed it: `Ship` on 14 November, `Board` on the 15th, the generator, the controller and the interface on the 18th, and the difficulty setting on the 19th. A development log records what was done at each stage, including what went wrong. Five differences from the plan are recorded in section 4.4 with their reasons.'));
body.push(h2('7.3 Limitations'));
body.push(p('The checks are plain Java classes rather than JUnit tests: no dependencies, but not a recognised framework, and they stop at the first failure. The window has no automated coverage, resting instead on fifteen functional cases and on holding no rule of its own; the two rendering faults in section 6.2 show the risk in that.'));
body.push(p('`Board` does not enforce the fleet composition, accepting any ships that fit the placement rules, so a future caller could build a wrong fleet unchallenged. Nothing is saved, so closing the window loses the game, and two-player play was not attempted. When a ship sinks, only the square that finished it turns the darker red.'));
body.push(h2('7.4 Object-oriented concepts'));
body.push(p('Thirteen of the fourteen concepts the brief lists are demonstrated and set out in section 4.2. One is absent by decision: no abstract class, because nowhere in this design do two implementations share partial behaviour, and an abstract class with nothing to share would be an empty gesture. Two of the thirteen are present only in part. The observer pattern is real but small, one panel and one listener rather than a published subscription; and of the accessor and mutator pair the brief names together, the accessors are everywhere while the mutators are almost absent, because a coordinate and a ship’s positions cannot be changed once made.'));
body.push(h2('7.5 What could be improved'));
body.push(p('Converting the checks to JUnit would come first, as the gap most likely to cost marks. Re-marking every square of a sunk ship would follow, then saving a game in progress, then two-player play.'));

body.push(h1('8. Conclusion'));
body.push(p('This project produced a working single-player Battleship game that meets every requirement in the brief, together with three of the extensions it lists. Separating the rules from the interface allowed the game to be tested thoroughly before anything was drawn, and made the last of those extensions cheap to add after the rest was finished. Writing checks before code found two defects that would otherwise have reached the finished application.'));

body.push(h1('9. References'));
const references = [
  'Anglia Ruskin University (2026) *MOD004883 Advanced Object-Oriented Programming, Element 010: assessment task detail and instructions*. Chelmsford: Anglia Ruskin University, unpublished.',
  'Anglia Ruskin University (2026) *MOD004883 Advanced Object-Oriented Programming, Element 010: assessment marking criteria and scheme*. Chelmsford: Anglia Ruskin University, unpublished.',
  'Anglia Ruskin University (2026) *Week 3: core object-oriented principles* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.',
  'Anglia Ruskin University (2026) *Week 4: interfaces and abstract classes* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.',
  'Anglia Ruskin University (2026) *Week 5: documentation* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.',
  'Anglia Ruskin University (2026) *Week 6: testing* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.',
  'Anglia Ruskin University (2026) *Week 7: DRY, SOLID and collections* [lecture slides]. MOD004883 Advanced Object-Oriented Programming. Chelmsford: Anglia Ruskin University, unpublished.',
  'Oracle (2024) *Java Platform, Standard Edition and Java Development Kit version 23 API specification*. Available at: https://docs.oracle.com/en/java/javase/23/docs/api/ (Accessed: 18 November 2026).',
];
for (const r of references) {
  // Markdown italics are written as *...* in the list above; render them italic.
  const parts = r.split('*');
  body.push(new Paragraph({
    spacing: { after: 160, line: 276 },
    indent: { left: 567, hanging: 567 },
    children: parts.map((t, i) => new TextRun({ text: t, italics: i % 2 === 1 })),
  }));
}

/* ---------- appendices --------------------------------------------------- */

body.push(new Paragraph({ children: [new PageBreak()] }));
body.push(h1('Appendix A: Interview Questions'));
body.push(p('The answers below are the student’s own, written in full sentences as the question sheet requires.'));
const questions = [
  'What are the main principles of Object-Oriented programming?',
  'What is Polymorphism?',
  'When would you create a protected method?',
  'Name three benefits of using encapsulation',
  'What are the key differences and similarities between Interfaces and Abstract Classes?',
  'What is overloading and give an example of overloading.',
  'What is the difference between Functional & Non-Functional testing?',
  'What is the difference between a Queue and a Stack?',
  'Which Design Pattern is typically used for a database connection?',
  'What might be a good example of where to use event driven programming?',
];
const answers = [
  'The four main principles are encapsulation, abstraction, inheritance, and polymorphism. In my Battleship game, `Coordinate` keeps its fields private, and `ShipType` exposes only the length, which is the one property the game needs. `GameWindow` inherits from `JFrame`, and `getShots` returns a `Map` backed by a `LinkedHashMap`.',
  'Polymorphism lets code work with a common interface or parent type while the actual object provides the behaviour. In my game, `BoardPanel` calls a `ShotListener` when a square is clicked, and `GameWindow` supplies `this::fireAt` to handle the shot.',
  'I would use protected when a method needs to be available to subclasses and classes in the same package while staying out of the public API. In my game, `Ship` and `Board` are both final, so I did not need to expose methods for subclasses.',
  'Encapsulation hides internal data, prevents unwanted changes, and keeps objects in a valid state. In my game, `Board` keeps its ships list private, and `Ship` exposes its positions through an unmodifiable list. The `Ship` constructor also checks the data before creating the object.',
  'Both can define methods that concrete classes must implement. In my game, `ShotListener` is an interface because `BoardPanel` only needs a contract for handling a shot. A Java class can implement several interfaces but extend only one class, and an abstract class can also have constructors, store instance state, and provide shared code.',
  'Overloading means defining methods or constructors with the same name but different parameter lists. In my game, `Board()` creates the default 10 by 10 board, while `Board(int size)` lets me specify the board size. The compiler chooses which constructor to call based on the arguments.',
  'Functional testing checks what the software does, while non-functional testing checks how well it does it. In my game, checking that hits and misses appear in the correct colours is a functional test. Measuring whether the shot marker meets a 3:1 contrast ratio is a non-functional accessibility check.',
  'A queue is first in, first out, while a stack is last in, first out. In my game I used neither: a `List` holds the ships, a `Set` inside `Ship` records which of its own cells have been hit, and a `Map` holds the result of every shot. If I added an undo feature, I would use a stack to undo the most recent shot first.',
  'A common approach is to use a Singleton to manage one shared connection pool for the application. In my game there is no database, so the game state is lost when the window closes.',
  'Event-driven programming works well in graphical interfaces, where the application reacts to actions like clicks and key presses. In my game, clicking a square triggers an event, and `BoardPanel` passes it to the `fireAt` method of `GameWindow` through `ShotListener`.',
];
const qRows = [['', '']];
questions.forEach((q, i) => {
  qRows.push(['Question ' + (i + 1), q]);
  qRows.push(['Answer ' + (i + 1), answers[i]]);
});
qRows.shift();
body.push(new Table({
  columnWidths: [1600, 7200],
  width: { size: 8800, type: WidthType.DXA },
  rows: qRows.map(([a, b]) => new TableRow({
    children: [
      cell(a, { bold: true, width: 1600 }),
      cell(b, { width: 7200 }),
    ],
  })),
}));

body.push(new Paragraph({ children: [new PageBreak()] }));
/* ---------- document ---------------------------------------------------- */

write('A Single-Player Battleship Game in Java',
    [...cover, ...frontMatter, ...body],
    'docs/report/MOD004883-Component2-Report.docx');

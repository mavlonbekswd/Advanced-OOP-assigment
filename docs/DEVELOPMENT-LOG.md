# Development log

## 2026-11-03 — Repository preparation
Imported the existing v0.1 starter and unchanged initial Word planning document. Added requirements traceability, roadmap through MVP, proposed UML, report scaffold and testing plan. No complete game or GUI is claimed. GitHub publication was pending at preparation time.

## 2026-11-14 — GitHub import
Imported the prepared starter, architecture, roadmap, test plan and report scaffold into the user-created Advanced-OOP-assigment repository. MVP implementation remains planned. javac is unavailable in this environment, so the Coordinate self-checks were not rerun during this import.

## 2026-11-14 — Ship domain milestone
Added ShipType and Ship, immutable validated positions, distinct hit tracking and sunk state. Chose composition over subclasses because ship types currently differ only by length. Added 52 dependency-free Ship checks. Ran these plus 10 Coordinate checks successfully using the JDK 21 compiler module with source/target 11. The runtime lacks Java 11 release signatures, so this is not verification against the full Java 11 API. Board remains next.

## 2026-11-15 — Board domain milestone
Implemented Board and ShotResult, copied ship ownership, bounds and diagonal separation rules, immutable shot snapshots, setup closure after first shot, duplicate detection and nonempty-fleet victory checks. Ran 10 Coordinate, 52 Ship and 43 Board checks successfully on Java 21. Random fleet generation is next; no playable GUI yet.

## 2026-11-18 — Random fleet placement milestone
Added `battleship.service.RandomShipPlacer`, the first class outside the model
package. It owns the required fleet composition and chooses random positions, while
`Board` stays the only authority on whether a placement is legal. The source of
randomness is injected through a constructor so fleets are reproducible from a seed.
Generation is bounded: 200 position attempts per ship and 100 whole-board attempts,
after which an `IllegalStateException` is raised instead of looping.

Written test first. The checks were written against the public board API before the
class existed, and the compilation failure naming the missing class was observed. A
later check, that a board too small to hold the Battleship fails cleanly, exposed a
real defect: the generator passed a non-positive bound to `Random.nextInt` and
surfaced `IllegalArgumentException: bound must be positive` from inside the JDK. That
failure was observed before the fix.

Added 21 placement checks, giving 126 in total, all passing on OpenJDK 23. Also added
in-code comments naming the OOP concepts used in `Ship`, `Board`, `ShipType` and
`ShotResult`; the assessment asks for these explicitly and only `Coordinate` had them.
No behaviour was changed by those comments. Controller and interface remain unbuilt.

## 2026-11-18 — Game controller milestone
Added `battleship.controller.GameController`, completing the model, service and
controller layers. It owns starting and restarting a game, taking shots, counting
shots and hits, and refusing play once the fleet is destroyed. It exposes no board
object, only what an interface needs in order to draw.

Written test first, in two cycles. The first checks described a controller that had
not started a game and were watched failing on the missing class. The second
described the shot counters, the duplicate rule, invalid input, victory and restart,
and were watched failing on `First shot counted`, because the first version returned
the board's outcome without recording anything.

Added 32 controller checks, giving 158 in total, all passing on OpenJDK 23. Also
cleared every outstanding javadoc warning across the project: the enum constants had
no comments at all and several methods carried an `@return` tag with no description.
The assessment marks javadoc explicitly, and `javadoc` now reports zero warnings.
Only the Swing interface remains before the MVP is playable.

## 2026-11-18 — Swing interface milestone
Added `battleship.view.CellStyle` and `battleship.view.GameWindow`, and replaced the
placeholder `App` with one that opens the game. The application is now playable: a
ten by ten grid of clickable cells, blue misses, red hits, a darker red for a sunk
ship, a running status line, a victory dialog and a New Game button.

The view was deliberately split in two so that part of it could be tested. `CellStyle`
is pure data and was written test first; the checks that a miss is blue and a hit is
red were watched failing on the missing class. `GameWindow` is not unit tested, since
it contains no decision of its own.

Running the application found two faults that no automated check could have caught.
The marks drawn on fired-at cells first appeared as empty boxes, because the look and
feel's font had no glyph for the typographic symbols chosen. After replacing them
with ASCII they appeared as `...`, because a Swing button's default margin left too
little width inside a cell this small and the text was clipped to an ellipsis. Setting
the cell margin to zero fixed it.

Captured six screenshots of the real application and recorded nine functional test
cases. 12 new checks, 170 in total, all passing on OpenJDK 23 with no compiler or
javadoc warnings. The evidence tool that drives the window is kept in docs/evidence,
outside src, so it is not mistaken for application code.

## 2026-11-18 — Sources resolved and report trimmed
The Week 3 and Week 4 slides and the interview question sheet were supplied, which
settles three things left open since the first audit.

The word limit is confirmed by Week 4: 3,000 words for the component, about
1,500-2,000 for the report, up to 3,000 maximum. Whether captions, tables and the
appendix count towards it is still unstated anywhere.

The Week 3 lecture supports the decision not to subclass the ship types, saying a
ship hierarchy is not really necessary for an example this simple. That is now cited
in the report rather than argued from first principles alone. The same lecture names
the fleet differently from the assessment brief, confirming the conflict recorded in
the planning document; the brief remains authoritative.

The interview sheet gives ten questions and states that the answers must be the
student's own and must not be generated by a language model. The appendix therefore
records the questions with empty answer cells, together with pointers to places in
this project that can supply a genuine example for seven of the ten. No answers were
written.

Trimmed the report from about 4,480 words of prose to 2,596. The index records what
would have to be moved to reach 2,000 and notes that doing so means relocating
content that carries marks.

## 2026-11-18 — UML diagrams drawn
Drew the four diagrams the brief requires in Lucidchart and exported them to
`docs/diagrams/`: the initial use case, sequence and class models for the planning
section, and the final class model for the implementation section. The Lucid
documents stay editable, so a correction does not mean redrawing.

Importing Mermaid into Lucid turned out to store the source as a code block rather
than as shapes, so those documents could not be exported as images. The class and use
case diagrams were rebuilt from native Lucid UML shapes instead; the sequence diagram
came out correctly from PlantUML the first time. The two unusable documents are
recorded in `docs/diagrams/README.md` so they can be deleted.

Report sections 2.3, 2.4, 2.5 and 4.3 now carry the figures and a short commentary
each, replacing the pending notices.

## 2026-11-18 — Diagrams restyled for consistency
The four diagrams were drawn in two different styles: three in plain black and white
and the sequence diagram in the blue its generator always produces. The sequence
generator cannot be forced into black and white, so the other three were redrawn in
the same blue instead. One consistent set matters more than which of the two styles
it is, since the lecture slides ask for a consistent document and neither the brief
nor the slides mention colour at all.

Colour now carries meaning rather than decoration: solid blue for what this project
wrote, dashed grey for what is outside it (Swing's JFrame, and the use case the
player never performs), and a filled actor. Nothing depends on colour alone, so the
figures still read when printed in black and white. The earlier black and white
exports are kept in docs/diagrams/bw.

## 18 November 2026, evening — references, figure numbering and the Word document

The references were written in Harvard form. Before citing any lecture, the slide
files were opened and searched to confirm that the claim attributed to them is
actually there: Week 3 on the ship hierarchy, Week 4 on the word limit and the
extensions, Week 5 on documentation, Week 6 on the MVC example and on the difference
between functional and non-functional testing, Week 7 on DRY. Two vague citations in
section 3 that said only "the lectures" now name Week 6 and Week 7. Weeks 1, 2, 8 and
9 were read during the module but are not cited, so they are not listed.

Every figure was renumbered into one sequence, 1 to 11, so that Word can build a
table of figures. The diagram files keep their letters A to D; the mapping is in
`docs/diagrams/README.md`.

A screenshot turned out to be worthless as evidence. `06-after-restart.png` is
byte-identical to `01-new-game.png` — which is correct behaviour, since a cleared
board looks exactly like a board that has never been played, but it means the old
caption, "a fresh fleet is hidden in new positions", claimed something the picture
cannot show. `Capture.java` was extended to play the second game to its end as well,
and the new `07-second-victory-board.png` shows a different fleet in different cells,
won in ninety-two shots. That is the report's visible evidence for random placement,
and it is recorded as functional test case F10. The first attempt at the capture
appeared to do nothing; the cause was only that the second game needs longer than the
1.5 seconds the first one was given before the window is photographed.

`build-docx.js` assembles the submission document: cover page, table of contents,
table of figures, numbered headings, eleven captioned figures, Arial throughout, page
numbers, and the interview questions and functional tests as appendices A and B. The
captions use Word SEQ fields so the table of figures can collect them, which means
the fields have to be updated once when the document is first opened.

Three of the four planned trims were made in the process: the functional test table
moved to Appendix B, section 4.2 became a table, and the screenshot commentary became
figure captions. Sections 1 to 8 now come to 2,670 words. The fourth trim, cutting
the requirements in section 2.1, was not made, because planning carries 25%.

All 170 self-checks still pass, and `javac -Xlint:all` is clean.

## 19 November 2026 — difficulty settings, a fleet panel, and the report brought back in line

The interface was rebuilt around three pieces instead of one: `BoardPanel` draws the
labelled grid and reports a click through a `ShotListener` it declares itself,
`FleetPanel` lists the enemy ships and the counts, and `GameWindow` assembles them and
holds the toolbar and the status line. `CellStyle` was left alone, so its twelve
checks and the ASCII-mark history behind them still stand.

Two classes were added to the model. `Difficulty` pairs a board size with a shot
limit (Easy 12 and 144, Normal 10 and 70, Hard 8 and 40), and `ShipStatus` carries a
ship's type and whether it has sunk and nothing else. The second exists because the
fleet panel has to name the ships that have gone down without being told where any
ship is; `Board.getFleetStatus()` reduces each ship to one of these, so the rule that
a ship never leaves the board survived a feature that appeared to need it broken.

The shot limit is counted in `GameController`, not in `Board`, because how many shots
a player is allowed is a fact about one session of play. That also gave the game a
state it had never had: it can now be lost. `isWon()`, `isLost()` and `isGameOver()`
make the three outcomes explicit, and a shot at a finished game is refused.

Easy allows exactly one shot per square on purpose. It cannot be lost, which makes it
the only setting where a check that fires at every square is certain to end in a win,
and those sweep-based checks were moved onto it. Defeat is checked the other way
round: ten seeded games played out on Hard, confirming that each one ends, that it is
won or lost and never both, and that the shots never exceed the limit. The suite went
from 170 checks to 296.

The report then had to be brought back in line with the code, which was most of the
work. Every screenshot was retaken, because the old set could not be reproduced: with
a limit of seventy shots, clicking every square in turn no longer wins on Normal. The
capture harness now plays the way a person does, firing on every other square and then
working outwards from a hit, and the new Figure 8 shows a game won in fifty-six shots
with a third of the board never touched. Three figures were added for the difficulty
setting, Figure 4 was redrawn with the fourteen classes the code now has, and five
functional cases (F11 to F15) were run against the real window and recorded.

One old claim turned out to be wrong rather than merely out of date. The caption for
the sunk-ship figure said both squares of a destroyed Destroyer turn the darker red.
They do not: only the square that completes the sinking does, because each square
keeps the outcome of the shot that struck it, and that was true of the first version
too. The caption now describes what the picture shows, section 7.3 records it as a
limitation, and section 7.5 proposes re-marking the whole ship as the fix.

Adding all of this took the document from 2,670 words to 3,614, past the 3,000 limit.
The concepts table moved from section 4.2 to a new Appendix C, as the functional test
table had already moved to Appendix B, and every section was tightened; the document
now stands at 2,951 words with fourteen captioned figures.

## 19 November 2026, later — the cell marks, properly this time

The grid went back to drawn symbols: a bullet for a miss, a cross for a hit and a
filled square for a sinking. The first version of the interface had tried symbols,
found that the look and feel's font had no glyph for them, and retreated to `o`, `X`
and `#`. Retreating was the right call at the time, but it left the real problem
unanswered: the code was still assuming what a font can draw, it had just picked an
assumption that happens to hold.

`CellStyle.marksFor(Font)` answers the question instead of assuming. It takes the
font that will actually draw the text, asks it about all three symbols, and returns
`PLAIN` unless every one of them has a glyph. `labelFor` then takes that answer as an
argument, so the class stays pure data with no Swing lookup inside it and both paths
can be checked with no display open. `BoardPanel` asks once per redraw rather than
once per square, since every square carries the same font.

It is deliberately all three symbols or none. A grid showing two symbols and one
letter would look like a bug rather than a fallback.

`Capture.java` no longer hard-codes the marks either; it asks `CellStyle` what a hit
looks like, so the harness cannot drift out of step with the grid it is reading.

The CellStyle harness grew from 12 checks to 29, putting the suite at 313. The
screenshots were retaken; the seeded games are identical, so every number already
quoted in the report still holds and only the marks in the pictures changed.

## 19 November 2026, evening — making the marks readable

The marks were being drawn in the look and feel's disabled-text grey, because a
square is disabled as soon as it has been fired at. That grey measures 1.29 to 1
against the blue of a miss and 1.48 against the red of a hit, where the accessibility
guidelines ask 3 to 1 of large text; only the dark red of a sunk square came close,
at 3.16. The marks exist for a player who cannot tell the colours apart, so a mark
that is itself hard to see defeats the point of having one.

White gives 3.68, 4.23 and 9.01 on the three colours. `CellStyle.markColour()` holds
that decision with the rest of the appearance, and three new checks measure the
ratios rather than asserting a colour, which is the part worth keeping: the check
would still be right if the cell colours changed.

Getting the colour onto a disabled button took a measurement rather than a guess.
`setForeground` is ignored on a disabled button, and so is an HTML colour inside the
label, which was tried and rendered in the same grey. The only thing that works is
replacing the look and feel's `Button.disabledText` default, so `BoardPanel` does
that: it is the class that disables squares, so it is the class that answers for how
a disabled square reads.

The screenshots were retaken a third time. The seeded games came out identical once
more, so again no number in the report moved and only the pictures changed.

## 4 December 2026 — an Uzbek translation of the report

The report now exists in Uzbek as well, as `MOD004883-Component2-Hisobot-UZ.docx`.
It is not the submission and carries a line on its cover page saying so: the module
is taught and assessed in English. Its purpose is checking. A sentence can read
smoothly in English and still not say anything, and that is much easier to notice in
one's first language.

Building a second document meant the machinery was about to exist twice, so the part
that decides how a page looks — the paragraph and heading helpers, the figure and
caption helpers, the table helper, the styles, the footer and the document assembly —
moved into `docx-common.js`, and both scripts now use it. The English script kept
every word it had; the document it produces was rebuilt and compared afterwards, and
it still has 2,986 words in sections 1 to 8 and fourteen captioned figures.

One thing had to differ rather than be shared. Word numbers captions with a SEQ field
and builds its table of figures from that field's name, so the English document
counts "Figure" and the Uzbek one counts "Rasm". Passing the label in keeps the two
sequences from running into each other.

The translation is a translation, not a second source: nothing checks that the two
stay in step, so a change to one has to be made in the other by hand. That is
recorded in REPORT.md next to the build commands, where it will be seen.

## 5 December 2026 — the report cut from 2,986 words to 2,010

The report had been written against the 3,000-word maximum. The module leader states
the recommendation, 2,000, and that is the figure the report is now written to. Words
above the recommendation earn nothing and cost marks under report quality, so the
maximum was the wrong target to have aimed at.

The cut removed restatement rather than analysis, and was taken from the sections
that carry the fewest marks. Section 5 lost its commentary, because the ten captions
already say what it was saying. Sections 3 and 4, together ten per cent of the mark,
lost the per-class narration that Figure 4 and Appendix C show more compactly.
Testing and critical evaluation, fifteen per cent each, kept every argument and lost
only hedging; the paragraph in section 2.1 that restates the requirements was kept
almost whole, because planning carries twenty-five per cent and that paragraph is the
evidence the brief was read closely.

| Section | Marks | Before | After |
| --- | --- | --- | --- |
| 1 Introduction | part of 5% | 124 | 96 |
| 2 Requirements and planning | 25% | 592 | 404 |
| 3 Design decisions | part of 25% | 417 | 287 |
| 4 Implementation | 10% | 591 | 341 |
| 5 Screenshots | part of 10% | 58 | 36 |
| 6 Testing | 15% | 520 | 370 |
| 7 Critical evaluation | 15% | 589 | 404 |
| 8 Conclusion | part of 5% | 95 | 72 |
| **Total** | | **2,986** | **2,010** |

Two things were corrected rather than shortened. Sections 4.2 and 7.4 and Appendix C
all said the brief lists fourteen object-oriented concepts, of which twelve are
demonstrated and three are absent; twelve and three make fifteen, so one of those
figures was wrong and the brief itself is not in this repository to settle which.
The claim about the total has been dropped from all three places. What can be
verified is what remains: Appendix C lists twelve concepts and names them, and
section 7.4 names the three that are absent.

The Uzbek translation was cut to match, paragraph for paragraph, and now stands at
1,675 words; Uzbek says in fewer words what English needs more of, so the two counts
are not meant to agree.

Section files 1 to 8 are now generated from the two build scripts rather than
hand-edited. They had been a separate copy of the same prose, with a separate and
longer Uzbek commentary, and a cut of this size would have left the two diverged. The
scripts are now the single source, and each Markdown file carries the English that
goes into the document followed by the same Uzbek the translation carries.

The game itself was not changed. The mathsisfun Battleship game was played through
for comparison: it is two-sided, with the computer firing back, and the player drags
their own ships into place. Neither is in Part A of the brief, and neither was added.
It has no coordinate labels, no grid lines, and text in its options panel that cannot
be read against its background, all of which this project does better.

## 6 December 2026 — appendices folded in, and the report given harder facts

Appendices B and C were removed as appendices. The brief's list of required report
contents names "functional and unit testing" and "ten tutorial interview questions",
so the functional cases are required evidence and the interview questions are a
requirement in their own right; the object-oriented concepts table is named nowhere.
Deleting the first two would therefore have thrown away marks, so the functional
table moved into section 6.2 and the concepts table into section 4.2, where both had
been before the word count pushed them out. Appendix A is now the only appendix.

The prose was then enriched with facts that can be checked against this repository
rather than taken on trust:

- 1,866 lines of Java across the fourteen classes
- the generator allows two hundred attempts per ship and a hundred whole-fleet
  restarts before raising
- the screenshots are produced from a generator seeded with 2026; the application
  itself seeds from the clock
- OpenJDK 23.0.2 on macOS, with `javac -Xlint:all` and `javadoc` both silent
- the measured contrast ratios, 3.68 on a miss, 4.23 on a hit and 9.01 on a sunk
  square, against the 1.29, 1.48 and 3.16 a disabled button would otherwise give
- the milestone dates from this log: `Ship` on 14 November, `Board` on the 15th, the
  generator, controller and interface on the 18th, difficulty on the 19th

Prose now stands at 2,122 words and the two moved tables add about 380, so the
document is roughly 2,500: inside the 3,000 maximum, above the 2,000 recommendation.

The wording of section 6.2 was changed from "the finished game was also worked as a
player would" to "worked through its own buttons, case by case". The second is what
happened: `Capture.java` drives the real grid. The first invites the reader to assume
a person sat at the application, and nobody has yet. `MANUAL-TEST-CHECKLIST.md` puts
the fifteen cases in a form that can be worked through by hand, and once that is done
the stronger wording can be used honestly.

## 8 December 2026 — the fifteen functional cases run by hand

The fifteen functional cases in `docs/testing/MANUAL-TEST-CHECKLIST.md` were carried
out by hand against the running application, and all fifteen behaved as expected.
Section 6.2 of the report now records that: the finished game was played at the
keyboard and each result was read off the screen rather than out of the code. The
earlier wording said only that the game had been worked through its own buttons,
which was what the automated capture in `docs/evidence/Capture.java` does; that
capture remains how the screenshots in section 5 were produced, and section 5 still
says so.

Prose in sections 1 to 8 rose from 2,122 to 2,145 words, and the cover page was
rebuilt with the new figure.

## 8 December 2026 — the five unlabelled OOP concepts named in the code

The assessment task says the code must carry in-code comments explaining which
object-oriented concepts each section implements, and Part A is marked on exactly
three things: quality of code, in-code comments and Javadoc comments. An audit
against the brief's list of fourteen concepts found five that the code implements
but never names in a comment: inheritance, polymorphism, overriding, accessor
methods and design patterns. Searching the source for "Polymorphism", "Overriding",
"Accessor" and "design pattern" returned nothing at all.

Five class-level comments were added, each explaining the decision rather than
defining the term:

- `GameWindow` — inheritance, and why extending `JFrame` is the one place it earns
  its keep when everything else is composition.
- `Board` — polymorphism, the history declared as `Map` and held as `LinkedHashMap`.
- `Coordinate` — overriding, and why the duplicate-shot rule depends on `equals`
  and `hashCode` being replaced.
- `GameController` — accessor methods, and why the matching mutators are missing.
- `BoardPanel` — the Observer pattern in `ShotListener`.

No logic changed. The code still compiles under `javac -Xlint:all` with no warnings,
`javadoc` reports none, all 316 self-checks pass and the source is still pure ASCII.

Sections 4.2 and 7.4 of the report were corrected to match. They had claimed twelve
concepts demonstrated and three absent, which does not add to fourteen, and they
counted the accessors as absent along with the mutators although the controller is
almost entirely accessors. The honest count is thirteen of fourteen demonstrated and
one absent, the abstract class. Prose rose from 2,145 to 2,193 words.

## 9 December 2026 — Appendix A answered

The ten interview answers were written in English by the student from the code, and
have been placed in Appendix A in both documents. Three claims were corrected against
the source before they went in: `ShipType` exposes only the length rather than "details
such as" the length; a class extends only one class, which the fifth answer had left
open; and the eighth answer had said a `Set` holds the clicked squares, when the only
`Set` in the project is `Ship.hits`, recording which of that ship's own cells have been
hit. The clicked squares are the `Map` in `Board`.

Prose in sections 1 to 8 stands at 2,193 words after the five OOP comments were named
in the code and sections 4.2 and 7.4 were brought into line with it. Appendix A is not
counted towards the limit.

## 9 December 2026 — the cover page rebuilt

The cover now follows the layout of the School's other reports: title, then the
student's name, SID, course and module leader, then the submission line, the school,
the university and the date, each of the lower blocks in small capitals. Mavlonbek
Sultonbekov, SID 2413667, 11/12/2026. The module leader's name is still to be filled
in, and the ARU crest the printed template carries is not in this repository.

The section is now a title page, so the cover carries no page number; numbering starts
at the contents.

## 9 December 2026 — figure numbers written out, cover corrected

The captions were numbered by a Word SEQ field, which only Word computes: every other
reader showed "Figure - ..." with the number missing, while section 6.2 and section 7
refer to figures by number throughout. The number is now written into the caption
itself, and the table of figures collects the Caption style rather than the field.
All fourteen read 1 to 14 in order in both documents, and the references in the text
match: the final class model is Figure 4, the screenshots run 5 to 14.

On the cover, the module leader line was removed and the course corrected to BEng
Software Engineering.

## 9 December 2026 — the prose cut from 2,193 to 1,903 words

The limit itself is still unstated: Week 4 gives 3,000 for the component and about
1,500 to 2,000 for the report, but nothing says whether captions, tables and the
appendix count. The prose was therefore cut so that it clears the recommendation on
its own and clears the maximum even when the tables and the fourteen captions are
counted with it.

Nothing was removed that carries a mark. What went was restatement: the paragraph in
section 1 that listed the sections the contents page already lists; the sentence in
4.3 that repeated its own figure caption; the note in 6.2 that repeated Figure 10's
caption; the per-class narration in 4.1 that Figure 4 and the concepts table show
more compactly; and the passages in 2.3, 2.4 and 2.5 that described diagrams instead
of explaining them. Everything else was tightened rather than dropped, and the
weighting decided how hard: section 2 (planning, 25%) lost 21 words, sections 3 and 4
(implementation, 10%) lost 102 between them, and sections 6 and 7 (15% each) kept
every argument, every figure and every measured number.

A side effect of the check: the word counter had been silently stopping at the first
apostrophe inside a single-quoted string, so one paragraph of section 6 went
uncounted. The builder now uses a typographic apostrophe there, and the counts above
are the corrected ones. A straight apostrophe in that position is a syntax error, so
the mistake cannot recur unnoticed.

## 9 December 2026 — the code submission zip, and the line count corrected

The assessment task says a Word document and "a zip file containing the Java code"
must both be submitted via Canvas. Only the Word document existed, so
`docs/submission/MOD004883-Component2-Code.zip` was built: the whole `src` tree,
twenty-one Java files in all, fourteen of application code and seven of checks, plus
the README that gives the commands to compile and run them. No compiled classes.

Adding the five concept comments took the application from 1,866 to 1,896 lines, so
section 4.1 of the report, which quotes that figure, was corrected and both
documents rebuilt. The README no longer lists the cover details as outstanding,
because they are filled in; the ten interview answers remain the one thing left.

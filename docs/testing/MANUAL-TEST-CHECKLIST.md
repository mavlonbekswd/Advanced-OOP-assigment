# Manual test checklist — run by the student

**Status: run on 8 December 2026.** All fifteen cases were carried out by hand against
the running application and all fifteen behaved as the Expected column describes. On
the strength of that, section 6.2 of the report now says the finished game was played
by hand, with the results read off the screen. The automated capture described below
remains how the screenshots in section 5 were produced, which the report also says.
If any case was in fact not run, say so, because section 6.2 has to be defensible in
the tutorial interview.


**Why this file exists.** Every result recorded in Appendix B and in
`GUI-RESULTS.md` was produced by driving the application through its own buttons:
`docs/evidence/Capture.java` calls `doClick()` on the real grid and reads back what
the window shows. That is a genuine test of the interface, but it is not a person
sitting at the application, and the report should not be submitted implying that it
was.

Running these fifteen cases by hand takes about twenty minutes and makes the claim
true. Tick each one off, and write down anything that does not behave as the Expected
column says — a case that fails is worth more in the report than fifteen that pass,
because section 7.3 can then say what was found.

Build and start the application:

```bash
cd "$(git rev-parse --show-toplevel)" && rm -rf build && mkdir -p build && javac -d build $(find src/main -name '*.java') && java -cp build battleship.App
```

## The cases

| # | Do this | Expect | Pass? | Notes |
| --- | --- | --- | --- | --- |
| F1 | Start the application | 100 unexplored squares, no shots, six ships listed | | |
| F2 | Click an empty square | Blue with a dot; shots +1, hits unchanged | | |
| F3 | Click a ship square | Red with a cross; shots +1, hits +1 | | |
| F4 | Click a square already fired at | Nothing changes | | |
| F5 | Hit a ship's last square | Dark red filled square, the ship crossed off in the list | | |
| F6 | Sink the whole fleet | Victory dialog naming the total shots | | |
| F7 | Click after victory | Nothing happens | | |
| F8 | Press New Game | Board and both counters cleared | | |
| F9 | Count the revealed fleet in the victory screen | One line of 4, two of 3, three of 2, none touching, corners included | | |
| F10 | Win a second game | A different fleet in different squares | | |
| F11 | Choose Easy | Grid rebuilt 12 by 12, labels to L and 12, 144 shots | | |
| F12 | Choose Hard | Grid rebuilt 8 by 8, 40 shots | | |
| F13 | Use every shot on Hard | Out-of-shots dialog, grid disabled, ships still afloat | | |
| F14 | Change the setting two shots into a game, then answer No | It asks first; the game is left exactly as it was | | |
| F15 | Press Rules | Explains the fleet, the colours and the shot limit | | |

F9 and F14 are the two worth doing slowly. F9 is the only check of the placement
rules that a human eye performs rather than a program, and F14 is the only control in
the application that can destroy a game in progress by accident.

## Unit checks

These need no interpretation; run them and compare the totals:

```bash
cd "$(git rev-parse --show-toplevel)" && rm -rf out && mkdir -p out && javac -Xlint:all -d out $(find src -name '*.java') && for t in model.CoordinateSelfTest model.ShipSelfTest model.BoardSelfTest model.DifficultySelfTest service.RandomShipPlacerSelfTest controller.GameControllerSelfTest view.CellStyleSelfTest; do java -cp out battleship.$t; done
```

Expected: 10, 52, 55, 26, 21, 120 and 32 — three hundred and sixteen in total.

# Battleship development report — working draft

Module MOD004883, Component 2. Author: Mavlonbek Sultonbekov, SID 2413667. The cover
page carries 11/12/2026 as the submission date; the module leader's name is still
blank there, and the deadline itself should be checked against Canvas.

**This is a draft, not a submission.** Sections marked PENDING have not been written,
and sections marked BLOCKED cannot be written until something outside this repository
is obtained. Nothing here should be submitted as finished work.

The report is written in Markdown, one file per section, and is assembled into the
required Word document at the end. Everything is written in the third person, as the
report is a description of the project rather than a diary.

**Each section file ends with an Uzbek block** after an `<!-- UZ -->` marker, so the
content can be checked in Uzbek before it goes into the Word document. Those blocks
are for review only: they are not part of the report and `wordcount.sh` stops
counting when it reaches the marker.

**`long/` holds the earlier 4,476-word draft**, kept as an archive. The Uzbek block in
each of those files explains what that longer version contains that the submitted one
does not, and whether it is worth restoring if the word limit allows.

## Sections

| # | File | Marks | Words | Status |
|---|---|---|---|---|
| 1 | [Introduction](01-introduction.md) | part of 5% | 96 | Complete |
| 2 | [Requirements and planning](02-requirements-and-planning.md) | 25% | 404 | Complete, with Figures 1, 2 and 3 |
| 3 | [Design decisions](03-design-decisions.md) | part of 25% | 287 | Complete |
| 4 | [Implementation](04-implementation.md) | 10% | 341 | Complete, with Figure 4 |
| 5 | [Screenshots](05-screenshots.md) | part of 10% | 36 + captions | Complete; ten captured figures |
| 6 | [Testing](06-testing.md) | 15% | 370 | Complete; unit and functional |
| 7 | [Critical evaluation](07-critical-evaluation.md) | 15% | 404 | Complete |
| 8 | [Conclusion](08-conclusion.md) | part of 5% | 72 | Complete |
| 9 | [References](09-references.md) | part of 5% | — | Complete (Harvard; style to confirm) |
| A | [Interview questions](appendix-a-interview-questions.md) | 10% | ~600 | Questions obtained; **answers must be written by the student** |

**Sections 1 to 8 are generated from the build scripts, not hand-edited.** Their
prose is the text that goes into the Word document, so the two cannot drift: edit
`build-docx.js` (English) and `build-docx-uz.js` (Uzbek), then regenerate. The Uzbek
block in each file is now the same translation the Uzbek document carries, rather
than the separate longer commentary it held before. Section 9 and the appendices are
still hand-written.

Run `./wordcount.sh` from this folder to see the current length of each file. Those
numbers include the headings and the figure captions, so they run higher than the
document word count given below.

## Word limit — verified

The Week 4 lecture states it directly: the component is **3,000 words in total**,
with **about 1,500–2,000 words for the report**, and the report "can be up to 3,000
words". The figure recorded in the planning document is therefore confirmed.

Whether captions, tables, references and the appendix count towards the limit is
still not stated in any available source, and should be confirmed with the module
leader.

### Current length

The word count that goes on the cover page is taken from the assembled Word document
rather than from these files, because the Markdown counts include table pipes and the
figure captions live in the document rather than in section 5.

| Measure | Words |
| --- | --- |
| Sections 1 to 8 of the Word document, prose only | **2,193** |
| The fourteen figure captions | 472 |
| The two tables in sections 4.2 and 6.2 | 430 |
| References and Appendix A | not counted |

The document was first written to the 3,000-word maximum and reached 2,986. It was
cut to 2,010 against the **recommended 1,500–2,000**, which is the figure the module
leader states, on the reasoning that words over the recommendation earn nothing and
cost marks under report quality.

It then rose again, to 2,193 words of prose, when Appendices B and C were folded into
sections 6.2 and 4.2 and a set of verifiable facts was added — the toolchain, the
measured contrast ratios, the generator retry bounds, the screenshot seed and the
milestone dates. **Counting the two tables that moved in, the document is about 2,600
words.** That is comfortably inside the 3,000 maximum and above the 2,000
recommendation; whether the tables count at all is the question still open with the
module leader. Only Appendix A, the interview questions, remains an appendix, because
only it is named in the brief as a separate requirement.

The cut removed restatement, not analysis. Section 5 lost its commentary because the
ten captions already carry it; sections 3 and 4 lost the per-class narration that
Figure 4 and the concepts table show more compactly; the paragraph in section 2.1 that
restates the requirements was kept almost whole, because planning carries 25% of the
mark and that paragraph is the evidence the brief was read closely. Testing and
critical evaluation, 15% each, kept every argument and lost only hedging.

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

Run `node docs/report/build-docx.js "2,193"` from the repository root to rebuild; the
argument is only the figure printed on the cover. To measure the sections again, count
the `h1`/`h2`/`p` strings of sections 1 to 8 in `build-docx.js`: `wordcount.sh` counts
the Markdown files, which include the captions and the headings and so give a larger
number.

## Still to obtain

1. The exact submission deadline. Only "end of Week 12" is stated in the Week 1
   slides.
2. Whether captions, tables, references and the appendix count towards the word
   limit. The limit itself is now confirmed. This matters less than it did at 2,986
   words, but Appendix A alone is about 920 words, so it still changes the answer.
3. Whether "two ships do not touch" is intended to include diagonal contact. This
   project assumes it does and says so explicitly.

## Final deliverables

`MOD004883-Component2-Report.docx` in this folder is the assembled report: cover
page, table of contents, table of figures, numbered sections, fourteen captioned
figures, Arial throughout, page numbers in the footer, and the three appendices.

`MOD004883-Component2-Hisobot-UZ.docx` beside it is an Uzbek translation of the same
report, built from the same figures and the same structure. **It is not the
submission** and is not marked: the module is taught and assessed in English. It
exists so the argument can be checked in the author's first language, where a
sentence that reads smoothly in English is easier to catch if it does not actually
say anything.

Both are generated, so a correction is made to the script and the document rebuilt
rather than edited by hand. Everything that decides how a page looks lives in
`docx-common.js`, which both scripts use; only their words differ, and **a change to
one document does not change the other** — the translation has to be edited by hand
to match:

    NODE_PATH=<folder containing node_modules> node docs/report/build-docx.js "2,193"
    NODE_PATH=<folder containing node_modules> node docs/report/build-docx-uz.js "2,193"

After a change to either script, regenerate the Markdown sections from it as well, so
the files in this folder keep saying what the documents say.

**On first opening it in Word, let Word update the fields.** The contents list, the
table of figures and the figure numbers are fields; until they are updated the
captions read "Figure — ..." with no number. Word normally offers to update on open;
otherwise press Cmd+A then F9.

Still to be done by hand: the student's name, SID and submission date on the cover
page, and the ten interview answers in Appendix A. The Java code is submitted
separately as a ZIP.

## Progress note — 18 November 2026

The application is complete and playable, which unblocks the three sections that were
waiting on it. Sections 5 and 6 are now written from real evidence: six screenshots of
the running game and nine functional test cases, including two rendering defects that
the automated checks could not have found.

Sections 7 and 8 can now be written, and the interview appendix remains the only part
blocked by something outside this repository.

## Progress note — 18 November 2026, later

Sections 7 and 8 are written, so every part of the report now exists except the
interview appendix. What remains is mechanical rather than creative: the trimming
pass described above, the four UML diagrams, formatting the references, and
assembling the Word document.

## Progress note — 18 November 2026, evening

The references are written, every figure is numbered in one sequence (1 to 11), and
the Word document is assembled and validated.

One screenshot was found to be worthless as evidence: `06-after-restart.png` is
byte-identical to `01-new-game.png`, so the caption claiming it showed a fresh fleet
in new positions claimed something the picture could not show. Rather than delete the
figure, the capture harness was extended to play the second game to its end as well.
Figure 11 is that second victory board: a different fleet in different cells, won in
ninety-two shots, which is now the report's visible evidence that placement really is
random. A tenth functional test case, F10, records it.

What remains is the student's own: the cover details and the ten interview answers.

## Progress note — 19 November 2026

The application gained difficulty settings and a fleet panel, which made most of the
report out of date: the class count, the test count, the number of extensions claimed
and every screenshot. This pass brought the report back in line with the code that
will actually be submitted.

What changed:

- **All ten screenshots were retaken.** The old set could not be reproduced, because a
  shot limit means that clicking every square in turn no longer wins on Normal. The
  capture harness now plays the way a person does, and the figures show a real game
  won in 56 of 70 shots rather than a sweep of the whole board.
- **Three figures were added** (12, 13 and 14) for the difficulty setting: the Easy
  board, a game lost on Hard, and the out-of-shots dialog. Figures are now 1 to 14.
- **Figure 4 was redrawn** with the fourteen classes the code now has.
- **Five functional cases were added** (F11 to F15) and were run against the real
  window; their observed results are recorded in the table in section 6.2.
- **The word count rose to 3,614 and was brought back to 2,951**, as described above.

One correction worth noting: the old caption for Figure 7 said that both squares of a
sunk Destroyer turn the darker red. They do not, and never did — only the square that
completes the sinking does, because each square records the outcome of the shot that
struck it. The caption now says what the picture shows, and section 7.3 records it as
a limitation with section 7.5 proposing the fix.

Still outstanding: the student's name, SID and submission date on the cover; the ten
interview answers in Appendix A; and the four questions for the module leader listed
above, to which one should be added — whether the concept table counts towards the word
limit, since the trimming pass assumes it does not.

## Progress note — 19 November 2026, later

The marks on a fired-at square changed from `o`, `X` and `#` to a bullet, a cross and
a filled square, with the ASCII marks kept as a fallback for a font that cannot draw
them. The colours are untouched, since the brief fixes those.

The ten screenshots were retaken. The seeded games came out identical, so every
number already quoted in the report still holds and only the marks in the pictures
changed. What needed editing was small: the captions for Figures 6 and 7, which named
the old characters, the check totals in section 6.1 (296 to 313), and one sentence at
the end of section 6.2 saying that the symbols were restored properly rather than
simply abandoned.

That sentence matters more than its length. Section 6.2 is the part of the report
that describes finding a defect by looking at the running program; it can now say
what was done about the underlying cause, not only about the symptom.

Sections 1 to 8 now come to 2,970 words, nineteen more than before this change and
still inside the 3,000 limit.

## Progress note — 19 November 2026, evening

The marks are now drawn in white instead of the look and feel's grey. A square is
disabled as soon as it has been fired at, and a disabled button draws its text in
that grey. It is the Metal look and feel's own #999999, and measured against the
cell colours it gives 1.3 to 1 on a miss and 1.5 to 1 on a hit, where the
accessibility guidelines ask 3 to 1 of large text. White gives 3.7, 4.2 and 9.0 on
the three colours, and the checks now take that measurement rather than trusting the
eye.

The screenshots were retaken once more; the seeded games came out identical again, so
no number in the report moved. Only the check totals changed, 313 to 316.

**The word count is now the binding constraint.** Sections 1 to 8 stand at 2,986
against the limit of 3,000, so there are fourteen words of room left. Anything added
from here has to be paid for by a cut somewhere else, and the obvious candidate
remains the restatement of the requirements in section 2.1 — kept so far because
planning carries 25% of the mark. If the module leader confirms that captions and
appendices do count towards the limit, a much larger trim is needed and that question
should be asked before any more is written.

> **Superseded on 5 December 2026.** The limit was the wrong target: the module
> leader gives 2,000 as the figure to write to, and 3,000 only as the ceiling. The
> report was cut to 2,010 words, so the trim described above as a future option has
> now been made, and more besides. See the entry for that date in the development
> log.

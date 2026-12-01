# Validation Report

Validation date: 2026-12-01

## Executed command

`npm.cmd run check`

## Academic and structured-data results

- Passed: 7 units and 37 stable syllabus topics.
- Passed: every topic ID appears in its canonical unit note.
- Passed: 41 unique extracted question records from 2079, 2080, and 2081.
- Passed: every extracted record maps to an existing complete model-answer family.
- Passed: 19 canonical answer families cover all supplied PYQ variants.
- Passed: priority scores are present and within 0-100 for all 37 topics.
- Passed: 105 quizzes, each with four unique options, one valid answer index, and a substantive explanation.
- Passed: correct-answer positions are balanced 27/26/26/26.
- Passed: 84 flashcards and 56 active-recall prompts.
- Passed: three mocks each contain 3 ten-mark long questions and 9 five-mark short slots, consistent with the observed attempt rules.
- Passed: no TODO, TBD, lorem, dummy academic content, or incomplete placeholder section was found. HTML input placeholder attributes are intentional interface hints.

## Automated tests

Node test runner: 3 passed, 0 failed.

1. Source years, authenticity flag, and CSC468-to-CSC482 traceability.
2. Quiz option uniqueness and answer-index validity.
3. Mock structure and marks arithmetic.

## Build and syntax

- Passed: source `src/app.js` syntax check.
- Passed: production `docs/assets/app.js` syntax check.
- Passed: generated `docs/assets/data.js` syntax check.
- Passed: static production build.
- Build contains 17 rendered academic documents, 19 answer families, and 182 full-text search records.
- Passed: local HTTP server returned status 200 for `/`, `/assets/data.js`, and `/assets/app.js`.
- Passed: relative asset paths and hash routes do not depend on the domain root, supporting GitHub repository subpaths.
- Passed: original PNG papers are not copied to `docs/` and are excluded from Git commits by `.gitignore`.
- Passed: GitHub Actions build and deploy jobs completed successfully (run 46681415417).
- Passed: the live index, data asset, and application script each returned HTTP 200 from `https://sudeepsigdel.github.io/geographic-information-system-exam-prep/`.

## Interactive features implemented

- Quiz filtering, random selection, immediate and delayed feedback, scoring, incorrect review, retry pool, and local attempt history.
- Flashcard reveal, four ratings, due dates, difficult-card review, filters, shuffle, and persistence.
- Active-recall status tracking.
- Topic completion, confidence, bookmarks, last route, and progress export/import.
- Deterministic planner with priority/confidence weighting, breaks, and sleep protection.
- Mock selection checklist, timer, print layout, hidden guidance, and manual self-assessment.
- Global search, theme switch, responsive navigation, and print CSS.

## Unavailable or limited validation

- No installed Chrome/Edge command or browser-automation package was available, so visual regression and real-browser localStorage interaction tests were not executed. The client JavaScript was syntax-checked and its data logic was independently validated.
- No reliable PDF-generation tool was available. Self-contained printable HTML exports were generated instead.
- Mathematical expressions use readable plain text/monospace notation rather than a runtime KaTeX dependency. This keeps the site offline and CDN-free.
- ASCII examination diagrams were chosen for reliable offline/print rendering. Mermaid was not required.

## Production outputs

- `docs/` static GitHub Pages artifact.
- `exports/STUDY_GUIDE.html` (self-contained).
- `exports/REVISION_GUIDE.html` (self-contained).
- Three self-contained printable mock HTML files.

# Extraction Report

## Method

`syllabus.txt` was read directly as UTF-8/plain text. Each PNG paper was inspected at original resolution. Native text extraction was not applicable to image files, and visual transcription was sufficient, so no lossy automated OCR output was used as the canonical text.

## Extraction quality

| Source | Result | Confidence notes |
|---|---|---|
| `syllabus.txt` | Complete | High. One stray page number (`139`) was excluded from the academic hierarchy. The syllabus repeats numbering `5.2`; stable topic IDs correct the hierarchy without altering the source text. |
| `PYQs/74.png` | Complete | High. All questions, marks, year, code, and instructions readable. |
| `PYQs/75.png` | Complete | High for all academic text. Scan folds cross the page but do not obscure questions. |
| `PYQs/76.png` | Complete | High. All questions readable. |

## Normalization rules

- Original wording is retained in `data/questions.json`, with only spacing and obvious capitalization normalized.
- A question containing multiple commands under one printed question number remains one record unless the paper explicitly labels sub-questions (for example, question 12 a/b/c).
- Marks are copied only when printed or unambiguously derived from the printed group instruction. Sub-mark distributions such as `(3+2)` are retained.
- Page number is `1` for every supplied single-page image.
- Short-note alternatives in question 12 are represented separately because each is an independently selectable 2.5-mark prompt.
- Topic mapping is analytical metadata, not original paper text.

## Examination pattern extracted from all three papers

- Full marks: 60 (confirmed).
- Pass marks: 24 (confirmed).
- Duration: 3 hours (confirmed).
- Long-answer group: 3 provided, attempt any 2, 10 marks each (confirmed).
- Short-answer group: questions 4 through 12, attempt any 8, 5 marks per selected question (confirmed).
- Question 12: write short notes on any 2 of 3 alternatives, 2.5 marks each (confirmed).

## Uncertainties

- Printed course code differs from the supplied syllabus code. This is preserved as `course_code_source: CSC468` and `course_code_target: CSC482`.
- No official marking scheme was supplied. All later answer rubrics are explicitly illustrative.
- The filenames `74.png`, `75.png`, and `76.png` do not encode the printed years; the printed headers are used instead.

## Source integrity

The original syllabus and paper images remain unchanged. Public deployment will exclude the original paper scans by default because redistribution authorization was not provided; extracted question text and original educational explanations are suitable for the generated study platform.

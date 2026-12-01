# GIS Exam Desk: TU B.Sc. CSIT CSC482

A dependency-light static exam-preparation platform generated from the supplied TU syllabus and authentic 2079-2081 question papers. It covers all seven units, previous-year model answers, evidence-based priorities, quizzes, flashcards, active recall, numerical practice, mock exams, revision plans, and browser-local progress.

## Identified academic context

- Subject: Geographical Information System
- Syllabus course code: CSC482
- Semester: VIII
- Theory pattern: 60 marks, pass 24, 3 hours
- Papers analyzed: 2079, 2080, 2081
- Printed paper code: CSC468 (retained and explicitly flagged as a mismatch)

## Local use

```powershell
npm.cmd run check
npm.cmd run serve
```

Open `http://localhost:4173`. The generated site is in `docs/`. `npm install` is unnecessary because the project has no third-party runtime or build dependencies; `npm ci` remains valid in CI using the lockfile.

## Academic sources and public deployment

Original source files are never modified. Paper scans are excluded by `.gitignore` because redistribution permission was not supplied. The deployed site contains transcribed question text, analytical metadata, and original educational explanations, not the source images.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` validates, builds, and deploys `docs/` on pushes to `main` or manual dispatch. Relative asset URLs and hash navigation work under a repository subpath.

- Repository: https://github.com/SudeepSigdel/geographic-information-system-exam-prep
- Live site: https://sudeepsigdel.github.io/geographic-information-system-exam-prep/

To connect a fresh local clone manually:

```powershell
git remote add origin https://github.com/SudeepSigdel/geographic-information-system-exam-prep.git
git push -u origin main
```

In GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions** if it is not selected automatically. The workflow deployment output provides the verified URL.

## Offline resources

- `exports/STUDY_GUIDE.html`
- `exports/REVISION_GUIDE.html`
- `exports/MOCK-HIGH-YIELD.html`
- `exports/MOCK-BALANCED.html`
- `exports/MOCK-CHALLENGING.html`

These files are self-contained and use no CDN dependencies.

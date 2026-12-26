# Adding or updating a program

1. Confirm the amount, deadline and rules on the official page.
2. Copy the format of an existing entry in programs.json.
3. Write a one-line summary of what it is about, then the main requirements as
   short bullets. Use only what the official pages say. For the summary, read the
   program's About page and say what makes it different. Keep it under 75
   characters in both languages, so it fits on one line. Always include any work
   commitment, or anything that can become a loan.
4. Write all text in English and Spanish.
5. Set lastVerified to the day you checked the official page.

Status:
- confirmed: the official page gives an upcoming deadline
- unconfirmed: only last cycle's dates are known (use lastCycle)
- closed: closed, with no dates known

Fields:
- topics: the subjects it covers, using the names in RELATED in app.js. They
  decide which page shows it (see SECTIONS in app.js) and which choices in the
  Major list find it. Use topics from only one page, the best fit, so nothing is
  listed twice.
- anyMajor: true if it is open to every major. These show on every page, and
  topics are not needed.
- latinoFocused: true if it is for, or run by a group focused on, Latinos
- dacaOrUndocumented: true only if the official rules support it. Not shown on the
  site now, but keep it filled in.

If official pages disagree on a deadline, show the earlier date and add a note.
If the college must nominate the student, say so and note that the college's own
deadline is earlier.
Leave out graduate-only programs.

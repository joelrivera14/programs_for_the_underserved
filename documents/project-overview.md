# Project overview

¡Ponte las pilas! is a website listing scholarships and grants for New York
high school and college students, in English and Spanish. It covers STEM,
social sciences, law and health. Open to all students.

Files:
- index.html: the home page, with a box for each category
- stem.html: STEM programs
- social-sciences.html: social science programs
- law.html: law, criminal justice, forensics and law enforcement programs
- health.html: nursing, medicine, dental and other health programs
- styles.css: the design
- fonts/: Sansita Swashed (logo), Sansita (headings) and Asap (text), with their licenses
- app.js: page text in both languages, search, filters, hiding expired programs
- programs.json: the scholarship listings for every page

How it works:
- Text shown on the pages comes from TEXT in app.js, which replaces the text in
  the HTML. Change both.
- The top bar is repeated in all five HTML files. Change it in each one.
- Colors are at the top of styles.css: yellow for home, green for STEM, red for
  social sciences, navy for law, purple for
  health.
- The logo is the name only. No battery or other picture.

Preview: open this folder in VS Code and click Go Live.
If you see a list of folders, add /programs_for_the_underserved/ to the address.
Double-clicking index.html will not load the programs.

If VS Code says a file on disk is newer, use Revert File, not Overwrite.

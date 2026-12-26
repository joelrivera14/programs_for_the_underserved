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
- Each category page lists its own programs first, then any-major ones. In each
  group: nearest deadline first, then unconfirmed dates, then closed.
- The Major list comes from SECTIONS and the "major_" names in app.js. Picking a
  major shows only that major's programs.
- "Go to official page" opens a new tab.
- For colors and layout, see design.md.

To add a category: copy a category page, then add its tile in index.html, its
text and SECTIONS entry in app.js, and its colors in styles.css.

Preview: open this folder in VS Code and click Go Live.
If you see a list of folders, add /programs_for_the_underserved/ to the address.
Double-clicking index.html will not load the programs.

If VS Code says a file on disk is newer, use Revert File, not Overwrite.

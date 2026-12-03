# Equitable Instruction by Design — Teaching Design Studio

An interactive resource for instructors at the Berkeley School of Education. Choose a teaching topic, explore a concrete example, and make a plan for one change.

The planner updates as you write. Topic choices show matching sample answers and examples. Drafts stay in the visitor’s browser, with text download, clipboard copying, and printing. Examples include instructions and editable HTML pages for bCourses or Canvas.

## Editing and hosting

Edit index.html for the page wording, examples.js for the examples and sample answers, app.js for interactions, and style.css for appearance. Run node prepare.mjs after changing example templates. No dependency installation or build step is required.

GitHub Pages publishes main from the repository root. Keep .nojekyll so the files are served as written. The original Berkeley report resource remains in its separate repository.

The site has no analytics, external scripts, database, or form submission. Visitor notes are saved locally and are not collected. The working draft requests no search indexing, which is a discoverability preference, not access control.

All sample pages and plans are new adaptations of ideas documented in the project. They are not private faculty assignments or evidence of improved student outcomes. Review course-specific content and access arrangements before using a template with students.

## Clear paths to materials

The page begins with three teaching tasks. Each leads to a complete worked example, a blank template, direct copying and page download, and optional adaptation in the planner. Activity links can include ?activity=discussion, ?activity=assignment, or ?activity=week. No questions are required. The project monogram is EIbD.

Worked examples are newly authored illustrations, with course-specific review steps next to each one. Copy and download controls use the currently selected example or template. Run node prepare.mjs to regenerate all six standalone pages after editing them.

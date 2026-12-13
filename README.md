# Equitable Instruction by Design — Teaching Design Studio

An interactive resource for instructors at the Berkeley School of Education. Start with a teaching question, design one activity, or map a course. The three routes share examples, a private teaching plan, and portable pages for bCourses or Canvas.

The planner updates as you write. Topic choices show matching sample answers and examples. Drafts stay in the visitor’s browser, with text download, clipboard copying, and printing. Examples include instructions and editable HTML pages for bCourses or Canvas.

## Editing and hosting

Edit index.html for page wording, examples.js for the examples and sample answers, app.js for the main interactions, and style.css for the resource site appearance. template-design.js renders the portable Berkeley-styled HTML pages. landing-builder.js manages the course-home form, preview data, and its separate browser draft. Run node prepare.mjs after changing template renderers or examples. No dependency installation or build step is required.

GitHub Pages publishes main from the repository root. Keep .nojekyll so the files are served as written. The original Berkeley report resource remains in its separate repository.

The site has no analytics, external scripts, database, or form submission. Visitor notes are saved locally and are not collected. The working draft requests no search indexing, which is a discoverability preference, not access control.

All sample pages and plans are new adaptations of ideas documented in the project. They are not private faculty assignments or evidence of improved student outcomes. Review course-specific content and access arrangements before using a template with students.

## Guided design and course planning

- `#guide` offers six situations and an original question. Each example has two editable learning goals. The five steps move from existing strengths to a goal, evidence of learning, participation and an activity or course map. `#guide-reading` opens the large-class example and `#guide-own` opens a blank inquiry.
- `#course` opens a separate draft for purpose, goals, culminating work, modules, participation and support. The final step prepares the first weekly page and hands the map to the editable course home builder. Changes to an exported copy are independent of the map.
- `#review` opens the faculty review prompts. Instructors may try an example without a course in mind.

`situations.js` contains the illustrated teaching situations. `planning.js` transforms draft text into plans and student pages. `design.js` connects these routes to the existing planner and home builder. `design.css` styles the entrance and guided tools. When releasing changes, update the asset query strings in `index.html` together.

The guide uses an independent `eid-inquiry-v1-<id>` browser draft per situation. The map uses `eid-course-map-v1`. Instructor observations and evidence notes belong to personal downloads. Student pages use only the selected student-facing fields. All prompts and samples work locally without AI requests or an account. No draft text is included in links.

## Direct paths to materials

Direct links below the three starting points open a discussion, assignment, weekly page, or course home page. Each example has direct HTML/text copying, HTML download, and optional adaptation in the planner. Activity links can include ?activity=discussion, ?activity=assignment, ?activity=week, or ?activity=home. Add &view=template to open the template view. No questions are required. The project monogram is EIbD.

Worked examples are newly authored illustrations, with course-specific review steps next to each one. The course-home example adapts the supplied EIbD workshop page without private links, photos, or contacts. Copy and download controls use the currently selected example or template. Run node prepare.mjs to regenerate all eight standalone pages after editing them.

The landing page form supports course details, optional syllabus/help links, and 1–24 modules. Text is escaped. Links accept http/https URLs or /courses/ paths, which are resolved to bcourses.berkeley.edu. Invalid and empty links are omitted, with visible validation messages. Drafts use eid-course-home-v1 in localStorage; the original planner key remains eid-teaching-studio-v1. Neither draft is sent to a server.

Course-page exports use inline styles, actual anchor links, and native details/summary disclosures. They contain no JavaScript, forms, external CSS, photos, or icon dependencies. Essential task instructions stay visible. The setup guide at guides/course-home-setup.html covers customization, the bCourses HTML editor, Student View, and selecting a Front Page. Current colors and HTML elements were checked against Berkeley’s brand palette and Canvas’s allowlist. A saved page still needs review in the instructor’s actual bCourses course; this resource does not create modules or publish course content.


## Checks

Run `node checks/planning.mjs` to verify all 36 scenario paths, draft restoration, custom questions, first-week defaults, escaping and separation of instructor notes from student pages.

Run `node prepare.mjs` followed by `node checks/templates.mjs`. The check verifies all eight generated pages, working anchor targets, escaping of custom text, accepted and rejected URLs, and exclusion of private reference assets and executable HTML. Browser QA also covers the live form, keyboard controls, module changes, browser saving, copies/downloads, and phone layout.


## Project report

The standalone 2026 project report is published at `/report/` through the same GitHub Pages deployment. It documents the workshop sequence, eight course design accounts, six December follow-up responses, lessons, evidence limits, and proposed next steps. The report links back to the studio; About and the footer link to the report. The original Berkeley-hosted site stays available. See report/README.md for maintenance and source notes.


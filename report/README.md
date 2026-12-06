# Equitable Instruction by Design — 2026 project report

GitHub Pages serves this report at https://joserlizarraga.github.io/equitable-instruction-design-studio/report/ through the existing deployment from `main` at the repository root. The original Berkeley-hosted site remains unchanged.

`index.html` is a standalone report with inline CSS and JavaScript. It includes the four July workshop accounts, all eight course cases from the earlier resource, six paraphrased December follow-up responses, lessons, evidence limits, and proposed next steps. It has native expandable accounts, filters for follow-up themes, and print styles. The complete text remains available when JavaScript is disabled.

## Editing

Edit report prose, styles, and the public follow-up paraphrases in `build_report.py`. Snapshot dates and cohort size are in `report_metadata.py`; response and status totals are derived from the paraphrased accounts. Course-case, source-guide, and workshop data are in `cases.json`, `sources.json`, and `weeks.json`; those files are generalized public-facing material from the earlier site. Run `python build_report.py` in this folder to regenerate `index.html`, followed by `python check_report.py`.

Follow-up source snapshot: Faculty Fellows Teaching Follow-Up, responses received December 2–4, 2026. Report updated December 6, 2026. All six fellows responded: five selected that they had tried or adapted an idea; one selected “not yet” while describing a landing-page navigation update. One final prompt was unanswered. The report keeps these distinctions and identifies the accounts as faculty reports, rather than independently assessed student outcomes.

Respondent names, course identifiers, private URLs, raw survey exports, and identifiable images are excluded. The source response sheet is not embedded or linked. Local colleagues may still recognize an account from a small project. Do not add raw responses to this public repository.

The conceptual references explain the report’s framing, not a claim that every project activity was participatory design research. The Teaching Design Studio is linked as an adaptable resource; its new templates are not additional outcome evidence.

## Verification

The report checks cover identifiers, internal links, accessibility references, account counts, JavaScript syntax, and private-data exclusions. Browser QA covers theme filters, keyboard-operated disclosures, links between cases and follow-up accounts, the resource link, and the phone layout.



## Faculty report-out graphics

The follow-up section includes a six-response implementation summary, a bar chart of changes mentioned in the open-text answers, and a concrete before/after example of paired organizational analysis. The web graphics use readable HTML with text values; color is supplementary. Counts preserve the five tried/adapted selections and one “not yet” selection.

`report_graphics.py` builds the graphic markup and reusable 16:9 SVGs in `graphics/`. `graphics/data.json` records counts and public account references. Change themes are interpretive coding, overlap, and include navigation described by the “not yet” respondent. They are not separate checkbox answers or independently verified outcomes.

Each graphic offers Open SVG and a browser-generated 2400×1350 PNG for slides. Exported graphics include their source note and evidence qualification. PNG export needs the site’s SVG assets and browser JavaScript; the main report content and visual summaries remain readable without JavaScript. Regenerate with `python build_report.py` and run both `python check_report.py` and `python check_graphics.py` after edits.


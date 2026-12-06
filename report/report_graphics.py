"""Build public, reusable report graphics from the report's paraphrased snapshot."""
from pathlib import Path
from html import escape
import hashlib
import json
import xml.etree.ElementTree as ET
from report_metadata import FOLLOW_UP_PERIOD, REPORT_UPDATED_DATE

BLUE = '#002676'
GOLD = '#FDB515'
INK = '#172a3c'
MUTED = '#4c5e70'
LINE = '#cbd5e1'
WASH = '#f1f5fa'
SVG = 'http://www.w3.org/2000/svg'
ET.register_namespace('', SVG)

# Interpretive coding of the open-text change descriptions. Categories can overlap.
CHANGE_THEMES = [
    ('Collaboration & grouping', ['project', 'comparison', 'relevance']),
    ('bCourses organization & navigation', ['relevance', 'access', 'landing', 'modules']),
    ('Assignments linked to professional development', ['relevance']),
    ('Captioned instructional video', ['access']),
]

def node(parent, tag, text=None, **attrs):
    item = ET.SubElement(parent, '{' + SVG + '}' + tag, {k.replace('_', '-'): str(v) for k, v in attrs.items()})
    if text is not None:
        item.text = str(text)
    return item

def text(parent, x, y, value, size=28, color=INK, weight='400', anchor='start'):
    return node(parent, 'text', value, x=x, y=y, font_size=size, fill=color, font_weight=weight, text_anchor=anchor)

def lines(parent, x, y, values, size=28, color=INK, weight='400', spacing=38):
    for index, value in enumerate(values):
        text(parent, x, y + index * spacing, value, size, color, weight)

def rect(parent, x, y, width, height, fill, stroke=None, radius=0, stroke_width=1):
    attrs = dict(x=x, y=y, width=width, height=height, fill=fill, rx=radius)
    if stroke:
        attrs.update(stroke=stroke, stroke_width=stroke_width)
    return node(parent, 'rect', **attrs)

def graphic(identifier, title, description):
    root = ET.Element('{' + SVG + '}svg', {
        'viewBox': '0 0 1200 675', 'width': '1200', 'height': '675',
        'role': 'img', 'aria-labelledby': identifier + '-title ' + identifier + '-desc',
        'font-family': 'Arial, sans-serif',
    })
    node(root, 'title', title, id=identifier + '-title')
    node(root, 'desc', description, id=identifier + '-desc')
    rect(root, 0, 0, 1200, 675, '#ffffff')
    rect(root, 0, 0, 1200, 105, BLUE)
    rect(root, 0, 105, 1200, 7, GOLD)
    text(root, 58, 44, 'EIbD  |  Berkeley School of Education', 23, '#ffffff', '700')
    text(root, 58, 81, f'Faculty Fellows follow-up · {FOLLOW_UP_PERIOD}', 22, '#e0eaff')
    text(root, 58, 173, title, 40, BLUE, '700')
    return root

def status_svg(total, tried, not_yet):
    root = graphic('implementation', 'What faculty reported trying',
                   f'{total} follow-up responses: {tried} selected tried or adapted an idea; {not_yet} selected not yet. The not-yet response also described a landing-page update.')
    text(root, 58, 217, f'Each block represents one of the {total} responses.', 26, MUTED)
    gap, start, width = 17, 58, (1084 - 17 * (total - 1)) / total
    for index in range(total):
        fill = BLUE if index < tried else '#fff6da'
        stroke = BLUE if index < tried else '#916000'
        rect(root, start + index * (width + gap), 260, width, 108, fill, stroke, 6, 3)
    text(root, 58, 430, str(tried), 59, BLUE, '700')
    text(root, 112, 427, 'tried or adapted an idea', 29, INK, '700')
    text(root, 788, 430, str(not_yet), 59, '#785000', '700')
    text(root, 842, 427, 'selected “not yet”', 28, INK, '700')
    lines(root, 58, 495, ['The “not yet” response also described a landing-page navigation update.',
                         'Its status is retained; it is separate from the tried/adapted count.'], 26, MUTED, spacing=38)
    text(root, 58, 620, f'Source: Faculty Fellows teaching follow-up · n = {total} · Faculty self-reports', 22, MUTED)
    return root

def changes_svg(total, themes):
    root = graphic('changes', 'Changes mentioned in the follow-up',
                   '; '.join(f'{name}: {count} of {total} responses' for name, count, _ in themes) + '. Categories overlap and summarize open-text answers.')
    text(root, 58, 217, f'Number of responses mentioning each change · out of {total}', 26, MUTED)
    x0, plot_width = 596, 486
    for tick in range(total + 1):
        x = x0 + plot_width * tick / total
        node(root, 'line', x1=x, y1=244, x2=x, y2=535, stroke=LINE, stroke_width=1)
        text(root, x, 568, str(tick), 24, MUTED, anchor='middle')
    label_lines = [
        ['Collaboration & grouping'],
        ['bCourses organization', '& navigation'],
        ['Assignments linked to', 'professional development'],
        ['Captioned instructional video'],
    ]
    for index, ((_, count, _), label) in enumerate(zip(themes, label_lines)):
        y = 251 + index * 77
        lines(root, 58, y + (25 if len(label) == 1 else 12), label, 27, INK, '600', 31)
        rect(root, x0, y - 3, plot_width * count / total, 43, BLUE, radius=3)
        text(root, x0 + plot_width * count / total + 14, y + 28, str(count), 28, BLUE, '700')
    text(root, 58, 614, 'Categories overlap. These are coded mentions, not measured learning outcomes.', 23, MUTED)
    text(root, 58, 650, f'Source: {total} open-text change descriptions · {FOLLOW_UP_PERIOD}', 22, MUTED)
    return root

def comparison_svg():
    root = graphic('comparison', 'One assignment, redesigned for comparison',
                   'Earlier task: individual analysis of one organization. Revised task: pairs compare different organizations and connect the comparison to course ideas, with time across three to four class sessions. Implementation was reported by the instructor; student outcomes were not independently assessed.')
    text(root, 58, 216, 'A concrete example of faculty-reported implementation', 26, MUTED)
    rect(root, 58, 258, 430, 245, WASH, LINE, 6)
    rect(root, 570, 258, 572, 245, '#eef4ff', LINE, 6)
    rect(root, 570, 258, 572, 7, GOLD)
    text(root, 83, 304, 'EARLIER TASK', 23, MUTED, '700')
    lines(root, 83, 357, ['Individual analysis', 'of one organization'], 34, BLUE, '700', 43)
    text(root, 595, 304, 'REVISED TASK', 23, MUTED, '700')
    lines(root, 595, 357, ['Pairs compare different', 'organizational settings'], 34, BLUE, '700', 43)
    lines(root, 595, 451, ['Time to compare across', '3–4 class sessions'], 26, MUTED, spacing=34)
    node(root, 'line', x1=503, y1=380, x2=548, y2=380, stroke=BLUE, stroke_width=4)
    node(root, 'path', d='M 537 370 L 550 380 L 537 390', fill='none', stroke=BLUE, stroke_width=4)
    lines(root, 58, 555, ['The instructor reported that students found the comparison helpful.',
                         'This illustrates a task revision, not a verified effect on student learning.'], 25, MUTED, spacing=37)
    text(root, 58, 650, 'Source: A December faculty follow-up account · Paraphrased; identifying details omitted', 22, MUTED)
    return root

def save(root, output, filename):
    content = ET.tostring(root, encoding='utf-8', xml_declaration=True)
    (output / filename).write_bytes(content)
    return 'graphics/' + filename + '?v=' + hashlib.sha256(content).hexdigest()[:10]

def export_controls(file, name, label):
    return f'''<div class="graphic-actions"><button type="button" class="button outline small" data-graphic-download="{escape(name)}" data-graphic-file="{escape(file)}" aria-label="Save {escape(label)} as PNG" hidden>Save PNG for slides</button><a href="{escape(file)}" target="_blank" rel="noopener" aria-label="Open {escape(label)} as SVG">Open SVG</a></div>'''

def build_graphics(root, rows):
    output = Path(root) / 'graphics'
    output.mkdir(exist_ok=True)
    row_ids = {row['id'] for row in rows}
    total = len(rows)
    tried = sum(row['status'] == 'Tried or adapted an idea' for row in rows)
    not_yet = sum(row['status'] == 'Selected “not yet”' for row in rows)
    assert tried + not_yet == total, 'Review status categories before updating the graphics.'
    themes = []
    for label, members in CHANGE_THEMES:
        assert set(members) <= row_ids, 'A graphics category references a missing follow-up account.'
        themes.append((label, len(set(members)), members))
    assets = {
        'implementation': save(status_svg(total, tried, not_yet), output, 'implementation-status.svg'),
        'changes': save(changes_svg(total, themes), output, 'reported-changes.svg'),
        'comparison': save(comparison_svg(), output, 'paired-analysis.svg'),
    }
    public_data = {
        'source': f'Faculty Fellows teaching follow-up, {FOLLOW_UP_PERIOD}',
        'report_updated': REPORT_UPDATED_DATE,
        'responses': total, 'selected_tried_or_adapted': tried, 'selected_not_yet': not_yet,
        'status_note': 'The not-yet response also described a landing-page navigation update. The original status is retained.',
        'coding_note': 'Categories summarize the open-text change descriptions. Categories overlap; counts are mentions in responses, not measured student outcomes.',
        'changes': [{'label': label, 'responses': count, 'account_ids': ['follow-' + member for member in members]} for label, count, members in themes],
    }
    (output / 'data.json').write_text(json.dumps(public_data, ensure_ascii=False, indent=2) + '\n')
    bars = ''.join(f'''<li><div class="change-bar-label"><span>{escape(label)}</span><strong>{count} of {total}</strong></div><div class="change-bar-track" aria-hidden="true"><span style="width:{count / total * 100:g}%"></span></div></li>''' for label, count, _ in themes)
    blocks = ''.join('<span class="response-unit' + (' not-yet' if index >= tried else '') + '"></span>' for index in range(total))
    html = f'''<div class="report-graphics" id="faculty-graphics"><p class="graphics-intro">Faculty follow-up at a glance</p><div class="graphics-grid">
<figure class="report-graphic" aria-labelledby="graphic-status-title" aria-describedby="graphic-status-caption"><h3 id="graphic-status-title">What faculty reported trying</h3><p class="graphic-measure">Each block represents one of the {total} responses.</p><div class="response-units" style="--response-count:{total}" aria-hidden="true">{blocks}</div><dl class="implementation-counts"><div><dt>{tried}</dt><dd>selected “tried or adapted an idea”</dd></div><div><dt>{not_yet}</dt><dd>selected “not yet”</dd></div></dl><figcaption id="graphic-status-caption">The “not yet” response also described a landing-page navigation update. Its original status is retained.</figcaption>{export_controls(assets['implementation'], 'implementation-summary', 'implementation summary')}</figure>
<figure class="report-graphic" aria-labelledby="graphic-changes-title" aria-describedby="graphic-changes-caption"><h3 id="graphic-changes-title">Changes mentioned</h3><p class="graphic-measure">Responses mentioning each change · out of {total}</p><ul class="change-bars">{bars}</ul><figcaption id="graphic-changes-caption">Categories overlap. Counts summarize the open-text descriptions; they are not separate survey checkboxes or measures of impact.</figcaption>{export_controls(assets['changes'], 'reported-changes', 'reported changes graphic')}<details class="coding-note"><summary>How the changes were counted</summary><p>Collaboration and grouping appear in {themes[0][1]} accounts. Course organization and navigation appear in {themes[1][1]}, including the “not yet” response. One account describes assignments’ professional relevance; one describes captioned video. A response can appear in several categories.</p><p>These are interpretive categories applied to the {total} change descriptions. <a href="graphics/data.json" target="_blank" rel="noopener">View the counts and account references</a>.</p></details></figure></div>
<figure class="design-graphic" aria-labelledby="graphic-design-title"><div class="design-graphic-heading"><div><p class="evidence-label">One design change in practice</p><h3 id="graphic-design-title">A reason to compare ideas.</h3></div><a href="#follow-comparison">Read the faculty account</a></div><div class="design-change"><div><p class="design-stage">Earlier task</p><h4>Individual analysis of one organization</h4><p>Each student worked within one organizational setting.</p></div><svg class="design-connector" aria-hidden="true" viewBox="0 0 60 40"><path d="M 5 20 H 50 M 39 9 L 51 20 L 39 31" fill="none" stroke="currentColor" stroke-width="3"/></svg><div><p class="design-stage">Revised task</p><h4>Pairs compare different organizations</h4><p>Students connected the comparison to course ideas, with time across <strong>3–4 class sessions</strong>.</p></div></div><figcaption>The instructor reported that students found the comparison helpful. This is a faculty-reported task revision; student outcomes were not independently assessed.</figcaption>{export_controls(assets['comparison'], 'paired-analysis', 'paired analysis example')}</figure>
<p class="graphics-source">Source: Faculty Fellows teaching follow-up · {FOLLOW_UP_PERIOD} · {total} responses. Graphics use paraphrases and omit respondent names.</p><p class="graphic-export-status" id="graphic-export-status" role="status" aria-live="polite"></p></div>'''
    return html, assets, public_data

GRAPHICS_CSS = r'''
.report-graphics{margin:0 0 28px}.graphics-intro{font-size:1.1rem;font-weight:700;color:var(--blue);margin:0 0 18px}.graphics-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:24px;align-items:start}.report-graphic{margin:0;padding:25px;border:1px solid var(--line);border-top:4px solid var(--blue);border-radius:5px;background:#fff;min-width:0}.report-graphic h3{font-size:1.4rem;margin-bottom:9px}.graphic-measure{font-size:1rem;color:var(--muted);margin-bottom:20px}.response-units{display:grid;grid-template-columns:repeat(var(--response-count),minmax(0,1fr));gap:10px;margin:25px 0}.response-unit{display:block;height:66px;background:var(--blue);border:2px solid var(--blue);border-radius:4px}.response-unit.not-yet{background:#fff6da;border-color:#916000}.implementation-counts{margin:0}.implementation-counts>div{display:grid;grid-template-columns:40px 1fr;gap:13px;align-items:start;margin-bottom:18px}.implementation-counts dt{font-size:2rem;line-height:1.2;font-weight:750;color:var(--blue)}.implementation-counts>div:last-child dt{color:#785000}.implementation-counts dd{margin:0;font-size:1rem;line-height:1.5}.report-graphic figcaption,.design-graphic figcaption{font-size:1rem;line-height:1.65;color:var(--muted);margin:20px 0 0}.graphic-actions{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:22px}.graphic-actions a{font-size:.875rem;font-weight:650}.change-bars{padding:0;list-style:none;margin:0}.change-bars>li{margin:0 0 21px}.change-bars>li:last-child{margin-bottom:0}.change-bar-label{display:flex;justify-content:space-between;gap:20px;margin-bottom:8px;font-size:1rem;line-height:1.5}.change-bar-label>span{max-width:80%}.change-bar-label strong{font-size:1rem;color:var(--blue);white-space:nowrap}.change-bar-track{height:15px;border-radius:3px;background:#e8eef6;overflow:hidden}.change-bar-track>span{height:100%;display:block;border-radius:3px;background:var(--blue)}.coding-note{margin-top:20px;padding:13px 0 0;border-bottom:0!important}.coding-note summary{font-size:.875rem;min-height:28px}.coding-note p{font-size:1rem;color:var(--muted)}.design-graphic{border:1px solid var(--line);border-left:4px solid var(--gold);border-radius:4px;background:#f7f9fd;margin:24px 0 0;padding:24px}.design-graphic-heading{display:flex;justify-content:space-between;align-items:start;gap:30px;margin-bottom:20px}.design-graphic-heading h3{font-size:1.45rem;margin:7px 0 0}.design-graphic-heading>a{font-size:.875rem;font-weight:650;flex:none;padding:7px 0}.design-change{display:grid;grid-template-columns:1fr 55px 1.35fr;gap:20px;align-items:center}.design-change>div{padding:20px;background:#fff;border:1px solid var(--line);border-radius:4px}.design-change>div:last-child{border-top:4px solid var(--gold)}.design-stage{font-size:.875rem;line-height:1.5;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);font-weight:700;margin-bottom:10px}.design-change h4{font-size:1.2rem;line-height:1.4;color:var(--blue);margin-bottom:10px}.design-change p:last-child{font-size:1rem;margin:0;color:var(--muted)}.design-connector{width:55px;height:40px;display:block;color:var(--blue)}.graphics-source{font-size:.875rem;color:var(--muted);margin:16px 0 0}.graphic-export-status{font-size:1rem;margin-top:15px;color:var(--teal);padding:12px 16px;border-left:3px solid var(--teal);background:var(--pale)}.graphic-export-status:empty{display:none}.accounts-heading{font-size:1.4rem;line-height:1.4;margin:30px 0 5px}
@media(max-width:850px){.graphics-grid{gap:20px}.report-graphic{padding:22px}.design-change{gap:15px;grid-template-columns:1fr 35px 1.2fr}.design-connector{width:35px}.design-change>div{padding:17px}}
@media(max-width:700px){.graphics-grid{grid-template-columns:1fr}.report-graphic{padding:23px 20px}.design-graphic{padding:22px 20px}.design-graphic-heading{display:block}.design-graphic-heading>a{display:inline-block;margin-top:12px}.design-change{grid-template-columns:1fr;gap:14px}.design-connector{width:36px;height:36px;transform:rotate(90deg);margin:0 auto}.design-change>div{padding:20px}.graphic-actions{gap:18px}.graphic-actions button{font-size:.875rem}.response-unit{height:62px}}
@media print{.report-graphics{print-color-adjust:exact;-webkit-print-color-adjust:exact}.graphics-grid{display:block}.report-graphic,.design-graphic{break-inside:avoid;margin-bottom:18px;background:#fff}.graphic-actions,.graphic-export-status,.coding-note{display:none!important}.report-graphic h3,.design-graphic h3{font-size:15pt}.graphic-measure,.change-bar-label,.change-bar-label strong,.implementation-counts dd,.report-graphic figcaption,.design-graphic figcaption{font-size:10pt}.graphics-source{font-size:9pt}.design-change{grid-template-columns:1fr 40px 1.3fr;gap:15px}.design-change>div{padding:14px}.design-connector{transform:none;width:40px;height:35px}.design-graphic-heading>a{display:none}.design-change h4{font-size:12pt}.design-change p:last-child{font-size:10pt}}
'''

GRAPHICS_JS = r'''
// Export the same public SVG used in the report as a high-resolution PNG for slides.
document.querySelectorAll('[data-graphic-download]').forEach(button=>{
 button.hidden=false;
 button.addEventListener('click',async()=>{
  const status=document.getElementById('graphic-export-status');
  const label=button.textContent;button.disabled=true;button.textContent='Preparing PNG…';
  let imageURL,pngURL;
  try{
   const response=await fetch(new URL(button.dataset.graphicFile,location.href));
   if(!response.ok)throw new Error('The graphic could not be loaded.');
   const svg=await response.text();
   imageURL=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
   const image=new Image();
   await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=imageURL;});
   const canvas=document.createElement('canvas');canvas.width=2400;canvas.height=1350;
   const context=canvas.getContext('2d');if(!context)throw new Error('PNG export is unavailable.');
   context.fillStyle='#ffffff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(image,0,0,canvas.width,canvas.height);
   const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
   if(!png)throw new Error('PNG export is unavailable.');
   pngURL=URL.createObjectURL(png);
   const download=document.createElement('a');download.href=pngURL;download.download='EIbD-'+button.dataset.graphicDownload+'-2026.png';
   document.body.append(download);download.click();download.remove();
   status.textContent='The PNG graphic was prepared for download. Its source note is included, so you can use it in slides.';
  }catch{
   status.textContent='PNG export is unavailable in this browser. Use Open SVG to view and save the graphic.';
  }finally{
   if(imageURL)URL.revokeObjectURL(imageURL);
   if(pngURL)setTimeout(()=>URL.revokeObjectURL(pngURL),5000);
   button.disabled=false;button.textContent=label;
  }
 });
});
'''


from pathlib import Path
import json
import re
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parent
data = json.loads((root / 'graphics/data.json').read_text())
html = (root / 'index.html').read_text()
assert (data['responses'], data['selected_tried_or_adapted'], data['selected_not_yet']) == (6, 5, 1)
assert [item['responses'] for item in data['changes']] == [3, 4, 1, 1]
assert data['source'].endswith('December 2–4, 2026')
assert data['report_updated'] == 'December 6, 2026'
assert 'follow-modules' in data['changes'][1]['account_ids'], 'The sixth account contributes to course organization'
assert '--response-count:6' in html and 'repeat(var(--response-count)' in html, 'All response units must share a row'
assert 'overlap' in data['coding_note']
for theme in data['changes']:
    assert len(set(theme['account_ids'])) == theme['responses']
    for identifier in theme['account_ids']:
        assert f'id="{identifier}"' in html, 'Coding references a missing account'
assert sum(theme['responses'] for theme in data['changes']) > data['responses'], 'Overlapping coding must not be presented as parts of one total'

ns = {'svg': 'http://www.w3.org/2000/svg'}
graphics = {}
for file in ['implementation-status.svg', 'reported-changes.svg', 'paired-analysis.svg']:
    source = (root / 'graphics' / file).read_text()
    svg = ET.fromstring(source)
    assert svg.attrib['viewBox'] == '0 0 1200 675'
    assert svg.find('svg:title', ns) is not None
    assert svg.find('svg:desc', ns) is not None
    assert not re.search(r'<(?:script|image|foreignObject)\b', source)
    assert 'docs.google.com' not in source
    assert 'December 2–4, 2026' in source and 'December 2–3, 2026' not in source
    assert file in html
    graphics[file] = svg

bars = [rect for rect in graphics['reported-changes.svg'].findall('svg:rect', ns) if rect.attrib.get('x') == '596' and rect.attrib.get('fill') == '#002676']
assert len(bars) == 4
expected = [486 * value / 6 for value in [3, 4, 1, 1]]
for rectangle, width in zip(bars, expected):
    assert abs(float(rectangle.attrib['width']) - width) < .001, 'A bar length does not match its count'
units = [rect for rect in graphics['implementation-status.svg'].findall('svg:rect', ns) if rect.attrib.get('y') == '260']
assert len(units) == 6
assert sum(rect.attrib['fill'] == '#002676' for rect in units) == 5
assert sum(rect.attrib['fill'] == '#fff6da' for rect in units) == 1
for path in re.findall(r'data-graphic-file="([^"]+)"', html):
    assert (root / path.split('?')[0]).is_file()
assert html.count('data-graphic-download=') == 3
assert 'canvas.width=2400;canvas.height=1350' in html
assert 'id="graphic-export-status" role="status"' in html
assert '3–4 class sessions' in html
print('Passed: five/one status distinction, overlapping theme counts, account references, accurate bar lengths, SVG accessibility, export assets, and slide dimensions.')


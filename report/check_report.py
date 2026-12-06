from pathlib import Path
from html.parser import HTMLParser
import re
import subprocess
import tempfile

root = Path(__file__).resolve().parent
source = (root / 'index.html').read_text()

class ReportCheck(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.targets, self.references = [], [], []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'a' and attrs.get('href', '').startswith('#'):
            self.targets.append(attrs['href'][1:])
        for key in ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for']:
            if attrs.get(key):
                self.references.extend(attrs[key].split())

parsed = ReportCheck()
parsed.feed(source)
assert len(parsed.ids) == len(set(parsed.ids)), 'Duplicate IDs'
assert set(parsed.targets + parsed.references) <= set(parsed.ids), 'Broken anchor or accessibility reference'
assert len(re.findall(r'class="follow-card"', source)) == 6, 'Expected six follow-up accounts'
assert 'All 6 Faculty Fellows responded' in source, 'Full-cohort coverage must be clear'
assert 'id="follow-modules"' in source and 'easier to manage, update, and access' in source, 'The sixth account must be included'
assert 'wants to reformat other course sites' in source, 'Future course changes must remain plans'
assert 'December 2–4, 2026' in source and 'Report updated: December 6, 2026' in source
assert not re.search(r'(?:five|Five|5) (?:December )?(?:follow-up responses|accounts|change descriptions)', source), 'Remove the previous response snapshot'
assert len(re.findall(r'class="course-case"', source)) == 8, 'Expected eight documented design accounts'
assert len(re.findall(r'class="lesson"', source)) == 5, 'Expected five lessons'
assert 'Selected “not yet”' in source, 'The original response status must stay visible'
assert 'did not think the improved organization contributed' in source, 'The mixed observation must remain visible'
assert 'No answer was provided to the final question' in source, 'Missing answers must not become recommendations'
assert 'docs.google.com/spreadsheets' not in source, 'Raw survey links must be excluded'
assert not re.search(r'\b[A-Z]{3,5}\s+\d{2,3}[A-Za-z]?\b', source), 'Course identifiers must be excluded'
assert not re.search(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}', source), 'Personal contact details must be excluded'
assert 'https://joserlizarraga.github.io/equitable-instruction-design-studio/' in source
assert source.count('aria-pressed="true"') == 1
script = re.search(r'<script>([\s\S]*?)</script>', source).group(1)
with tempfile.NamedTemporaryFile(mode='w', suffix='.js') as temporary:
    temporary.write(script)
    temporary.flush()
    checked = subprocess.run(['node', '--check', temporary.name], capture_output=True, text=True)
    assert checked.returncode == 0, checked.stderr
print('Passed: report anchors, accessibility references, account counts, status/observation fidelity, private-data exclusions, resource link, and JavaScript syntax.')


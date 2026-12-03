import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source=['template-design.js','examples.js'].map(path=>fs.readFileSync(path,'utf8')).join('\n');
const {templates,examples}=vm.runInNewContext(source+'\n({templates:EID_TEMPLATES,examples:EXAMPLES});',{URL});
let pages=0;
for(const [id,example] of Object.entries(examples)) for(const [folder,html] of [['templates',example.html],['examples',example.workedHtml]]) {
  assert(!/<(?:script|form|style|iframe|img)\b/i.test(html),id+' export must work without scripts, forms, or external assets');
  assert(!/\son\w+\s*=/i.test(html),id+' has an event handler');
  assert(html.includes('#002676') && html.includes('#FDB515'),id+' is missing the template palette');
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(ids).size,ids.length,id+' has duplicate anchor targets');
  for(const match of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(match[1]),id+' has a broken page link');
  assert(!/1554305|94751253|94751263|94751265/.test(html),'Private reference assets leaked');
  if(folder==='examples') assert(!/\[[^\]]+\]/.test(html),id+' worked example still has blank prompts');
  assert.equal(fs.readFileSync(folder+'/'+id+'.html','utf8'),templates.documentHTML(example.title,html,folder==='templates'?'Blank template':'Worked example'),'Run node prepare.mjs to refresh '+folder+'/'+id+'.html');
  pages++;
}
for(const invalid of ['javascript:alert(1)','data:text/html,<script>alert(1)</script>','//example.com','https://name:secret@example.com','/unrelated','https://example.com/has space']) assert.equal(templates.safeURL(invalid),'','Unsafe link accepted: '+invalid);
assert.equal(templates.safeURL('/courses/123/modules/456'),'https://bcourses.berkeley.edu/courses/123/modules/456');
assert.equal(templates.safeURL('https://bcourses.berkeley.edu/courses/123/pages/welcome'),'https://bcourses.berkeley.edu/courses/123/pages/welcome');
const draft=templates.emptyHome();
draft.title='<img src=x onerror=alert(1)> & "Our course"';
draft.welcome='Welcome <script>alert(1)</script>';draft.steps='Read the syllabus\nOpen the first module';
draft.modules=[{title:'Evidence & inquiry',description:'Bring a question.\nShare one source.',url:'/courses/123/modules/456'}];
draft.helpURL='javascript:alert(1)';
const output=templates.home(draft);
assert(output.includes('&lt;img src=x onerror=alert(1)&gt; &amp; &quot;Our course&quot;'));
assert(!/<(?:img|script)\b/i.test(output),'User input became executable HTML');
assert(!output.includes('href="javascript:'),'Invalid help link was exported');
assert(output.includes('href="https://bcourses.berkeley.edu/courses/123/modules/456"'));
assert(output.includes('Bring a question.<br>Share one source.'));
assert.equal((output.match(/<li /g)||[]).length,3,'Learning goals and first steps must preserve separate lines');
console.log('Passed: '+pages+' portable pages, anchor targets, generated files, private-asset checks, URL validation, and safe custom content.');

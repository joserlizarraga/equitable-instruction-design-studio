import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const inputs=['template-design.js','situations.js','planning.js'].map(path=>fs.readFileSync(path,'utf8')).join('\n');
const {cases,p,t}=vm.runInNewContext(inputs+'\n({cases:EID_SITUATIONS,p:EID_PLANNING,t:EID_TEMPLATES})',{URL});
assert.equal(cases.length,6);
assert.equal(new Set(cases.map(s=>s.id)).size,6);
const roundtrip=obj=>JSON.parse(JSON.stringify(obj));
const secret='PRIVATE REFLECTION';
const edits='<strong onclick="void(0)">My feedback</strong> & ideas';
const checkPage=html=>{
  assert(!/<(script|iframe|form|input|style|textarea)\b/i.test(html));
  assert(!html.includes(secret),'private notes appeared on student page');
  assert(!html.includes(edits),'unescaped field');
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(id));
};
let paths=0;
for(const s of cases){
  assert.match(s.id,/^[a-z]+$/);
  assert.equal(s.aims.length,2);
  const g=p.guide(s.id);
  g.keep=secret;
  const goals=new Set();
  for(const [index,a] of s.aims.entries()){
    const fields=[a.goal,...a.assignment,...a.discussion,...a.arc];
    assert(fields.every(x=>x.trim().length>0));
    assert.equal(a.arc.length,5);
    g.aim=index;
    const entry=g.tracks[index];
    goals.add(entry.goal);
    entry.evidence=secret;
    for(const mode of ['discussion','assignment']){
      g.mode=mode;
      const activity=p.activity(g);
      assert(activity.plain.includes(a.goal)&&activity.plain.includes(a[mode][1]));
      assert(!activity.plain.includes(secret));
      assert.equal(p.notes(g).change,entry[mode]);
      assert.equal(p.notes(g).notice,secret);
      assert(p.guideText(g).includes(secret));
      checkPage(activity.html);
      paths++;
    }
    entry.goal=edits;
    assert.equal(p.guide(g.id,roundtrip(g)).tracks[index].goal,edits);
    checkPage(p.activity(g).html);
    const c=p.mapFrom(g);
    assert.equal(c.goals,edits);
    assert.equal(c.modules.length,3);
    assert.equal(c.modules[1].description,a.arc[2]);
    assert.equal(p.week(c).during,entry.discussion);
    assert.equal(p.readCourse(roundtrip(c)).goals,edits);
    assert(p.mapText(c).includes(secret));
    checkPage(t.home(p.home(c)));
    checkPage(p.weekPage(c).html);
    assert(!p.weekPage(c).plain.includes(secret));
    paths++;
  }
  assert.equal(goals.size,2);
}
const own=p.guide('own');
assert.equal(own.question,'');
own.tracks[0].goal='Compare two approaches.';
own.tracks[0].discussion='Try a conversation.';
const c=p.mapFrom(own);
assert.equal(p.week(c).goal,'Compare two approaches.');
assert.equal(c.modules[0].description,'Try a conversation.');
c.week.goal='Special goal';
assert.equal(p.week(c).goal,'Special goal');
c.week.goal='';
assert.equal(p.week(c).goal,c.goals);
assert.equal(p.hasMap(p.fresh()),false);
assert.equal(p.readCourse({page:45,source:'?',modules:[],week:4}).modules.length,3);
assert.equal(p.guide('reading',{aim:9,page:-2,tracks:[null]}).aim,0);
console.log('Passed '+paths+' scenario paths, custom drafts, safe exports, first-week defaults and separation of student and instructor text.');

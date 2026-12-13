'use strict';
/* Plain text is the exchange format for plans. The public pages are assembled
   only from fields chosen for students, never from a whole instructor draft. */
const EID_PLANNING = (() => {
  const moduleTitles = ['Explore a question','Practice with feedback','Apply and revise'];
  const module = (title='',description='') => ({title,description,url:''});
  const fresh = () => ({
    page:0, source:'', title:'', welcome:'', goals:'', end:'', steps:'', access:'', support:'', notes:'',
    modules:moduleTitles.map(name=>module(name)), week:{title:'',goal:'',before:'',during:'',after:''}
  });
  const find = id => EID_SITUATIONS.find(c=>c.id===id);
  const firstLine = s => s.trim().split('\n')[0];
  const joined = (...items) => items.filter(v=>v && v.trim()).join('\n\n');
  const strFields = (base,data) => {
    const result = {...base};
    for(const key of Object.keys(base)) if(typeof base[key]==='string' && typeof data?.[key]==='string') result[key]=data[key];
    return result;
  };
  const page = n => Number.isInteger(n) && n>=0 && n<5 ? n : 0;
  function readCourse(data) {
    const base=fresh(), c=strFields(base,data);
    c.page=page(data?.page);
    if(!find(c.source) && c.source!=='own') c.source='';
    c.week=strFields(base.week,data?.week);
    if(Array.isArray(data?.modules) && data.modules.length) {
      c.modules=data.modules.slice(0,24).map(item=>strFields(module(),item));
    }
    return c;
  }
  function guide(id,data) {
    const s=find(id);
    const g=strFields({question:s?.question||'',keep:s?.strength||'',access:s?.access||''},data);
    g.id=id;
    g.page=page(data?.page);
    g.aim=s && data?.aim===1?1:0;
    g.mode=['discussion','assignment','course'].includes(data?.mode)?data.mode:'discussion';
    g.tracks=(s?.aims || [null]).map((a,i)=>strFields({
      goal:a?.goal||'', evidence:a?.evidence||'',
      discussionTitle:a?.discussion[0]||'',discussion:a?.discussion[1]||'',
      assignmentTitle:a?.assignment[0]||'',assignment:a?.assignment[1]||''
    },data?.tracks?.[i]));
    return g;
  }
  function mapFrom(g) {
    const s=find(g.id), t=g.tracks[g.aim], a=s?.aims[g.aim].arc;
    const c=fresh();
    c.source=g.id; c.title=s?.course||''; c.goals=t.goal; c.access=g.access;
    c.notes=joined(g.question,g.keep,t.evidence);
    if(a) {
      c.welcome=a[0]+' We will return to this question as we compare ideas, try them out and revise our work.';
      c.steps=a[4];
      c.end=a[3];
      c.modules=moduleTitles.map((label,i)=>module(label,a[i+1]));
      c.week.during=t.discussion;
      c.week.after='Save a short note on what you would keep, change, or investigate next. Bring it to the next meeting.';
    } else {
      c.week.during=t.discussion;
      c.modules[0].description=t.discussion.slice(0,4000);
      c.end=t.assignment;
    }
    return c;
  }
  function hasMap(c) {
    return [c.source,c.title,c.welcome,c.goals,c.end,c.steps,c.access,c.support,c.notes,...Object.values(c.week)].some(v=>v.trim()) ||
      c.modules.length!==3 || c.modules.some((m,i)=>m.title!==moduleTitles[i]||m.description.trim()||m.url.trim());
  }
  function home(c) {
    return {title:c.title,subtitle:'',welcome:joined(c.welcome,c.end ? 'By the end of the course\n'+c.end : ''),goals:c.goals,
      steps:c.steps,help:joined(c.access,c.support),helpURL:'',syllabusURL:'',
      modules:c.modules.map(({title,description,url})=>({title,description,url}))};
  }
  function week(c) {
    const w=c.week;
    return {title:w.title||'Week 1 · '+(c.modules[0].title||'Getting started'),
      goal:w.goal||firstLine(c.goals),before:w.before||c.steps,during:w.during||c.modules[0].description,
      after:w.after,access:joined(c.access,c.support)};
  }
  const show = (value,help)=>value.trim()||'['+help+']';
  function material(title,label,sections) {
    const html=EID_TEMPLATES.studentPage(title,label,sections);
    return {title,html,plain:joined(title,...sections.map(section=>section.join('\n'))),label};
  }
  function weekPage(c) {
    const w=week(c);
    return material(w.title,'Weekly course page',[
      ['Learning goal',show(w.goal,'Add a goal for this week.')],
      ['Before class',show(w.before,'Add preparation and links to materials.')],
      ['During class',show(w.during,'Describe what we will do together.')],
      ['After class',show(w.after,'Add what to do next, when and where.')],
      ['Participation and support',show(w.access,'Add ways to participate and a route to help.')]
    ]);
  }
  function activity(g) {
    const t=g.tracks[g.aim], a=g.mode==='assignment';
    return material(t[g.mode+'Title']||(a?'Assignment':'Discussion'),a?'Assignment brief':'Discussion activity',[
      ['Learning goal',show(t.goal,'Add the learning goal.')],
      [a?'Your task':'What we will do',show(t[g.mode],'Add student directions.')],
      ['Ways to participate',show(g.access,'Describe ways to participate and get support.')]
    ]);
  }
  function notes(g) {
    const t=g.tracks[g.aim];
    return {context:t[g.mode+'Title'].slice(0,180), starting:joined(g.question,g.keep),
      goal:t.goal, notice:t.evidence,access:g.access,change:t[g.mode]};
  }
  const record=(title,entries)=>joined(title,...entries.filter(([,v])=>v.trim()).map(([k,v])=>k+'\n'+v));
  function guideText(g) {
    const t=g.tracks[g.aim];
    return record('TEACHING DESIGN STUDIO · GUIDED NOTES',[
      ['Teaching question',g.question],['What to build on',g.keep],['Learning goal',t.goal],
      ['What to notice',t.evidence],['Participation and access',g.access],
      [t.discussionTitle||'Discussion',t.discussion],[t.assignmentTitle||'Assignment',t.assignment]
    ]);
  }
  function mapText(c) {
    return record(c.title||'MY COURSE MAP',[
      ['Purpose',c.welcome],['Learning goals',c.goals],['Culminating work',c.end],
      ...c.modules.map((m,i)=>['Module '+(i+1)+' · '+(m.title||'Untitled'),m.description||'[Add a task]']),
      ['First steps',c.steps],['Participation and access',c.access],['Support',c.support],['First week',weekPage(c).plain],
      ['Private teaching notes',c.notes]
    ]);
  }
  return {fresh,find,guide,readCourse,mapFrom,hasMap,home,week,weekPage,activity,notes,guideText,mapText};
})();

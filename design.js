'use strict';
/* Optional guided routes. Ordinary anchors to the original examples and planner
   remain usable without opening a guide. No instructor text enters the URL. */
(() => {
  const P=EID_PLANNING, esc=EID_TEMPLATES.escape, deck=$('design-deck'), zone=$('workbench');
  const cases=EID_SITUATIONS;
  let sample=0, route='', g, c, exportPage;
  const courseKey='eid-course-map-v1', guideKey=id=>'eid-inquiry-v1-'+id;
  const cache=new Map();
  let storageOK=true;
  function read(key){
    if(cache.has(key))return cache.get(key);
    try{return JSON.parse(localStorage.getItem(key)||'null')}catch{storageOK=false;return null}
  }
  function write(key,value){
    cache.set(key,value);
    try{localStorage.setItem(key,JSON.stringify(value));storageOK=true}catch{storageOK=false}
    saveMessage();
  }
  function saveMessage(){
    if($('design-saved'))$('design-saved').textContent=storageOK?'Drafts stay in this browser. Leave out student names.':'Browser saving is unavailable. Download your work before leaving.';
  }
  c=P.readCourse(read(courseKey));
  const save=()=>route==='course'?write(courseKey,c):write(guideKey(g.id),g);
  const isCourse=()=>route==='course';
  const track=()=>g.tracks[g.aim];
  const current=()=>isCourse()?c:g;
  const caseLink=id=>'#guide-'+id;
  function sampleAt(n){
    sample=(n+cases.length)%cases.length;
    $('sample-text').textContent=cases[sample].question;
    $('sample-count').textContent=(sample+1)+' / '+cases.length;
    $('sample-link').href=caseLink(cases[sample].id);
  }
  $('sample-prev').addEventListener('click',()=>sampleAt(sample-1));
  $('sample-next').addEventListener('click',()=>sampleAt(sample+1));
  sampleAt(0);
  document.documentElement.classList.add('design-ready');

  function decide(title,note,action){
    return new Promise(resolve=>{
      const d=$('decision');
      $('decision-title').textContent=title;
      $('decision-note').textContent=note;
      $('decision-ok').textContent=action;
      d.returnValue='cancel';
      d.addEventListener('close',()=>resolve(d.returnValue==='confirm'),{once:true});
      d.showModal();
    });
  }
  function go(hash){
    if(location.hash===hash)openRoute();
    else location.hash=hash;
  }
  function focusHere(target,scroll=target){
    target.focus({preventScroll:true});
    scroll.scrollIntoView({block:'start'});
  }
  function picker(){
    $('design-links').innerHTML='<a href="#course">Plan a course</a>';
    deck.innerHTML=`
      <div class="picker-intro">
        <div><p class="eyebrow">Teaching questions</p><h2 id="design-heading" tabindex="-1">What sounds familiar?</h2>
          <p>Choose a situation to try with sample answers. You can change the wording, skip a question, or jump to a complete example.</p></div>
        <a class="button" href="#guide-own">Start with my own question</a>
      </div>
      <div class="case-grid">${cases.map(s=>`<a class="case-item" href="${caseLink(s.id)}">
        <span class="case-topic">${esc(s.topic)}</span><span class="case-question">${esc(s.question)}</span>
        <span class="ink-link">${read(guideKey(s.id))?'Return to this question':'Explore this question'} <span aria-hidden="true">→</span></span></a>`).join('')}</div>`;
    $('design-footer').innerHTML='<p>These scenarios draw on themes from the <a href="report/#workshop">Faculty Fellows workshops</a>, course materials and <a href="report/#teaching">faculty follow-up</a>. The wording and suggested activities are illustrative. Each question has a separate draft in this browser.</p>';
    focusHere($('design-heading'),zone);
  }
  function openRoute(){
    const hash=location.hash.slice(1);
    if(hash==='review')$('review').open=true;
    if(hash==='top')window.scrollTo(0,0);
    const id=hash.startsWith('guide-')?hash.slice(6):'';
    if(!['course','guide'].includes(hash) && id!=='own' && !P.find(id)){
      if(['start','top',''].includes(hash)){zone.hidden=true;route=''}
      return;
    }
    route=hash;zone.hidden=false;
    if(hash==='guide'){picker();return}
    if(!isCourse())g=P.guide(id,read(guideKey(id)));
    render(true);
  }
  window.addEventListener('hashchange',openRoute);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if(a && a.hash==='#review')$('review').open=true;
    if(a && a.hash===location.hash && /^#(guide|course$)/.test(a.hash) && !e.ctrlKey && !e.metaKey){
      e.preventDefault();openRoute();
    }
  });

  const guideSteps=['Strengths','Goal','Evidence','Participation','Design'];
  const courseSteps=['Purpose','Goals','Sequence','Participation','Use my map'];
  function action(name,label,kind='button outline',extra=''){
    return `<button type="button" data-do="${name}" class="${kind}" ${extra}>${label}</button>`;
  }
  function field(key,label,value,help='',rows=3,limit=4000,fallback=''){
    const id='design-'+key.replaceAll('.','-');
    const attrs=`id="${id}" data-field="${key}" maxlength="${limit}" ${help?'aria-describedby="'+id+'-help"':''} placeholder="${esc(fallback)}"`;
    return `<div class="field"><label for="${id}">${esc(label)}</label>
      ${help?`<p class="field-help" id="${id}-help">${esc(help)}</p>`:''}
      ${rows?`<textarea ${attrs} rows="${rows}">${esc(value)}</textarea>`:`<input type="text" ${attrs} value="${esc(value)}">`}
    </div>`;
  }
  const note=(q,a)=>`<details class="hint"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`;
  function composer(multiple){
    return `<details class="composer"><summary>Build a goal one phrase at a time</summary>
      <div>
        <label for="goal-verb">Students can…</label>
        <select id="goal-verb">${['compare','explain','connect','question','use','create','revise','evaluate','design','interpret','propose','investigate'].map(v=>'<option>'+v+'</option>').join('')}</select>
        <label for="goal-object">What will they work with?</label>
        <input id="goal-object" maxlength="420" placeholder="two accounts of a classroom interaction">
        <label for="goal-detail">How, why, or with what evidence?</label>
        <input id="goal-detail" maxlength="420" placeholder="using a detail from each to question an assumption">
        <p id="built-goal">Complete the phrases to draft a learning goal.</p>
        ${action('use-goal',multiple?'Add this goal':'Use this goal','button small','disabled')}
      </div>
    </details>`;
  }
  function phrase(){
    const object=$('goal-object').value.trim(), detail=$('goal-detail').value.trim();
    const values=['Students can', $('goal-verb').value, object, detail];
    const words=values.filter(Boolean).join(' ');
    return object?words+(/[.!?]$/.test(words)?'':'.'):'';
  }
  function modeButton(mode,label){
    return action('mode-'+mode,label,'mode-button','aria-pressed="'+(g.mode===mode)+'"');
  }
  function guidePage(){
    const s=P.find(g.id), t=track();
    switch(g.page){
      case 0:return ['What do students already bring?',
        'Think about an exchange, a piece of student work, or something students have told you. What is worth keeping?',
        field('question','Your teaching question',g.question,'',2,1000,'What would you like to explore?')+
        field('keep','What would you like to build on?',g.keep,'',3,3000,'Students already bring…')+
        (s?action('jump','See a complete example now →','text-button'):note('See one way to begin','Students ask thoughtful questions in their reading notes. I would like more of those questions to shape our time together.'))];
      case 1:return [s?s.ask:'What would you like students to do?',
        s?'Choose a direction and make the goal your own. Each direction keeps its own edits.':'Start with one action that matters in your course. You can write a goal or build one from a few phrases.',
        (s?`<div class="choice-list" role="group" aria-label="Possible learning goals">${s.aims.map((a,i)=>action('aim-'+i,esc(a.label),'aim','aria-pressed="'+(i===g.aim)+'"')).join('')}</div>`:'')+
        field('track.goal','Your learning goal',t.goal,'',3,2000,'Students can…')+composer(false)];
      case 2:return ['How might you recognize learning?',
        'What might students say, make, question, or reconsider? Look for evidence in work they are already doing.',
        field('track.evidence','What will you look for or ask students?',t.evidence,'These notes are for you. They stay off the student page.',4)+
        note('Consider a student’s perspective','Ask students where an idea shifted and whose contribution helped. Leave room for a question they still want to pursue.')];
      case 3:return ['Whose ideas can shape the work?',
        'Consider language, disability access, time, tools, and whose knowledge gets taken up. What could you change about the activity?',
        field('access','Ways to participate',g.access,'Write directly to students. These words will appear on the student page.',4,3000,'You can contribute by…')+
        note('See an example','You can respond aloud or in a shared note. Take a minute to gather your ideas. We will use a written contribution to begin our next conversation.')];
      default:{
        const across=g.mode==='course', a=s?.aims[g.aim];
        const direction=g.mode==='discussion';
        const format=direction?'discussion':'assignment';
        const content=across?`<div class="map-invite"><p>Take your goal and participation options into an editable course map. ${s?'Start with this sequence, then adjust the modules for your students.':'Use your activity drafts as a starting point for practice and final work.'}</p>
            ${a?timeline(P.mapFrom(g).modules):''}${action('to-course','Build my course map','button')}</div>`:
          (a?'':'<div class="scaffold">'+action('starter','Try a sample set of instructions','text-button')+'</div>')+
          field('track.'+format+'Title','Activity title',t[format+'Title'],'',0,180)+
          field('track.'+format,'Instructions for students',t[format],direction?'What will students prepare, do together, and take away?':'What will students make, how will they get feedback, and what counts as strong work?',5,4000)+
          (a?note('What to look for in this '+format,a[format][2]):'')+
          `<div class="actions design-exports">${action('activity','Preview student page','button')}${action('to-plan','Use in My plan')}</div>
           <p class="small-note">Preview to copy or download the activity for bCourses. Your plan also includes your private reflections.</p>`;
        return ['How would you like to try it?',
          'Keep the same learning goal while you try different approaches. Edit any of the sample wording.',
          `<div class="mode-switch" role="group" aria-label="Choose an approach">${modeButton('discussion','Discussion')}${modeButton('assignment','Assignment')}${modeButton('course','Across the course')}</div>`+content];
      }
    }
  }
  function timeline(modules){
    return '<ol class="timeline">'+modules.map((m,i)=>`<li><span aria-hidden="true">${i+1}</span><div><strong>${esc(m.title)||'Module '+(i+1)}</strong>${m.description?'<p>'+esc(m.description)+'</p>':''}</div></li>`).join('')+'</ol>';
  }
  function moduleFields(){
    return c.modules.map((m,i)=>`<fieldset class="stage"><legend>Module ${i+1}</legend>
      ${field('modules.'+i+'.title','Module title',m.title,'',0,180)}
      ${field('modules.'+i+'.description','What will students do?',m.description,'',3)}
      <div class="stage-actions">
        ${i?action('up-'+i,'Move up','text-button','aria-label="Move up, module '+(i+1)+'"'):''}
        ${i<c.modules.length-1?action('down-'+i,'Move down','text-button','aria-label="Move down, module '+(i+1)+'"'):''}
        ${c.modules.length>1?action('remove-'+i,'Remove','text-button muted','aria-label="Remove module '+(i+1)+'"'):''}
      </div></fieldset>`).join('')+action('add-module','Add a module','button outline',c.modules.length>=24?'disabled':'');
  }
  function coursePage(){
    switch(c.page){
      case 0:return ['What brings this course together?',
        'Start with an idea or a question students will return to. Write in language you would use to welcome them.',
        field('title','Course number and title',c.title,'',0,180,'Course title')+
        field('welcome','Welcome and course purpose',c.welcome,'What will you explore together? What makes it worth exploring?',4,3200)+
        (c.notes?'<details class="composer"><summary>My private teaching notes</summary>'+field('notes','Reflections from the guide',c.notes,'These appear only in your personal map, never on student pages.',5,9000)+'</details>':'')+
        `<div class="sample-box">${action('sample-course','Try a sample course','text-button')} <a href="#guide">Start from a teaching question</a></div>`];
      case 1:return ['What will students be able to do?',
        'Name two to four things you hope students can do by the end. You can start with one. Connect the goals to work students will share.',
        field('goals','Learning goals',c.goals,'Enter one goal per line.',4,7000,'Students can…')+composer(true)+
        field('end','What will students make, explain, or demonstrate?',c.end,'Describe the culminating work directly to students.',3,4400)];
      case 2:return ['How will the learning develop?',
        'Map out where students will first try an idea, get feedback, and use it to revise or apply their thinking. Use the modules as phases, topics, or weeks.',
        (c.modules.length===3&&c.modules.every(m=>!m.description)?'<div class="scaffold">'+action('sequence','Suggest a sequence I can adapt','text-button')+'</div>':'')+
        moduleFields()+'<p class="small-note">Add up to 24 modules. You can add links in the bCourses home page builder.</p>'];
      case 3:return ['How can students get started and take part?',
        'Make the first step easy to find. Include ways to contribute and to get support without having to disclose personal experiences.',
        field('steps','First steps for students',c.steps,'One step per line. These steps also start your first weekly page.',3,3000)+
        field('access','Ways to participate',c.access,'How can students prepare, contribute, or return to the work?',3,3000)+
        field('support','Teaching team and support',c.support,'How can students reach you or ask about an access barrier?',3,3000)];
      default:{
        const auto=P.week(c);
        return ['Bring your map into bCourses',
          'Review what students will see. The home page builder lets you add links and edit modules. You decide what to publish in bCourses.',
          `<div class="product-actions">${action('to-home','Build my bCourses home page','button')}${action('map-file','Download course map (.txt)','text-button')}</div>
           <h4 class="subhead">Your first weekly page</h4><p class="field-help">The first goal, first steps, and first module supply the starting text. Type to customize a field for this week. Clear it to use the map again.</p>`+
          field('week.title','Week title',auto.title,'',0,220)+
          field('week.goal','This week’s goal',auto.goal,'',2,7000,'Add a goal for the first week.')+
          field('week.before','Before class',auto.before,'',3,4000)+
          field('week.during','During class',auto.during,'',4,6000)+
          field('week.after','After class',c.week.after,'Include deadlines, next steps, and where to share work.',3)+
          action('week','Preview weekly page','button')+
          '<p class="small-note">The preview includes the participation and support details from your map. Copy or download the page there.</p>'];
      }
    }
  }
  function preview(){
    const item=(label,value)=>value.trim()?`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`:'';
    let content;
    if(isCourse()){
      const w=P.week(c);
      content=`<span class="eyebrow">Your course map</span><h3>${esc(c.title)||'My course'}</h3>
        <dl>${item('Course purpose',c.welcome)}${item('Learning goals',c.goals)}${item('Culminating work',c.end)}</dl>
        ${c.page===2?timeline(c.modules):timeline(c.modules.slice(0,5)).replace('class="timeline"','class="timeline compact"')}
        ${c.page!==2&&c.modules.length>5?'<p>View all '+c.modules.length+' modules in Sequence.</p>':''}
        <dl>${item('First steps',c.steps)}${item('Participation',c.access)}${item('Support',c.support)}</dl>
        ${c.page===4?`<h4>${esc(w.title)}</h4><dl>${item('Goal',w.goal)}${item('Before class',w.before)}${item('During class',w.during)}${item('After class',w.after)}</dl>`:''}`;
    }else{
      const t=track();
      content=`<span class="eyebrow">${g.id==='own'?'My teaching question':'Adapted scenario'}</span>
        <h3>${esc(g.question)||'My teaching question'}</h3>
        <dl>${item('What to build on',g.keep)}${g.page>=1?item('Learning goal',t.goal):''}${g.page>=2?item('What to notice',t.evidence):''}${g.page>=3?item('Ways to participate',g.access):''}</dl>
        ${g.page===0?'<p class="substep"><strong>Where this leads</strong>Choose a goal, decide what to look for, then try a discussion, an assignment, or a course map. Jump to any step above.</p>':''}
        ${!g.question&&!g.keep&&!t.goal&&!t.evidence&&!g.access?'<p>Your ideas will appear here as you write. You can skip any question.</p>':''}`;
    }
    $('design-preview').innerHTML=content;
  }
  function render(initial=false,focusId=''){
    const course=isCourse(), steps=course?courseSteps:guideSteps, page=current().page;
    const [title,intro,content]=course?coursePage():guidePage();
    const label=course?'Plan a course':P.find(g.id)?.topic||'My own question';
    $('design-links').innerHTML=course?
      (c.source?'<a href="'+caseLink(c.source)+'">Return to teaching question</a>':'<a href="#guide">Teaching questions</a>'):
      '<a href="#guide">All teaching questions</a>';
    deck.innerHTML=`
      <div class="path-label"><span>${esc(label)}</span> <span>Step ${page+1} of 5</span></div>
      <div class="design-steps" role="group" aria-label="${course?'Course map':'Guided design'} steps">
        ${steps.map((s,i)=>action('step-'+i,'<span>'+(i+1)+'</span> '+s,'step-button',i===page?'aria-current="step"':'')).join('')}
      </div>
      <div class="design-work">
        <div class="design-edit">
          <h2 id="design-heading" tabindex="-1">${esc(title)}</h2><p class="design-intro">${esc(intro)}</p>
          ${content}
          <div class="design-bottom">${page?action('step-'+(page-1),'← Back','text-button'):''}
            ${page<4?action('step-'+(page+1),'Next · '+steps[page+1]+' <span aria-hidden="true">→</span>','button'):''}
          </div>
        </div>
        <aside class="design-aside" aria-label="Draft preview"><div id="design-preview"></div>
          <div class="draft-actions">${action('download','Download '+(course?'map':'notes'),'text-button')}${action('copy','Copy '+(course?'map':'notes'),'text-button')}</div>
        </aside>
      </div>`;
    $('design-footer').innerHTML=`<div class="design-safety"><p id="design-saved"></p>${action('clear',course?'Clear course map':'Reset this question','text-button muted')}</div>
      ${!course&&P.find(g.id)?'<p>Adapted from Faculty Fellows themes. Sample responses are illustrations you can adapt. <a href="report/#examples">Explore the design accounts</a>.</p>':''}`;
    saveMessage();preview();
    if(focusId && $(focusId)){
      $(focusId).focus();
    }else if(focusId && zone.querySelector('[data-do="'+focusId+'"]')){
      zone.querySelector('[data-do="'+focusId+'"]').focus({preventScroll:true});
    }else focusHere($('design-heading'),initial?zone:deck);
  }
  zone.addEventListener('focusout',event=>{
    const input=event.target;
    if(!isCourse() || !input.dataset.field?.startsWith('week.') || input.value.trim())return;
    const key=input.dataset.field.split('.')[1];
    c.week[key]='';input.value=P.week(c)[key];save();preview();
  });
  zone.addEventListener('input',event=>{
    const input=event.target;
    if(input.closest('.composer')){
      const goal=phrase();
      $('built-goal').textContent=goal||'Complete the phrases to draft a learning goal.';
      zone.querySelector('[data-do="use-goal"]').disabled=!goal;
      return;
    }
    const key=input.dataset.field;
    if(!key)return;
    const parts=key.split('.'),name=parts.pop();
    let model=current();
    for(const part of parts)model=part==='track'?track():model[part];
    model[name]=input.value;save();preview();
  });
  async function openMap(next){
    if(P.hasMap(c)&&!await decide('Replace your course map?','Your current map and first week will be replaced. Cancel to download the current map first. Your separate bCourses home page and teaching notes will stay as they are.','Replace map'))return;
    c=next;write(courseKey,c);
    go('#course');
  }
  async function sendHome(){
    const old=EID_HOME_BUILDER.snapshot(), next=P.home(c);
    const used=Object.entries(old).some(([k,v])=>k==='modules'?v.some(m=>Object.values(m).some(t=>t.trim())):v.trim());
    if(!P.hasMap(c)){
      notify('Your map is blank. Opening your existing home page builder.');
    }else{
      if(used&&!await decide('Use this map in the home page builder?','This replaces the home page draft, including its module links. Cancel to copy or download the current home page before replacing it. Your course map stays separate.','Replace home page draft'))return;
      EID_HOME_BUILDER.loadMap(next);
    }
    chooseRoute('home',{scroll:true});setPageView('template');
    $('home-form-title').setAttribute('tabindex','-1');
    focusHere($('home-form-title'),$('landing-builder'));
    if(P.hasMap(c))notify('Your map is in the home page builder. Check the first steps and add course links.');
  }
  async function sendPlan(){
    collect();
    const notes=P.notes(g), entries=Object.entries(notes).filter(([,v])=>v.trim());
    const conflicts=entries.filter(([k,v])=>state.notes[k]?.trim() && state.notes[k]!==v);
    if(conflicts.length&&!await decide('Update your existing plan?','This will replace matching sections in My plan. Your support notes and next step stay in place. Cancel to download your existing plan first.','Update my plan'))return;
    for(const [key,value] of entries)$(key).value=value;
    chooseRoute(g.mode);renderPlan();setPlanTab('idea',false);
    go('#studio');focusHere($('starting'),$('studio'));
    notify('Your activity is ready to edit in My plan.');
  }
  function showStudent(page){
    exportPage=page;
    $('student-copy-title').textContent='Student preview';
    $('student-body').innerHTML=page.html;
    $('export-status').textContent='';
    $('student-copy').showModal();$('student-copy').scrollTop=0;
  }
  $('student-body').addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#eid-material-"]');
    if(a){e.preventDefault();const target=$(a.hash.slice(1));target.tabIndex=-1;target.focus();target.scrollIntoView({block:'nearest'});}
  });
  $('close-student').addEventListener('click',()=>$('student-copy').close());
  $('save-design-html').addEventListener('click',()=>{
    download(isCourse()?'first-week.html':g.mode+'-activity.html',EID_TEMPLATES.documentHTML(exportPage.title,exportPage.html,exportPage.label),'text/html');
    $('export-status').textContent='Downloaded. Review the page before sharing it with students.';
  });
  async function copyStudent(html){
    const value=html?exportPage.html:exportPage.plain;
    const message=html?'HTML copied. Paste into HTML view in a new bCourses page and check Student View.':'Student directions copied.';
    try{await navigator.clipboard.writeText(value);$('export-status').textContent=message}
    catch{
      copyOpener=document.activeElement;
      const box=$('copy-fallback');$('copy-dialog').showModal();box.value=value;box.focus();box.select();
    }
  }
  $('copy-design-html').addEventListener('click',()=>copyStudent(true));
  $('copy-design-text').addEventListener('click',()=>copyStudent(false));
  async function editModule(op,i){
    const targetIndex=op==='up'?i-1:i+1;
    let focus=i;
    if(op==='add' && c.modules.length<24){
      c.modules.push({title:'',description:'',url:''});focus=c.modules.length-1;
    }else if(op==='remove' && c.modules.length>1){
      if((c.modules[i].title||c.modules[i].description)&&!await decide('Remove module '+(i+1)+'?','This removes the module and its directions from this map.','Remove module'))return;
      c.modules.splice(i,1);focus=Math.min(i,c.modules.length-1);
    }else if((op==='up'||op==='down')&&c.modules[targetIndex]){
      [c.modules[i],c.modules[targetIndex]]=[c.modules[targetIndex],c.modules[i]];focus=targetIndex;
    }
    save();render(false,'design-modules-'+focus+'-title');
  }
  zone.addEventListener('click',async e=>{
    const key=e.target.closest('[data-do]')?.dataset.do;
    if(!key || !route || route==='guide')return;
    const [op,arg]=key.split('-');
    if(op==='step'||key==='jump'){
      current().page=key==='jump'?4:Number(arg);
      save();render();return;
    }
    if(op==='aim'){g.aim=Number(arg);save();render(false,key);return}
    if(op==='mode'){g.mode=arg;save();render(false,key);return}
    if(key==='starter'){
      const t=track(), mode=g.mode;
      if(t[mode].trim()&&!await decide('Use sample directions?','This replaces only the instructions for this '+mode+'. Your other notes will stay in place.','Use sample'))return;
      const discussion=mode==='discussion';
      if(!t[mode+'Title'])t[mode+'Title']=discussion?'Compare two perspectives':'Show how your thinking developed';
      t[mode]=discussion?
        'Start with an example connected to the learning goal. Take two minutes to note what stands out. Compare your example with a partner’s, aloud or in writing. Together, name a connection and a point of disagreement. Describe one thing you noticed because of your partner.':
        'Choose a course example that helps you demonstrate the learning goal. Explain your thinking using two details. Share a draft and ask a peer what is clear and what needs more support. Submit the revision with a short note about a decision you made in response.';
      save();render(false,'design-track-'+mode);return;
    }
    if(key==='sequence'){
      const tasks=[
        'Choose an example that helps you try the first learning goal. Make a first attempt and note a question to bring to the group.',
        'Share a draft with a peer. Ask which detail helped them follow your thinking and where they wanted more. Use one comment to revise.',
        c.end.slice(0,4000)||'Apply what you learned in a new setting. Compare the result with your first attempt and explain how your thinking developed.'
      ];
      c.modules.forEach((m,i)=>{m.description=tasks[i]});
      save();render(false,'design-modules-0-description');return;
    }
    if(['up','down','remove','add'].includes(op)){await editModule(op,Number(arg));return}
    if(key==='use-goal'){
      const phraseText=phrase();
      if(!phraseText)return;
      if(isCourse()){
        const value=[c.goals.trim(),phraseText].filter(Boolean).join('\n');
        if(value.length>7000){notify('Please shorten your existing goals before adding another.');return}
        c.goals=value;
      }else{
        if(track().goal.trim()&&track().goal!==P.find(g.id)?.aims[g.aim].goal&&!await decide('Use this new wording?','The sentence you built will replace the goal in this direction.','Use this goal'))return;
        track().goal=phraseText;
      }
      save();render(false,isCourse()?'design-goals':'design-track-goal');return;
    }
    if(key==='sample-course'){
      const sampleGuide=P.guide('reading');
      const next=P.mapFrom(sampleGuide);
      next.source='';next.notes='';
      next.goals+='\n'+cases[0].aims[1].goal;
      next.support='Send a private message to the teaching team about access or participation. Bring questions about the reading to our class conversation.';
      await openMap(next);return;
    }
    if(key==='to-course'){await openMap(P.mapFrom(g));return}
    if(key==='to-plan'){await sendPlan();return}
    if(key==='to-home'){await sendHome();return}
    if(key==='week'||key==='activity'){showStudent(key==='week'?P.weekPage(c):P.activity(g));return}
    if(key==='clear'){
      if(!await decide(isCourse()?'Clear this course map?':'Reset this teaching question?',
        isCourse()?'This clears the map and its weekly page in this browser. Your home page and other drafts stay as they are.':'Your edits for both directions in this situation will be cleared. Other situations, your map and My plan will be kept.',
        isCourse()?'Clear map':'Reset question'))return;
      const storageKey=isCourse()?courseKey:guideKey(g.id);
      cache.delete(storageKey);
      try{localStorage.removeItem(storageKey)}catch{storageOK=false}
      if(isCourse())c=P.fresh();else g=P.guide(g.id);
      render();return;
    }
    if(key==='copy'||key==='download'||key==='map-file'){
      const result=isCourse()?P.mapText(c):P.guideText(g);
      if(key==='copy')copyText(result,'Draft copied.');
      else download(isCourse()?'course-map.txt':'teaching-question.txt',result);
    }
  });
  openRoute();
})();

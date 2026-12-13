'use strict';
const EID_HOME_BUILDER = (() => {
  const key = 'eid-course-home-v1', defaults = EID_TEMPLATES.emptyHome();
  const mainFields = ['title','subtitle','welcome','goals','steps','help','syllabusURL','helpURL'];
  let draft = defaults, saveTimer;
  const el = id => document.getElementById(id), escape = EID_TEMPLATES.escape;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if(saved && typeof saved === 'object') {
      draft = EID_TEMPLATES.emptyHome();
      for(const field of mainFields) if(typeof saved[field] === 'string') draft[field] = saved[field].slice(0,['title','subtitle'].includes(field) ? 180 : 8000);
      if(Array.isArray(saved.modules) && saved.modules.length) draft.modules = saved.modules.slice(0,24).map(m => ({title:typeof m?.title === 'string' ? m.title.slice(0,180) : '',description:typeof m?.description === 'string' ? m.description.slice(0,4000) : '',url:typeof m?.url === 'string' ? m.url.slice(0,2000) : ''}));
    }
  } catch { /* The form also works when browser storage is unavailable. */ }
  function field(id,label,{value='',help='',rows=0,limit=8000,placeholder=''}={}) {
    const control = rows ? '<textarea rows="' + rows + '"' : '<input type="text"';
    return '<div class="field"><label for="' + id + '">' + label + '</label>' + (help ? '<p class="field-help" id="' + id + '-help">' + help + '</p>' : '') + control + ' id="' + id + '" name="' + id + '" maxlength="' + limit + '"' + (help ? ' aria-describedby="' + id + '-help"' : '') + ' placeholder="' + escape(placeholder) + '">' + (rows ? escape(value) + '</textarea>' : '') + '</div>';
  }
  function urlField(id,label,value) {
    return '<div class="field"><label for="' + id + '">' + label + ' <span class="optional">optional</span></label><input id="' + id + '" name="' + id + '" type="text" inputmode="url" maxlength="2000" value="' + escape(value) + '" placeholder="https://bcourses.berkeley.edu/courses/…" aria-describedby="' + id + '-error"><p class="field-help url-error" id="' + id + '-error" hidden>Use a full http:// or https:// link, or a bCourses path beginning /courses/.</p></div>';
  }
  function renderModules() {
    el('home-module-fields').innerHTML = draft.modules.map((m,i) => '<fieldset class="module-fields"><legend>Module ' + (i+1) + '</legend>' + field('home-module-' + i + '-title','Module ' + (i+1) + ' title',{limit:180,placeholder:'For example, Community in Times of Change'}) + field('home-module-' + i + '-description','Module ' + (i+1) + ' focus & next task',{rows:3,limit:4000,placeholder:'What will students explore, prepare, or complete?'}) + urlField('home-module-' + i + '-url','Module ' + (i+1) + ' course link',m.url) + (draft.modules.length > 1 ? '<button type="button" class="text-button" data-remove-module="' + i + '">Remove Module ' + (i+1) + '</button>' : '') + '</fieldset>').join('');
    draft.modules.forEach((m,i) => {el('home-module-' + i + '-title').value=m.title;el('home-module-' + i + '-description').value=m.description;});
    el('add-home-module').disabled = draft.modules.length >= 24;
    validateURLs();
  }
  function collect() {
    for(const f of mainFields) draft[f] = el('home-' + f).value;
    draft.modules.forEach((m,i) => {for(const f of ['title','description','url']) m[f] = el('home-module-' + i + '-' + f).value;});
  }
  function validateURLs() {
    const ids=['home-syllabusURL','home-helpURL',...draft.modules.map((_,i) => 'home-module-' + i + '-url')];
    let invalid = 0;
    for(const id of ids) {
      const input=el(id), bad=Boolean(input.value.trim()) && !EID_TEMPLATES.safeURL(input.value);
      input.setAttribute('aria-invalid',String(bad));el(id + '-error').hidden=!bad;
      if(bad) invalid++;
    }
    return invalid;
  }
  function review() {
    const prompts=['title','welcome','goals','steps','help'].filter(f => !draft[f]?.trim()).length + draft.modules.reduce((n,m) => n + (!m.title.trim() ? 1 : 0) + (!m.description.trim() ? 1 : 0),0);
    const missingLinks=draft.modules.filter(m => !EID_TEMPLATES.safeURL(m.url)).length;
    const invalid=validateURLs();
    el('home-readiness').textContent=(prompts ? prompts + ' fields still need your course details. ' : 'Your course details have been added. ') + (invalid ? invalid + ' invalid ' + (invalid===1?'link is':'links are') + ' omitted from the preview and export. ' : '') + (missingLinks ? missingLinks + ' ' + (missingLinks===1?'module has':'modules have') + ' no course link yet. ' : '') + 'Check your page in bCourses Student View before publishing.';
    return {prompts,missingLinks,invalid};
  }
  function changed() {
    review();document.dispatchEvent(new Event('landingchange'));
    clearTimeout(saveTimer);el('home-save-state').textContent='Saving your landing page in this browser…';
    saveTimer=setTimeout(() => {
      try {localStorage.setItem(key,JSON.stringify(draft));el('home-save-state').textContent='Landing page saved in this browser. Copy or download it to keep a separate copy.';}
      catch {el('home-save-state').textContent='Browser saving is unavailable. Copy or download your landing page before leaving.';}
    },350);
  }
  function init() {
    el('landing-builder').innerHTML = '<a class="map-back enhanced" href="#course">← My course map</a><p class="example-label">Build your landing page</p><h4 id="home-form-title">Fill it in. See it take shape.</h4><p>Write your course details below. The preview and HTML update as you type. Use one item per line for learning goals and first steps.</p><form id="home-form" aria-labelledby="home-form-title" autocomplete="off">' +
      field('home-title','Course number & title',{limit:180,placeholder:'For example, EDUC 140 · The Art of Making Meaning'}) +
      field('home-subtitle','Term or short label <span class="optional">optional</span>',{limit:180,placeholder:'For example, Spring 2027'}) +
      field('home-welcome','Welcome & course purpose',{rows:4,placeholder:'What will students explore, and why does it matter?'}) +
      field('home-goals','Learning goals',{rows:4,placeholder:'Write one learning goal per line.'}) +
      field('home-steps','First steps for students',{rows:4,placeholder:'What should students do when they first arrive? One step per line.'}) +
      field('home-help','Teaching team & support',{rows:4,placeholder:'Contact details, office hours, response time, and how to ask about access needs.'}) +
      '<details class="builder-links"><summary>Edit modules & course links</summary><p>Use these as weeks, units, or topics. Add the actual bCourses link when it is ready. Empty or invalid links do not appear as buttons.</p>' + urlField('home-syllabusURL','Syllabus link',draft.syllabusURL) + urlField('home-helpURL','Course help page link',draft.helpURL) + '<div id="home-module-fields"></div><button type="button" class="button outline small" id="add-home-module">Add a module</button><p class="field-help">Up to 24 modules. You can also add or duplicate modules later in the bCourses editor.</p></details></form><p class="builder-readiness" id="home-readiness"></p><a class="button outline builder-preview-link" href="#course-page-preview">Preview my landing page</a><button type="button" class="button" id="copy-home-html">Copy my landing page HTML</button><p class="field-help">Then follow the <a href="guides/course-home-setup.html" target="_blank" rel="noopener">bCourses setup instructions</a>. This creates the page design; you add and publish the course materials in bCourses.</p><p class="field-help" id="home-save-state" role="status">Your landing page stays in this browser. Its details are not sent to the project team.</p>';
    for(const f of mainFields) el('home-' + f).value = draft[f];
    renderModules();review();
    el('home-form').addEventListener('submit',e => e.preventDefault());
    el('home-form').addEventListener('input',() => {collect();changed();});
    el('add-home-module').addEventListener('click',() => {
      collect();if(draft.modules.length>=24)return;
      draft.modules.push({title:'',description:'',url:''});renderModules();changed();el('home-module-' + (draft.modules.length-1) + '-title').focus();
    });
    el('home-module-fields').addEventListener('click',e => {
      const button=e.target.closest('[data-remove-module]');if(!button)return;
      collect();const index=Number(button.dataset.removeModule);draft.modules.splice(index,1);renderModules();changed();el('home-module-' + Math.min(index,draft.modules.length-1) + '-title').focus();
    });
    window.addEventListener('pagehide',() => {clearTimeout(saveTimer);try{localStorage.setItem(key,JSON.stringify(draft));}catch{}});
  }
  // The course map and the editable home page are independent browser drafts.
  function snapshot() {
    collect();
    return {...draft,modules:draft.modules.map(m=>({...m}))};
  }
  function loadMap(page) {
    draft={...page,modules:page.modules.map(m=>({...m}))};
    for(const f of mainFields) el('home-' + f).value=draft[f];
    renderModules();
    el('home-form').querySelector('.builder-links').open=true;
    changed();
  }
  return {init,html:() => EID_TEMPLATES.home(draft),review,snapshot,loadMap};
})();

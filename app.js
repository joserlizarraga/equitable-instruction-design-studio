'use strict';
const $ = id => document.getElementById(id);
const fields = [
  ['context','Course, activity, or assignment'],['starting','What I want to keep or change'],
  ['goal','What I want students to be able to do'],['change','What I will ask students to do'],
  ['access','Making it possible to take part'],['support','Help and resources'],
  ['notice','What I will look at or ask students afterward'],['next','My next step']
];
const storageKey = 'eid-teaching-studio-v1';
let state = {focus:'own',notes:{},examples:[]};
let canSave = true, saveTimer, toastTimer, activePlanTab = 'idea', activeExample = 'discussion', activePageView = 'example', copyOpener = null;
const escapeHTML = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
try {
  const previous = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if(previous && typeof previous === 'object') {
    if(previous.focus === 'own' || Object.hasOwn(EXAMPLES,previous.focus)) state.focus = previous.focus;
    for(const [key] of fields) if(typeof previous.notes?.[key] === 'string') state.notes[key] = previous.notes[key].slice(0,key === 'context' ? 180 : 8000);
    if(Array.isArray(previous.examples)) state.examples = previous.examples.filter(id => typeof id === 'string' && Object.hasOwn(EXAMPLES,id));
  }
} catch {canSave = false;}
function notify(message) {
  $('toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {$('toast').textContent = '';},5000);
}
function storageMessage() {
  if(!canSave) {
    $('save-state').textContent = 'Download your draft before leaving this visit.';
    $('privacy-note').textContent = 'Browser saving is unavailable. Your notes last for this visit; download a copy before leaving. Notes are not sent to the project team.';
  }
}
function persist() {
  clearTimeout(saveTimer);
  try {
    localStorage.setItem(storageKey,JSON.stringify(state));
    canSave = true;
    $('save-state').textContent = 'Draft saved in this browser.';
  } catch {canSave = false; storageMessage();}
}
function collect() {for(const [key] of fields) state.notes[key] = $(key).value;}
function updateHints() {
  const sample = Object.hasOwn(EXAMPLES,state.focus) ? EXAMPLES[state.focus] : OWN_HINTS;
  document.querySelectorAll('[data-hint]').forEach(p => {p.textContent = sample[p.dataset.hint];});
  $('focus-help').textContent = state.focus === 'own' ? 'Choose a topic to see matching sample answers.' : 'The sample answers and teaching example now match this topic. Your notes stay as they are.';
}
function renderPlan() {
  const hasNotes = fields.some(([key]) => state.notes[key]?.trim());
  $('preview-title').textContent = state.notes.context?.trim() || 'My teaching idea';
  document.querySelector('.preview-intro').hidden = hasNotes;
  $('preview-content').innerHTML = fields.filter(([key]) => key !== 'context' && (state.notes[key]?.trim() || ['starting','goal','change'].includes(key))).map(([key,label]) => {
    const value = state.notes[key]?.trim();
    const emptyText = {starting:'What would you like to keep or change?',goal:'What would you like students to do?',change:'Describe one change you could try.'}[key];
    return '<div><dt>' + escapeHTML(label) + '</dt><dd class="' + (value ? '' : 'empty') + '">' + escapeHTML(value || emptyText || '') + '</dd></div>';
  }).join('');
}
function setPlanTab(id,focus) {
  const ids = ['idea','try','next'];
  if(!ids.includes(id)) return;
  activePlanTab = id;
  document.querySelectorAll('[data-plan-tab]').forEach(button => {
    const selected = button.dataset.planTab === id;
    button.setAttribute('aria-selected',String(selected)); button.tabIndex = selected ? 0 : -1;
  });
  for(const key of ids) $('plan-' + key).hidden = key !== id;
  if(focus) $('tab-' + id).focus();
}
function pageHTML() {
  const ex = EXAMPLES[activeExample];
  return activePageView === 'template' ? ex.html : ex.workedHtml;
}
function setPageView(view) {
  activePageView = view === 'template' ? 'template' : 'example';
  $('view-example').setAttribute('aria-pressed',String(activePageView === 'example'));
  $('view-template').setAttribute('aria-pressed',String(activePageView === 'template'));
  $('page-view-note').textContent = activePageView === 'example' ? 'A complete illustration. Review the question, timing, materials, and access arrangements before using it.' : 'A blank structure for your own version. Replace the text in square brackets before using it.';
  $('student-page').innerHTML = pageHTML();
  $('html-code').value = pageHTML();
}
function renderExample(id,focus) {
  if(!Object.hasOwn(EXAMPLES,id)) return;
  activeExample = id;
  const ex = EXAMPLES[id];
  document.querySelectorAll('[data-example]').forEach(button => {
    const selected = button.dataset.example === id;
    button.setAttribute('aria-selected',String(selected)); button.tabIndex = selected ? 0 : -1;
  });
  $('example-panel').setAttribute('aria-labelledby','example-tab-' + id);
  $('route-outcome').textContent = ex.result;
  $('example-explanation').innerHTML = '<p class="example-label">' + escapeHTML(ex.label) + '</p><h3>' + escapeHTML(ex.title) + '</h3><h4>A change to try</h4><p>' + escapeHTML(ex.tryText) + '</p><h4>Why try it?</h4><p>' + escapeHTML(ex.why) + '</p><div class="before-use"><h4>Before you use it</h4><ul>' + ex.beforeUse.map(text => '<li>' + escapeHTML(text) + '</li>').join('') + '</ul></div>';
  $('example-source').textContent = ex.source;
  setPageView('example');
  if(focus) $('example-tab-' + id).focus();
}
function setRouteURL(id,showExamples=false) {
  const url = new URL(window.location.href);
  if(Object.hasOwn(EXAMPLES,id)) url.searchParams.set('activity',id);
  else url.searchParams.delete('activity');
  if(showExamples) url.hash = 'examples';
  window.history.replaceState(null,'',url);
}
function chooseRoute(id,{scroll=false,focusTab=false}={}) {
  if(!Object.hasOwn(EXAMPLES,id)) return;
  collect(); state.focus = id; $('focus').value = id;
  updateHints(); renderExample(id,focusTab); persist(); setRouteURL(id,scroll);
  if(scroll) {
    $('examples').scrollIntoView({behavior:'auto',block:'start'});
    $('examples-title').focus({preventScroll:true});
  }
}
function useExample() {
  collect();
  const ex = EXAMPLES[activeExample];
  let filled = 0;
  for(const [key] of fields) if(!state.notes[key]?.trim()) {
    state.notes[key] = ex[key] || ''; $(key).value = state.notes[key]; filled++;
  }
  if(filled) {
    state.focus = activeExample; $('focus').value = state.focus;
    if(!state.examples.includes(activeExample)) state.examples.push(activeExample);
    updateHints(); renderPlan(); persist();
    notify('Sample wording added to empty prompts. Your existing notes were kept. Edit anything to fit your course.');
  } else notify('Your draft already has notes in every prompt, so no words were changed. You can copy the example instructions instead.');
  setPlanTab('idea',false);
  $('studio').scrollIntoView({behavior:'auto',block:'start'});
  $('starting').focus({preventScroll:true});
}
function planText() {
  collect();
  return 'MY TEACHING DESIGN PLAN\nEquitable Instruction by Design | Berkeley School of Education\n\n' +
    fields.map(([key,label]) => label.toUpperCase() + '\n' + (state.notes[key]?.trim() || '[Leave for later]')).join('\n\n') +
    (state.examples.length ? '\n\nEXAMPLES USED AS STARTING POINTS\n' + state.examples.map(id => EXAMPLES[id].title).join('\n') + '\nSample wording is an adaptation to review and edit for this course.' : '') +
    '\n\nA working plan for one change. Revisit it with students and colleagues after you try it.\n';
}
function download(name,body,type) {
  const url = URL.createObjectURL(new Blob([body],{type:(type || 'text/plain') + ';charset=utf-8'}));
  const a = document.createElement('a'); a.href = url; a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),3000);
}
async function copyText(text,success) {
  try {await navigator.clipboard.writeText(text); notify(success);}
  catch {
    copyOpener = document.activeElement;
    $('copy-fallback').value = text;
    $('copy-dialog').showModal(); $('copy-fallback').focus(); $('copy-fallback').select();
  }
}
function printPlan() {
  collect();
  $('print-content').innerHTML = '<h1>My teaching design plan</h1><p>Equitable Instruction by Design · Berkeley School of Education</p>' +
    fields.map(([key,label]) => '<article><h2>' + escapeHTML(label) + '</h2><p>' + escapeHTML(state.notes[key]?.trim() || '[Leave for later]') + '</p></article>').join('') +
    (state.examples.length ? '<article><h2>Examples used as starting points</h2><p>' + state.examples.map(id => escapeHTML(EXAMPLES[id].title)).join('<br>') + '</p><p>Sample wording is an adaptation to review and edit for this course.</p></article>' : '') +
    '<p class="print-note">A working plan for one change. Revisit it with students and colleagues after you try it.</p>';
  window.print();
}
function templateDocument(id) {
  const label = activePageView === 'template' ? 'Blank template' : 'Worked example';
  return '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + escapeHTML(EXAMPLES[id].title) + '</title></head>\n<body>\n' +
    '<p style="font-family:Arial,sans-serif;font-size:14px;color:#526373;">' + label + ' from Equitable Instruction by Design. Review and edit the question, timing, materials, and access arrangements for your course before sharing this page with students.</p>\n' +
    pageHTML() + '\n</body>\n</html>\n';
}
function downloadCurrentPage() {
  const suffix = activePageView === 'template' ? '-page-template.html' : '-worked-example.html';
  download(activeExample + suffix,templateDocument(activeExample),'text/html');
  notify('The page shown above was downloaded. Review and edit it for your course.');
}
function switchWithKeys(event,ids,current,callback) {
  let index = ids.indexOf(current);
  if(event.key === 'ArrowRight') index = (index + 1) % ids.length;
  else if(event.key === 'ArrowLeft') index = (index + ids.length - 1) % ids.length;
  else if(event.key === 'Home') index = 0;
  else if(event.key === 'End') index = ids.length - 1;
  else return;
  event.preventDefault(); callback(ids[index],true);
}
document.querySelectorAll('[data-plan-tab]').forEach(button => button.addEventListener('click',() => setPlanTab(button.dataset.planTab,false)));
document.querySelectorAll('[data-go-tab]').forEach(button => button.addEventListener('click',() => setPlanTab(button.dataset.goTab,true)));
document.querySelectorAll('[data-example]').forEach(button => button.addEventListener('click',() => chooseRoute(button.dataset.example)));
document.querySelectorAll('[data-start]').forEach(link => link.addEventListener('click',event => {event.preventDefault();chooseRoute(link.dataset.start,{scroll:true});}));
$('view-example').addEventListener('click',() => setPageView('example'));
$('view-template').addEventListener('click',() => setPageView('template'));
$('download-page').addEventListener('click',downloadCurrentPage);
$('set-next-step').addEventListener('click',() => {setPlanTab('next',false);$('next').focus();});
document.querySelector('.plan-tabs').addEventListener('keydown',event => switchWithKeys(event,['idea','try','next'],activePlanTab,setPlanTab));
document.querySelector('.example-tabs').addEventListener('keydown',event => switchWithKeys(event,['discussion','assignment','week'],activeExample,(id,focus) => chooseRoute(id,{focusTab:focus})));
$('plan-form').addEventListener('submit',event => event.preventDefault());
$('plan-form').addEventListener('input',() => {
  collect(); renderPlan(); clearTimeout(saveTimer); saveTimer = setTimeout(persist,350);
});
$('focus').addEventListener('change',() => {state.focus = $('focus').value; updateHints(); if(Object.hasOwn(EXAMPLES,state.focus)) renderExample(state.focus,false); setRouteURL(state.focus); persist();});
$('use-example').addEventListener('click',useExample);
$('download-plan').addEventListener('click',() => {download('my-teaching-design-plan.txt',planText()); persist(); notify('Your plan was downloaded as an editable text file.');});
$('copy-plan').addEventListener('click',() => copyText(planText(),'Plan copied. Paste it into a document or message to share it.'));
$('print-plan').addEventListener('click',printPlan);
$('copy-instructions').addEventListener('click',() => copyText($('student-page').innerText,'The instructions shown above were copied. Review and edit them for your course.'));
$('copy-html').addEventListener('click',() => copyText(pageHTML(),'The page shown above was copied as HTML. Paste it into the HTML view of a new Canvas page.'));
$('download-html').addEventListener('click',downloadCurrentPage);
$('copy-review').addEventListener('click',() => copyText('FEEDBACK ON THE TEACHING DESIGN STUDIO\n\nTry the resource with a real course or activity in mind, before reading the background.\n\n1. What did you expect this resource to help you do, and where did you begin?\n2. Which question, example, or button was unclear or hard to use?\n3. Did you leave with something you would use? What would make it more useful?\n\nSend feedback to the person who shared the resource with you. Planner notes are private to your browser.','Review questions copied.'));
$('clear-plan').addEventListener('click',() => {$('clear-dialog').showModal(); $('cancel-clear').focus();});
$('cancel-clear').addEventListener('click',() => $('clear-dialog').close());
$('confirm-clear').addEventListener('click',() => {
  clearTimeout(saveTimer);
  state = {focus:'own',notes:{},examples:[]};
  $('plan-form').reset(); $('focus').value = 'own';
  try {localStorage.removeItem(storageKey);canSave = true;} catch {canSave = false;}
  setPlanTab('idea',false); updateHints(); renderPlan();
  $('save-state').textContent = 'Draft cleared. Begin wherever you like.'; storageMessage();
  $('clear-dialog').close(); notify('Your browser draft was cleared.');
});
$('clear-dialog').addEventListener('close',() => $('clear-plan').focus());
$('close-copy').addEventListener('click',() => $('copy-dialog').close());
$('copy-dialog').addEventListener('close',() => {if(copyOpener?.isConnected) copyOpener.focus();});
$('menu').addEventListener('click',() => {
  const open = $('menu').getAttribute('aria-expanded') !== 'true';
  $('menu').setAttribute('aria-expanded',String(open)); $('main-nav').classList.toggle('open',open);
});
$('main-nav').addEventListener('click',event => {
  if(event.target.closest('a')) {$('menu').setAttribute('aria-expanded','false');$('main-nav').classList.remove('open');}
});
window.addEventListener('pagehide',() => {collect();persist();});
const requestedRoute = new URLSearchParams(window.location.search).get('activity');
if(requestedRoute && Object.hasOwn(EXAMPLES,requestedRoute)) state.focus = requestedRoute;
$('focus').value = state.focus;
for(const [key] of fields) $(key).value = state.notes[key] || '';
if(Object.hasOwn(EXAMPLES,state.focus)) activeExample = state.focus;
updateHints(); renderPlan(); renderExample(activeExample,false); storageMessage();

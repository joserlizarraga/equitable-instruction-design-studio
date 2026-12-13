'use strict';
// Portable course pages: inline styles and native HTML, without external assets.
const EID_TEMPLATES = (() => {
  const blue = '#002676', gold = '#FDB515', ink = '#172a3c', line = '#cbd7e3';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paragraph = text => '<p style="margin:0 0 16px;">' + escape(text).replaceAll('\n','<br>') + '</p>';
  const paragraphs = text => String(text).split(/\n\s*\n/).filter(t => t.trim()).map(paragraph).join('\n');
  const list = (text, ordered=false) => {
    const tag = ordered ? 'ol' : 'ul';
    return '<' + tag + ' style="padding-left:24px;margin:12px 0 18px;">' + String(text).split('\n').map(t => t.trim()).filter(Boolean).map(t => '<li style="margin:9px 0;">' + escape(t) + '</li>').join('') + '</' + tag + '>';
  };
  const section = (id,title,body) => '<section id="' + id + '" style="padding:24px 0;border-bottom:1px solid ' + line + ';"><h3 style="font:700 1.2rem/1.4 Arial,sans-serif;color:' + blue + ';letter-spacing:0;margin:0 0 14px;">' + escape(title) + '</h3>' + body + '</section>';
  const link = (href,text) => '<a href="' + escape(href) + '" style="display:inline-block;background:' + blue + ';color:#fff;font:700 1rem/1.5 Arial,sans-serif;text-decoration:underline;text-underline-offset:3px;padding:10px 15px;border-radius:4px;margin:4px 8px 4px 0;">' + escape(text) + '</a>';
  const nav = items => '<nav aria-label="On this course page" style="display:block;padding:14px 20px;background:#F2F2F2;border-bottom:1px solid ' + line + ';">' + items.map(([id,title]) => '<a href="#' + id + '" style="display:inline-block;color:' + blue + ';font:700 1rem/1.5 Arial,sans-serif;padding:9px 12px;margin:3px 5px 3px 0;border:1px solid #a8b8ce;border-radius:4px;background:#fff;text-decoration:underline;text-underline-offset:3px;">' + escape(title) + '</a>').join('') + '</nav>';
  const shell = (title,subtitle,body,items) => '<div style="max-width:900px;margin:0 auto;font:1rem/1.65 Arial,sans-serif;color:' + ink + ';background:#fff;border:1px solid ' + line + ';border-radius:7px;overflow:hidden;overflow-wrap:anywhere;">\n<header style="padding:28px 24px;background:' + blue + ';color:#fff;border-bottom:7px solid ' + gold + ';"><p style="font:700 .875rem/1.5 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:' + gold + ';margin:0 0 12px;">UC Berkeley · ' + escape(subtitle) + '</p><h2 style="font:700 2rem/1.2 Arial,sans-serif;letter-spacing:-.025em;color:#fff;margin:0;">' + escape(title) + '</h2></header>\n' + nav(items) + '\n<div style="padding:0 24px 24px;">' + body + '</div>\n</div>';
  function safeURL(value) {
    const raw = String(value || '').trim();
    if(!raw || /[\s\\<>"\u0000-\u001f\u007f]/.test(raw)) return '';
    const candidate = /^\/courses\//.test(raw) ? 'https://bcourses.berkeley.edu' + raw : raw;
    try {
      const url = new URL(candidate);
      return ['http:','https:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
    } catch {return '';}
  }
  const emptyHome = () => ({title:'',subtitle:'',welcome:'',goals:'',steps:'',help:'',syllabusURL:'',helpURL:'',modules:Array.from({length:4},() => ({title:'',description:'',url:''}))});
  const homeExample = {
    title:'Equitable Instruction by Design',subtitle:'Faculty Fellows workshop',
    welcome:'Welcome! This workshop brings faculty together to strengthen a course through collaborative design, experimentation, and reflection. Bring a course you teach, a question you want to explore, and an openness to learning with colleagues.',
    goals:'Connect course goals, activities, and assessment.\nDesign more equitable and accessible ways for students to participate.\nUse digital tools purposefully and examine what they make possible.\nLeave with a course component you can put into practice.',
    steps:'Choose a course, assignment, or activity to work on.\nGather its current materials and note one question you have about students’ experience.\nOpen the first module below to see where we will begin.',
    help:'Bring course design questions to the workshop conversation or arrange a check-in with the teaching team. Ask for help with bCourses organization, student instructions, accessible materials, and implementation. Share any access needs with the team before an activity so we can plan together.',
    syllabusURL:'',helpURL:'',
    modules:[
      {title:'Community in Times of Change',description:'Focus: Build a shared picture of teaching, learning, and the course experiences we hope to create.\nBring: A course you want to strengthen.\nWork toward: A design question and a first set of priorities.',url:''},
      {title:'Connect & Collaborate',description:'Focus: Design opportunities for students to learn with and from one another.\nBring: An activity that depends on participation or discussion.\nWork toward: A collaborative task with clear roles and ways to contribute.',url:''},
      {title:'Creativity',description:'Focus: Explore how students can make meaning and communicate their understanding in different forms.\nBring: An assignment or assessment you would like to rethink.\nWork toward: A revised task with clear expectations and supported format choices.',url:''},
      {title:'Content Coherence',description:'Focus: Connect learning goals, course materials, activities, and assessment.\nBring: The course component you have been developing.\nWork toward: A coherent draft and a practical implementation plan.',url:''}
    ]
  };
  function home(data=emptyHome()) {
    const modules = data.modules?.length ? data.modules : emptyHome().modules;
    const syllabus = safeURL(data.syllabusURL), help = safeURL(data.helpURL);
    const welcome = section('eid-home-welcome','Welcome',paragraphs(data.welcome || '[Welcome students. Explain what the course explores and why it matters.]') + (syllabus ? link(syllabus,'Read the course syllabus') : ''));
    const start = section('eid-home-start','Start here',list(data.steps || '[Read the syllabus and check the course schedule.]\n[Introduce yourself or complete the first course activity.]\n[Open the first module to find your preparation and next task.]',true));
    const goals = section('eid-home-goals','What we will learn',list(data.goals || '[Add a learning goal. Write one goal per line.]'));
    const moduleBody = paragraph('Select a module to see its focus and next task.') + modules.map((m,i) => '<details id="eid-home-module-' + (i+1) + '" style="margin:14px 0;border:1px solid ' + line + ';border-left:5px solid ' + gold + ';border-radius:4px;background:#fff;"><summary style="padding:16px;min-height:48px;cursor:pointer;color:' + blue + ';font:700 1.05rem/1.5 Arial,sans-serif;">Module ' + (i+1) + ' · ' + escape(m.title || '[Module topic]') + '</summary><div style="padding:0 18px 14px;">' + paragraphs(m.description || '[Explain the focus, preparation, and next task for this module.]') + (safeURL(m.url) ? link(safeURL(m.url),'Open Module ' + (i+1) + ': ' + (m.title || 'course materials')) : '') + '</div></details>').join('\n');
    const moduleMap = section('eid-home-modules','Course modules',moduleBody);
    const support = section('eid-home-help','Questions & support',paragraphs(data.help || '[Tell students how to contact the teaching team, find office hours, and ask about an access barrier. Include your expected response time.]') + (help ? link(help,'Visit the course help page') : ''));
    return shell(data.title || '[Course number and title]',data.subtitle || 'Course home',welcome + start + goals + moduleMap + support,[['eid-home-start','Start here'],['eid-home-goals','Learning goals'],['eid-home-modules','Modules'],['eid-home-help','Get help']]);
  }
  const checklists = {
    discussion:['Have we used a passage to explain our thinking?','Have we included a connection, difference, or question from our conversation?','Does our response leave room for disagreement?'],
    assignment:['Have I answered the task and used the shared assessment criteria?','Have I credited my evidence and explained how it supports my thinking?','Have I checked the submission instructions and any access requirements for my chosen format?'],
    week:['Can I explain the week’s purpose?','Do I know what to prepare, what to submit, and where to find the deadline?','Do I know how to ask for help if something is unclear or difficult to access?']
  };
  function activity(id,html) {
    const titleMatch = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/);
    const title = titleMatch ? titleMatch[1].replace(/<[^>]*>/g,'') : 'Course activity';
    let content = html.replace(/^<div[^>]*>\s*/,'').replace(/<\/div>\s*$/,'').replace(/<h2[^>]*>[\s\S]*?<\/h2>/,'');
    content = content.replaceAll('#003262',blue).replaceAll('#b98a21',gold).replace(/<p>/g,'<p style="margin:0 0 16px;">').replace(/<(ul|ol)>/g,'<$1 style="padding-left:24px;margin:12px 0 18px;">').replace(/<li>/g,'<li style="margin:9px 0;">');
    const pieces = content.split(/<h3[^>]*>([\s\S]*?)<\/h3>/);
    let body = '<div id="eid-' + id + '-start" style="padding-top:24px;">' + pieces[0] + '</div>';
    const items = [['eid-' + id + '-start','Overview']];
    for(let i=1;i<pieces.length;i+=2) {
      const heading = pieces[i].replace(/<[^>]*>/g,'');
      const target = 'eid-' + id + '-section-' + i;
      items.push([target,heading.split(' · ')[0]]);
      body += section(target,heading,pieces[i+1]);
    }
    body += '<details style="margin-top:24px;border:1px solid ' + line + ';border-radius:4px;background:#F2F2F2;"><summary style="min-height:48px;padding:15px 18px;cursor:pointer;color:' + blue + ';font-weight:700;">Before you finish: check your work</summary><div style="padding:0 18px 10px;">' + list(checklists[id].join('\n')) + '</div></details>';
    const labels = {discussion:'Discussion activity',assignment:'Assignment brief',week:'Weekly course page'};
    return shell(title,labels[id],body,items);
  }
  function documentHTML(title,body,label='Course page') {
    return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + escape(title) + '</title></head><body style="margin:0;padding:20px;background:#f2f4f8;">\n<aside style="max-width:900px;margin:0 auto 18px;font:1rem/1.6 Arial,sans-serif;color:#35485b;"><strong>Instructor copy · ' + escape(label) + '</strong><p>Review the course details, links, dates, and access arrangements before sharing. Replace any text in square brackets. To use this in bCourses, copy the course page HTML from the resource site into a new page’s HTML editor. <a href="https://joserlizarraga.github.io/equitable-instruction-design-studio/guides/course-home-setup.html" style="color:#002676;">Read the setup guide</a>.</p></aside>\n' + body + '\n</body></html>\n';
  }
  // Accept plain text only. Keep personal planning notes out of student pages.
  function studentPage(title,subtitle,sections) {
    const items=sections.map(([label],i)=>['eid-material-'+i,label]);
    const body=sections.map(([label,text],i)=>section(items[i][0],label,paragraphs(text))).join('');
    return shell(title,subtitle,body,items);
  }
  return {escape,safeURL,emptyHome,homeExample,home,activity,studentPage,documentHTML};
})();

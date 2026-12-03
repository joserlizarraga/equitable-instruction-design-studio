import fs from 'node:fs';
import vm from 'node:vm';
const examples=vm.runInNewContext(fs.readFileSync('examples.js','utf8')+'\nEXAMPLES;');
for(const folder of ['templates','examples']) fs.mkdirSync(folder,{recursive:true});
for(const [id,example] of Object.entries(examples)) for(const [folder,body] of [['templates',example.html],['examples',example.workedHtml]]) {
 const label=folder==='templates'?'Blank template':'Worked example';
 const text='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+example.title+'</title></head><body>\n<p style="font-family:Arial,sans-serif;font-size:14px;color:#526373;">'+label+' from Equitable Instruction by Design. Review and edit the question, timing, materials, and access arrangements for your course before sharing this page with students.</p>\n'+body+'\n</body></html>\n';
 fs.writeFileSync(folder+'/'+id+'.html',text);
}
console.log('Updated three worked examples and three blank templates.');

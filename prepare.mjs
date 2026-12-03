import fs from 'node:fs';
import vm from 'node:vm';
const examples=vm.runInNewContext(fs.readFileSync('examples.js','utf8')+'\nEXAMPLES;');
fs.mkdirSync('templates',{recursive:true});
for(const [id,example] of Object.entries(examples)){
 const text='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+example.title+'</title></head><body>\n<p style="font-family:Arial,sans-serif;font-size:14px;color:#526373;">Editable template from Equitable Instruction by Design. Replace all text in square brackets before using this page with students.</p>\n'+example.html+'\n</body></html>\n';
 fs.writeFileSync('templates/'+id+'.html',text);
}
console.log('Updated three page templates.');

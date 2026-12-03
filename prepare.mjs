import fs from 'node:fs';
import vm from 'node:vm';
const source=['template-design.js','examples.js'].map(path=>fs.readFileSync(path,'utf8')).join('\n');
const {examples,templates}=vm.runInNewContext(source+'\n({examples:EXAMPLES,templates:EID_TEMPLATES});',{URL});
for(const folder of ['templates','examples']) fs.mkdirSync(folder,{recursive:true});
for(const [id,example] of Object.entries(examples)) for(const [folder,body] of [['templates',example.html],['examples',example.workedHtml]]) {
 const label=folder==='templates'?'Blank template':'Worked example';
 const text=templates.documentHTML(example.title,body,label);
 fs.writeFileSync(folder+'/'+id+'.html',text);
}
console.log('Updated '+Object.keys(examples).length+' worked examples and '+Object.keys(examples).length+' blank templates.');


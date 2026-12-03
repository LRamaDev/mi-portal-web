'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const b=JSON.parse(read('data/desafios-repaso-opcional.json')).blocks,html=read('index.html'),engine=read('desafios-fracciones.js'),app=read('app.js');
test('seis circuitos independientes, 42 consignas y nivel accesible',()=>{
 const tasks=Object.entries(b).flatMap(([k,v])=>v.rounds?v.rounds.A:v.A);
 assert.equal(tasks.length,42);assert.equal(new Set(tasks.map(t=>t.id)).size,42);
 for(const [k,v] of Object.entries(b)){const items=v.rounds?v.rounds.A:v.A;assert.equal(items.length,7);assert.ok(html.includes('data-start-'+(v.rounds?'model':'ortho')+'="'+k+'"'));for(const t of items){assert.ok(t.difficulty===2||t.difficulty===3);assert.equal(t.hints.length,2);assert.equal(t.steps.length,3);if(t.kind==='orth-fill')assert.ok(t.sentence.includes(t.masked),t.id);}}
 assert.equal((html.match(/data-optional-review="true"/g)||[]).length,6);
 assert.match(app,/if\(card.dataset.optionalReview==='true'\)return/);
 assert.ok(read('sw.js').includes('desafios-repaso-opcional.json?v=6.54.1'));
 new vm.Script(app);new vm.Script(engine);
});
test('el motor abre y corrige los seis circuitos, y conserva la selección al reanudar',async()=>{
 const nodes=new Map(),node=k=>{if(!nodes.has(k))nodes.set(k,{value:'',textContent:'',innerHTML:'',disabled:false,hidden:false,onclick:null,dataset:{},addEventListener(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});return nodes.get(k)};
 const dialog={open:false,showModal(){this.open=true},close(){this.open=false},addEventListener(){}},surface={innerHTML:'',querySelector:node,querySelectorAll(){return []}};
 const document={getElementById:k=>k==='fraction-challenge-dialog'?dialog:k==='fraction-challenge-content'?surface:node(k),querySelector:()=>({content:'6.54.1'})};
 const window={},marker='  window.IngresoFractionChallenges={open,close};';
 vm.runInNewContext(engine.replace(marker,marker+'\nwindow.__repaso={get:()=>session,eval:()=>evaluate(session.tasks[session.index])};'),{window,document,console,Date,fetch:async uri=>({ok:String(uri).includes('desafios-repaso-opcional.json'),json:async()=>({blocks:b})})});
 for(const [k,v] of Object.entries(b)){const items=v.rounds?v.rounds.A:v.A;const saved=[],done=[];
  await window.IngresoFractionChallenges.open({...(v.rounds?{block:k}:{orthographyBlock:k}),onResult:x=>saved.push(x),onComplete:x=>done.push(x)});
  assert.equal(dialog.open,true);assert.equal(window.__repaso.get().tasks.length,7);assert.equal(node('#fraction-hint').disabled,false);
  for(const t of items){if(t.kind==='model-choice')window.__repaso.get().choice=t.options.indexOf(t.expected);else node('#fraction-ans1').value=String(t.expected);
   assert.equal(window.__repaso.eval().correct,true,t.id);node('#fraction-check').onclick();assert.equal(saved.at(-1).id,t.id);node('#fraction-next').onclick();}
  assert.equal(done.length,1);assert.equal(saved.length,7);window.IngresoFractionChallenges.close();
  await window.IngresoFractionChallenges.open({...(v.rounds?{block:k}:{orthographyBlock:k}),prior:[{id:items[0].id,status:'autonoma',round:'A'}]});assert.equal(window.__repaso.get().index,1);window.IngresoFractionChallenges.close();
 }
});

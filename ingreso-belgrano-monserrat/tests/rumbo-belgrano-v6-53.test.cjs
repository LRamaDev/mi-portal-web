'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8'),rb=require('../rumbo-belgrano.js'),app=read('app.js'),html=read('index.html');
const math=rb.tasks.filter(t=>['geo','frac','dec','sex','mix'].includes(t.group));
const byGroup=Object.fromEntries(['geo','frac','dec','sex','mix'].map(g=>[g,math.filter(t=>t.group===g)]));
test('41 problemas nuevos; distribución 12 guiados, 12 parciales, 17 autónomos y 7 variantes de retención',()=>{
 assert.equal(math.length,41);
 assert.deepEqual(Object.values(byGroup).map(x=>x.length),[8,8,8,7,10]);
 assert.deepEqual(['guiada','parcial','autonoma'].map(m=>math.filter(t=>t.mode===m).length),[12,12,17]);
 assert.equal(rb.tasks.filter(t=>t.group==='ret').length,7);
 assert.equal(rb.tasks.filter(t=>t.group==='lang').length,4);
 assert.equal(new Set(rb.tasks.map(t=>t.id)).size,rb.tasks.length);
 for(const t of rb.tasks.filter(t=>t.anchor))assert.ok(rb.byId.has(t.anchor));
});
test('corrector numérico y de dos magnitudes, coma decimal, respuestas erróneas y textos sin calificación automática',()=>{
 for(const t of rb.tasks){
  if(t.format==='open'){assert.equal(rb.evaluate(t,'Mi texto').correct,null);continue;}
  const answer=t.format==='pair'?t.expected.map(String):t.format==='number'?String(t.expected).replace('.',','):t.expected;
  assert.deepEqual(rb.evaluate(t,answer),{valid:true,correct:true},t.id);
  const wrong=t.format==='pair'?[String(t.expected[0]+1),String(t.expected[1])]:t.format==='number'?String(t.expected+1):t.options.find(v=>v!==t.expected);
  assert.equal(rb.evaluate(t,wrong).correct,false,t.id);
 }
 assert.equal(rb.evaluate(math.find(t=>t.format==='number'),'').valid,false);
 assert.equal(rb.evaluate(math.find(t=>t.format==='pair'),['24','']).valid,false);
 // Independently calculated expected results, not just equality to the stored key.
 assert.deepEqual(byGroup.geo.map(t=>t.expected),[180,60,65,55,120,[24,60],54,[9,120]]);
 assert.deepEqual(byGroup.frac.map(t=>t.expected),[24,63,18,48,69,36,15,78]);
 assert.deepEqual(byGroup.dec.map(t=>t.expected),[5,2.3,1.5,43.5,1.7,1.45,2.5,887]);
 assert.deepEqual(byGroup.sex.map(t=>t.expected),[5130,200,[43,20],[37,35],[11,20],[59,15],[33,50]]);
 assert.deepEqual(byGroup.mix.map(t=>t.expected),[66,20,369,21,[10,15],23,98,3.25,36,32]);
});
test('acompañamiento, autonomía, recomendaciones, retención y fusión por ID sin sobreescribir intentos',()=>{
 const p1={belgranoPath:{answers:{},reviews:{}}},p2={};
 assert.equal(rb.recommend('p1',p1),'frac');assert.equal(rb.recommend('p2',p2),'geo');
 const g=byGroup.frac[1],now=1000000;
 assert.equal(rb.makeRecord(g,{answer:'63'},now),null);
 const rec=rb.makeRecord(g,{data:'72, 1/3, 15',goal:'total final',plan:'dividir, restar y sumar',answer:'63',hintUsed:true},now);
 assert.equal(rec.autonomous,false);assert.equal(rec.correct,true);assert.equal(rec.hintUsed,true);
 p1.belgranoPath.answers[g.id]=rec;
 assert.equal(rb.retDue(rb.tasks.find(t=>t.anchor===g.id),p1,now+3*86400000-1),false);
 assert.equal(rb.recommend('p1',p1,now+3*86400000),'ret');assert.equal(rb.recommend('p2',p2,now+3*86400000),'geo');
 const auto=byGroup.geo[5],r2=rb.makeRecord(auto,{answer:'24',answer2:'60'},now+1);assert.equal(r2.autonomous,true);
 const merged=rb.mergePaths(p1.belgranoPath,{answers:{[g.id]:{...rec,at:now+10,answer:'0'},[auto.id]:r2},reviews:{[g.id]:{at:now+20,comprehension:'logrado'}}});
 assert.equal(merged.answers[g.id].answer,'63');assert.equal(merged.answers[auto.id].correct,true);assert.equal(merged.reviews[g.id].comprehension,'logrado');
});
test('navegación, guardado, privacidad de modo conjunto, simulacros y versión',()=>{
 assert.match(html,/data-view="belgrano"/);assert.equal((html.match(/data-nav="belgrano"/g)||[]).length,3);
 assert.match(html,/id="belgrano-family-report"/);assert.match(html,/id="week-plan-content"/);
 assert.match(app,/activeMode!==pid\|\|!\['p1','p2'\]/);
 assert.match(app,/profile\.belgranoPath\|\|=/);assert.match(read('ui-v6-4.js'),/IngresoBelgrano\.mergePaths/);
 assert.match(html,/rumbo-belgrano\.js\?v=6\.60\.2/);assert.match(read('sw.js'),/rumbo-belgrano\.css\?v=6\.60\.2/);
 new vm.Script(app);new vm.Script(read('rumbo-belgrano.js'));new vm.Script(read('ui-v6-4.js'));
 const root={innerHTML:'',onclick:null,oninput:null,onchange:null,insertAdjacentHTML(_where,s){this.innerHTML=s+this.innerHTML},querySelector(){return {textContent:''}}};
 const p={belgranoPath:{answers:{},reviews:{}}};
 const save=(kind,id,value)=>{if(kind==='answer'){p.belgranoPath.answers[id]=value;return true;}return false;};
 rb.reset(root);rb.render(root,'p1',p,save);
 const click=(action,value='')=>root.onclick({target:{closest:()=>({dataset:{rbAction:action,rbValue:value},disabled:false})}});
 const input=(key,value)=>root.oninput({target:{dataset:{rbField:key},value}});
 assert.match(root.innerHTML,/Naturales y fracciones/);click('start','frac');
 assert.match(root.innerHTML,/Paso 1 de 4/);input('data','60 figuritas y 2/5');click('step');
 assert.match(root.innerHTML,/Paso 2 de 4/);input('goal','cuántas regalo');click('step');input('plan','60 dividido 5 por 2');click('step');
 assert.match(root.innerHTML,/Paso 4 de 4/);input('answer','24');click('submit');
 assert.equal(p.belgranoPath.answers['RB26-FRAC-01'].correct,true);assert.match(root.innerHTML,/Bien resuelto/);
 click('next','frac');assert.match(root.innerHTML,/72 stickers/);
 rb.render(root,'together',null,save);assert.match(root.innerHTML,/Elegí un perfil individual/);assert.doesNotMatch(root.innerHTML,/72 stickers/);
 rb.render(root,'p2',{},()=>false);assert.match(root.innerHTML,/Geometría y propiedades/);
});

test('devoluciones privadas, accesibles sin repetir, con explicaciones visuales y texto escapado',()=>{
 const id='RB26-FRAC-02',rec={id,at:1,answer:'39',correct:false};
 const p={belgranoPath:{answers:{[id]:rec},reviews:{[id]:{at:2,comprehension:'revisar',note:'SOLO_ADULTOS',feedback:{good:'Bien <script>',improve:'Restá antes de sumar',steps:['72 − 24 = 48','48 + 15 = 63']}}}}};
 const root={innerHTML:'',onclick:null,oninput:null,onchange:null,insertAdjacentHTML(_w,s){this.innerHTML=s+this.innerHTML},querySelector(){return {textContent:''}}};
 rb.reset(root);rb.render(root,'p1',p,()=>false);
 assert.match(root.innerHTML,/Mis devoluciones/);
 root.onclick({target:{closest:()=>({dataset:{rbAction:'reviews'},disabled:false})}});
 assert.match(root.innerHTML,/63/);assert.match(root.innerHTML,/rb-explain-visual/);
 assert.match(root.innerHTML,/Bien &lt;script&gt;/);assert.doesNotMatch(root.innerHTML,/SOLO_ADULTOS/);
 assert.equal(p.belgranoPath.answers[id].answer,'39');
 rb.render(root,'p2',{},()=>false);assert.doesNotMatch(root.innerHTML,/Restá antes/);
});

test('taller y simulacros abiertos sin nota automática, con respuesta íntegra y reescritura separada',()=>{
 const exam=rb.byId.get('SA26-BL-01'),story=rb.byId.get('TE26-03');
 for(const t of rb.tasks.filter(t=>t.group==='exam')){
  assert.equal(t.format,'open');assert.equal(t.questions.reduce((s,q)=>s+q.points,0),100);
  assert.ok(t.questions.every(q=>!q.options&&!q.expected));
 }
 const r=rb.makeRecord(exam,{q0:'Mi respuesta escrita',startedAt:1},20);
 assert.equal(r.correct,null);assert.equal(r.responses[0].answer,'Mi respuesta escrita');assert.equal(r.responses[1].answer,'');
 assert.match(r.answer,/Sin responder/);assert.equal(rb.makeRecord(exam,{},20),null);
 assert.equal(rb.makeRecord(story,{answer:'Mi historia completa'},20).correct,null);
 const p={belgranoPath:{answers:{},reviews:{}}};
 const root={dataset:{openExam:'belgrano-lengua'},innerHTML:'',onclick:null,oninput:null,onchange:null,insertAdjacentHTML(_w,s){this.innerHTML=s+this.innerHTML},querySelector(){return {textContent:''}}};
 rb.reset(root);rb.render(root,'p1',p,(kind,id,v)=>{p.belgranoPath.answers[id]=v;return true;});
 assert.match(root.innerHTML,/Belgrano · Lengua · narración/);assert.doesNotMatch(root.innerHTML,/Monserrat · Lengua/);
 const click=(action,value='')=>root.onclick({target:{closest:()=>({dataset:{rbAction:action,rbValue:value},disabled:false})}});
 click('written',exam.id);assert.match(root.innerHTML,/textarea/);assert.doesNotMatch(root.innerHTML,/type="radio"/);
 root.oninput({target:{dataset:{rbField:'q0'},value:'Respuesta libre'}});click('submit',exam.id);
 assert.equal(p.belgranoPath.answers[exam.id].correct,null);assert.match(root.innerHTML,/espera una devolución/);
});

test('recta final Belgrano: solo modelos activos del Belgrano y archivo previo conservado',()=>{
 const p={belgranoPath:{answers:{},reviews:{}}},root={dataset:{},innerHTML:'',onclick:null,oninput:null,onchange:null,insertAdjacentHTML(_w,s){this.innerHTML=s+this.innerHTML},querySelector(){return {textContent:''}}};
 rb.reset(root);rb.render(root,'p1',p,()=>false);
 assert.match(root.innerHTML,/Repaso del programa Belgrano/);
 const click=(action,value='')=>root.onclick({target:{closest:()=>({dataset:{rbAction:action,rbValue:value},disabled:false})}});
 click('exams');assert.match(root.innerHTML,/integración de contenidos/);assert.doesNotMatch(root.innerHTML,/Monserrat · Lengua/);
 click('written','SA26-ML-01');assert.match(root.innerHTML,/Simulacros abiertos/);
 assert.ok(rb.byId.has('SA26-ML-01'));
 assert.equal(rb.byId.get('SA26-BM-02').questions.reduce((s,q)=>s+q.points,0),100);
 assert.doesNotMatch(html,/data-sim-school="monserrat"/);
});

test('16 problemas variados: razonamiento, solución visual posterior, sin repetir ni mezclar perfiles',()=>{
 const items=rb.tasks.filter(t=>/^RB26-THINK-/.test(t.id)&&t.pedagogy);
 assert.equal(items.length,16);
 assert.deepEqual([1,2,3,4].map(n=>items.filter(t=>t.group==='think'+n).length),[4,4,4,4]);
 assert.deepEqual(items.map(t=>t.expected),[60,[16,27],52,[33,57],null,5,750,null,[42,28],[6,30],30,[5,10],null,null,null,null]);
 const p={belgranoPath:{answers:{},reviews:{}}},root={dataset:{},innerHTML:'',onclick:null,oninput:null,onchange:null,insertAdjacentHTML(_w,s){this.innerHTML=s+this.innerHTML},querySelector(){return {textContent:''}}};
 rb.reset(root);rb.render(root,'p1',p,(kind,id,v)=>{p.belgranoPath.answers[id]=v;return true;});
 const click=(a,v='')=>root.onclick({target:{closest:()=>({dataset:{rbAction:a,rbValue:v},disabled:false})}});
 const input=(k,v)=>root.oninput({target:{dataset:{rbField:k},value:v}});
 for(const t of items){
  click('start',t.group);assert.doesNotMatch(root.innerHTML,/Un error frecuente|Para otros problemas/);
  assert.match(root.innerHTML,/Entregar y ver explicación/);
  if(t.format==='pair'){input('answer',String(t.expected[0]));input('answer2',String(t.expected[1]));}
  else input('answer',t.format==='open'?'Mi justificación':String(t.expected));
  if(t.format!=='open'){click('submit');assert.equal(p.belgranoPath.answers[t.id],undefined);input('plan','Mis cuentas');}
  click('submit');const rec=p.belgranoPath.answers[t.id];assert.equal(rec.correct,t.format==='open'?null:true);
  assert.match(root.innerHTML,/Comprobación/);assert.match(root.innerHTML,/Un error frecuente/);assert.match(root.innerHTML,/Para otros problemas/);
  assert.match(root.innerHTML,/rb-explain-visual/);click('home');
 }
 assert.equal(Object.keys(p.belgranoPath.answers).length,16);assert.equal(rb.nextTask('think1',p),null);
 click('reviews');assert.match(root.innerHTML,/Mis cuentas/);
 rb.render(root,'p2',{},()=>false);assert.doesNotMatch(root.innerHTML,/Mis cuentas/);
});

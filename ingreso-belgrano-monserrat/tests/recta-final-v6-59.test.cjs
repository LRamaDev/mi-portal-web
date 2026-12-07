'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const rb=require('../rumbo-belgrano.js');
const day=n=>Date.parse('2026-12-'+String(n).padStart(2,'0')+'T16:00:00-03:00');
const profile=(ratio,focus,check)=>({belgranoPath:{answers:{},reviews:{[rb.paperKey]:{at:1,paper:{mathRatio:ratio,focus,check,strengths:['DATO PRIVADO DE PRUEBA'],observed:[],pending:[],caveats:[]}}}}});
const a=()=>profile(.65,['resta','multdec','division','lengmat','multnat','entero','verbo','ortogj','ortobv','concordancia'],['triangulos','sexagesimal','conectores','angulos','fradec']);
const v=()=>profile(.30,['paratexto','verbo','comillas','diacritica','punto','reformulacion','sombra','divdecimal','longitud'],['triangulos','sombra','conectores','divdecimal','oraciones']);
function answer(t,now,hintUsed=false){return rb.makeRecord(t,t.format==='open'?{answer:'Mi explicación',hintUsed}:t.format==='pair'?{answer:String(t.expected[0]),answer2:String(t.expected[1]),plan:'Mis cuentas',hintUsed}:{answer:String(t.expected),plan:'Mis cuentas',hintUsed},now);}
function root(){return {dataset:{},innerHTML:'',onclick:null,oninput:null,onchange:null,insertAdjacentHTML(_w,s){this.innerHTML=s+this.innerHTML},querySelector(){return {textContent:''}}};}
const click=(r,action,value='')=>r.onclick({target:{closest:()=>({dataset:{rbAction:action,rbValue:value},disabled:false})}});
const input=(r,k,value)=>r.oninput({target:{dataset:{rbField:k},value}});
test('banco nuevo y originales: IDs, dos modalidades, respuestas abiertas y modelos de resolución',()=>{
 assert.equal(rb.finalBank.length,77);assert.equal(new Set(rb.tasks.map(t=>t.id)).size,rb.tasks.length);
 assert.equal(rb.finalBank.filter(t=>t.group==='personal').length,43);
 assert.equal(rb.finalBank.filter(t=>t.group==='check').length,34);
 assert.equal(rb.tasks.filter(t=>t.id.startsWith('RF27-W')).length,2);
 assert.ok(rb.byId.has('RB26-MIX-01'));assert.ok(rb.byId.has('SA26-BM-01'));
 for(const t of rb.finalBank){assert.ok(t.pedagogy.steps.length&&t.pedagogy.check&&t.pedagogy.trap&&t.pedagogy.transfer);assert.notEqual(t.format,'choice');assert.equal(answer(t,day(7)).correct,t.format==='open'?null:true);}
});
test('perfiles independientes: circuito diario con proporción aproximada, sin repeticiones',()=>{
 for(const [p,target] of [[a(),5],[v(),2]]){const items=[];for(let i=0;i<8;i++){const t=rb.finalNext('personal',p,day(7));assert.ok(t);items.push(t);p.belgranoPath.answers[t.id]=answer(t,day(7));}
 assert.equal(items.filter(t=>t.area==='matematica').length,target);assert.equal(new Set(items.map(t=>t.id)).size,8);assert.equal(rb.finalNext('personal',p,day(7)),null);
 const next=rb.finalNext('personal',p,day(8));assert.ok(next);assert.ok(!items.some(t=>t.id===next.id));
 }
});
test('comprobaciones no confunden falta de evidencia con dificultad; ayuda queda registrada',()=>{
 const p=a(),ts=rb.finalBank.filter(t=>t.topic==='triangulos'&&t.group==='check');
 assert.equal(rb.finalStatus('triangulos',p).state,'Pendiente de comprobar');
 p.belgranoPath.answers[ts[0].id]=answer(ts[0],day(7),true);
 assert.equal(p.belgranoPath.answers[ts[0].id].autonomous,false);
 assert.equal(rb.finalStatus('triangulos',p).state,'Evidencia favorable inicial');
 p.belgranoPath.answers[ts[1].id]=answer(ts[1],day(7));
 assert.equal(rb.finalStatus('triangulos',p).state,'En consolidación');
 const t=rb.finalBank.find(t=>t.topic==='conectores');p.belgranoPath.answers[t.id]=answer(t,day(8));
 assert.equal(rb.finalStatus('conectores',p).pending,1);
});
test('guardado de texto completo, revisión cualitativa, unión sin borrar historial',()=>{
 const p=a(),t=rb.byId.get('RF27-W01'),long='Texto de prueba '.repeat(1000);
 const r=rb.makeRecord(t,{answer:long},day(7));assert.equal(r.answer,long);assert.equal(r.correct,null);
 const old={id:'RB26-MIX-01',at:1,answer:'66'},merged=rb.mergePaths({answers:{[old.id]:old}},p.belgranoPath);
 assert.equal(merged.answers[old.id].answer,'66');assert.ok(merged.reviews[rb.paperKey].paper);
});
test('UI: sin diagnóstico para estudiantes, explicaciones solo después de entrega y viernes liviano',()=>{
 const p=a(),r=root();rb.reset(r);rb.render(r,'p1',p,(kind,id,x)=>{p.belgranoPath.answers[id]=x;return true},day(7));
 assert.match(r.innerHTML,/Mi práctica de hoy/);assert.doesNotMatch(r.innerHTML,/DATO PRIVADO DE PRUEBA/);
 click(r,'start','personal');const t=rb.finalNext('personal',p,day(7));assert.doesNotMatch(r.innerHTML,/Un error frecuente|Comprobación<\/h4>/);
 input(r,'answer',String(t.expected));input(r,'plan','Mis cuentas');click(r,'submit');assert.match(r.innerHTML,/Una forma de resolverlo/);assert.match(r.innerHTML,/Un error frecuente/);
 rb.reset(r);rb.render(r,'p2',v(),()=>false,day(7));assert.doesNotMatch(r.innerHTML,/Mis cuentas/);
 rb.reset(r);rb.render(r,'p1',p,()=>false,day(11));assert.match(r.innerHTML,/Ayudamemoria opcional/);assert.doesNotMatch(r.innerHTML,/Mi práctica de hoy|Simulacros abiertos/);
 rb.report(r,'p1',p,()=>false);assert.match(r.innerHTML,/Abrir mapa para familias/);assert.doesNotMatch(r.innerHTML,/DATO PRIVADO DE PRUEBA/);
});
test('integración y caché',()=>{const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');assert.match(read('index.html'),/app-version" content="6\.60\.2"/);assert.match(read('sw.js'),/const VERSION='6\.60\.2'/);assert.match(read('index.html'),/dictado-autonomo\.js\?v=6\.60\.2/);assert.doesNotMatch(read('app.js'),/(?<!\$)\$\((?:'[^']*'|"[^"]*")\)\.forEach\s*\(/);});

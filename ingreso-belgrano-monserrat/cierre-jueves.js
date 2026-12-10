(()=>{
'use strict';
const BANK={"p1":[{"prompt":"En un pueblo cuentan que una niña se transformó en el pájaro que todavía canta junto al puente. ¿Qué tipo de texto es: escribí su nombre.","answer":"leyenda","explain":"La tradición está vinculada a un lugar y contiene un hecho maravilloso."},{"prompt":"Un perro se burló de una hormiga por ser pequeña. Cuando quedó atrapado, ella pidió ayuda y lo salvó. Nunca desprecies a los demás. ¿Qué tipo de texto es?","answer":"fábula","explain":"La enseñanza final es la pista principal."},{"prompt":"«Había perdido la llave; por eso llamó a su hermano». Clasificá el conector por eso.","answer":"consecuencia","explain":"Llamar al hermano es el resultado de perder la llave."},{"prompt":"Analizá «leíamos»: tiempo del indicativo y persona gramatical.","answer":["pretérito imperfecto","primera"],"explain":"Nosotros leíamos: pretérito imperfecto, primera persona plural.","labels":["Tiempo","Persona"]},{"prompt":"Completá con si o sí: «Ella respondió que ___, que quería participar».","answer":"sí","explain":"Es una afirmación: sí lleva tilde.","strict":true},{"prompt":"Hay 197 libros y cajas de 15. ¿Cuántas cajas completas se llenan y cuántos libros sobran?","answer":["13","2"],"explain":"197 = 15 × 13 + 2.","labels":["Cajas completas (solo número)","Libros sobrantes (solo número)"],"numeric":true},{"prompt":"Expresá 7/20 como número decimal.","answer":["0.35"],"explain":"7/20 = 35/100 = 0,35.","numeric":true},{"prompt":"Calculá 36,5 × 8.","answer":["292"],"explain":"36 × 8 + 0,5 × 8 = 288 + 4 = 292.","numeric":true},{"prompt":"Un triángulo tiene lados de 5 cm, 5 cm y 6 cm y tres ángulos agudos. Clasificalo por lados y ángulos.","answer":["isósceles","acutángulo"],"explain":"Dos lados iguales: isósceles. Tres ángulos agudos: acutángulo.","labels":["Según sus lados","Según sus ángulos"]},{"prompt":"Seis cuadernos cuestan $4200. ¿Cuánto cuestan nueve al mismo precio?","answer":["6300"],"explain":"4200 ÷ 6 = 700; 700 × 9 = 6300.","numeric":true}],"p2":[{"prompt":"¿En qué tiempo del indicativo está «dibujaban»?","answer":"pretérito imperfecto","explain":"Dibujaban expresa una acción pasada en desarrollo o habitual."},{"prompt":"Conjugá mirar en futuro imperfecto (simple) del indicativo, tercera persona singular.","answer":"mirará","explain":"Él o ella mirará. La tilde es importante.","strict":true},{"prompt":"¿En qué persona gramatical está «nosotros resolvíamos»?","answer":"primera","explain":"Nosotros corresponde a la primera persona del plural."},{"prompt":"Escribí correctamente la palabra: pajaro.","answer":"pájaro","explain":"Es esdrújula: siempre lleva tilde.","strict":true},{"prompt":"Completá con si o sí: «___ bien estaba cansada, terminó la tarea».","answer":"si","explain":"Si bien expresa concesión y no lleva tilde. Se acepta mayúscula inicial.","strict":true},{"prompt":"Escribí correctamente la palabra: canbio.","answer":"cambio","explain":"Antes de b se escribe m.","strict":true},{"prompt":"Resolvé 27,45 ÷ 5.","answer":["5.49"],"explain":"5,49 × 5 = 27,45.","numeric":true},{"prompt":"Una figura de 20 cuadraditos representa 5/4 de una unidad. ¿Cuántos cuadraditos tiene el entero?","answer":["16"],"explain":"20 ÷ 5 = 4 por cuarto; 4 × 4 = 16.","numeric":true},{"prompt":"Un triángulo tiene lados de 3 cm, 4 cm y 5 cm y un ángulo de 90°. Clasificalo por lados y ángulos.","answer":["escaleno","rectángulo"],"explain":"Tres lados distintos: escaleno; un ángulo recto: rectángulo.","labels":["Según sus lados","Según sus ángulos"]},{"prompt":"Cuatro lápices cuestan $1800. ¿Cuánto cuestan seis al mismo precio?","answer":["2700"],"explain":"1800 ÷ 4 = 450; 450 × 6 = 2700.","numeric":true}]},TIPS=[["Matemática",[["MAT-NAT-OPS","Partes de las operaciones"],["MAT-NAT-INV","Operaciones inversas"],["MAT-COMB","Operaciones combinadas"],["MAT-FR-DEC","Fracciones y decimales"],["MAT-MCM","MCM"],["MAT-MCD","DCM"],["MAT-TRI","Triángulos"],["MAT-PER","Perímetros"]]],["Lengua",[["LEN-TRAMA","Tramas y tipos de textos"],["LEN-FUNC","Funciones del lenguaje"],["LEN-CON","Conectores"],["LEN-VERB","Tiempos verbales"],["LEN-ACENT","Acentuación"],["LEN-DIAC","Tilde diacrítica"],["LEN-NARR","Estructura narrativa"],["LEN-REV","Revisión de la escritura"]]]],CHECKS=["Leé la consigna completa antes de empezar.","Identificá qué te preguntan y qué datos necesitás.","Si una consigna te lleva mucho tiempo, seguí y volvé después.","Escribí los procedimientos y revisá la coma decimal.","Comprobá que las unidades y las respuestas correspondan a la pregunta.","En Lengua, revisá tildes, mayúsculas, puntuación y todos los incisos.","Si hay una historia, verificá los requisitos, el inicio, el conflicto y el cierre.","Reservá unos minutos para revisar antes de entregar."];
const KEY='ingreso-cierre-jueves-2026-v1',BLOCK='cierreJueves';
const el=(tag,txt,attrs={})=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else n.setAttribute(k,v);}return n;};
const btn=(txt,fn,primary=false)=>{const b=el('button',txt,{type:'button',class:primary?'primary-button':'secondary-button'});b.addEventListener('click',fn);return b;};
const active=()=>{const c=window.IngresoNewsContext?.();return window.INGRESO_ACCESS_MODE==='family'&&/^ingreso-familiar:p[12]$/.test(c||'')?c.split(':')[1]:null;};
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{return {};}};
let all=read(),pid=null,host=null,screen='home';
function data(){return all[pid]||=( {draft:{},checks:{},steps:{}});}
function save(){try{localStorage.setItem(KEY,JSON.stringify(all));}catch(e){console.warn(e);}}
function event(item,payload){window.IngresoFinalCloud?.record(pid,BLOCK,item,payload);}
const norm=(x,strict=false)=>{let s=String(x??'').trim().toLowerCase().replace(/[.!?]+$/,'').replace(/\s+/g,' ');return strict?s:s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');};
const aliases={'leyenda':['una leyenda'],'fabula':['una fabula'],'consecuencia':['consecutivo','consecutiva'],'preterito imperfecto':['imperfecto'],'primera':['primera persona','primera persona del plural'],'isosceles':['isoceles'],'escaleno':['escaleo']};
function grade(t,values){
 const expected=Array.isArray(t.answer)?t.answer:[t.answer];
 const correct=expected.every((a,i)=>{
  if(t.numeric){const raw=String(values[i]||'').trim().replace(',','.');return /^\d+(?:\.\d+)?$/.test(raw)&&Math.abs(Number(raw)-Number(a))<1e-8;}
  const want=norm(a,t.strict),got=norm(values[i],t.strict);
  if(t.strict)return want===got;
  const clean=got.replace(/^(?:es |esta en |conector de |tiempo )/,'').replace(/ del (?:modo )?indicativo$/,'');
  return want===clean||(aliases[want]||[]).includes(clean);
 });
 const spellingOnly=correct&&expected.some((a,i)=>['isosceles','escaleno'].includes(norm(a))&&norm(a)!==norm(values[i]));
 return {correct,spellingOnly};
}
function status(){const node=document.getElementById('cierre-cloud-status');if(node&&pid)node.textContent=window.IngresoFinalCloud?.status(pid)||'Guardado local · esperando conexión familiar';}
function mark(step){const d=data();d.steps[step]=Date.now();save();event(step,{kind:'cierre-step',step,at:d.steps[step]});}
function home(){screen='home';render();}
function show(s){screen=s;render();}
function applyRows(rows){
 const p=active();if(!p)return;const d=all[p]||={draft:{},checks:{},steps:{}};let changed=false;
 for(const r of rows){if(r.profile_id!==p||r.block_id!==BLOCK)continue;const v=r.payload||{};
  if(v.kind==='cierre-submission'&&Array.isArray(v.items)&&v.items.length===10&&(!d.submission||v.at<d.submission.at)){d.submission=v;d.draft=Object.fromEntries(v.items.map((x,i)=>[i,x.values]));changed=true;}
  if(v.kind==='cierre-step'&&v.step){d.steps[v.step]=Math.max(d.steps[v.step]||0,v.at||0);changed=true;}
 }
 if(changed){save();if(screen==='home'||screen==='test'&&d.submission)render();}
}
function render(){
 if(!host)return;const p=active();if(p!==pid){pid=p;screen='home';}
 host.replaceChildren();
 if(!pid){host.append(el('p','Elegí tu perfil individual para hacer el cierre. Las respuestas se guardan por separado.'));if(window.INGRESO_ACCESS_MODE==='family')host.append(btn('Cambiar perfil',()=>document.getElementById('profile-switch')?.click(),true));return;}
 const d=data();d.steps||={};d.checks||={};d.draft||={};
 host.append(el('p',null,{id:'cierre-cloud-status',class:'eyebrow','aria-live':'polite'}));status();
 if(screen!=='home')host.append(btn('← Volver al cierre',home));
 if(screen==='home'){
  host.append(el('p','Hoy no hace falta estudiar contenidos nuevos. Hacé estos cuatro momentos a tu ritmo; después, descansá.'));
  for(const [key,title,desc] of [['test','1. Comprobación autónoma','10 consignas breves · 15–20 minutos'],['tips','2. Lo que ya sé','Video y fichas seleccionadas · 10 minutos'],['strategies','3. Estrategias para rendir','Lista de revisión · 5 minutos'],['finish','4. Cierre del recorrido','Un mensaje para vos']]){
   const c=el('section',null,{class:'panel',style:'margin:.75rem 0;'});c.append(el('h3',title),el('p',desc),btn(key==='test'&&d.submission?'Ver devolución':key==='test'?'Empezar comprobación':'Abrir',()=>show(key),true));host.append(c);
  }return;
 }
 if(screen==='test'){
  host.append(el('h3','Comprobación autónoma'));
  if(d.submission){
   host.append(el('p','¡Terminaste! Leé las explicaciones con calma. No hace falta volver a hacer la comprobación.'));
   d.submission.items.forEach((x,i)=>{const c=el('section',null,{style:'border-bottom:1px solid #d8e2ee;padding:.7rem 0;'});c.append(el('h4','Consigna '+(i+1)),el('p',x.prompt),el('p','Tu respuesta: '+x.values.join(' / ')),el('p',x.explain));if(x.spellingOnly)c.append(el('p','Reconociste el concepto; revisá cómo se escribe.'));host.append(c);});host.append(btn('Continuar con el video y las fichas',()=>show('tips'),true));return;
  }
  host.append(el('p','Resolvé sin consultar fichas ni pedir ayuda. Podés usar papel para los procedimientos. Revisá antes de entregar; las explicaciones aparecen recién al final. No se muestra una nota.'));
  const form=el('form');const inputs=[];
  BANK[pid].forEach((t,i)=>{
   const f=el('fieldset',null,{style:'border:1px solid #d8e2ee;border-radius:12px;padding:.8rem;margin:.7rem 0;min-width:0;'});f.append(el('legend','Consigna '+(i+1)),el('p',t.prompt));
   const labels=t.labels||[t.numeric?'Escribí solo el número':'Tu respuesta'];
   const fs=labels.map((label,j)=>{const l=el('label',label,{style:'display:grid;gap:.3rem;margin:.5rem 0;'});const n=el('input',null,{type:'text',inputmode:t.numeric?'decimal':'text',autocomplete:'off',style:'width:100%;min-height:44px;padding:.6rem;border:1px solid #9aafc2;border-radius:8px;font:inherit;'});n.value=d.draft[i]?.[j]||'';n.addEventListener('input',()=>{if(active()!==pid)return;d.draft[i]=fs.map(x=>x.value);save();});l.append(n);f.append(l);return n;});inputs.push(fs);form.append(f);
  });
  const b=el('button','Entregar y ver explicaciones',{type:'submit',class:'primary-button'});form.append(b);form.addEventListener('submit',e=>{e.preventDefault();if(active()!==pid||d.submission)return;const values=inputs.map(fs=>fs.map(x=>x.value.trim()));if(values.some(v=>v.some(x=>!x))&&!confirm('Hay respuestas vacías. ¿Querés entregar igual?'))return;const items=BANK[pid].map((t,i)=>({id:i+1,prompt:t.prompt,expected:t.answer,values:values[i],explain:t.explain,...grade(t,values[i])}));const submission={kind:'cierre-submission',at:Date.now(),items};d.submission=submission;save();event('entrega',submission);render();});host.append(form);return;
 }
 if(screen==='tips'){
  host.append(el('h3','Lo que ya sé'),el('p','Podés mirar el video de repaso y elegir las fichas del Belgrano 2027 que necesites recordar. No hace falta leerlas todas.'));
  const video=el('video',null,{controls:'',playsinline:'',preload:'none',style:'display:block;width:100%;max-width:760px;max-height:65vh;background:#10263e;border-radius:12px;margin:.7rem auto;'});const sources={horizontal:'./recursos-manual/video-horizontal.mp4?v=repaso-belgrano-2027',vertical:'./recursos-manual/video-vertical.mp4?v=repaso-belgrano-2027'};video.src=window.matchMedia('(max-width:600px)').matches?sources.vertical:sources.horizontal;video.setAttribute('aria-label','Video del manual de tips');
  const controls=el('div',null,{style:'display:flex;flex-wrap:wrap;gap:.5rem;'});for(const [k,label] of [['horizontal','Video horizontal'],['vertical','Video vertical']])controls.append(btn(label,()=>{video.pause();video.src=sources[k];video.load();}));host.append(video,controls);
  const manual=el('a','Abrir manual Belgrano 2027',{href:'./manual-de-tips.html?v=repaso-belgrano-2027',class:'secondary-button'});host.append(manual);
  for(const [title,rows] of TIPS){host.append(el('h4',title));const grid=el('div',null,{style:'display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0;'});for(const [id,label] of rows)grid.append(el('button',label,{type:'button',class:'secondary-button','data-tip-id':id}));host.append(grid);}
  host.append(btn('Terminé mi repaso',()=>{mark('tips');show('strategies');},true));return;
 }
 if(screen==='strategies'){
  host.append(el('h3','Mis estrategias para rendir'),el('p','Esta lista es para recordar cómo trabajar mañana en el examen. No es otra evaluación.'));
  CHECKS.forEach((s,i)=>{const l=el('label',null,{style:'display:flex;gap:.5rem;align-items:flex-start;padding:.55rem 0;'}),c=el('input',null,{type:'checkbox'});c.checked=!!d.checks[i];c.addEventListener('change',()=>{d.checks[i]=c.checked;save();});l.append(c,document.createTextNode(s));host.append(l);});host.append(btn('Listo, las voy a tener presentes',()=>{mark('strategies');show('finish');},true));return;
 }
 if(screen==='finish'){
  const c=el('section',null,{class:'panel',style:'text-align:center;padding:1.5rem;background:linear-gradient(135deg,#eaf5ee,#fff);border:1px solid #bdd7cb;'});c.append(el('p','✦  TODO UN CAMINO RECORRIDO',{class:'eyebrow'}),el('h2','¡Estás preparada!'),el('p','Aprendiste, practicaste, te equivocaste, corregiste y volviste a intentar.'),el('p','Cada paso que diste durante estos meses forma parte de lo que hoy sabés.'),el('p','Confiá en vos. Leé con tranquilidad, hacé lo mejor que puedas y revisá antes de entregar.'),el('h3','¡Muchos éxitos!'),el('p','Tu esfuerzo y lo que aprendiste valen, más allá de cualquier resultado.'),btn('Finalizar el recorrido',()=>{mark('finish');home();},true));host.append(c);return;
 }
}
function init(){host=document.getElementById('cierre-jueves-content');if(!host)return;render();window.addEventListener('ingreso:profile-changed',render);window.addEventListener('ingreso:final-rows',e=>applyRows(e.detail||[]));window.addEventListener('ingreso:final-status',status);window.addEventListener('ingreso:view-changed',e=>{if(e.detail?.view!=='cierre')host.querySelectorAll('video').forEach(v=>v.pause());else render();});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
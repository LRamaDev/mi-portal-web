(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else {root.IngresoSemanaEntrega=api;api.init(root);api.initFamily(root);}
})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const MODELS=['MA','LA','MB','LB','MC','LC'];
const TABLE='study_exam_submissions';
const normalize=rows=>rows.map(r=>({q:String(r.q),prompt:String(r.prompt),answer:String(r.answer)}));
const sameAnswers=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&JSON.stringify(normalize(a))===JSON.stringify(normalize(b));
const localKey=(pid,model)=>'belgrano2027-r2:'+pid.slice(1)+':'+model;
function allowed(pid,model){return ['p1','p2'].includes(pid)&&MODELS.includes(model);}
async function submit(client,userId,pid,model,id,rows){
 if(!userId||!allowed(pid,model)||!id||!Array.isArray(rows)||!rows.length||!rows.some(r=>String(r.answer).trim()))throw Error('No hay una entrega válida.');
 const payload={user_id:userId,profile_id:pid,model_id:model,submission_id:id,revision:2,answers:normalize(rows)};
 const {error}=await client.from(TABLE).insert(payload);
 // A retry may hit the primary key because a previous request reached the server.
 // Do not accept duplicates or success without reading the matching saved record.
 if(error&&error.code!=='23505')throw Error(error.message||'No se pudo enviar.');
 const {data,error:readError}=await client.from(TABLE).select('submission_id,profile_id,model_id,revision,answers,submitted_at').eq('user_id',userId).eq('profile_id',pid).eq('submission_id',id).maybeSingle();
 if(readError||!data||data.submission_id!==id||data.profile_id!==pid||data.model_id!==model||data.revision!==2||!sameAnswers(data.answers,rows))throw Error('No pudimos comprobar la entrega en la nube.');
 return data;
}
function init(w){
 const d=w.document,e=d.querySelector('#model'),p=d.querySelector('#profile'),host=d.querySelector('#root');
 if(!e||!p||!host)return;
 const params=new URLSearchParams(w.location.search),fromApp=params.get('desde')==='app';
 let pid=null,mode='family';try{mode=w.localStorage.getItem('ingreso-access-mode-v1')||'family';if(fromApp)pid=w.sessionStorage.getItem('ingreso-active-profile-v1');}catch{}
 if(fromApp&&(mode==='visitor'||!['p1','p2'].includes(pid))){w.location.replace('./index.html');return;}
 const status=d.querySelector('#status'),bottomStatus=d.querySelector('#submit-status'),send=d.querySelector('#submit-exam'),bottom=d.querySelector('#submit-exam-bottom'),bottomPanel=d.querySelector('#submit-bottom');
 const family=fromApp&&mode!=='visitor'&&['p1','p2'].includes(pid);
 if(family){p.value=pid.slice(1);p.disabled=true;send.hidden=false;bottomPanel.hidden=false;}
 const notify=s=>{status.textContent=s;bottomStatus.textContent=s;};
 let active='',busy=false;
 const draftRows=()=>Array.from(host.querySelectorAll('.q')).map(q=>({q:q.querySelector('textarea').dataset.q,prompt:q.querySelector('.prompt').innerText.replace(/\n/g,' '),answer:q.querySelector('textarea').value}));
 function save(){
   if(!active||!family)return false;
   const a=Object.fromEntries(draftRows().map(r=>[r.q,r.answer]));
   try{w.localStorage.setItem(active,JSON.stringify(a));return true;}catch{notify('No se pudo guardar el borrador en este navegador. Exportá las respuestas como respaldo.');return false;}
 }
 function load(){
   if(busy)return;
   save();const model=e.value;if(!MODELS.includes(model))return;
   active=family?localKey(pid,model):'';
   host.replaceChildren(d.getElementById(model).content.cloneNode(true));
   let a={};if(active)try{a=JSON.parse(w.localStorage.getItem(active)||'{}')||{};}catch{}
   host.querySelectorAll('textarea').forEach(t=>{t.value=typeof a[t.dataset.q]==='string'?a[t.dataset.q]:'';t.addEventListener('input',()=>{if(save())notify('Borrador guardado en este dispositivo. Entregá al terminar.');});});
   notify(family?'Borrador local. Cuando termines, tocá Entregar simulacro.':'Vista para imprimir o exportar. Para entregar, ingresá a tu perfil desde la aplicación.');
 }
 const cfg=w.INGRESO_CONFIG||{};
 let client=null;
 function getClient(){if(!client&&cfg.supabaseUrl&&cfg.supabaseAnonKey&&w.supabase?.createClient)client=w.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);return client;}
 function setBusy(v){busy=v;send.disabled=v;bottom.disabled=v;e.disabled=v;host.querySelectorAll('textarea').forEach(t=>t.readOnly=v);}
 async function deliver(){
   if(!family||busy)return;
   const model=e.value,rows=draftRows(),blank=rows.filter(r=>!r.answer.trim()).length;
   if(!rows.some(r=>r.answer.trim())){notify('Escribí al menos una respuesta antes de entregar.');return;}
   if(!w.confirm(blank?'Hay '+blank+' consignas en blanco. ¿Querés entregar igual?':'¿Querés entregar el simulacro para su revisión?'))return;
   setBusy(true);notify('Enviando y comprobando el guardado…');
   try{
     const c=getClient();if(!c)throw Error('La conexión con Supabase no está disponible.');
     const {data,error}=await c.auth.getUser();const user=data?.user;if(error||!user)throw Error('Ingresá con la cuenta familiar en la aplicación y volvé a entregar.');
     const key='belgrano2027-r2:delivery:'+user.id+':'+pid+':'+model;
     let old=null;try{old=JSON.parse(w.localStorage.getItem(key)||'null');}catch{}
     if(old?.saved&&sameAnswers(old.rows,rows)){notify('Este simulacro ya fue entregado y guardado. No se duplicó.');return;}
     if(old?.saved&&!sameAnswers(old.rows,rows)&&!w.confirm('Ya hay una entrega de este modelo. ¿Querés guardar una nueva versión sin borrar la anterior?')){notify('Se conserva la entrega anterior y tu borrador actual.');return;}
     const id=old?.id&&sameAnswers(old.rows,rows)?old.id:w.crypto.randomUUID();
     // Persist the exact snapshot before network I/O to make retries idempotent.
     w.localStorage.setItem(key,JSON.stringify({id,rows,saved:false}));
     save();
     const receipt=await submit(c,user.id,pid,model,id,rows);
     try{w.localStorage.setItem(key,JSON.stringify({id,rows,saved:true,at:receipt.submitted_at}));}catch{}
     notify('¡Simulacro entregado! Guardado en Supabase y listo para la revisión familiar. Podés volver a Rumbo al Belgrano.');
   }catch(err){save();notify('No se confirmó el envío. Tus respuestas siguen en este dispositivo si el guardado local funcionó. '+String(err?.message||err)+' Podés reintentar o exportar el TXT.');}
   finally{setBusy(false);}
 }
 const requested=params.get('modelo');if(MODELS.includes(requested))e.value=requested;
 e.addEventListener('change',load);p.addEventListener('change',load);
 send.onclick=deliver;bottom.onclick=deliver;
 d.querySelector('#export').onclick=()=>{save();const lines=[e.options[e.selectedIndex].text,'Perfil '+p.value,...draftRows().map(r=>r.prompt+'\nRespuesta: '+(r.answer||'[Sin responder]'))];const url=w.URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));const a=d.createElement('a');a.href=url;a.download=e.value+'_perfil'+p.value+'.txt';a.click();w.URL.revokeObjectURL(url);};
 d.querySelector('#print').onclick=()=>w.print();load();
}
function initFamily(w){
 const d=w.document, panel=d.getElementById('week-cloud-deliveries');if(!panel)return;
 const btn=panel.querySelector('button'),result=panel.querySelector('[data-deliveries]');if(!btn||!result)return;
 let generation=0;
 const current=()=>{try{return w.sessionStorage.getItem('ingreso-active-profile-v1');}catch{return null;}};
 const reset=()=>{generation++;result.replaceChildren();btn.disabled=false;panel.hidden=w.INGRESO_ACCESS_MODE==='visitor';};
 w.addEventListener('ingreso:profile-changed',reset);
 d.addEventListener('click',e=>{const nav=e.target?.closest?.('[data-nav]');if(nav&&nav.dataset.nav!=='familia')reset();});
 btn.onclick=async()=>{
   const pid=current();if(w.INGRESO_ACCESS_MODE==='visitor'||!['p1','p2'].includes(pid))return;
   if(!w.confirm('¿Sos una persona adulta responsable?')||!w.confirm('Las respuestas se consultan para la revisión familiar. ¿Continuar?'))return;
   const g=++generation;btn.disabled=true;result.textContent='Consultando entregas…';
   try{
     const cfg=w.INGRESO_CONFIG||{},c=w.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
     const {data:auth,error:authError}=await c.auth.getUser();if(authError||!auth?.user)throw Error('Ingresá con tu cuenta familiar.');
     const {data,error}=await c.from(TABLE).select('model_id,submission_id,submitted_at,answers').eq('user_id',auth.user.id).eq('profile_id',pid).order('submitted_at',{ascending:false}).limit(50);
     if(error)throw Error(error.message);
     if(g!==generation||current()!==pid)return;result.replaceChildren();
     if(!data?.length){result.textContent='Todavía no hay simulacros entregados en este perfil.';return;}
     for(const row of data){
       const details=d.createElement('details'),summary=d.createElement('summary');summary.textContent=row.model_id+' · '+new Date(row.submitted_at).toLocaleString('es-AR')+' · '+row.answers.filter(r=>r.answer.trim()).length+'/'+row.answers.length+' consignas respondidas';details.append(summary);
       for(const item of row.answers){const title=d.createElement('p'),answer=d.createElement('p');title.textContent=item.prompt;title.style.fontWeight='bold';answer.textContent=item.answer||'[Sin responder]';answer.style.whiteSpace='pre-wrap';details.append(title,answer);}
       result.append(details);
     }
   }catch(err){if(g===generation)result.textContent='No se pudieron consultar las entregas. '+String(err?.message||err);}
   finally{if(g===generation)btn.disabled=false;}
 };reset();
}
return {init,initFamily,submit,sameAnswers,localKey,allowed,MODELS,TABLE};
});

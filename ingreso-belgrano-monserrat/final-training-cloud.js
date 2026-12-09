(()=>{
'use strict';
const KEY='ingreso-final-training-cloud-v1',TABLE='study_final_training_events';
const valid=p=>p==='p1'||p==='p2';
const session=()=>window.IngresoFinalSession?.();
const active=()=>{const c=window.IngresoNewsContext?.();return window.INGRESO_ACCESS_MODE==='family'&&/^ingreso-familiar:p[12]$/.test(c||'')?c.split(':')[1]:null;};
let statusBy={},busy=false,again=false,timer=null;
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')||[];}catch{return [];}}
function write(rows){localStorage.setItem(KEY,JSON.stringify(rows));}
function setStatus(p,t){statusBy[p]=t;window.dispatchEvent(new Event('ingreso:final-status'));}
function hash(v){let h=2166136261;for(const c of JSON.stringify(v)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
function add(p,block,item,payload,legacy=false){
 if(!valid(p)||active()!==p)return;
 const auth=session(),owner=auth?.userId||null;
 const at=legacy?(payload.record?._at||payload.record?.at||1):Date.now();
 const id=legacy?'legacy-'+hash([p,block,item,payload]):(globalThis.crypto?.randomUUID?.()||'evt-'+Date.now()+'-'+Math.random().toString(36).slice(2));
 try{const rows=read();if(!rows.some(r=>r.event_id===id&&r.profile_id===p&&r.owner===owner))rows.push({owner,profile_id:p,event_id:id,block_id:block,item_id:String(item),occurred_at:new Date(at).toISOString(),payload});write(rows);setStatus(p,'Guardado local · sincronización pendiente');schedule();}catch(e){setStatus(p,'No se pudo guardar la cola local. Avisá a una persona adulta.');console.warn(e);}
}
function schedule(){clearTimeout(timer);timer=setTimeout(sync,150);}
async function sync(){
 const auth=session(),p=active();if(!auth||!valid(p))return;
 if(busy){again=true;return;}busy=true;
 const {client,userId}=auth;
 try{
   const queue=read().filter(r=>r.owner===userId||r.owner===null);
   if(queue.length){
     // Asignar las entradas locales previas a la sesión familiar actual antes de enviar.
     const owned=read().map(r=>r.owner===null?{...r,owner:userId}:r);write(owned);
     for(let i=0;i<queue.length;i+=100){
       const batch=queue.slice(i,i+100);
       if(session()?.userId!==userId)throw Error('La sesión cambió');
       const {error}=await client.from(TABLE).upsert(batch.map(({owner,...r})=>({...r,user_id:userId})),{onConflict:'user_id,profile_id,event_id',ignoreDuplicates:true});
       if(error)throw error;
       const ids=new Set(batch.map(r=>r.profile_id+':'+r.event_id));write(read().filter(r=>!(r.owner===userId&&ids.has(r.profile_id+':'+r.event_id))));
     }
   }
   if(session()?.userId!==userId||active()!==p)return;
   let rows=[],offset=0;
   for(;;){const {data,error}=await client.from(TABLE).select('profile_id,event_id,block_id,item_id,occurred_at,payload').eq('user_id',userId).eq('profile_id',p).order('occurred_at',{ascending:true}).order('event_id',{ascending:true}).range(offset,offset+199);if(error)throw error;rows.push(...(data||[]));if(!data||data.length<200)break;offset+=200;}
   if(session()?.userId===userId&&active()===p){window.dispatchEvent(new CustomEvent('ingreso:final-rows',{detail:rows}));setStatus(p,read().some(r=>r.profile_id===p&&(r.owner===userId||r.owner===null))?'Guardado local · sincronización pendiente':'Sincronizado con Supabase');}
 }catch(e){console.warn('[Entrenamiento final]',e);setStatus(p,'Guardado local · no se pudo sincronizar; reintentaremos al volver a conectar.');}
 finally{busy=false;if(again){again=false;schedule();}}
}
window.IngresoFinalCloud={record:(p,b,i,v)=>add(p,b,i,v),legacy:(p,b,i,v)=>add(p,b,i,v,true),status:p=>statusBy[p]||'Guardado local · esperando conexión familiar'};
window.addEventListener('ingreso:final-auth',schedule);
window.addEventListener('ingreso:profile-changed',schedule);
window.addEventListener('online',schedule);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
schedule();
})();
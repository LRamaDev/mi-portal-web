'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const api=require('../semana-entrega.js');
const rows=[{q:'1',prompt:'Escribí una historia',answer:'Texto completo con tildes.\nSegundo párrafo.'},{q:'2',prompt:'Calculá',answer:''}];
function mock({duplicate=false,fail=false,readFail=false,mismatch=false}={}){
 let saved=null,seen={},calls=0;
 const chain={eq(k,v){seen[k]=v;return this;},async maybeSingle(){return readFail?{error:{message:'offline'}}:{data:{...saved,answers:mismatch?[{q:'1',prompt:'otro',answer:'otro'}]:saved.answers,submitted_at:'2026-12-07T15:00:00Z'}};}};
 return {seen,get calls(){return calls},from(table){assert.equal(table,api.TABLE);return {async insert(payload){calls++;saved=payload;return {error:fail?{code:'42501',message:'denied'}:duplicate?{code:'23505'}:null};},select(){return chain;}};}};
}
test('seis modelos, aislamiento de perfiles y claves anteriores de borrador',()=>{assert.equal(api.MODELS.length,6);assert.equal(api.localKey('p1','MC'),'belgrano2027-r2:1:MC');assert.equal(api.localKey('p2','MC'),'belgrano2027-r2:2:MC');assert.equal(api.allowed('together','MC'),false);});
test('entrega incluye texto exacto y blancos; comprueba cuenta, perfil e identificador',async()=>{const c=mock();const result=await api.submit(c,'u1','p2','LC','id1',rows);assert.deepEqual(result.answers,rows);assert.deepEqual(c.seen,{user_id:'u1',profile_id:'p2',submission_id:'id1'});assert.equal(c.calls,1);});
test('reintento duplicado solo confirma si coincide la copia persistida',async()=>{assert.ok(await api.submit(mock({duplicate:true}),'u1','p1','MC','id1',rows));await assert.rejects(()=>api.submit(mock({duplicate:true,mismatch:true}),'u1','p1','MC','id1',rows));});
test('no muestra éxito ante permiso denegado o lectura fallida',async()=>{await assert.rejects(()=>api.submit(mock({fail:true}),'u1','p1','MA','id1',rows));await assert.rejects(()=>api.submit(mock({readFail:true}),'u1','p1','MA','id1',rows));});
test('sin usuario, perfil inválido o examen en blanco se rechaza antes de enviar',async()=>{const c=mock();await assert.rejects(()=>api.submit(c,null,'p1','MA','id1',rows));await assert.rejects(()=>api.submit(c,'u1','x','MA','id1',rows));await assert.rejects(()=>api.submit(c,'u1','p1','MA','id1',[rows[1]]));assert.equal(c.calls,0);});

(() => {
  'use strict';
  // Entrenamiento breve independiente: no toca historial, diagnóstico ni nube.
  const q=(prompt,answer,solution)=>({prompt,answer,solution});
  const n=(prompt,answer,solution)=>({...q(prompt,answer,solution),numeric:true});
  const commonStory='Escribí en papel una historia de 12 a 15 renglones: dos personajes encuentran un objeto inesperado y tienen que resolver un problema.';
  const storyChecks=['Título pertinente','Inicio, conflicto y resolución','Narrador en tercera persona','Una comparación','Una personificación','Un conector de causa','Un conector de oposición','Tiempos verbales coherentes','Párrafos y puntuación','Ortografía revisada'];
  const content={
    p1:{
      matematica:[
        n('Hay 238 lápices y cajas de 16. ¿Cuántas cajas completas se llenan?',14,'238 = 16 × 14 + 14. Se llenan 14 cajas.'),
        n('Con 193 figuritas se arman sobres de 12. ¿Cuántas figuritas quedan sueltas?',1,'193 = 12 × 16 + 1. Sobra 1 figurita.'),
        {...q('Hay 326 libros y estantes para 25 libros cada uno. Escribí cuántos estantes completos se llenan y cuántos libros sobran.','13;1','25 × 13 = 325. Quedan 1 libro y 13 estantes completos.'),pair:true,labels:['Estantes completos','Libros sobrantes']},
        n('Expresá 7/4 como número decimal.',1.75,'7 ÷ 4 = 1,75.'),
        n('Expresá 13/20 como número decimal.',0.65,'13/20 = 65/100 = 0,65.'),
        n('Expresá 9/8 como número decimal.',1.125,'9 ÷ 8 = 1,125.'),
        n('Expresá 17/25 como número decimal.',0.68,'17/25 = 68/100 = 0,68.'),
        n('Una jarra contiene 1,8 L. Se agregan 450 mL. ¿Cuántos mL hay en total?',2250,'1,8 L = 1800 mL. 1800 + 450 = 2250 mL.'),
        n('Hay 3,25 L de agua. Se utilizan 750 mL. ¿Cuántos litros quedan?',2.5,'750 mL = 0,75 L. 3,25 − 0,75 = 2,5 L.'),
        n('Dos ángulos de un triángulo miden 47° y 68°. ¿Cuánto mide el tercero?',65,'180 − 47 − 68 = 65°.'),
        n('¿Cuánto mide cada ángulo interior de un triángulo equilátero?',60,'180 ÷ 3 = 60°.')],
      lengua:[
        q('Clasificá el conector: «Quería jugar; sin embargo, empezó a llover».','oposición','Sin embargo expresa oposición o contraste.'),
        q('Clasificá el conector: «El camino era largo, pero llegamos».','oposición','Pero introduce una idea que contrasta.'),
        q('Clasificá el conector: «Volvió a casa porque tenía frío».','causa','Porque explica el motivo.'),
        q('Clasificá el conector: «Terminó la tarea y después salió».','tiempo','Después indica cuándo ocurrió.'),
        q('Extraé el verbo en futuro simple: «Hoy ensayan y mañana presentarán la obra».','presentarán','Presentarán expresa una acción futura.'),
        q('Extraé el futuro simple: «Ayer llovió, hoy hay sol y el viernes refrescará».','refrescará','Refrescará es futuro simple.'),
        q('Escribí el futuro simple de viajar, tercera persona singular.','viajará','Él o ella viajará.'),
        q('Escribí el futuro simple de aprender, primera persona plural.','aprenderemos','Nosotros aprenderemos.'),
        q('Completá con a o ha: «La estudiante ___ terminado su dibujo».','ha','Ha terminado: verbo haber + participio.'),
        q('Completá con a o ha: «Vamos ___ visitar la biblioteca».','a','A es una preposición.'),
        {...q('Completá con que o qué: «¿___ encontraste en el patio?»','qué','Qué lleva tilde en preguntas.'),strict:true},
        {...q('Completá con que o qué: «Me contó ___ encontró una moneda».','que','Que no lleva tilde cuando introduce lo que contó.'),strict:true}]
    },
    p2:{
      matematica:[
        n('Resolvé 3,48 × 24.',83.52,'348 × 24 = 8352. Dos cifras decimales: 83,52.'),
        n('Resolvé 5,75 × 13.',74.75,'575 × 13 = 7475. Dos cifras decimales: 74,75.'),
        n('Resolvé 2,6 × 35.',91,'26 × 35 = 910. Una cifra decimal: 91,0.'),
        n('Una cinta cuesta $6,25 por metro. ¿Cuánto cuestan 14 metros?',87.5,'6,25 × 14 = 87,50. Comprobá que supera 6 × 14.'),
        n('Resolvé 18,75 ÷ 5.',3.75,'18,75 repartido en 5 partes da 3,75. Comprobá 3,75 × 5.'),
        n('Resolvé 146,8 ÷ 100.',1.468,'Al dividir por 100, la coma se desplaza dos lugares a la izquierda.'),
        n('Resolvé 7,56 ÷ 4.',1.89,'1,89 × 4 = 7,56.'),
        n('Una tira de 12 cuadraditos representa 3/2 de una unidad. ¿Cuántos cuadraditos tiene la unidad?',8,'12 ÷ 3 = 4 por mitad. Dos mitades = 8.'),
        n('Una figura de 15 cuadraditos representa 5/3 de una unidad. ¿Cuántos tiene el entero?',9,'15 ÷ 5 = 3 por tercio. 3 × 3 = 9.'),
        n('Una figura de 10 cuadraditos representa 5/4 de una unidad. ¿Cuántos tiene el entero?',8,'10 ÷ 5 = 2 por cuarto. 4 × 2 = 8.'),
        n('Un triángulo tiene dos ángulos de 56° y 39°. ¿Cuánto mide el tercero?',85,'180 − 56 − 39 = 85°.'),
        n('¿Cuánto mide cada ángulo interior de un triángulo equilátero de lado 9 cm?',60,'Los tres ángulos son iguales: 180 ÷ 3 = 60°. Los centímetros indican lados.')],
      lengua:[
        q('Clasificá el conector: «No salió porque hacía frío».','causa','Porque explica el motivo.'),
        q('Clasificá el conector: «Estaba nublado; sin embargo, salimos».','oposición','Sin embargo indica contraste.'),
        q('Clasificá el conector: «Primero leyó; después escribió».','tiempo','Después establece un orden temporal.'),
        q('Clasificá el conector: «Era difícil, pero lo intentó».','oposición','Pero expresa oposición.'),
        q('Extraé el verbo en futuro simple: «Ayer plantaron semillas y mañana regarán el jardín».','regarán','Regarán es futuro simple.'),
        q('¿En qué tiempo verbal está «presentan»?','presente','Presente del indicativo, tercera persona plural.'),
        q('¿En qué tiempo verbal está «habían leído»?','pretérito pluscuamperfecto','Pretérito pluscuamperfecto del indicativo, tercera persona plural.'),
        {...q('Analizá «organizaron»: escribí persona (primera, segunda o tercera) y número (singular o plural).','tercera;plural','Tercera persona del plural, pretérito perfecto simple.'),pair:true,words:true,labels:['Persona','Número']},
        q('¿Qué paratexto va debajo de una fotografía y explica lo que muestra?','epígrafe','El epígrafe describe o contextualiza una imagen.'),
        q('¿Qué paratexto presenta brevemente el tema debajo del título?','bajada','La bajada anticipa información relevante. También puede llamarse subtítulo según el formato.'),
        {...q('Escribí un epígrafe para una foto de una profesora que muestra experimentos en una feria escolar.','', 'Ejemplo: La profesora presenta los experimentos durante la feria escolar. Comprobá que tu epígrafe describa quién aparece y qué hace.'),open:true}]
    }
  };
  // Programa 2027, puntos 1.2–1.5, 3.2 y 4.1–4.5. Mantener índices y registros previos.
  const official2027={
    p1:{
      7:n('Tres cuadernos cuestan $ 2400. ¿Cuánto cuestan cinco cuadernos al mismo precio unitario?',4000,'2400 ÷ 3 = 800. 800 × 5 = 4000.'),
      8:n('Calculá el mínimo común múltiplo de 12 y 18.',36,'Múltiplos de 12: 12, 24, 36. De 18: 18, 36. El menor común es 36.'),
      9:q('Un ángulo mide 115°. Clasificalo: agudo, recto, obtuso o llano.','obtuso','115° es mayor que 90° y menor que 180°: obtuso.'),
      10:q('Un triángulo tiene lados de 6 cm, 6 cm y 8 cm. Clasificalo según sus lados.','isósceles','Tiene dos lados iguales y uno distinto: isósceles.')
    },
    p2:{
      10:q('Un triángulo tiene ángulos de 35°, 55° y 90°. Clasificalo según sus ángulos.','rectángulo','Tiene un ángulo recto de 90°: triángulo rectángulo.'),
      11:n('Un rombo tiene lados de 9 cm. ¿Cuál es su perímetro en centímetros?',36,'Los cuatro lados del rombo son iguales. 4 × 9 = 36 cm.')
    }
  };
  function currentTasks(){
    return content[current][area].map((task,i)=>{
      const replacement=area==='matematica'?official2027[current]?.[i]:null;
      const previous=data()[area][i];
      return replacement&&(!previous||previous.official2027)?replacement:task;
    });
  }
  // Unidad 2: ocho géneros expresamente enumerados. Ejemplos originales de práctica.
  const genreTips=[["Cuento","Ficción breve: personajes, conflicto y resolución."],["Mito","Tradición que suele explicar orígenes, con dioses o seres sobrenaturales."],["Leyenda","Tradición vinculada a un lugar, personaje o hecho, con elementos maravillosos."],["Fábula","Relato con enseñanza o moraleja; a menudo animales personificados."],["Noticia","Informa un hecho real de actualidad."],["Anécdota","Episodio breve y significativo, generalmente vivido."],["Biografía","Relata hechos de la vida de una persona real."],["Poema narrativo","Versos que cuentan una historia."]];
  const genreStudyExamples=[["Cuento","Una niña encuentra una caja que nadie puede abrir. Con su amigo descubre el secreto de la cerradura.","Hay una historia inventada, personajes y un problema."],["Mito","Un antiguo pueblo explicaba que el dios del trueno golpeaba el cielo con un martillo cuando se enojaba.","Explica un fenómeno natural mediante una creencia tradicional y un dios."],["Leyenda","En un pueblo cuentan que una mujer se convirtió en el árbol que todavía crece junto a la capilla.","Está vinculada a un lugar concreto y a una tradición con un hecho maravilloso."],["Fábula","Un cuervo presumió de su voz y dejó caer su comida. Enseñanza: no te dejes engañar por los halagos.","Lo fundamental es la enseñanza, no solamente que aparezca un animal."],["Noticia","El municipio inauguró ayer una nueva biblioteca, según informó su secretaría de Cultura.","Comunica un hecho reciente, de interés público, con información verificable."],["Anécdota","Una vez, en mi primer día de clases, entré al aula equivocada y tardé cinco minutos en darme cuenta.","Cuenta un episodio particular, breve y generalmente vivido."],["Biografía","Una biografía de María Elena Walsh relata su nacimiento en 1930, su trayectoria como escritora y sus obras.","Presenta momentos de la vida de una persona real, no solamente un episodio."],["Poema narrativo","Salió la niña al camino,\nrecogió una flor azul,\ny regresó a su casita\ncuando se apagó la luz.","Está escrito en versos y cuenta algo que sucede."]];
  const genreExamples={"p1":[["leyenda","Desde hace generaciones, los habitantes de un pueblo serrano cuentan que una joven se convirtió en piedra junto al río. Dicen que la roca que aún se ve allí tiene su forma.","Es una tradición ligada a un lugar concreto y explica su rasgo mediante un hecho sobrenatural."],["noticia","El lunes 7 de diciembre, la biblioteca municipal abrió una nueva sala de lectura. Según informó la dirección, podrán utilizarla las escuelas de la ciudad.","Informa sobre un acontecimiento de actualidad e incluye fecha, lugar y fuente."],["fábula","Una liebre se burlaba de una tortuga por caminar despacio. Cuando la liebre se durmió durante una carrera, la tortuga llegó primero. La constancia vale más que la soberbia.","Los animales protagonizan una historia que transmite una enseñanza explícita."],["biografía","Manuel nació en Córdoba en 1940. Estudió música durante su juventud, trabajó como docente y años después fundó una escuela de arte. En 2010 recibió un reconocimiento por su trayectoria.","Resume distintos momentos de la vida de una persona; es un ejemplo ficticio del formato biográfico."],["mito","En el principio, cuando no existía el día, el dios del cielo encendió una esfera de fuego y la elevó sobre el mundo. Así explica un antiguo pueblo el nacimiento del Sol.","Explica un origen mediante seres divinos, dentro de una tradición."],["poema narrativo","Por el sendero iba Ana,\ncon una carta en la mano;\ncruzó el puente aquella tarde\ny se la entregó a su hermano.","Está escrito en versos y narra una sucesión de acciones."],["anécdota","El martes, cuando fui a comprar pan, saludé a alguien creyendo que era mi vecino. Resultó ser un desconocido. Los dos nos reímos del malentendido.","Cuenta un episodio breve, personal y curioso, presentado como vivido."],["cuento","Lucía encontró una llave en el jardín. Probó abrir el viejo baúl, pero no pudo. Entonces pidió ayuda a su hermano y juntos descubrieron una carta escondida.","Es un relato de ficción breve con personajes, conflicto y resolución."]],"p2":[["poema narrativo","Salió Tomás de su casa,\nperdió el sombrero en el río;\ncorrió detrás de la corriente\ny lo encontró junto a un nido.","Los versos cuentan una historia con acciones sucesivas."],["mito","Cuando la tierra todavía estaba seca, una diosa abrió su cántaro celestial y de él nacieron los mares. Así explicaban los antiguos el origen de las aguas.","Un relato tradicional explica el origen de un elemento del mundo mediante una divinidad."],["anécdota","Una vez llegué a la escuela con dos medias distintas. Recién lo descubrí en educación física. Mis compañeros y yo nos reímos durante todo el recreo.","Relata un episodio personal, breve y curioso."],["cuento","En una casa abandonada, Bruno oyó un ruido detrás de la puerta. Creyó que era un fantasma, pero al abrir descubrió un gatito atrapado y lo llevó a su casa.","Presenta una historia ficcional breve con conflicto y resolución."],["biografía","Elena nació en 1952. Se formó como científica, investigó durante décadas y publicó varios libros. Al jubilarse, continuó enseñando en su comunidad.","Organiza hechos de la vida y trayectoria de una persona; es un ejemplo ficticio del formato biográfico."],["fábula","Una hormiga compartió su alimento con un escarabajo herido. Más tarde, el escarabajo la ayudó a cruzar un charco. Quien ayuda a otros también puede necesitar ayuda.","La historia de animales termina con una enseñanza."],["leyenda","Los pobladores de una aldea cuentan que una niña desapareció junto a la laguna y se transformó en un pájaro blanco. Desde entonces, dicen que su canto anuncia la lluvia en ese lugar.","Es una tradición vinculada a un lugar que incorpora una transformación sobrenatural."],["noticia","El martes 8 de diciembre, el municipio inauguró una plaza con juegos accesibles. La secretaría de Obras Públicas anunció que el espacio estará abierto todos los días.","Comunica un acontecimiento reciente con fecha y fuente institucional."]]};
  for(const pid of ['p1','p2']){
    content[pid].generos=genreExamples[pid].map(([answer,fragment,solution])=>q('Leé el siguiente ejemplo de práctica y escribí el tipo de texto:\n\n'+fragment,answer,solution));
  }
  const storageKey='ingreso-ultimo-entrenamiento-2026-v1';
  const norm=(s,strict=false)=>{let t=String(s).trim().toLowerCase().replace(/[.。]+$/,'').replace(/\s+/g,' ');return strict?t:t.normalize('NFD').replace(/[\u0300-\u036f]/g,'');};
  const equivalents={'oposicion':['contraste','oposicion','adversativo','adversativa'],'causa':['causa','causal'],'tiempo':['tiempo','temporal'],'bajada':['bajada','subtitulo'],'preterito pluscuamperfecto':['preterito pluscuamperfecto','pluscuamperfecto'],'presente':['presente','presente del indicativo']};
  function number(s){const t=String(s).trim().replace(',','.');return /^[-+]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN;}
  function matches(t,values){
    if(t.open)return values[0].trim().length>0;
    if(t.numeric)return Math.abs(number(values[0])-t.answer)<1e-8;
    if(t.pair){const wanted=t.answer.split(';');return wanted.every((a,i)=>t.words?norm(values[i])===norm(a):number(values[i])===Number(a));}
    const a=norm(t.answer,t.strict),v=norm(values[0],t.strict).replace(/^conector de /,'').replace(/^de /,'').replace(area==='generos'?/^(?:es (?:un |una )?|un |una |el |la )/:/^$ /,'');
    return v===a||(!t.strict&&(equivalents[a]||[]).includes(v));
  }
  const load=()=>{try{return JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch{return {};}};
  let state=load(), current=null, area=null, idx=0, panel=null;
  function persist(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{/* La práctica sigue disponible en memoria. */}}
  function profile(){const ctx=window.IngresoNewsContext?.();return window.INGRESO_ACCESS_MODE==='family'&&/^ingreso-familiar:p[12]$/.test(ctx||'')?ctx.split(':')[1]:null;}
  function data(){const d=state[current] ||= {matematica:{},lengua:{},story:{}};d.generos ||= {};return d;}
  function el(tag,txt,attrs={}){const x=document.createElement(tag);if(txt!=null)x.textContent=txt;for(const [k,v] of Object.entries(attrs)){if(k==='class')x.className=v;else x.setAttribute(k,v);}return x;}
  function btn(text,fn){const b=el('button',text,{type:'button',class:'secondary-button'});b.addEventListener('click',fn);return b;}
  function home(){area=null;render();}
  function render(){
    if(!panel)return;
    const next=profile();
    if(next!==current){current=next;area=null;idx=0;}
    panel.hidden=!current;
    panel.replaceChildren();
    if(!current)return;
    panel.append(el('p','MIÉRCOLES 9 DE DICIEMBRE · RUMBO AL BELGRANO',{class:'eyebrow'}),el('h3','Último entrenamiento'));
    if(!area){
      panel.append(el('p','Elegí un bloque. Las actividades nuevas de Matemática priorizan el programa 2027. Resolvé con tranquilidad y revisá cada respuesta. Podés continuar más tarde en este dispositivo.'));
      for(const [id,title] of [['generos','Tipos de textos · aprender y practicar'],['matematica','Matemática'],['lengua','Lengua'],['story','Historia en papel']]){
        const completed=id==='story'?data().story.finished:content[current][id].every((_,i)=>data()[id][i]?.done);
        panel.append(btn(title+(completed?' · Completado':''),()=>{area=id==='generos'?'generos-estudio':id;idx=id==='story'||id==='generos'?0:Math.max(0,content[current][id].findIndex((_,i)=>!data()[id][i]?.done));render();}));
      }
      return;
    }
    panel.append(btn('← Volver al entrenamiento',home));
    if(area==='story'){
      panel.append(el('h4','Un descubrimiento inesperado'),el('p',commonStory),el('p','Esta historia es una práctica integradora, no una consigna oficial confirmada. Incluí los requisitos de abajo y revisalos antes de entregar. No hace falta escribir la historia en la app.'));
      const wrap=el('div',null,{style:'display:grid;gap:.5rem;margin:1rem 0;'});
      storyChecks.forEach((s,i)=>{const l=el('label'),c=el('input',null,{type:'checkbox'});c.checked=!!data().story[i];c.addEventListener('change',()=>{data().story[i]=c.checked;data().story.finished=false;persist();});l.append(c,document.createTextNode(' '+s));wrap.append(l);});
      panel.append(wrap,btn('Marcar historia realizada en papel',()=>{data().story.finished=true;persist();home();}));return;
    }
    if(area==='generos-estudio'){
      panel.append(el('h4','1. Aprendé los ocho tipos de textos'),el('p','Leé cada definición, su ejemplo y la pista para reconocerlo. No hace falta memorizar palabra por palabra.'));
      const cards=el('div',null,{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:.75rem;margin:1rem 0;'});
      genreTips.forEach(([name,desc],i)=>{
        const card=el('article',null,{style:'padding:1rem;border:1px solid #9aafc2;border-radius:12px;background:rgba(100,140,180,.06);'});
        const [,example,clue]=genreStudyExamples[i];
        card.append(el('h4',name),el('p',desc),el('strong','Ejemplo'),el('p',example,{style:'white-space:pre-wrap;'}),el('strong','Pista para reconocerlo'),el('p',clue));
        cards.append(card);
      });
      panel.append(cards,el('h4','2. No los confundas'));
      const contrasts=el('ul');
      ['Cuento y fábula: ambos pueden ser imaginarios y tener animales; la fábula busca dejar una enseñanza.','Mito y leyenda: ambos son tradicionales; el mito suele explicar orígenes o fenómenos mediante creencias sobrenaturales, y la leyenda suele estar ligada a un lugar, hecho o personaje.','Noticia y anécdota: la noticia informa un hecho de interés público; la anécdota cuenta un episodio particular, generalmente vivido.','Biografía y anécdota: la biografía recorre momentos de una vida; la anécdota se concentra en un episodio.','Poema narrativo: no basta con que tenga versos; también tiene que contar una historia.'].forEach(x=>contrasts.append(el('li',x)));
      panel.append(contrasts,el('p','Los ejemplos breves son ilustrativos; no son textos del examen.'),btn('Ya leí las definiciones · empezar práctica',()=>{area='generos';idx=Math.max(0,content[current].generos.findIndex((_,i)=>!data().generos[i]?.done));render();}));
      return;
    }
    if(area==='generos'){
      panel.append(btn('Volver a leer las definiciones',()=>{area='generos-estudio';render();}));
      const help=el('details'),list=el('ul');
      help.append(el('summary','Ayuda memoria (consultala si tenés dudas)'));
      genreTips.forEach(([name,desc])=>list.append(el('li',name+' — '+desc)));
      help.append(list,el('p','No alcanza con una sola pista: los animales también aparecen en cuentos; un poema es narrativo si cuenta hechos. Los fragmentos son ejemplos inventados para practicar, incluidos los que imitan noticias o biografías.'));
      panel.append(help);
    }
    const tasks=currentTasks(), t=tasks[idx];
    const updated=area==='matematica'&&t===official2027[current]?.[idx];
    panel.append(el('h4',(area==='matematica'?'Matemática':area==='generos'?'Tipos de textos':'Lengua')+' · Actividad '+(idx+1)+' de '+tasks.length),el('p',t.prompt,{style:'white-space:pre-wrap;'}));
    const record=data()[area][idx]||{},fields=[];
    const form=el('form',null,{style:'display:grid;gap:.75rem;margin:.75rem 0'});
    (t.pair?t.labels:['Tu respuesta']).forEach((label,i)=>{
      const l=el('label',label,{style:'display:grid;gap:.25rem;'}),input=el(t.open?'textarea':'input',null,t.open?{rows:'3'}:{type:'text',inputmode:t.numeric||t.pair&&!t.words?'decimal':'text'});
      input.style.cssText='width:100%;min-height:44px;padding:.6rem;border:1px solid #9aafc2;border-radius:8px;font:inherit;';
      input.value=record.values?.[i]||'';input.required=true;input.addEventListener('input',()=>{const r=data()[area][idx] ||= {};r.values=fields.map(f=>f.value);if(updated)r.official2027=true;persist();});fields.push(input);l.append(input);form.append(l);
    });
    const feedback=el('div',null,{'aria-live':'polite',style:'padding:.5rem 0;white-space:pre-wrap;'});
    if(record.done)feedback.textContent=t.open?'Revisión personal: '+t.solution:'¡Bien! '+t.solution;
    const submit=el('button',t.open?'Ver ejemplo y revisar':'Comprobar respuesta',{type:'submit',class:'secondary-button'});
    form.append(submit,feedback);form.addEventListener('submit',e=>{e.preventDefault();const vals=fields.map(x=>x.value.trim());if(vals.some(x=>!x))return;const ok=matches(t,vals);const old=data()[area][idx]||{};data()[area][idx]={...old,values:vals,done:old.done||ok,...(updated?{official2027:true}:{})};persist();feedback.textContent=t.open?'Compará tu respuesta con este ejemplo: '+t.solution:ok?'¡Bien! '+t.solution:area==='generos'?'Revisá las pistas del fragmento. Tipo de texto: '+t.answer+'. '+t.solution+' Probá otra vez.':'Revisá tu procedimiento. '+t.solution+' Probá otra vez.';});
    panel.append(form);
    const nav=el('div',null,{style:'display:flex;flex-wrap:wrap;gap:.5rem;'});
    if(idx>0)nav.append(btn('Anterior',()=>{idx--;render();}));
    nav.append(btn(idx===tasks.length-1?'Volver a los bloques':'Siguiente',()=>{if(idx===tasks.length-1)home();else{idx++;render();}}));
    panel.append(nav);
  }
  function init(){
    panel=document.getElementById('ultimo-entrenamiento');
    if(!panel)return;
    render();
    window.addEventListener('ingreso:profile-changed',render);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
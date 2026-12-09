(() => {
  'use strict';
  // Entrenamiento breve: registros separados del diagnóstico, sincronizados por perfil.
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
  // Jornada 9/12: nuevos bloques con claves independientes del entrenamiento anterior.
  const todayBank={"p1":{"conectores":[{"prompt":"«Quería salir; sin embargo, llovía». Clasificá sin embargo.","answer":"oposición","solution":"Contrasta el deseo con lo que sucedió."},{"prompt":"«El suelo estaba mojado porque había llovido». Clasificá porque.","answer":"causa","solution":"Explica por qué estaba mojado."},{"prompt":"«Perdió el colectivo; por eso llegó tarde». Clasificá por eso.","answer":"consecuencia","solution":"Llegar tarde es el resultado."},{"prompt":"«Antes de salir, cerró la ventana». Clasificá antes de.","answer":"tiempo","solution":"Indica cuándo ocurrió la acción."},{"prompt":"«Compró pan y además llevó leche». Clasificá además.","answer":"adición","solution":"Añade información."},{"prompt":"«Aunque hacía frío, salieron». Clasificá aunque.","answer":"oposición","solution":"Introduce una dificultad que no impide la acción; también se denomina concesión."},{"prompt":"«No entrenó, por lo tanto perdió resistencia». Clasificá por lo tanto.","answer":"consecuencia","solution":"Introduce un resultado."},{"prompt":"«Se quedó en casa ya que estaba enfermo». Clasificá ya que.","answer":"causa","solution":"Explica el motivo."}],"verbos":[{"prompt":"Extraé el verbo en futuro simple: «Ayer preparó el equipo y mañana organizará la salida».","answer":"organizará","solution":"Organizará indica una acción futura.","strict":true},{"prompt":"¿En qué tiempo del indicativo está «cantábamos»?","answer":"pretérito imperfecto","solution":"Cantábamos expresa una acción pasada habitual o en desarrollo."},{"prompt":"¿En qué tiempo del indicativo está «habían llegado»?","answer":"pretérito pluscuamperfecto","solution":"Habían + participio expresa una acción anterior a otra pasada."},{"prompt":"Analizá «descubrieron»: persona y número.","answer":"tercera;plural","solution":"Ellos o ellas descubrieron: tercera plural, pretérito perfecto simple.","pair":true,"words":true,"labels":["Persona","Número"]},{"prompt":"Conjugá leer en futuro simple del indicativo, primera persona plural.","answer":"leeremos","solution":"Nosotros leeremos.","strict":true},{"prompt":"¿En qué tiempo del indicativo está «he escrito»?","answer":"pretérito perfecto compuesto","solution":"He + escrito."},{"prompt":"Analizá «caminará»: tiempo y modo.","answer":"futuro simple;indicativo","solution":"Caminará: futuro simple del indicativo.","pair":true,"words":true,"labels":["Tiempo","Modo"]},{"prompt":"Extraé el verbo en pretérito perfecto simple: «Mientras miraban, apareció una luz».","answer":"apareció","solution":"Apareció es una acción pasada terminada.","strict":true}],"operaciones":[{"prompt":"En 72 + 19 = 91, ¿cómo se llaman 72 y 19?","answer":"sumandos","solution":"Son los números que se suman."},{"prompt":"En 92 − 37 = 55, ¿cómo se llama 92?","answer":"minuendo","solution":"Es el número del que restamos."},{"prompt":"En 8 × 9 = 72, ¿cómo se llama 72?","answer":"producto","solution":"Es el resultado de multiplicar."},{"prompt":"En 43 ÷ 6 = 7, resto 1, ¿cómo se llama 1?","answer":"resto","solution":"Es lo que sobra después de repartir."}],"matematicaHoy":[{"prompt":"Calculá la diferencia entre 5000 y 375. Escribí solo el número.","answer":4625,"solution":"5000 − 375 = 4625. Comprobá 4625 + 375 = 5000.","numeric":true},{"prompt":"Calculá el producto de 48,5 y 6.","answer":291,"solution":"48 × 6 = 288 y 0,5 × 6 = 3; total 291.","numeric":true},{"prompt":"Una biblioteca recibe 287 libros y los guarda en cajas de 24. ¿Cuántas cajas completas llena?","answer":11,"solution":"24 × 11 = 264. Quedan 23 libros; se llenan 11 cajas.","numeric":true},{"prompt":"En la misma situación de 287 libros y cajas de 24, ¿cuántos libros sobran?","answer":23,"solution":"287 − 264 = 23. El resto es menor que 24.","numeric":true},{"prompt":"Expresá 11/20 como número decimal.","answer":0.55,"solution":"11/20 = 55/100 = 0,55.","numeric":true},{"prompt":"Una resta tiene sustraendo 178 y diferencia 356. ¿Cuál es el minuendo?","answer":534,"solution":"Minuendo = sustraendo + diferencia: 178 + 356 = 534.","numeric":true},{"prompt":"Cuatro entradas cuestan $3600. ¿Cuánto cuestan siete entradas al mismo precio?","answer":6300,"solution":"3600 ÷ 4 = 900; 900 × 7 = 6300.","numeric":true},{"prompt":"Encontrá el dividendo si el divisor es 19, el cociente es 12 y el resto es 7.","answer":235,"solution":"19 × 12 + 7 = 235.","numeric":true}],"geometria":[{"prompt":"Clasificá el ángulo de 45°.","answer":"agudo","solution":"Mide menos de 90°.","visual":"acute"},{"prompt":"Clasificá el ángulo de 135°.","answer":"obtuso","solution":"Mide más de 90° y menos de 180°.","visual":"obtuse"},{"prompt":"¿Cómo se clasifica este triángulo por sus lados? Tiene dos lados iguales y uno distinto.","answer":"isósceles","solution":"Tiene exactamente dos lados iguales.","visual":"isosceles"},{"prompt":"¿Cómo se clasifica este triángulo por sus ángulos? Tiene un ángulo recto.","answer":"rectángulo","solution":"Tiene un ángulo de 90°.","visual":"righttri"},{"prompt":"¿Cómo se llama el polígono convexo de cinco lados?","answer":"pentágono","solution":"Penta significa cinco.","visual":"pentagon"},{"prompt":"¿Cómo se llama este cuadrilátero con cuatro lados iguales y cuatro ángulos rectos?","answer":"cuadrado","solution":"Tiene cuatro lados iguales y cuatro ángulos rectos.","visual":"square"},{"prompt":"¿Cómo se llama este cuadrilátero con cuatro lados iguales, dos ángulos agudos y dos obtusos?","answer":"rombo","solution":"Sus cuatro lados son iguales.","visual":"rhombus"},{"prompt":"Un rectángulo mide 11 cm de largo y 4 cm de ancho. ¿Cuál es su perímetro en cm?","answer":30,"solution":"11 + 4 + 11 + 4 = 30 cm.","numeric":true,"visual":"rectangle"}]},"p2":{"conectores":[{"prompt":"«Estaba cansada; sin embargo, terminó la tarea». Clasificá sin embargo.","answer":"oposición","solution":"Contrasta dos ideas."},{"prompt":"«No abrió el negocio porque era feriado». Clasificá porque.","answer":"causa","solution":"Indica por qué no abrió."},{"prompt":"«Se rompió la cuerda; por eso suspendieron el juego». Clasificá por eso.","answer":"consecuencia","solution":"Suspender el juego es el resultado."},{"prompt":"«Luego de merendar, leyó el libro». Clasificá luego de.","answer":"tiempo","solution":"Ordena los hechos."},{"prompt":"«Trajo un cuaderno y también un lápiz». Clasificá también.","answer":"adición","solution":"Añade un elemento."},{"prompt":"«Quería comprarlo, pero no tenía dinero». Clasificá pero.","answer":"oposición","solution":"Contrasta el deseo con el obstáculo."},{"prompt":"«No había luz; por lo tanto, usaron linternas». Clasificá por lo tanto.","answer":"consecuencia","solution":"Introduce el efecto."},{"prompt":"«Se abrigó ya que hacía frío». Clasificá ya que.","answer":"causa","solution":"Explica el motivo."}],"verbos":[{"prompt":"Extraé el futuro simple: «Hoy leen el mapa y mañana recorrerán el sendero».","answer":"recorrerán","solution":"Recorrerán expresa futuro.","strict":true},{"prompt":"¿En qué tiempo del indicativo está «jugaban»?","answer":"pretérito imperfecto","solution":"Jugaban expresa una acción pasada habitual o en desarrollo."},{"prompt":"¿En qué tiempo del indicativo está «habíamos escrito»?","answer":"pretérito pluscuamperfecto","solution":"Habíamos + participio."},{"prompt":"Analizá «preparan»: persona y número.","answer":"tercera;plural","solution":"Ellos o ellas preparan: tercera plural, presente.","pair":true,"words":true,"labels":["Persona","Número"]},{"prompt":"Conjugá viajar en futuro simple del indicativo, tercera persona singular.","answer":"viajará","solution":"Él o ella viajará.","strict":true},{"prompt":"¿En qué tiempo del indicativo está «han leído»?","answer":"pretérito perfecto compuesto","solution":"Han + leído."},{"prompt":"Analizá «estudiaré»: tiempo y modo.","answer":"futuro simple;indicativo","solution":"Estudiaré: futuro simple del indicativo.","pair":true,"words":true,"labels":["Tiempo","Modo"]},{"prompt":"Extraé el pretérito perfecto simple: «Mientras caminaban, encontraron una piedra».","answer":"encontraron","solution":"Encontraron expresa una acción pasada terminada.","strict":true}],"operaciones":[{"prompt":"En 18 + 34 = 52, ¿cómo se llama 52?","answer":"suma","solution":"Es la suma o total."},{"prompt":"En 75 − 24 = 51, ¿cómo se llama 24?","answer":"sustraendo","solution":"Es el número que restamos."},{"prompt":"En 7 × 9 = 63, ¿cómo se llaman 7 y 9?","answer":"factores","solution":"Son los números que multiplicamos."},{"prompt":"En 59 ÷ 8 = 7, resto 3, ¿cómo se llama 7?","answer":"cociente","solution":"Es el resultado entero de la división."}],"matematicaHoy":[{"prompt":"Calculá el producto de 4,28 y 16.","answer":68.48,"solution":"428 × 16 = 6848; dos cifras decimales: 68,48.","numeric":true},{"prompt":"Resolvé 23,4 ÷ 6.","answer":3.9,"solution":"3,9 × 6 = 23,4.","numeric":true},{"prompt":"Resolvé 208,7 ÷ 100.","answer":2.087,"solution":"Desplazá la coma dos lugares a la izquierda.","numeric":true},{"prompt":"18 cuadraditos representan 3/2 de una unidad. ¿Cuántos cuadraditos tiene el entero?","answer":12,"solution":"18 ÷ 3 = 6 por mitad; 6 × 2 = 12.","numeric":true},{"prompt":"21 cuadraditos representan 7/4 de una unidad. ¿Cuántos cuadraditos tiene el entero?","answer":12,"solution":"21 ÷ 7 = 3 por cuarto; 3 × 4 = 12.","numeric":true},{"prompt":"Una cinta cuesta $8,75 por metro. ¿Cuánto cuestan 12 metros?","answer":105,"solution":"8,75 × 12 = 105. Comprobá que es mayor que 8 × 12.","numeric":true},{"prompt":"Resolvé 16,8 ÷ 7.","answer":2.4,"solution":"2,4 × 7 = 16,8.","numeric":true},{"prompt":"Un producto es 96 y uno de los factores es 12. ¿Cuál es el otro factor?","answer":8,"solution":"96 ÷ 12 = 8. Comprobá 8 × 12 = 96.","numeric":true}],"geometria":[{"prompt":"Clasificá el ángulo de 90°.","answer":"recto","solution":"Mide exactamente 90°.","visual":"right"},{"prompt":"Clasificá el ángulo de 180°.","answer":"llano","solution":"Mide exactamente 180°.","visual":"straight"},{"prompt":"Clasificá este triángulo por sus lados: todos son iguales.","answer":"equilátero","solution":"Sus tres lados son iguales.","visual":"equilateral"},{"prompt":"Clasificá este triángulo por sus ángulos: uno es obtuso.","answer":"obtusángulo","solution":"Tiene un ángulo mayor que 90°.","visual":"obtusetri"},{"prompt":"¿Cómo se llama el polígono convexo de seis lados?","answer":"hexágono","solution":"Hexa significa seis.","visual":"hexagon"},{"prompt":"¿Cómo se llama este cuadrilátero de cuatro ángulos rectos y lados consecutivos de distinta longitud?","answer":"rectángulo","solution":"Los lados opuestos son iguales y los cuatro ángulos son rectos.","visual":"rectangle"},{"prompt":"Clasificá este triángulo por sus lados: todos son distintos.","answer":"escaleno","solution":"Los tres lados tienen longitudes diferentes.","visual":"scalene"},{"prompt":"Un rombo tiene lados de 7 cm. ¿Cuál es su perímetro en cm?","answer":28,"solution":"4 × 7 = 28 cm.","numeric":true,"visual":"rhombus"}]}};
  const partsTips=[["Adición","24 + 16 = 40","24 y 16: sumandos. 40: suma o total.","Comprobá: 40 − 16 = 24."],["Sustracción","85 − 32 = 53","85: minuendo; 32: sustraendo; 53: diferencia.","Comprobá: 53 + 32 = 85."],["Multiplicación","12 × 4 = 48","12 y 4: factores (multiplicando y multiplicador); 48: producto.","Comprobá: 48 ÷ 4 = 12."],["División entera","37 ÷ 5 = 7, resto 2","37: dividendo; 5: divisor; 7: cociente; 2: resto.","Comprobá: 5 × 7 + 2 = 37. El resto es menor que el divisor positivo."]];
  const connectorTips=[["Causa","porque, ya que, puesto que","No salió porque llovía. Pregunta: ¿por qué?"],["Consecuencia","por eso, por lo tanto, en consecuencia","Llovía; por eso no salió. Pregunta: ¿qué ocurrió como resultado?"],["Oposición o contraste","pero, sin embargo, no obstante","Llovía; sin embargo, salió."],["Tiempo","antes, después, luego, mientras","Primero leyó; después escribió."],["Adición","además, también, y","Leyó y además escribió."]];
  const verbTips=[["Presente","canto","Ahora o habitualmente."],["Pretérito perfecto simple","canté","Hecho pasado terminado."],["Pretérito imperfecto","cantaba","Acción habitual o en desarrollo en el pasado."],["Futuro simple","cantaré","Acción futura."],["Condicional simple","cantaría","Posibilidad o condición."],["Pretérito perfecto compuesto","he cantado","Haber en presente + participio."],["Pretérito pluscuamperfecto","había cantado","Acción anterior a otra pasada."],["Pretérito anterior","hube cantado","Haber en pretérito perfecto simple + participio; poco frecuente."],["Futuro compuesto","habré cantado","Acción que estará terminada en un momento futuro."],["Condicional compuesto","habría cantado","Posibilidad pasada o acción condicionada no realizada."]];
  const geoTips=[["acute","Agudo","Menor que 90°."],["right","Recto","90°."],["obtuse","Obtuso","Mayor que 90° y menor que 180°."],["straight","Llano","180°."],["equilateral","Equilátero","Tres lados iguales."],["isosceles","Isósceles","Dos lados iguales (en la clasificación escolar excluyente)."],["scalene","Escaleno","Tres lados distintos."],["acutetri","Acutángulo","Tres ángulos agudos."],["righttri","Rectángulo","Un ángulo recto."],["obtusetri","Obtusángulo","Un ángulo obtuso."],["pentagon","Pentágono","Cinco lados."],["hexagon","Hexágono","Seis lados."],["square","Cuadrado","Cuatro lados iguales y cuatro ángulos rectos."],["rectangle","Rectángulo","Cuatro ángulos rectos; lados opuestos iguales."],["rhombus","Rombo","Cuatro lados iguales."]];
  for(const pid of ['p1','p2'])Object.assign(content[pid],todayBank[pid]);
  const functionTips=[["Informativa o referencial","Comunica hechos o datos. Lo importante es la información.","La biblioteca abre de lunes a viernes a las nueve.","¿Qué información me da?"],["Expresiva o emotiva","Manifiesta sentimientos, emociones o estados de ánimo de quien habla.","¡Cuánto extrañé estas montañas!","¿Qué siente quien habla?"],["Apelativa o conativa","Busca que el receptor haga algo, responda o cambie su conducta.","Por favor, devolvé los libros antes del jueves.","¿Qué quiere que haga el receptor?"],["Poética o literaria","Destaca la manera artística o expresiva en que se construye el mensaje.","La tarde tejía un manto de oro sobre los árboles.","¿Cómo utiliza el lenguaje para crear imágenes o efectos?"]];
  const functionBank={"p1":[{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«El agua se congela a 0 °C a presión atmosférica normal.»","answer":"informativa","solution":"Comunica un dato verificable."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«El viento susurraba secretos entre las hojas.»","answer":"poética","solution":"La personificación crea una imagen literaria."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«¡Qué nervios tengo antes de la función!»","answer":"expresiva","solution":"Manifiesta cómo se siente quien habla."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«Traé una botella de agua para la caminata.»","answer":"apelativa","solution":"Pide realizar una acción."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«La escuela cuenta con tres patios y una biblioteca.»","answer":"informativa","solution":"Describe datos concretos sobre la escuela."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«No olvides apagar las luces al salir.»","answer":"apelativa","solution":"Busca que el receptor realice una acción."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«Las estrellas eran pequeñas semillas de luz en el cielo.»","answer":"poética","solution":"La metáfora destaca la forma artística del mensaje."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«¡Estoy tan orgullosa de lo que logramos!»","answer":"expresiva","solution":"Predomina la emoción de quien habla."}],"p2":[{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«Leé todas las consignas antes de empezar.»","answer":"apelativa","solution":"Indica una acción que debe realizar el receptor."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«¡Qué tristeza me dio despedirme de mis amigos!»","answer":"expresiva","solution":"Comunica un sentimiento personal."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«El museo permanecerá cerrado el próximo lunes.»","answer":"informativa","solution":"Comunica un dato sobre el funcionamiento del museo."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«La lluvia tocaba un tambor de plata sobre el techo.»","answer":"poética","solution":"La imagen literaria destaca cómo está escrito el mensaje."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«Las abejas transportan polen de una flor a otra.»","answer":"informativa","solution":"Transmite información sobre las abejas."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«¡No puedo creer lo feliz que estoy!»","answer":"expresiva","solution":"Predomina la emoción del emisor."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«La noche desplegó sus alas sobre el pueblo.»","answer":"poética","solution":"La imagen figurada destaca el modo de expresar la idea."},{"prompt":"Leé el mensaje e indicá la función del lenguaje que predomina:\n\n«Depositá los residuos en el cesto correspondiente.»","answer":"apelativa","solution":"Busca modificar la conducta del receptor."}]};
  for(const pid of ['p1','p2']){todayBank[pid].funciones=functionBank[pid];content[pid].funciones=functionBank[pid];}
  const labelsToday={funciones:'Funciones del lenguaje',generos:'Tipos de textos',conectores:'Conectores',verbos:'Tiempos verbales',operaciones:'Partes de las operaciones',matematicaHoy:'Matemática personalizada',geometria:'Geometría visual'};
  const storageKey='ingreso-ultimo-entrenamiento-2026-v1';
  const norm=(s,strict=false)=>{let t=String(s).trim().toLowerCase().replace(/[.。]+$/,'').replace(/\s+/g,' ');return strict?t:t.normalize('NFD').replace(/[\u0300-\u036f]/g,'');};
  const equivalents={'informativa':['informativa','referencial','informativa o referencial','referencial o informativa','representativa'],'expresiva':['expresiva','emotiva','expresiva o emotiva','emotiva o expresiva'],'apelativa':['apelativa','conativa','apelativa o conativa','conativa o apelativa'],'poetica':['poetica','literaria','poetica o literaria','literaria o poetica','estetica'],'suma':['total','resultado','suma'],'sumandos':['sumando','sumandos'],'factores':['factor','factores','multiplicando y multiplicador'],'resto':['resto','residuo'],'oposicion':['oposicion','contraste','adversativo','adversativa','concesion','concesivo'],'consecuencia':['consecuencia','consecutivo','consecutiva','consecuencial'],'adicion':['adicion','suma','aditivo','aditiva'],'preterito imperfecto':['preterito imperfecto','imperfecto'],'preterito perfecto compuesto':['preterito perfecto compuesto','perfecto compuesto'],'causa':['causa','causal'],'tiempo':['tiempo','temporal'],'bajada':['bajada','subtitulo'],'preterito pluscuamperfecto':['preterito pluscuamperfecto','pluscuamperfecto'],'presente':['presente','presente del indicativo']};
  function number(s){const t=String(s).trim().replace(',','.');return /^[-+]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN;}
  function matches(t,values){
    if(t.open)return values[0].trim().length>0;
    if(t.numeric)return Math.abs(number(values[0])-t.answer)<1e-8;
    if(t.pair){const wanted=t.answer.split(';');return wanted.every((a,i)=>t.words?(norm(values[i])===norm(a)||(equivalents[norm(a)]||[]).includes(norm(values[i]))):number(values[i])===Number(a));}
    const a=norm(t.answer,t.strict),v=norm(values[0],t.strict).replace(/^conector de /,'').replace(/^de /,'').replace(area==='generos'||area==='funciones'?/^(?:es (?:un |una )?|un |una |el |la )/:/^$ /,'');
    const cleaned=area==='funciones'?v.replace(/^funcion (?:del lenguaje )?/,'').trim():v;
    return cleaned===a||(!t.strict&&(equivalents[a]||[]).includes(cleaned));
  }
  const load=()=>{try{return JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch{return {};}};
  let state=load(), current=null, area=null, idx=0, panel=null;
  function persist(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{/* La práctica sigue disponible en memoria. */}}
  function cloudEvent(block,item,payload){window.IngresoFinalCloud?.record(current,block,String(item),payload);}
  function applyCloudRows(rows){
    let changed=false;
    for(const row of rows){
      if(row.block_id==='dictado'||!['p1','p2'].includes(row.profile_id))continue;
      const d=state[row.profile_id] ||= {matematica:{},lengua:{},story:{}}, block=row.block_id, p=row.payload||{}, incoming=p.record;
      if(!incoming||!content[row.profile_id]||!(block==='story'||Array.isArray(content[row.profile_id][block])))continue;
      d[block] ||= {};
      if(block==='story'){
        if((incoming._at||0)>=(d.story._at||0)){d.story={...d.story,...incoming};changed=true;}
      }else{
        const i=Number(row.item_id);if(!Number.isInteger(i)||i<0||i>=content[row.profile_id][block].length)continue;
        const old=d[block][i]||{};
        if((incoming._at||0)>=(old._at||0)){d[block][i]={...old,...incoming,done:!!(old.done||incoming.done)};changed=true;}
        else if(incoming.done&&!old.done){old.done=true;changed=true;}
      }
    }
    if(changed){persist();if(!area)render();}
  }
  function migrateLocal(pid){
    const d=state[pid];if(!d)return;
    for(const [block,records] of Object.entries(d)){
      if(block==='story'){if(Object.keys(records||{}).length)window.IngresoFinalCloud?.legacy(pid,block,'story',{record:records});continue;}
      if(!Array.isArray(content[pid]?.[block]))continue;
      for(const [i,r] of Object.entries(records||{})){if(!r||r._at||!Array.isArray(r.values))continue;window.IngresoFinalCloud?.legacy(pid,block,i,{record:r,legacy:true});}
    }
  }
  function profile(){const ctx=window.IngresoNewsContext?.();return window.INGRESO_ACCESS_MODE==='family'&&/^ingreso-familiar:p[12]$/.test(ctx||'')?ctx.split(':')[1]:null;}
  function data(){const d=state[current] ||= {matematica:{},lengua:{},story:{}};for(const k of Object.keys(todayBank[current]))d[k] ||= {};d.generos ||= {};return d;}
  function el(tag,txt,attrs={}){const x=document.createElement(tag);if(txt!=null)x.textContent=txt;for(const [k,v] of Object.entries(attrs)){if(k==='class')x.className=v;else x.setAttribute(k,v);}return x;}
  function btn(text,fn){const b=el('button',text,{type:'button',class:'secondary-button'});b.addEventListener('click',fn);return b;}
  function geometryFigure(shape){
    const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');
    svg.setAttribute('viewBox','0 0 180 110');svg.setAttribute('width','100%');svg.setAttribute('height','110');svg.setAttribute('aria-hidden','true');
    const add=(tag,attrs)=>{const x=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);svg.append(x);};
    const angles={acute:45,right:90,obtuse:135,straight:180};
    if(shape in angles){const d=angles[shape],a=d*Math.PI/180;const x=85+65*Math.cos(a),y=90-65*Math.sin(a);add('path',{d:'M150 90 L85 90 L'+x+' '+y,fill:'none',stroke:'#2563eb','stroke-width':3,'stroke-linecap':'round'});if(d===90)add('path',{d:'M85 75 H100 V90',fill:'none',stroke:'#2563eb','stroke-width':2});else add('path',{d:'M109 90 A24 24 0 0 0 '+(85+24*Math.cos(a))+' '+(90-24*Math.sin(a)),fill:'none',stroke:'#2563eb','stroke-width':2});return svg;}
    const polys={equilateral:'90,12 45,90 135,90',isosceles:'90,12 35,90 145,90',scalene:'45,20 20,90 145,90',acutetri:'70,18 25,90 150,90',righttri:'35,15 35,90 145,90',obtusetri:'25,90 55,30 165,90',pentagon:'90,10 145,49 125,95 55,95 35,49',hexagon:'60,15 120,15 150,55 120,95 60,95 30,55',square:'50,15 130,15 130,95 50,95',rectangle:'20,25 160,25 160,85 20,85',rhombus:'90,20 160,55 90,90 20,55'};
    if(polys[shape])add('polygon',{points:polys[shape],fill:'#2563eb15',stroke:'#2563eb','stroke-width':3,'stroke-linejoin':'round'});
    return svg;
  }
  function home(){area=null;render();}
  function render(){
    if(!panel)return;
    const next=profile();
    if(next!==current){current=next;area=null;idx=0;}
    panel.hidden=!current;
    panel.replaceChildren();
    if(!current)return;
    panel.append(el('p','MIÉRCOLES 9 DE DICIEMBRE · RUMBO AL BELGRANO',{class:'eyebrow'}),el('h3','Entrenamiento del miércoles 9'));
    panel.append(el('p',window.IngresoFinalCloud?.status(current)||'Guardado local; esperando conexión familiar.',{class:'eyebrow',id:'final-cloud-status','aria-live':'polite'}));
    if(!area){
      panel.append(el('p','Elegí un bloque. Las actividades nuevas de Matemática priorizan el programa 2027. Resolvé con tranquilidad y revisá cada respuesta. Podés continuar más tarde. Tus respuestas comprobadas se sincronizan cuando hay conexión.'));
      const schedule=[['generos','1. Tipos de textos'],['funciones','1b. Funciones del lenguaje'],['conectores','2. Conectores'],['verbos','3. Tiempos verbales'],['operaciones','Antes de Matemática · Partes de las operaciones'],['matematicaHoy','4. Matemática personalizada'],['geometria','5. Geometría visual'],['dictado','6. Dictado autónomo'],['story','Después de almorzar · Historia en papel']];
      for(const [id,title] of [...schedule,['matematica','Entrenamiento anterior · Matemática'],['lengua','Entrenamiento anterior · Lengua']]){
        if(id==='dictado'){panel.append(btn(title,()=>{const launch=document.querySelector('#dictado-entry button');if(launch&&!launch.disabled)launch.click();else document.getElementById('dictado-entry')?.scrollIntoView({block:'center'});}));continue;}
        const completed=id==='story'?data().story.finished:content[current][id].every((_,i)=>data()[id][i]?.done);
        panel.append(btn(title+(completed?' · Completado':''),()=>{area=['generos','funciones','conectores','verbos','operaciones','geometria','matematicaHoy'].includes(id)?id+'-estudio':id;idx=id==='story'?0:Math.max(0,content[current][id].findIndex((_,i)=>!data()[id][i]?.done));render();}));
      }
      return;
    }
    panel.append(btn('← Volver al entrenamiento',home));
    if(area==='story'){
      panel.append(el('h4','Un descubrimiento inesperado'),el('p',commonStory),el('p','Esta historia es una práctica integradora, no una consigna oficial confirmada. Incluí los requisitos de abajo y revisalos antes de entregar. No hace falta escribir la historia en la app.'));
      const wrap=el('div',null,{style:'display:grid;gap:.5rem;margin:1rem 0;'});
      storyChecks.forEach((s,i)=>{const l=el('label'),c=el('input',null,{type:'checkbox'});c.checked=!!data().story[i];c.addEventListener('change',()=>{data().story[i]=c.checked;data().story.finished=false;data().story._at=Date.now();persist();cloudEvent('story','story',{record:{...data().story},kind:'checklist'});});l.append(c,document.createTextNode(' '+s));wrap.append(l);});
      panel.append(wrap,btn('Marcar historia realizada en papel',()=>{data().story.finished=true;data().story._at=Date.now();persist();cloudEvent('story','story',{record:{...data().story},kind:'paper-completed'});home();}));return;
    }
    if(area==='funciones-estudio'){
      panel.append(el('h4','Funciones del lenguaje · aprendé primero'),el('p','Preguntate para qué se dice o se escribe. Puede haber varias funciones, pero buscá la que predomina.'));
      const grid=el('div',null,{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:.75rem;margin:1rem 0;'});
      functionTips.forEach(([title,desc,example,clue])=>{const c=el('article',null,{style:'padding:.8rem;border:1px solid #9aafc2;border-radius:12px;'});c.append(el('h4',title),el('p',desc),el('strong','Ejemplo'),el('p',example),el('strong','Pista'),el('p',clue));grid.append(c);});
      panel.append(grid,el('h4','No confundas género, trama y función'),el('p','Género o tipo: ¿qué clase de texto es? Trama: ¿cómo se organiza? Función: ¿para qué se comunica?'),el('p','Ejemplo: un cuento suele tener trama narrativa y función poética. Una noticia sobre un hecho suele tener trama narrativa y función informativa. No confundas trama narrativa con función poética: la intención cambia según el texto.'),el('p','En el manual de tips se trabajan estas cuatro funciones. El programa oficial pide reconocer la función predominante, sin enumerar sus categorías.'),btn('Ya leí · empezar práctica',()=>{area='funciones';idx=Math.max(0,content[current].funciones.findIndex((_,i)=>!data().funciones[i]?.done));render();}));return;
    }
    if(['conectores-estudio','verbos-estudio','operaciones-estudio','geometria-estudio','matematicaHoy-estudio'].includes(area)){
      const target=area.replace('-estudio','');
      panel.append(el('h4',labelsToday[target]+' · ayuda memoria'),el('p','Leé los ejemplos y después practicá. Podés volver a consultarlos.'));
      if(target==='operaciones'||target==='matematicaHoy'){
        partsTips.forEach(([title,formula,desc,check])=>{
          const c=el('article',null,{style:'padding:.75rem;margin:.5rem 0;border:1px solid #9aafc2;border-radius:10px;'});
          c.append(el('h4',title),el('p',formula,{style:'font-size:1.5rem;font-weight:bold;'}),el('p',desc),el('p',check));panel.append(c);
        });
        panel.append(el('p','En las respuestas numéricas escribí solo el número (sin unidad). En el papel sí anotá la unidad y el procedimiento.'));
      }
      if(target==='conectores'||target==='verbos'){
        const rows=target==='conectores'?connectorTips:verbTips;
        rows.forEach(([title,example,desc])=>{const c=el('article',null,{style:'padding:.65rem;border-bottom:1px solid #9aafc2;'});c.append(el('strong',title),el('p',example),el('p',desc));panel.append(c);});
        if(target==='verbos')panel.append(el('p','Persona: yo/nosotros (primera), vos/tú/ustedes (segunda en el significado comunicativo; ustedes conjuga como tercera plural), él/ella/ellos (tercera). Número: singular o plural. Modo indicativo: presenta hechos, acciones o situaciones como reales o posibles según el tiempo. Los tiempos compuestos usan haber + participio.'));
      }
      if(target==='geometria'){
        const grid=el('div',null,{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:.5rem;'});
        geoTips.forEach(([shape,title,desc])=>{const c=el('article',null,{style:'padding:.5rem;border:1px solid #9aafc2;border-radius:8px;'});c.append(el('strong',title),geometryFigure(shape),el('p',desc));grid.append(c);});panel.append(grid,el('p','Perímetro: sumá las longitudes de todos los lados del contorno. Los dibujos son esquemáticos, no se miden.'));
      }
      panel.append(btn('Ya leí · empezar práctica',()=>{area=target;idx=Math.max(0,content[current][target].findIndex((_,i)=>!data()[target][i]?.done));render();}));return;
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
    if(['funciones','conectores','verbos','operaciones','geometria','matematicaHoy'].includes(area))panel.append(btn('Volver al ayuda memoria',()=>{area=area+'-estudio';render();}));
    const tasks=currentTasks(), t=tasks[idx];
    const updated=area==='matematica'&&t===official2027[current]?.[idx];
    panel.append(el('h4',(labelsToday[area]||(area==='matematica'?'Matemática':'Lengua'))+' · Actividad '+(idx+1)+' de '+tasks.length),el('p',t.prompt,{style:'white-space:pre-wrap;'}));
    if(t.visual)panel.append(geometryFigure(t.visual));
    const record=data()[area][idx]||{},fields=[];
    const form=el('form',null,{style:'display:grid;gap:.75rem;margin:.75rem 0'});
    (t.pair?t.labels:t.numeric?['Escribí solo el número']:['Tu respuesta']).forEach((label,i)=>{
      const l=el('label',label,{style:'display:grid;gap:.25rem;'}),input=el(t.open?'textarea':'input',null,t.open?{rows:'3'}:{type:'text',inputmode:t.numeric||t.pair&&!t.words?'decimal':'text'});
      input.style.cssText='width:100%;min-height:44px;padding:.6rem;border:1px solid #9aafc2;border-radius:8px;font:inherit;';
      input.value=record.values?.[i]||'';input.required=true;input.addEventListener('input',()=>{const r=data()[area][idx] ||= {};r.values=fields.map(f=>f.value);if(updated)r.official2027=true;persist();});fields.push(input);l.append(input);form.append(l);
    });
    const feedback=el('div',null,{'aria-live':'polite',style:'padding:.5rem 0;white-space:pre-wrap;'});
    if(record.done)feedback.textContent=t.open?'Revisión personal: '+t.solution:'¡Bien! '+t.solution;
    const submit=el('button',t.open?'Ver ejemplo y revisar':'Comprobar respuesta',{type:'submit',class:'secondary-button'});
    form.append(submit,feedback);form.addEventListener('submit',e=>{e.preventDefault();const vals=fields.map(x=>x.value.trim());if(vals.some(x=>!x))return;const ok=matches(t,vals);const old=data()[area][idx]||{};data()[area][idx]={...old,values:vals,done:old.done||ok,_at:Date.now(),...(updated?{official2027:true}:{})};persist();cloudEvent(area,idx,{kind:'attempt',prompt:t.prompt,expected:t.answer,values:vals,correct:t.open?null:ok,record:{...data()[area][idx]}});feedback.textContent=t.open?'Compará tu respuesta con este ejemplo: '+t.solution:ok?'¡Bien! '+t.solution:area==='generos'?'Revisá las pistas del fragmento. Tipo de texto: '+t.answer+'. '+t.solution+' Probá otra vez.':area==='funciones'?'Revisá la intención del mensaje. Función: '+t.answer+'. '+t.solution+' Probá otra vez.':'Revisá tu procedimiento. '+t.solution+' Probá otra vez.';});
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
    window.addEventListener('ingreso:profile-changed',()=>{render();if(current)migrateLocal(current);});
    window.addEventListener('ingreso:final-rows',e=>applyCloudRows(e.detail||[]));
    window.addEventListener('ingreso:final-auth',()=>{if(current)migrateLocal(current);});
    window.addEventListener('ingreso:final-status',()=>{const p=document.getElementById('final-cloud-status');if(p&&current)p.textContent=window.IngresoFinalCloud?.status(current)||'';});
    if(current)migrateLocal(current);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
# Ingreso Belgrano · Monserrat

Aplicación web de estudio para preparar, en una misma plataforma, los ingresos a la Escuela Superior de Comercio Manuel Belgrano y al Colegio Nacional de Monserrat.

## Estado actual

- **V1:** publicada y validada en GitHub Pages con perfiles, diagnóstico, práctica, contenidos, progreso y simulacros.
- **V2:** sincronización familiar entre dispositivos mediante Supabase; validada con cambios de perfil y avance pedagógico desde PC y celular.
- **V3 pedagógica – etapa 1:** banco ampliado de 46 a 82 ejercicios, mayor presencia de niveles 3 y 4 y herramienta familiar para reiniciar el progreso conservando los nombres.
- **V3 pedagógica – etapa 2:** diagnóstico adaptativo, práctica 60/25/15 y simulacros construidos por bloques temáticos.
- **V3 pedagógica – etapa 3:** simulacros completos sobre 100 puntos, con estructura y ponderación diferenciadas por colegio y materia.

## Representaciones de fracciones con un paso más (V6.28)

Las tandas C-H mantienen sus 7 desafíos y sus IDs, pero 16 consignas de **marcar, pintar o ubicar fracciones** ahora exigen una operación previa breve: combinar fracciones de la misma unidad sin superponer, completar hasta el entero, traducir entre fracción impropia y número mixto, o reconocer equivalencias antes de marcar la recta. Las pistas primero orientan el razonamiento y la segunda explica la conversión; la corrección visual no da inmediatamente la cantidad correcta tras un error.

Se preservan A-B, ya recorridas, y todos los IDs de las tandas para respetar el progreso existente por perfil. No se modifican sincronización, Supabase ni evidencias previas. Validar con un perfil que tenga C-H pendientes y comprobar selección, corrección, pistas, renovación del caché y retorno al progreso al cerrar una sesión.

## Desafíos de ingreso: Fracciones (V6.27)

Se incorpora una práctica específica desde **Inicio** y **Entrenar**, basada en el formato de las actividades de ingreso pero con **56 consignas originales** distintas de las ya resueltas: 8 tandas de 7 desafíos (A-H), con selección de sectores, figuras compuestas, números mixtos, fracciones de fracciones, reconstrucción de unidades, problemas de dos respuestas y complementos.

- La alumna pinta celdas con clic o teclado, ubica puntos en rectas numéricas, agrega fichas con botones o escribe resultados numéricos y fracciones equivalentes. El corrector es local, determinista y ofrece un diagnóstico de error, dos pistas progresivas y resolución paso a paso.
- El módulo se habilita **solo para perfiles individuales**. Las ocho tandas son independientes por perfil y se ofrecen en orden A-H; no se repiten como nuevas después de completarlas. Si la sesión se interrumpe, al volver retoma los ejercicios pendientes a partir de las evidencias ya guardadas.
- Cada desafío finalizado produce **una única evidencia** en el motor pedagógico existente. Los aciertos sin ayuda se distinguen de los alcanzados con pistas o después de revisar un error; revelar la solución genera un registro de revisión, no un acierto.
- Se registra el cierre de cada tanda en el historial del perfil. La ficha de estudiante no expone porcentajes de mastery ni compara a A y V; la información detallada queda dentro de las evidencias para el análisis adulto.
- No modifica tablas, políticas de acceso ni el historial anterior. El estado se guarda localmente y se sincroniza mediante los flujos actuales de Supabase. El visitante conserva su progreso aislado en su dispositivo.
- Los recursos `desafios-fracciones.js`, `desafios-fracciones.css` y `data/desafios-fracciones.json` se agregan al caché versionado de la PWA.

**Verificación manual recomendada antes de fusionar:** abrir la app con cada perfil; realizar una selección incorrecta y corregirla; pedir pistas; revelar una solución; escribir fracciones equivalentes; interrumpir y reanudar una tanda; comprobar que la otra alumna sigue teniendo la tanda intacta; probar modo visitante, modo juntas, móvil y funcionamiento sin conexión después de la primera carga. Confirmar en el panel adulto los registros de `study_attempt_evidence` con `origin='desafios_fracciones'` cuando la conexión esté disponible.

## Funcionalidades

- Dos perfiles independientes, sin nombres reales dentro del repositorio.
- Modo `Estudiar juntas` con turnos alternados en un único dispositivo.
- Diagnóstico individual y adaptativo de Matemática y Lengua.
- Mapa de habilidades con contenidos comunes y específicos de cada colegio.
- Práctica adaptativa basada en estados de evidencia: **Sin evidencia → Explorando → En desarrollo → Consistente → Consolidado**.
- Ajuste de dificultad según desempeño reciente, autonomía, variedad, comprobación y retención.
- Pistas y explicaciones durante la práctica, pero no durante diagnóstico y simulacros.
- Simulacros completos individuales con puntaje sobre 100, corrección final y desglose por bloque.
- Producción escrita de Monserrat Lengua con rúbrica guiada de entrenamiento.
- Actividades que indican cuándo conviene resolver en cuaderno.
- Seguimiento cualitativo por habilidad para alumnas; análisis detallado reservado a los datos adultos de Supabase.
- PWA instalable.
- Persistencia local inmediata y sincronización en Supabase.
- Historial pedagógico protegido: los intentos anteriores se conservan y no se borran desde la app.

## Corrección urgente de aislamiento y restauración de perfiles (V6.25)

- Al cambiar entre familiar y visitante, el modo para **la próxima recarga** se persiste sin cambiar el modo activo del almacenamiento en la página actual. Esto impide el cruce de datos durante el guardado `pagehide`.
- La sincronización por perfil prioriza un nombre familiar válido por encima de «Invitado» al fusionar copias antiguas, **sin borrar evidencias, sesiones ni ejercicios**.
- La cuenta familiar mantiene sus dos perfiles; el visitante continúa con su único perfil local y sin acceso al panel de Familia.
- Se añadieron pruebas de regresión para el cambio de modo y la conservación de identidades.

## Mejoras de acceso y comentarios (V6.24)

- **Invitados:** luego de pulsar «Continuar como visitante», la aplicación abre automáticamente un único perfil **Invitado**, con diagnóstico, práctica, simulacros y progreso local. No se muestran las tarjetas de los perfiles familiares ni el panel administrativo. El botón «Salir» permite volver al acceso familiar. Los datos del visitante siguen aislados del progreso de A y V; la versión anterior de los datos locales del visitante no se borra.
- **Comentarios recibidos:** las observaciones largas se distribuyen en varias líneas, incluso si contienen palabras o repeticiones sin espacios. Se impide que las tarjetas ensanchen la grilla y provoquen desplazamiento horizontal tanto en PC como en móvil. Los textos y registros existentes no cambian.

## Avisar errores de ejercicios (V6.23)

Durante diagnósticos, prácticas adaptativas y simulacros completos, cada actividad muestra **«⚑ Avisar un error en este ejercicio»**. La alumna elige una categoría, puede escribir hasta 500 caracteres y continúa en la misma consigna sin perder su respuesta ni modificar el puntaje.

El aviso conserva el **ID del ejercicio**, perfil activo (incluido el turno individual en modo juntas), modalidad, materia, colegio y una copia de la consigna, opciones, respuesta esperada y explicación para poder reproducir el problema incluso si luego cambia el banco. Los reportes son independientes de «Contar algo», que sigue recibiendo impresiones generales.

- Con sesión familiar autorizada se guardan en `public.study_exercise_reports` (Supabase) y se ven en **Familia → Errores informados**; desde ese panel se pueden marcar como revisados o corregidos.
- Si falta conexión, el aviso se conserva en una cola local y se reintenta enviar al reconectar o volver al panel. Un reporte pendiente se etiqueta claramente como tal. En modo visitante solo se conserva en ese dispositivo.
- Ejecutar la migración aditiva `supabase-study-exercise-reports.sql` si se instala la app en otro proyecto Supabase. La tabla aplica RLS, exige una cuenta presente en `study_access` y permite a la cuenta familiar actualizar únicamente el estado del aviso.
- La marca «corregido» es administrativa: **no modifica automáticamente la consigna del banco**. Corregir un ejercicio requiere revisar su fuente, cambiarla y volver a publicarla.
- No se registran nombres reales, respuestas escritas de las alumnas ni datos de navegación en los avisos.

## Banco pedagógico

### Videos vinculados a contenidos

Los videos sugeridos forman parte de `data/habilidades.json`: cada habilidad puede incluir un arreglo `videos`. La app usa el ID de esa habilidad para mostrar el recurso, ordenarlo según el estado pedagógico actual y ofrecer una práctica breve del mismo tema. Los videos son recursos del contenido y están disponibles para ambos perfiles.

Para agregar otro video, sumá una entrada a `videos` dentro de la habilidad correspondiente. Por ejemplo:

```json
"videos": [{"id":"tvs0UpX93mw","titulo":"Oraciones unimembres y bimembres: concepto y ejemplos","perfiles":["p2"]}]
```

`id` es el identificador de 11 caracteres de YouTube (sin parámetros de seguimiento); `titulo` debe describir lo que enseña efectivamente el video; `perfiles` indica a quién se lo sugirió (`p1`, `p2` o ambos). Se pueden incluir varios videos en un mismo contenido. Antes de publicar una nueva incorporación, comprobá que el enlace explica esa habilidad y permite reproducción integrada. El catálogo se actualiza desde la red y conserva una copia local para cuando no haya conexión.

La V1 contenía 46 actividades originales. El banco fue ampliándose por capas y en la V6.21 alcanzó **690 actividades efectivas**. Las ampliaciones refuerzan problemas de varios pasos, fracciones, decimales, divisibilidad, perímetros, proporcionalidad, geometría, comprensión, inferencias, conectores, tiempos verbales, ortografía, sintaxis y producción escrita.

Las consignas son originales y están alineadas a los programas de ingreso 2026, modelos de examen y materiales de estudio aportados por la familia. No reproducen ni sustituyen exámenes oficiales.

## Diagnóstico adaptativo

El diagnóstico se realiza de manera individual. Parte de un conjunto de habilidades prioritarias comunes a ambos colegios y agrega muestras específicas de Belgrano y Monserrat.

- Comienza, en general, con actividades de dificultad intermedia.
- Si una respuesta es correcta y existe una variante más exigente de la misma habilidad, puede incorporarla como comprobación.
- Si una respuesta es incorrecta y existe una variante más básica, puede incorporarla para distinguir entre un error puntual y una dificultad conceptual más profunda.
- Se limita la cantidad de extensiones para evitar diagnósticos excesivamente largos.
- El modo `Estudiar juntas` queda reservado a práctica; el diagnóstico y los simulacros completos son individuales para no mezclar evidencias ni puntajes.

## Práctica adaptativa V6.18

Las sesiones de entrenamiento usan la evidencia pedagógica actual para decidir qué conviene presentar:

La selección adaptativa prioriza:
- habilidades con **comprobación pendiente** después de una mejora reciente;
- habilidades **Explorando** o **En desarrollo**;
- contenidos **Consistentes** cuando llega el momento de verificar retención;
- contenidos **Consolidados** cuando corresponde mantenimiento.

Si una categoría no tiene suficientes ejercicios disponibles, el motor completa la sesión con las mejores alternativas del banco. La dificultad se ajusta con la evidencia reciente y un error en un desafío superior no borra automáticamente lo ya establecido en un nivel anterior.

## Simulacros completos · 100 puntos

La etapa 3 agrega `simulacros.js`, un motor específico que intercepta los cuatro botones de simulacro y crea una experiencia individual sin pistas, con corrección únicamente al final. Cada respuesta sigue alimentando el mapa de habilidades; al completar el examen también se registra un resultado de 0 a 100 en el historial del perfil y se sincroniza con Supabase.

### Monserrat · Matemática

Se conserva la estructura del modelo 2026 aportado: **7 ítems, 100 puntos**, con la distribución **15 / 12 / 18 / 10 / 18 / 9 / 18**. Los siete bloques corresponden, de manera equivalente, a datos/fracciones, secuencias, magnitudes, circunferencia, problema con fracciones, numeración romana y geometría/perímetro.

### Monserrat · Lengua

Se conserva la ponderación del examen de Ingreso 2026 aportado:

- Ortografía: **18 puntos**.
- Morfosintaxis: **15 puntos**.
- Discurso: **32 puntos**.
- Producción escrita: **35 puntos**.

La producción se realiza en cuaderno y se revisa con una rúbrica de entrenamiento basada en los criterios observados en la grilla oficial: título, extensión y ausencia de diálogo, coherencia, complicación/resolución, recursos expresivos, repeticiones, morfosintaxis, ortografía y presentación. La distribución interna de esos 35 puntos es aproximada y se muestra explícitamente como herramienta de práctica, no como reproducción exacta de la grilla oficial.

### Belgrano · Matemática

El modelo 2025 aportado tiene **22 consignas numeradas y 100 puntos**. El simulacro conserva esas 22 posiciones y la ponderación de cada número de consigna. Cuando el modelo original contiene varios subapartados dentro de un mismo número, la versión digital los representa de forma condensada en una actividad original equivalente por contenido.

### Belgrano · Lengua

El modelo 2025 aportado divide el examen en **Parte I: 50 puntos** y **Parte II: 50 puntos**. El simulacro conserva esa distribución 50/50. La cantidad interna de actividades es una adaptación digital: la primera parte enfatiza lectura, comprensión, narración, literatura y cohesión; la segunda, gramática, sintaxis, ortografía, comunicación, semántica y paratextos.

## Sincronización entre dispositivos

La app siempre guarda primero en `localStorage`. Cuando hay una cuenta familiar autenticada, el estado también se guarda en Supabase y puede recuperarse desde otro celular, tablet o PC.

La aplicación reutiliza el proyecto Supabase configurado para el portal. `config.js` contiene únicamente la URL y la clave pública/publicable del proyecto; no contiene claves privadas ni `service_role`.

La tabla `public.study_state` tiene Row Level Security habilitado. Cada usuario autenticado puede leer, crear y modificar exclusivamente su propia fila.

## Historial protegido

Desde la V6.18 la app no ofrece un borrado del recorrido pedagógico. Los intentos,
aciertos, errores y sesiones anteriores se conservan como historia de aprendizaje.
El estado actual se calcula principalmente con evidencia reciente, por lo que los
errores antiguos no funcionan como una deuda permanente.

## Caché PWA

La V6.18 usa un caché versionado propio e incluye `pedagogy-v6-18.js`, `simulacros.js` y los módulos pedagógicos vigentes, para que PC y celulares reciban el mismo motor después de recargar la aplicación.

## Próximas mejoras

- Aumentar la cantidad de variantes por una misma habilidad para que el diagnóstico adaptativo tenga más profundidad.
- Seguir ampliando el análisis adulto de evolución temporal con la evidencia detallada V6.18.
- Preparar sesiones familiares de 20, 30 y 45 minutos.
- Mejorar el historial para mostrar la evolución de puntajes de simulacros a lo largo del tiempo.
- Agregar una tarjeta de acceso desde la portada de `mi-portal-web` cuando la V3 quede validada.

### Ampliación de tandas C–H (V6.27)

- Se preservan sin cambios los IDs y las consignas de las tandas A y B. Los perfiles que ya las finalizaron pasan directamente a C, sin reiniciar ni duplicar evidencias.
- Se agregan **42 desafíos originales**, con situaciones nuevas y variedad de representaciones y razonamientos: rectas de 0 a 1 y de 0 a 2, reconstrucción del total con datos parciales, figuras compuestas, complementos y problemas de dos etapas.
- Los tipos `line`, `fractioninput` y `number` se corrigen localmente sin servicios externos. El tipo `cards` usa preguntas y categorías específicas de cada consigna, evitando respuestas genéricas de otros problemas.
- Cada nueva tanda sigue usando 7 evidencias del motor existente y un cierre de sesión individual por perfil. No requiere nuevas migraciones SQL.
- Verificación antes del uso: comprobar que A/B completadas lleven a C, que una recta pueda seleccionarse por toque o teclado, que una fracción equivalente se acepte, que la corrección con ayuda no figure como autónoma, y que la tanda siguiente avance sin mezclar historiales.


## Prácticas interactivas por bloques del examen (V6.29)

**Referencia didáctica:** modelo de prueba de Matemática entregado por la familia (portada «Ingreso 2026», páginas interiores con algunas marcas «Ingreso 2025»). Las nuevas consignas se inspiraron en **los tipos de resolución** de los ejercicios 13–18 (fracciones representadas por figuras, palabras, cantidades y unidades) y 20–22 (perímetros compuestos); **no se copiaron las consignas ni los dibujos del examen**.

- **Bloque R — Representaciones de fracciones:** 2 circuitos A/B, siete desafíos por circuito. Leer figuras sombreadas, comparar una cantidad respecto de otra (incluyendo más de un entero), medios cuadrados, vocales en palabras y colorear fracciones de una figura.
- **Bloque P — Perímetros de figuras compuestas:** 2 circuitos A/B, siete desafíos por circuito. Seleccionar segmentos del contorno exterior, excluir bordes compartidos, estudiar el contorno de un cuadrado con triángulo interior, dos cuadrados unidos, dos rectángulos unidos y hexágono con triángulos. Calcular perímetros a partir de medidas dadas.
- **Misma experiencia del módulo original:** usa **el mismo motor** `IngresoFractionChallenges`, el mismo diálogo, estilos, botones, feedback inmediato, dos pistas, resolución guiada y resumen sin mastery visible. Los circuitos repiten **estructuras de problemas** con números y figuras diferentes; no son 28 ejercicios de tipos inconexos.
- **Datos por perfil:** 28 IDs nuevos `MB26-[RP]-[AB]-0x`, evidencias individuales con el motor V6.18 y origen separado, progreso A→B independiente por bloque y por estudiante. Los circuitos antiguos de fracciones y su historial se conservan. Sin SQL nuevo ni cambios de permisos.
- **Accesibilidad:** diagramas SVG con segmentos seleccionables por clic, toque o teclado; el cálculo debe realizarse en cuaderno, sin calculadora, siguiendo el formato del examen.
- **Recursos:** banco `data/desafios-modelo.json` y mismo `desafios-fracciones.js`/`desafios-fracciones.css`; se incluyen en la caché PWA versión 6.29.0.

### Pruebas de aceptación

1. Elegir un perfil familiar; desde Inicio y desde Entrenar abrir cada bloque (circuito A), sin afectar las tandas antiguas de fracciones.
2. Resolver una fracción equivalente (p. ej., 6/10 = 3/5), un error y una consulta de pista. Comprobar el resumen por autonomía.
3. Seleccionar todos los tramos exteriores de una figura, dejando sin seleccionar el tramo interior, y luego calcular su perímetro.
4. Interrumpir A, volver y verificar que retome ejercicios pendientes; al completar siete, habilitar B.
5. Cambiar al otro perfil y al modo visitante; comprobar aislamiento y persistencia.
6. Verificar en móvil la selección táctil de segmentos y que los recursos se carguen offline tras la primera visita.
7. Revisar evidencias `origin='desafios_modelo_representaciones'` / `origin='desafios_modelo_perimetros'` en el panel adulto; las niñas nunca deben ver porcentajes de dominio.
 

## Pestaña Desafíos: acceso unificado y reparación de clics (V6.30)

El problema observado en la versión anterior era una línea del enlazador de eventos que ejecutaba `$('[data-start-fractions]').forEach(...)`. El selector `$` devuelve un solo elemento, no una lista; llamar a `.forEach` lanzaba una excepción que interrumpía la inicialización del resto de botones.

- **Accesos reunidos:** nueva pestaña **Desafíos**, visible en navegación lateral de escritorio y barra inferior del celular. Muestra tres bloques independientes: Fracciones (8 tandas), Representaciones (2 circuitos) y Perímetros (2 circuitos). Inicio y Entrenar muestran solo accesos a esa pestaña, evitando duplicación de tarjetas y fuentes de error.
- **Mismo motor de práctica:** no se modifican las consignas, los 56+28 ejercicios existentes, la interacción visual, las pistas ni la corrección por ejercicio.
- **Eventos robustos:** los botones `data-start-fractions` y `data-start-model` usan una sola delegación de eventos instalada a nivel de documento, al cargar `app.js`; ya no dependen de que `bindUI()` recorra cada botón de forma correcta.
- **Progreso por estudiante y por bloque:** cada perfil conserva su tanda/circuito pendiente, sus evidencias y su historial. Ninguna tabla SQL ni política de Supabase cambia.
- **Prueba de regresión:** `node --test ingreso-belgrano-monserrat/tests/desafios-smoke.test.cjs` verifica la estructura del menú y la pestaña, sintaxis, inicialización de `bindUI()`, apertura de los tres bloques, avance independiente por perfil y clics en botones deshabilitados. El workflow `.github/workflows/ingreso-desafios.yml` ejecuta la prueba en pull requests y en main.
- **Caché PWA:** versión 6.30.0 con nueva clave de caché; no pide borrar datos locales ni reiniciar perfiles.

Prueba manual posterior al merge: confirmar Versión 6.30.0, entrar a «Desafíos», abrir Fracciones, Representaciones y Perímetros; comprobar navegación desde Inicio/Entrenar y en móvil; solicitar una pista, resolver, cerrar/reanudar y confirmar que los perfiles siguen aislados.


## Lengua · Desafíos de Ortografía (V6.31)

**Fuente pedagógica:** «Examen Lengua.pdf», prueba de ingreso **2026** del Colegio Nacional de Monserrat, apartado I «Ortografía» (18 puntos), **páginas 2 y 3**, consignas I.1–I.5. Los ejercicios de la aplicación son nuevos, no transcripciones de las respuestas del examen.

Se conserva **exactamente el recorrido interactivo de Matemática** (7 desafíos por circuito, 2 pistas graduales, corrección inmediata, posibilidad de revisión, explicación en tres pasos y resumen por autonomía). El banco `data/desafios-ortografia.json` tiene **70 consignas originales**: cinco bloques con dos circuitos A/B de siete ejercicios cada uno.

| Bloque | Tipo de consigna del examen | Modalidad interactiva |
|---|---|---|
| D | I.1: diptongo o hiato | Clasificar una palabra; pista de separación silábica |
| J | I.2: oración correcta o incorrecta | Detectar error de G/J y, si existe, escribir la palabra corregida |
| B | I.3: completar B/V/C/S/Z | Escribir una palabra completa con la letra correcta dentro de una oración |
| A | I.4: palabra que necesita tilde | Seleccionar una palabra de cuatro **y escribirla acentuada** |
| T | I.5: tilde diacrítica | Elegir la forma correcta a partir del significado en una oración |

**Criterio de práctica:** la repetición es intencional, los problemas usan vocabulario y contextos distintos a los ya resueltos, y se alterna reconocimiento con producción escrita. No se permite dar por correcta una palabra sin tilde si la tilde es obligatoria. Tampoco se considera completa la clasificación de una oración incorrecta sin escribir la palabra corregida. Las explicaciones se ofrecen al finalizar o como segunda ayuda.

**Integración técnica:** reusa `IngresoFractionChallenges.open({orthographyBlock,round,...})` sobre el mismo diálogo existente y la misma interfaz. `app.js` habilita cinco tarjetas nuevas en la pestaña **Desafíos**, bajo «Lengua · Ortografía», con eventos delegados resistentes a la reorganización de la página. Cada perfil tiene su propia secuencia A→B por bloque, con continuidad por `MO26-[DJBAT]-[AB]-0x`, seguimiento pedagógico por habilidades `LEN-DIP-HIA`, `LEN-GJ`, `LEN-BV`, `LEN-CSZ`, `LEN-ACENT` y `LEN-DIAC`. La base de Supabase no necesita migraciones.

**Verificación automatizada:** `node --test ingreso-belgrano-monserrat/tests/desafios-smoke.test.cjs ingreso-belgrano-monserrat/tests/ortografia-smoke.test.cjs` dentro del flujo CI de Desafíos. Revisa banco, corrección de los 70 ejercicios y 70 respuestas incorrectas, pistas, retroalimentación, regreso a Matemática, activación de botones y separación de perfiles. Versión/caché PWA **6.31.0**.

**Prueba manual tras fusionar:** actualizar hasta ver versión 6.31.0, ir a Desafíos → Lengua · Ortografía; abrir cada bloque desde Perfil A y Perfil V; comprobar el uso táctil de las opciones, la escritura con tildes, el mensaje de error y las pistas; cerrar/reanudar un circuito y verificar que el otro perfil permanece intacto.


## Ampliación de Desafíos de Matemática y Ortografía (V6.32)

Se agregan **70 actividades originales** sin eliminar ni renumerar las 154 existentes. Se mantiene el mismo modal `IngresoFractionChallenges`, con siete consignas por circuito, dos pistas, corrección inmediata, explicación paso a paso y registro por perfil de soluciones autónomas, con ayuda o para revisar.

| Bloque | Situación nueva | Circuitos nuevos | Ejercicios nuevos |
|---|---|---|---:|
| Matemática — Circunferencia (C) | Reconocer centro, radio, diámetro, cuerda, arco y línea circunferencial; hallar radio, diámetro y longitud con π ≈ 3,14 | A y B | 14 |
| Matemática — Comparación y orden de fracciones (F) | Comparar con <, > o =; ordenar tocando tarjetas; escribir cualquier fracción estrictamente intermedia | A y B | 14 |
| Lengua — G/J (J) | Completar G/J en palabras enteras y corregir errores en oraciones | C y D, conservando A/B | 14 |
| Lengua — Acentuación general (A) | Identificar y escribir la palabra que requiere tilde; luego colocarla sin opciones | C y D, conservando A/B | 14 |
| Lengua — Tilde diacrítica en monosílabos (T) | Elegir según contexto y luego escribir el monosílabo correcto sin alternativas | C y D, conservando A/B | 14 |

**Total:** 224 ejercicios especiales en los bancos (56 de fracciones originales, 56 de los cuatro bloques específicos de Matemática y 112 de Ortografía). Los bloques Ortografía Diptongo/Hiato y B/V/C/S/Z conservan dos circuitos A/B sin cambios; G/J, Acentuación y Tilde diacrítica tienen cuatro A/B/C/D.

**Continuidad de perfiles:** si un perfil ya terminó A y B de G/J, Acentuación o Tilde diacrítica, la app le ofrece **C** directamente. Si terminó también C, avanza a **D**. Los dos perfiles no comparten progreso. Los resultados mantienen los ID históricos y usan los nuevos `MB26-C/F` y `MO26-J/A/T-C/D` sin cambios en Supabase.

**Matemática y precisión:** en los problemas de longitud circular, se informa expresamente la aproximación π ≈ 3,14 y se aceptan números decimales con coma o punto; en fracciones se comparan productos cruzados, se respeta la equivalencia y se acepta **cualquier fracción estrictamente intermedia**, no una única solución modelo. En Ortografía se comprueban las tildes y letras efectivamente escritas; un ejemplo sin tilde obligatoria no puede contarse como correcto.

**Pruebas automáticas:** `node --test ingreso-belgrano-monserrat/tests/desafios-smoke.test.cjs ingreso-belgrano-monserrat/tests/ortografia-smoke.test.cjs ingreso-belgrano-monserrat/tests/ampliacion-desafios-v6-32.test.cjs`. El workflow `.github/workflows/ingreso-desafios.yml` las ejecuta en cada PR. La caché PWA avanza a 6.32.0.

**Prueba manual recomendada antes de empezar el uso habitual:** entrar con ambos perfiles a Desafíos y abrir Circunferencia y Comparación; comprobar selección de dibujos, orden táctil y escritura fraccionaria; verificar una respuesta decimal «31,4» y una incorrecta; retomar las tandas C/D de Ortografía y escribir monosílabos con/sin tilde; probar en un celular y comprobar que ambos perfiles conservan su historial.


## Estados visuales por perfil en la pestaña Desafíos (V6.34)

La pestaña **Desafíos** marca cada una de sus 13 tarjetas mediante **color, texto visible y un botón contextual**. No utiliza puntuaciones ni porcentajes de dominio, y no compara a las estudiantes:

| Color de tarjeta | Etiqueta | Cuándo aparece | Acción |
|---|---|---|---|
| Verde | Completado | Todos los circuitos/tandas actualmente disponibles figuran completados en el historial del perfil activo | Botón deshabilitado «Todo completado» |
| Naranja | En curso | El siguiente circuito tiene al menos una evidencia registrada, pero todavía no está completo | «Continuar circuito/tanda X» |
| Violeta | Nuevos desafíos | Hay circuitos anteriores completados y quedó otro disponible sin empezar; **esto incluye circuitos añadidos por una actualización posterior** | «Hacer nuevos desafíos · X» |
| Azul | Por hacer | No tiene ningún circuito finalizado ni evidencia del siguiente | «Empezar circuito/tanda A» |
| Gris | Elegí un perfil | Está activo el modo conjunto, que no registra recorridos individuales | Botón deshabilitado |

El encabezado de la pestaña incluye una leyenda visual con los cuatro estados y un resumen de bloques con trabajo disponible, ya terminados y con nuevos circuitos. El estado se calcula usando **el historial y las evidencias existentes**: `FR26-*`, `MB26-<bloque>-<ronda>-*` y `MO26-<bloque>-<ronda>-*`. La identificación de los circuitos disponibles usa las listas de la **versión actual**, evitando que A/B completos oculten un C o E agregado posteriormente.

El indicador se actualiza al abrir Desafíos, al cambiar de perfil, al completar un circuito y también luego de guardar una respuesta dentro de un circuito comenzado. No se alteran los IDs de ejercicios, registros históricos, contraseñas, permisos, tablas ni políticas de Supabase. El visitante recibe su propio indicador; el modo conjunto no muestra progreso de ninguno de los dos perfiles.

Los colores siempre están acompañados por palabras y los botones conservan texto legible. Se incluyen pruebas de regresión en `tests/estados-desafios-v6-34.test.cjs`, incorporadas al flujo CI de Desafíos: 13 tarjetas y leyenda, estados completado/nuevo/en curso/pendiente, reconocimiento de una ampliación A/B→C, continuidad y aislamiento entre perfiles.

**Comprobación manual tras el merge:** abrir la versión 6.34.0, entrar a cada perfil y comprobar que las tarjetas finalizadas están verdes; las recién ampliadas violetas; iniciar una para que pase a naranja; terminar el último circuito disponible para que pase a verde. Probar también la navegación en celular.


## Actualización pedagógica del 23 de noviembre (versión 6.35)

**Punto de partida verificado:** ambos perfiles tienen 294 evidencias de resolución para los 42 circuitos de la versión anterior. Perfil A tiene 42 cierres en `history` y Perfil V, 40; los dos cierres faltantes de V se reconocen **a través de las siete evidencias individuales** de cada ronda, sin modificar, borrar ni reconstruir sus históricos en Supabase.

### Contenidos y progresión

La ampliación suma **119 consignas nuevas**, que se agregan a las 294 existentes:

| Tipo | Circuitos | Nuevas consignas | Qué cambia |
|---|---|---:|---|
| Matemática guiada | E-C/D/E (conversión fracción-decimal) | 21 | Propias, impropias, denominadores 10/100/1000/10000, conversión a irreducibles y contextos |
| Matemática guiada | D-C/D (operaciones decimales) | 14 | Dividir por 10/100/1000, reparto, medidas, dinero y operaciones combinadas |
| Matemática de transferencia | C-D y F-D | 14 | Problemas compuestos de circunferencia y comparación/orden/intercalación de fracciones impropias |
| Lengua guiada | J-F, A-E, T-F, P-C y U-A/B | 42 | Conjugación G/J, hiatos y tildes, escritura de monosílabos, puntuación, concordancia, conectores, unimembres/bimembres y revisión de oraciones |
| Comprobaciones separadas | Transferencia Matemática y Lengua; Retención Matemática y Lengua | 28 | Cuatro recorridos mixtos de siete consignas originales |

**Total: 413 consignas**, con 119 nuevas y el banco anterior inalterado. El motor `desafios-fracciones.js` sigue utilizando el mismo diálogo: siete consignas por circuito, «Comprobar», ayudas progresivas, «Siguiente desafío», explicación y resumen.

### Distinción pedagógica y condiciones de acceso

- **Práctica guiada:** repite el procedimiento con datos y problemas nuevos. Identificada como `practica_guiada` en el nuevo banco.
- **Transferencia:** situaciones distintas que combinan habilidades; los circuitos de Matemática C-D, F-D y E-E contienen tareas de transferencia. Las nuevas comprobaciones separadas se identifican `CK26-M-T-01…07` y `CK26-L-T-01…07`.
- **Retención:** comprobaciones `CK26-M-R-01…07` y `CK26-L-R-01…07`, disponibles a partir del **cuarto día después de la práctica prioritaria**, una vez finalizada la transferencia del área. Una espera mayor no las elimina.
- Las comprobaciones **no ofrecen pistas antes de la primera respuesta válida**. Si la primera respuesta es incorrecta y luego se corrige, queda «con ayuda» y `firstAttemptCorrect=false`, nunca «autónoma». El historial distingue `desafios_comprobacion` con `phase: transferencia|retencion` y las evidencias con `origin`/`purpose` independientes.
- Matemática: transferencia después de E-E y D-D. Lengua: después de J-F, A-E, T-F, P-C y U-B. Son condiciones explícitas que impiden que un acierto aislado dentro de la práctica guiada se considere dominio.
- El acceso a retención se calcula desde la **fecha más reciente de los circuitos guiados requeridos**. No hay ejecución automática, tareas programadas ni envío de notificaciones. La fecha se muestra en la tarjeta y se reevalúa cuando se abre la pestaña.
- Los estados visuales incluyen **«Para reforzar»** y **«Comprobación pendiente»** además de por hacer, en curso, nuevos y completados. El color siempre tiene su etiqueta; ningún porcentaje o diagnóstico adulto aparece en las tarjetas.

### Evidencias, privacidad y corrección escrita

Se mantienen el mismo `STORAGE_KEY`, los IDs originales, el perfil invitado aislado, las cuentas familiares y las tablas, políticas y permisos de Supabase **sin migraciones**. Las nuevas evidencias se almacenan por perfil mediante el mecanismo existente `IngresoPedagogy.createEvidence/applyAttempt` y su sincronización actual. La distinción práctica/transferencia/retención se conserva mediante `purpose`, `origin`, `context`, `hintUsed` y las sesiones de cierre; no se altera a mano ningún registro previo.

La corrección de **producciones escritas** incorporada aquí está limitada intencionalmente a **oraciones breves con una solución objetivo** (por ejemplo, corrección de concordancia, tildes y signos) mediante `orth-rewrite` y `orth-rule`. La aplicación no califica redacciones abiertas de manera automática ni finge que una coincidencia literal mida coherencia, creatividad o calidad narrativa. Las producciones libres requieren evaluación humana o un corrector contextual distinto, a integrar por separado después de validar su seguridad y su rúbrica.

### Pruebas

`node --test ingreso-belgrano-monserrat/tests/desafios-smoke.test.cjs ingreso-belgrano-monserrat/tests/ortografia-smoke.test.cjs ingreso-belgrano-monserrat/tests/ampliacion-desafios-v6-32.test.cjs ingreso-belgrano-monserrat/tests/estados-desafios-v6-34.test.cjs ingreso-belgrano-monserrat/tests/transferencia-retencion-v6-35.test.cjs`

Las comprobaciones nuevas verifican **119 respuestas correctas y 119 incorrectas**, id único para 413 consignas, continuidad y privacidad de perfiles, conservación de evidencias completas sin cierre, apertura del modal, ausencia de pistas en el primer intento, diferencia entre respuesta autónoma y corregida, habilitación a los cuatro días, y versionado de PWA. La suite anterior de la v6.33 sigue ejecutándose en el otro workflow.

**Prueba manual imprescindible tras fusionar:** confirmar v6.35.0, abrir los circuitos E-C/D/E y D-C/D en ambos perfiles; resolver y cerrar uno; completar los requisitos de transferencia en un perfil de prueba; intentar una comprobación sin pista antes de responder; verificar que retención permanece bloqueada hasta el día indicado, y que el perfil opuesto y sus históricos no cambian.


## Última semana Monserrat: estudio autónomo y seguimiento remoto (V6.36)

Se amplía la PR v6.35 antes de su fusión para responder al relevamiento del 24 de noviembre y a la disponibilidad familiar: acompañamiento presencial el martes 24 y trabajo autónomo por la mañana los días 25, 26 y 27, con revisión remota por la cuenta familiar.

### Mi actividad de hoy

La primera sección de **Desafíos** muestra una guía fechada del 24 al 30 de noviembre de 2026. Usa la fecha local de Córdoba para el día sugerido; permite elegir cualquier otro día y **no impone cierres ni bloqueos de jornada**. Todo se resuelve en el perfil individual y el día siguiente no depende de terminar el anterior:

| Día | Perfil 1 (A) | Perfil 2 (V) |
|---|---|---|
| Mar 24 | Comprobación inicial de Matemática sin pistas | Comprobación inicial de Matemática sin pistas |
| Mié 25 | Conversión fracción-decimal E-C y G/J J-F | División decimal D-C y Acentuación A-E |
| Jue 26 | Medidas y divisibilidad S-A; narración breve | Primos y magnitudes S-B; narración breve |
| Vie 27 | Simulacro de Matemática en papel, 60 minutos | Ídem |
| Sáb 28 | Revisión de 2–3 errores y retención si ya corresponde | Ídem |
| Dom 29 | Simulacro de Lengua en papel, 60 minutos | Ídem |
| Lun 30 | Repaso liviano y descanso | Ídem |

Los accesos de las tandas programadas **abren directamente** el circuito asignado, sin exigir que el otro perfil termine un circuito anterior. Antes de iniciar se comprueba que ese circuito no figure completado. Las tandas guardan intentos, ayudas y cierres mediante el motor y la sincronización anteriores.

### Contenidos complementarios

Se crea el bloque S de Matemática con **14 consignas originales**: S-A sobre capacidad, tiempo, múltiplos, MCM y ángulos; S-B sobre primos/compuestos, masa, capacidad y operaciones combinadas. Cada tarea se registra bajo su habilidad del catálogo. No se fuerza a ambos perfiles a hacer las dos tandas.

**Banco acumulado:** 294 ejercicios anteriores + 119 de v6.35 + 14 de este bloque = **427 consignas únicas**.

### Comprobación inicial y retención

La transferencia de Matemática y Lengua se habilita directamente como **comprobación inicial**, sin necesitar completar primero 35 o 42 ejercicios guiados. Sigue impidiendo pistas antes del primer intento válido; resolver tras equivocarse queda etiquetado como «con ayuda».

La retención se habilita **cuatro días después de finalizar la comprobación inicial de la materia**, con fecha explícita. No afecta los otros días del calendario ni bloquea el simulacro; puede realizarse después de esa fecha. Las evidencias siguen registradas individualmente con propósito y origen propio; ningún acierto aislado implica dominio consolidado.

### Simulacros imprimibles y producción escrita

- `simulacro-final-matematica.html`: **16 consignas originales**, 100 puntos orientativos, 60 minutos. Incluye fracciones, decimales, divisibilidad, medidas, geometría y problemas integrados.
- `simulacro-final-lengua.html`: relato original, **12 consignas**, 100 puntos orientativos, 60 minutos. Incluye lectura, comprensión, ortografía, gramática, puntuación y producción narrativa.
- Son **modelos propios no oficiales**: se abren en una pestaña y pueden imprimirse desde el navegador. Se cachean para uso sin conexión.
- El botón **«Lo realicé en papel»** registra únicamente una declaración de realización en `profile.weekLog[fecha][id]`, con `reviewed:false`. **No equivale a corregir, aprobar ni completar un simulacro digital**.
- El borrador narrativo del jueves se guarda en `profile.weekWriting[fecha]` con fecha y `reviewed:false`. El sistema no asigna puntajes automáticos a textos abiertos ni los compara con respuestas modelo. El sábado y lunes pueden guardarse notas breves en `profile.weekNotes` y un registro de la actividad en `weekLog`.

### Consulta remota sin confundir alumnos

En **Familia** se agrega un resumen de actividades semanales **solo del perfil seleccionado**, sin mostrar las evidencias del otro perfil, estadísticas comparativas ni diagnósticos en modo «Estudiar juntas». Cuando la sesión familiar está autenticada, el estado y los borradores usan el guardado y la sincronización existentes; sin autenticación quedan en el dispositivo. Es un resumen por perfil, **no un panel de supervisión adulto autenticado en tiempo real**; la consulta remota necesita que se sincronicen los dispositivos.

### Pruebas y compatibilidad

Prueba nueva: `tests/ultima-semana-v6-36.test.cjs`, incluida en `.github/workflows/ingreso-desafios.yml`. Comprueba calendario y aislamiento de los perfiles, navegación directa a S-B, modelos imprimibles de 100 puntos, retención a cuatro días, 14 respuestas correctas y 14 incorrectas, disponibilidad de transferencia inicial y versión. Se mantiene intacto el `STORAGE_KEY`, sin cambios SQL, RLS, permisos ni pérdida de historiales.

**Control manual:** después de fusionar, confirmar v6.36.0, probar el botón Mi actividad de hoy en cada perfil, resolver una consigna guiada y otra sin pistas, cambiar de día y de perfil, guardar una narración y verla desde el mismo perfil en otro dispositivo con la cuenta sincronizada, imprimir ambos modelos y confirmar que lo realizado en papel figura *sin corregir*.


## Refuerzos diferenciados del martes 24 (v6.37.0)

Tras consultar directamente las evidencias de la comprobación inicial en Supabase el 24/11/2026, se confirmó que el perfil p1 registró las siete consignas de `CK26-M-T` (seis autónomas y una con ayuda), mientras p2 registró seis consignas (cuatro autónomas y dos con ayuda). **La comprobación común no se reinicia ni se modifica.** El martes se añaden siete ejercicios originales por perfil, para quienes hayan terminado pronto:

- **Perfil A / p1 — `MB26-X-A-01…07`:** conversión fracción-decimal (denominadores 4, 8, 16, 25; propias e impropias), decimal a fracción irreducible, medida de capacidad y división por 100. Se accede mediante el botón «Refuerzo personal: fracciones y capacidad» de `Mi actividad de hoy`.
- **Perfil V / p2 — `MB26-Y-A-01…07`:** división entre 100 y 1.000, repartos con decimales entre naturales, decimal de fracción impropia y medidas de masa. Se accede mediante «Refuerzo personal: divisiones y valor posicional».

Los **dos circuitos tienen siete ejercicios diferentes**, dos pistas y explicación paso a paso. Cada uno tiene IDs nuevos, sin repetir consignas ni registros anteriores. Los avances se registran en el mismo historial/evidencias por perfil, sin migraciones ni cambios de Supabase. El motor valida que el circuito X solamente se pueda abrir y registrar desde p1, y el Y solamente desde p2.

El plan del **miércoles 25** deja ejercicios *diferentes* a los añadidos el martes: A trabaja conversiones `E-C` y verbos G/J `J-F`; V trabaja divisiones `D-C` y acentuación `A-E`. No se exige terminar el martes para iniciar el miércoles.

El banco pasa a **441 consignas originales registradas en archivos**: las 427 anteriores + 14 refuerzos personalizados nuevos. Visible y caché PWA: **v6.37.0**.

La suite `tests/refuerzo-perfil-v6-37.test.cjs` comprueba la ausencia de IDs/enunciados repetidos, las 14 respuestas correctas/14 incorrectas, que el martes se muestran ejercicios diferenciados y que los botones no permiten ejecutar el circuito del otro perfil. En ejecución simulada, **38 pruebas de todas las suites pasaron**. Control manual tras fusionar: confirmar versión 6.37, comprobar que el martes aparecen dos tarjetas (comprobación inicial y refuerzo nuevo) en cada perfil, terminar el circuito y verificar que quede completado sin afectar el perfil opuesto.


## Cierre pedagógico v6.38 · seis bloques avanzados, 34 consignas

La revisión de Supabase del **25/11/2026** mostró buen desempeño autónomo en ejercicios habituales, pero errores puntuales en conversión de dieciseisavos (A), acentuación integral y problemas geométricos de varios pasos (V). La actualización **no crea 104 ejercicios obligatorios**: incorpora exactamente **34 consignas originales, distribuidas en seis bloques seleccionados**.

| Perfil | Día | Bloque | Consignas | Objetivo |
|---|---|---|---:|---|
| A / p1 | Mié 25 | A1 | 7 | Conversión de fracciones impropias, octavos y dieciseisavos en problemas de dos pasos |
| A / p1 | Jue 26 | A2 | 7 | Medidas de capacidad, masa, longitud y tiempo, con conversión y operaciones combinadas |
| A / p1 | Jue 26 | L1A | 4 | Reescritura de textos, conjugación G/J, concordancia, coherencia y puntuación |
| V / p2 | Mié 25 | V1 | 7 | Circunferencia: selección de fórmula, cálculo inverso, esquemas y problemas integradores |
| V / p2 | Jue 26 | V2 | 4 | Divisiones con decimales, errores deliberados y verificación del cociente |
| V / p2 | Jue 26 | L1V | 5 | Acentuación, hiatos, diacríticas y corrección integral de párrafos |

**Total: A, 18; V, 16; suma, 34.** Se sustituyen las tareas de miércoles y jueves en «Mi actividad de hoy», sin sumar las tandas anteriores ni exigir terminar un día para acceder al siguiente. Los simulacros imprimibles del viernes (Matemática) y domingo (Lengua) permanecen fuera de esas 34 consignas.

### Arquitectura y registros

El nuevo banco `data/desafios-finales.json` tiene IDs `FA26-<bloque>-<número>` que no colisionan con los **441 anteriores**. El total en bancos es **475**, pero solo 34 corresponden a esta actualización; **no** se presentan todos como tarea nueva.

El motor de Desafíos admite **4, 5 y 7 consignas** en la modalidad `finalBlock`, sin modificar la cantidad de los circuitos anteriores. Conserva «Comprobar», pistas disponibles **después del primer intento**, explicación, corrección y avance. Los problemas numéricos exigen que la estudiante escriba su procedimiento. **El número puede evaluarse automáticamente, pero ese acierto no equivale a validar el razonamiento escrito.** Los problemas V1 incluyen esquemas SVG orientativos, sin escala métrica.

Las actividades de corrección de textos `orth-open-review` aceptan una reescritura libre. Se almacenan con una **rúbrica de revisión**; nunca se califican mediante coincidencia literal. Su estado queda «para revisar» aunque se haya entregado el texto. Las 34 respuestas guardadas tienen `pendingAdultReview:true`.

El registro se guarda por perfil en `profile.finalResponses` y un cierre informativo en `history` de tipo `desafios_finales`, con `score:null`. No se modifica ni elimina `evidence` ni se incorpora el resultado automáticamente al cálculo de `mastery`; se conserva toda la sincronización de `study_state.payload`. Las respuestas y procedimientos se pueden consultar en **Familia → Procedimientos y textos por revisar** para el **perfil individual seleccionado**, nunca como comparación de A y V.

### Pruebas y publicación

La suite `tests/seis-bloques-v6-38.test.cjs` verifica los seis tamaños de circuito, 34 IDs nuevos, 25 soluciones matemáticas con operaciones independientes, 9 entregas abiertas con rúbrica, acceso al motor, primera respuesta sin pista, almacenamiento aislado, ausencia de autocalificación de textos, agenda 7/7 y 11/9, y caché/versionado. Se ejecuta junto a todas las suites anteriores en GitHub Actions.

Versiones visibles y caché PWA: **6.38.0**. Sin migraciones, cambios de Supabase ni fusión automática. Tras fusionar se deberá probar especialmente en celular: recorrido y pausa, reanudar sin repetir respuestas, enviar corrección libre, consultar la rúbrica desde Familia en ese perfil y confirmar que otro perfil no ve las respuestas.

## v6.39.0 — Semana Monserrat: seguridad y práctica selectiva (25/11/2026)

Se conservan los 34 IDs, consignas y respuestas esperadas anteriores. A1/V1 y sus registros no cambian. El jueves 26, A2 tiene 5 principales + 2 opcionales; V2, 2 + 2; L1A, 3 + 1; L1V, 3 + 2. Los opcionales no cuentan como pendientes; solo se abren al terminar lo principal. Se inicia con tareas conocidas, se permiten pistas y cuentas breves o en papel; las producciones de Lengua quedan pendientes de lectura adulta, no como errores. Lectura breve compartida con tres preguntas, guardada como nota por perfil. El sábado se revisan hasta tres errores, sin tanda de retención obligatoria; las comprobaciones históricas siguen disponibles fuera de la agenda. Lunes: 15–20 minutos de repaso conocido. El simulacro de Matemática conserva 16 consignas, 60 minutos y 100 puntos; sustituye una conversión a diezmilésimos por un gráfico (respuesta: 12 libros) y un ordenamiento redundante por un perímetro rectangular con entrada (38 m). El simulacro de Lengua se conserva sin cambios. Sin migraciones ni modificaciones de registros en Supabase. Modelo orientativo, no examen oficial.

## Repaso guiado del sábado (v6.41.0, 29/11/2026)

El día sábado 28 del plan «Semana Monserrat» contiene ahora tres ejercicios por perfil para revisar errores concretos del simulacro de Matemática del viernes. Cada respuesta abre una explicación paso a paso y el avance exige marcar «Leí la explicación». Las respuestas y las confirmaciones de lectura se guardan por perfil en `weekRemedialResponses`; solo tras confirmar las tres se registra `weekLog[fecha].revision-m` como `repaso_guiado`. No se modifica la evaluación de dominio, los ejercicios anteriores ni el simulacro. El sábado continúa accesible desde el selector de fecha, sin impedir hacer el simulacro de Lengua del domingo.

## Tarjetas individuales de devolución antes de los desafíos (v6.42.0)

En «Semana Monserrat» → sábado 28, cada perfil lee **tres tarjetas personales consecutivas** antes de los desafíos guiados: (1) fortalezas observadas en el simulacro, (2) tres procedimientos concretos a reforzar y (3) consejos prácticos para aprovechar los desafíos. No se muestran notas, porcentajes, recuentos comparativos ni información del otro perfil. Los botones «Leer tarjeta 2/3» hacen avanzar en orden y guardan `weekRemedialIntro['2026-11-28']['revision-m'].page` en su perfil. La casilla de lectura solo se muestra en la tercera tarjeta; tras confirmarla, se habilita «Empezar mis 3 desafíos» y se guarda `readAt`. Las respuestas y confirmaciones de explicaciones de los desafíos se conservan en `weekRemedialResponses`; el historial anterior no se modifica. Tras leer, la tarjeta queda disponible para releerla, sin obligar a repetirla.

## Desafío de regla de tres (v6.43.0)

Se agregó el desafío `SAT26-A-04` al comienzo del repaso del sábado 28 únicamente para Perfil A. Pregunta por el precio final de un producto con descuento del 15 % e incluye explicación posterior obligatoria de regla de tres (`100 % → $40.000; 15 % → x`), resta del descuento y comprobación. El bloque A contiene 4 consignas; V mantiene 3. La tarjeta 2 de A menciona porcentajes. Las respuestas y explicaciones ya registradas se conservan, y el avance se reconstruye por ID sin reiniciar ejercicios anteriores. No se cambian notas, mastery ni las actividades de Lengua del domingo.

## Minidesafíos opcionales de transferencia (v6.44.0, 29/11/2026)

La revisión real del sábado encontró que Perfil A acertó MCM y suplementario (2/4), pero confundió importe descontado y precio final y calculó mal la cantidad restante; Perfil V obtuvo 3/3, con todas las explicaciones marcadas como leídas. Tras completar la actividad obligatoria del sábado, cada perfil puede abrir **un módulo opcional** sin aumentar los pendientes de la jornada ni perder lo completado. Perfil A: 3 problemas breves (10 % de descuento, 25 % de descuento, cantidad utilizada/restante). Perfil V: 2 comprobaciones de transferencia (÷ 100, litros-mililitros en contexto). Primero escriben la respuesta; luego aparece la explicación obligatoria, y se continúa solo confirmando su lectura. Persistencia separada por perfil en `weekOptionalPractice['2026-11-28'].items`. No se califica ni se modifica el mastery, la actividad principal ni el domingo de Lengua. El módulo puede retomarse y, tras terminarlo, releerse sin repetirlo.

## Segundo simulacro de Matemática (v6.45.0, domingo 29/11/2026)

Dentro de **Semana Monserrat → Sábado 28** se agrega, después del repaso registrado, una segunda actividad independiente `simulacro-m2`, disponible en ambos perfiles. Mantiene la estructura del primero: **16 consignas, 60 minutos, 100 puntos (12 de 5 pts + 4 de 10 pts)**, contenido original de dificultad razonable, dos gráficos SVG, modelo imprimible `simulacro-final-matematica-2.html` y recuadros para respuestas en pantalla. Se incluyen conversiones, operaciones decimales, MCM, primos, magnitudes, ángulos, fracciones, perímetro, descuento y un problema con cantidad restante.

Antes de iniciar, se muestra **una tarjeta obligatoria con consejos generales de examen**, sin soluciones ni pistas: leer consignas enteras, hacer cuentas en papel, saltar y volver a preguntas complejas, comprobar unidades y reservar cinco minutos para revisar. Se confirma con una casilla y se guarda la lectura en `profile.weekExamIntros['2026-11-28'].simulacro-m2.readAt`.

Durante el simulacro **no hay ayudas, pistas, devolución de correcto/incorrecto ni calificación automática**. Se guardan únicamente las respuestas en `profile.weekExamResponses['2026-11-28'].simulacro-m2.answers` con autosalvado. Al entregar, `submittedAt` bloquea nuevas modificaciones y se registra `weekLog['2026-11-28'].simulacro-m2` como pendiente de revisión adulta. Esta actividad no toca el simulacro original del viernes, el repaso concluido ni los ejercicios opcionales ya guardados. No modifica `mastery`. El modelo imprimible tampoco incluye respuestas. El seguimiento de la prueba queda aislado por perfil.


## Desafíos personalizados de Lengua · Domingo 29 (v6.46.0)

A continuación del simulacro en papel se suma un bloque individual de **tres desafíos breves (15–20 minutos)**, sin reemplazar el simulacro ya registrado, sus resultados ni el trabajo de Matemática. Requiere que el simulacro `simulacro-l` figure como realizado en `weekLog['2026-11-29']`. Los desafíos son originales y se basan en la revisión adulta de las producciones del examen, sin comparaciones ni calificaciones automáticas.

- Perfil A (`p1`): formas verbales con **G/J**; concordancia y puntuación de diálogos; revisión de cinco errores ortográficos frecuentes en un breve fragmento adaptado de la narración de Julia y Nani.
- Perfil V (`p2`): **inferencia en el momento narrativo indicado**; puntuación de un diálogo y forma verbal **dirige**; revisión de errores de su narración de Maxi.

Cada consigna exige escribir una respuesta **antes** de mostrar un ejemplo de corrección. Después se confirma «Leí el ejemplo y revisé mi respuesta» para avanzar a la siguiente. Las respuestas abiertas requieren revisión adulta; leer el ejemplo no equivale a una corrección automática ni a dominio de la habilidad.

Persistencia por perfil y actividad en `profile.weekLanguageResponses['2026-11-29']['revision-l'].items[<id>]` (`answerText`, `answeredAt`, `modelReadAt`); los tres ejemplos revisados registran `weekLog['2026-11-29']['revision-l']` como `repaso_guiado_lengua`, `reviewed:false`. Si se recarga la app, se retoma donde estaba sin repetir; al terminar se puede releer sin rehacer. El estado de los simulacros en papel, la progresión previa y el mastery no se modifican. Se conserva el cierre liviano del lunes 30.


## v6.47.0 — fragmentos literales de producciones narrativas (29/11/2026)

En el desafío `SUN26-LA-03` se sustituyó el fragmento **adaptado** por un pasaje **literal** de la narración de Julia y Nani, incluyendo errores originales como `sollosos`, `julia`, `nundún`, `unsolo`, `qué` y `cachibaches`. En `SUN26-LV-03` se hizo lo mismo con un pasaje continuo literal del relato de Maxi, incluyendo `hací`, `plazaa`, `afortuandamente`, `busar`, `untaxi` y `lledó`. Las consignas identifican explícitamente los textos como su escritura original, invitan a corregir sin cambiar lo sucedido y ofrecen una versión posible, no una reescritura obligatoria. Se mantiene la respuesta antes del ejemplo, la confirmación de lectura y el guardado por perfil.

Se conservaron los IDs de los desafíos, sus estructuras de registro, el cierre original del simulacro y los avances existentes. Según la consulta al estado remoto inmediatamente anterior al cambio, ninguno de los perfiles había registrado respuestas de este bloque de Lengua todavía. Actualización visible y caché v6.47.0.


## v6.48.0 — Lunes 30: cinco consejos con textos propios

Se reemplaza la actividad obligatoria de nota del lunes por una **secuencia ligera de cinco tarjetas de lectura** (10–15 minutos) para cada perfil; sin exámenes, respuestas o notas automáticas. Las tarjetas muestran pasajes **literales** de las producciones entregadas por las estudiantes y una propuesta de corrección; otras formas válidas de expresión pueden existir. La primera utiliza el diálogo del ejercicio 9 de su simulacro, con errores conservados en el recuadro original. La revisión enseña solo **dos puntos (:) y comillas dobles rectas (\"\")**, no comillas angulares ni rayas de diálogo. Se explican también la admiración, la puntuación de oraciones largas, la duda G/J (perfil A) y la comprensión temporal de inferencias (perfil V), con la lista final de revisión.

Las tarjetas se recorren con «Siguiente consejo», se puede retroceder y cerrar el repaso desde la última tarjeta. Se guarda `profile.weekTipProgress['2026-11-30']['tips-l']` con `page`, `updatedAt` y `doneAt`. No muestra notas ni otros perfiles, y el cierre se registra por separado en `weekLog['2026-11-30']['tips-l']` sin cambiar `mastery`. Los registros y notas anteriores `weekNotes['2026-11-30']['cierre']` y `weekLog['2026-11-30']['cierre']` **no se eliminan**. Las notas previas se pueden consultar y actualizar opcionalmente desde el panel de tips. Los demás días de la semana permanecen intactos.


## v6.49.0 — búsqueda por nombre y sinónimos en Contenidos (30/11/2026)

La sección **Contenidos** incorpora búsqueda local por palabras y sinónimos (tildes, singular/plural, términos relacionados) y contador de coincidencias, que combina con los filtros `Todos`, `Común`, `Belgrano` y `Monserrat`. El filtro de un colegio incluye también los temas comunes a ambos. Se corrige la clasificación de `MAT-POL` (**polígonos convexos según cantidad de lados**) a `comun` en lugar de sólo `belgrano`, basada en el punto 4.4 del «Programa de Matemática ingreso 2026» del Monserrat; también se corrige `MAT-SEX` a `comun`, incluido en el punto 4.2 de esa misma fuente. La búsqueda de `pentágono(s)` enlaza con `MAT-POL`, sin agregar actividades ni inventar un tema exclusivo. «Figuras geométricas» encuentra el bloque de Geometría. `MAT-POL` incluye descripción accesible «Pentágonos = polígonos de cinco lados». No se alteran IDs, ejercicios, progreso, evidencia, simulacros ni estados pedagógicos; solo la clasificación del catálogo y la navegación.

La fuente verificada es el programa aportado para ingreso **2026**, no una certificación de cambios del programa 2027; verificar en la convocatoria actual ante discrepancias.


## v6.50.0 — reparación de los filtros de Contenidos

La versión 6.49.0 intentó registrar eventos mediante `$('[data-skill-filter]').forEach(...)`, pero `$` equivale a `document.querySelector` (devuelve un solo elemento). Por eso fallaba `forEach` durante `bindUI` y se interrumpía el registro de varios botones posteriores. Se cambia por `$$('[data-skill-filter]').forEach(...)` en los dos lugares del manejador; `$$` corresponde a `document.querySelectorAll` convertido a Array. Sin modificar el banco, los filtros, la búsqueda, los registros, estados ni los ejercicios, se actualiza la versión a 6.50.0 y se renueva el caché.


## v6.51.0 — filtros combinados en Contenidos (30/11/2026)

En la pestaña Contenidos se puede **combinar** texto libre, colegio (incluidos los temas comunes), asignatura (Todas, Matemática, Lengua) y estado pedagógico del **perfil individual**. Los estados no usan el porcentaje de mastery: son los del motor pedagógico real, `sin_evidencia`, `explorando`, `en_desarrollo`, `consistente`, `consolidado`. Sin evidencia incluye habilidades aún sin práctica suficiente; no se presenta como desaprobación. En modo juntas se deshabilita el filtro de avance y se fuerza `Todos los estados`, para evitar la comparación entre perfiles. El contador refleja la intersección de los filtros. `Limpiar filtros` restaura texto, colegio, asignatura y estado. Los filtros no crean registros, no reescriben estados y no modifican ejercicios. Se mantiene la búsqueda por sinónimos y el resto de la semana. Versión y caché actualizados a 6.51.0.

Por tratarse de un filtro cualitativo en la pestaña de Contenidos, no se exponen notas ni porcentajes de cada estudiante. La aplicación existente ya mostraba etiquetas cualitativas en las tarjetas de contenidos individuales; este cambio solo permite encontrar temas por esa clasificación.

## v6.52.0 — Repaso opcional solicitado por las estudiantes (30/11)

Seis circuitos independientes de siete consignas, dificultad 2–3: polígonos, horas y temperatura en Celsius, G/J, B/V, C/S/Z y acentuación. El repaso no forma parte de la agenda semanal ni de su contador de pendientes; se conserva la evidencia por perfil y se reanuda sin repetir respuestas. Los ejercicios de temperatura son aritmética contextual con números naturales, no una certificación de contenido del programa oficial. Sin cambios en autenticación, filtros, bancos previos, simulacros o Supabase.

## v6.53.0 — Rumbo al Belgrano

Nueva pestaña accesible desde Inicio y navegación móvil. 41 problemas matemáticos inéditos en cinco bloques (8+8+8+7+10): 12 guiados, 12 parcialmente orientados y 17 autónomos. Guía: datos, pregunta, estrategia y resultado; se retira progresivamente. Incluye 4 actividades breves de Lengua, 7 variantes de retención habilitadas a los tres días de sus problemas de referencia, y accesos a los simulacros Belgrano existentes. La recomendación parte de prioridades por perfil (fracciones para p1; geometría y sexagesimal para p2), considera lo respondido y la retención disponible, y deja libre elección. No incorpora nuevas calificaciones de dominio: registros en profiles[pid].belgranoPath.answers y reviews, revisables en Familia para el perfil activo. Los textos y estrategias son de revisión adulta, no se califican por coincidencia literal. Se guarda cada entrega y se combina por ID durante la sincronización de perfiles existente; sin migraciones de base de datos. Los borradores no entregados permanecen en memoria durante la sesión de la página. Semana Monserrat, notas, progreso, bancos y simulacros originales se conservan. No es un programa oficial ni un nuevo simulacro certificado.

## v6.54.0 — Taller de escritores y simulacros abiertos

Ocho actividades de escritura (tres historias, tres reescrituras y dos microprácticas). Cinco modelos abiertos originales por colegio/materia, con alternativa de entrevista en Belgrano. Guardan las consignas, respuestas íntegras y blancos por perfil en belgranoPath; no generan nota automática ni alteran evidencia histórica. Las reescrituras se habilitan tras la revisión de la primera versión. Se mantiene la revisión adulta y la devolución individual. Distribuciones de puntos orientativas, no oficiales.

## v6.54.1 — Recta final Belgrano

Prioriza el recorrido del Belgrano al ingresar, filtra práctica adaptativa y temas al contenido común/Belgrano y oculta accesos activos a Monserrat sin eliminar registros ni modelos históricos. Agrega repaso curricular orientativo y segundo simulacro abierto de Matemática con representación fraccionaria, reconstrucción del entero, divisibilidad, proporcionalidad y geometría compuesta. No cambia resultados ni progreso.


## v6.55.0 — Pensá el problema: diversidad de razonamientos

16 actividades originales en cuatro bloques de cuatro, sin sustituir las existentes. 10 resultados numéricos o pares con procedimiento obligatorio y 6 respuestas abiertas sin nota automática; todas con modelo posterior, representación visual, comprobación, error frecuente y transferencia. Se reutilizan los registros por perfil en belgranoPath, sin migración. La revisión adulta permanece separada. Corrección del selector de simulacros y adaptación de la prueba al recorrido exclusivo Belgrano. Contenidos alineados al banco actual; no se certifica contraste íntegro del programa oficial 2027.


## v6.55.1 — Reparación de inicio

Corrige el selector de los botones de simulacros para que bindUI finalice. Renueva la versión de caché. No cambia datos, respuestas, devoluciones ni actividades.


## v6.59.0 — Recta final individualizada

77 consignas originales (43 de práctica, 34 de comprobación) y dos propuestas nuevas de cuento. Circuitos adaptativos y opcionales con registro por perfil en belgranoPath; se conservan IDs históricos y se usa la misma fusión local/remota. El mapa adulto lee evidencia cualitativa de papel por perfil, guardada aparte de intentos digitales (clave reservada en reviews que no tiene respuesta asociada), sin porcentajes de dominio. La doble confirmación es una barrera de navegación, no autenticación separada. El banco evita incluir como obligatorios contenidos marcados solo Monserrat o sin respaldo en el banco; programa oficial 2027 completo no verificado. Revisión cualitativa narrativa y feedback editable en el panel familiar. Dictado sin modificaciones. No tocar Aula Abierta. Pruebas de módulo y regresión; pendiente navegador real y sincronización después de publicar.


## v6.60.2 — Entregas de simulacros

Los seis modelos de Semana Belgrano mantienen borradores locales y exportación TXT. La entrega explícita guarda una copia por cuenta, perfil y modelo en study_exam_submissions (RLS, solo SELECT e INSERT del titular); incluye preguntas en blanco, texto íntegro y hora del servidor. Verifica lectura de la copia antes de confirmar éxito; reintentos usan el mismo identificador si no cambian las respuestas. Consultas familiares con doble confirmación. No modifica historial de estudio ni Aula Abierta. No migra borradores automáticamente: abrir el modelo en el dispositivo original y entregar.

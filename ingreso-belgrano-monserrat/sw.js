const CACHE='ingreso-bm-v6-60-13-cierre-celebracion-belgrano2027-repaso';

const VERSION='6.60.13';
const VERSIONED=[
  './cierre-jueves.js?v=6.60.13-manual2027-repaso',
  './final-training-cloud.js?v=6.60.13',
  './ultimo-entrenamiento.js?v=6.60.13',
  './semana-entrega.js?v=6.60.13',
  './tips-recursos.css?v=6.60.13',
  './tips-recursos.js?v=6.60.13-manual2027',
  './dictado-autonomo.js?v=6.60.13',
  './styles.css?v=6.60.13',
  './styles-v6.css?v=6.60.13',
  './badges-v6-9.css?v=6.60.13',
  './config.js?v=6.60.13',
  './seguridad.js?v=6.60.13',
  './banco-v4.js?v=6.60.13',
  './banco-v5.js?v=6.60.13',
  './banco-v6.js?v=6.60.13',
  './banco-v6-10.js?v=6.60.13',
  './banco-v6-11.js?v=6.60.13',
  './banco-v6-16.js?v=6.60.13',
  './banco-v6-17-belgrano.js?v=6.60.13',
  './banco-v6-21.js?v=6.60.13',
  './banco-refuerzo-noviembre.js?v=6.60.13',
  './data/ejercicios-refuerzo-noviembre.json?v=6.60.13',
  './respuestas-v6-21.js?v=6.60.13',
  './data/ejercicios-prioridades-octubre.json?v=6.60.13',
  './pedagogy-v6-18.js?v=6.60.13',
  './rumbo-belgrano.js?v=6.60.13',
  './rumbo-belgrano.css?v=6.60.13',
  './app.js?v=6.60.13',
  './desafios-fracciones.css?v=6.60.13',
  './desafios-fracciones.js?v=6.60.13',
  './data/desafios-fracciones.json?v=6.60.13',
  './data/desafios-modelo.json?v=6.60.13',
  './data/desafios-repaso-opcional.json?v=6.60.13',
  './data/desafios-finales.json?v=6.60.13',
  './data/desafios-ortografia.json?v=6.60.13',
  './data/desafios-comprobacion.json?v=6.60.13',
  './simulacro-final-matematica.html',
  './simulacro-final-matematica-2.html',
  './simulacro-final-lengua.html',
  './simulacros.js?v=6.60.13',
  './testeo.js?v=6.60.13',
  './reportes-ejercicios.js?v=6.60.13',
  './ui-v6.js?v=6.60.13',
  './ui-v6-4.js?v=6.60.13',
  './adaptive-v6-8.js?v=6.60.13',
  './choice-order-v6-8-2.js?v=6.60.13',
  './badges-v6-9.js?v=6.60.13',
  './data/habilidades.json?v=6.60.13'
];

const STATIC=[
  './',
  './index.html',
  './manifest.webmanifest',
  './semana-belgrano-simulacros.html',
  './manual-de-tips.html',
  './assets/icon.svg',
  './data/ejercicios.json'
];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...STATIC,...VERSIONED])));
  self.skipWaiting();
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

async function networkFirst(request){
  const cache=await caches.open(CACHE);
  try{
    const response=await fetch(request,{cache:'no-store'});
    if(response && response.ok) await cache.put(request,response.clone());
    return response;
  }catch(error){
    const cached=await cache.match(request);
    if(cached) return cached;
    if(new URL(request.url).pathname.endsWith('/manual-de-tips.html')){
      const manual=await cache.match('./manual-de-tips.html');
      if(manual) return manual;
    }
    if(request.mode==='navigate'){
      const fallback=await cache.match('./index.html');
      if(fallback) return fallback;
    }
    throw error;
  }
}

async function cacheFirst(request){
  const cache=await caches.open(CACHE);
  const cached=await cache.match(request);
  if(cached) return cached;
  const response=await fetch(request);
  if(response && response.ok) await cache.put(request,response.clone());
  return response;
}

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET') return;
  const url=new URL(request.url);
  if(url.origin!==location.origin || /\/recursos-manual\//.test(url.pathname)) return;

  const freshType =
    request.mode==='navigate' ||
    request.destination==='document' ||
    request.destination==='script' ||
    request.destination==='style' ||
    url.pathname.endsWith('/data/habilidades.json') ||
    /\.(?:html|js|css)$/.test(url.pathname);

  event.respondWith(freshType ? networkFirst(request) : cacheFirst(request));
});

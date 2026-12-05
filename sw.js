// Primero intenta la red (para recibir siempre la última versión) y, si no hay internet, usa la copia guardada.
const C='cafe-v7';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-180.png',...['antes','power','cuantos','cesta','soporte','rueda','rueda-lungo','numeros','moler','prensar','cabezal','sacar','sacar-vaso','jarra-latte','jarra-min','base','milktype','froth','limpiar','vaciar','temp','size'].map(n=>'img/'+n+'.jpg')])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});

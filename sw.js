// guarda o jogo no aparelho para funcionar sem internet
const CAIXA='wsl-11283028';
const ARQUIVOS=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "icone-192.png",
 "icone-512.png",
 "icone-maskable.png",
 "icone-apple.png",
 "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
 "https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,500;0,700;0,800;1,800&display=swap"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CAIXA).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('wsl-')&&n!==CAIXA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copia=r.clone();caches.open(CAIXA).then(c=>c.put(e.request,copia));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:false})));
});

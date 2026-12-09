/* Sniperland Ting — Arbitre : mise en cache pour un fonctionnement sans réseau.
   Stratégie : réponse immédiate depuis le cache, mise à jour en arrière-plan quand le réseau est là.
   Pour forcer la mise à jour de tous les téléphones, changez le numéro de CACHE. */
const CACHE = 'ting-arbitre-v2';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=> c.addAll(ASSETS)).then(()=> self.skipWaiting()));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(keys=> Promise.all(keys.filter(k=> k !== CACHE).map(k=> caches.delete(k)))).then(()=> self.clients.claim()));
});
self.addEventListener('fetch', e=>{
  const req = e.request;
  if(req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache=>{
    const key = req.mode === 'navigate' ? './index.html' : req;
    const cached = await cache.match(key, { ignoreSearch: true });
    const network = fetch(req).then(res=>{
      if(res && res.ok) cache.put(key, res.clone());
      return res;
    }).catch(()=> null);
    if(cached){ e.waitUntil(network); return cached; }
    return (await network) || new Response('Hors ligne', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }));
});

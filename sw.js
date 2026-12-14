// Public static assets only. Cache names are scoped to this deployment path.
const SCOPE=self.registration.scope, PREFIX='arcana-flow:'+SCOPE+':', CACHE=PREFIX+'v3.8-final';
const APP=new URL('index.html',SCOPE).href, ROOT=new URL(SCOPE);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.add(new Request(APP,{cache:'reload'}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
function ai(u){return (['cdn.jsdelivr.net','unpkg.com'].includes(u.hostname)&&/tensorflow|pose-detection/.test(u.pathname))||(['tfhub.dev','storage.googleapis.com','www.kaggle.com','kaggle.com','tfhub-models.storage.googleapis.com','www.kaggleusercontent.com'].includes(u.hostname)&&/movenet|tfhub|tensorflow|tfjs|model\.json|group\d+-shard/i.test(u.pathname));}
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET')return;
 if(req.mode==='navigate'&&u.origin===ROOT.origin&&(u.pathname===ROOT.pathname||u.pathname===new URL(APP).pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(req);if(res.ok)try{await c.put(APP,res.clone())}catch{}return res}catch{return await c.match(APP)||new Response('Offline. Connect to the internet to load ARCANA.',{status:503})}})());return}
 if(!ai(u))return;e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(req);if(cached)return cached;const res=await fetch(req);if(res.ok||res.type==='opaque')try{await c.put(req,res.clone())}catch{}return res})());
});

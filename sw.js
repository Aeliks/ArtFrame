const CACHE='artframe-shell-v0.50';
const ROOT=new URL('./',self.registration.scope);
const SHELL=new URL('index.html',ROOT).href;
const ASSETS=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))} )()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('artframe-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(SHELL)||fetch(req)})());return}
 if(ASSETS.includes(url.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(url.href)||fetch(req)})());
});
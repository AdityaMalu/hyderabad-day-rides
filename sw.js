// Change V whenever any app file changes, so phones pick up the new copy.
const V='rides-2',TILES='rides-tiles',SHELL=['./','index.html','app.css','app.js','data.js','manifest.webmanifest','icon-180.png','icon-192.png','vendor/maplibre-gl.js','vendor/maplibre-gl.css'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})));
 const t=await(await c.match('data.js')).text(),P=JSON.parse(t.slice(t.indexOf('=')+1).replace(/;\s*$/,'')).photos;
 await Promise.allSettled(Object.values(P).map(p=>c.add(p.f)));self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k!==TILES&&k.startsWith('rides-'))await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
 else if(u.host==='tiles.openfreemap.org')e.respondWith((async()=>{const c=await caches.open(TILES);
  const fresh=/\/(styles\/[^/]+|planet)$/.test(u.pathname),old=await c.match(u.href);if(old&&!fresh)return old;
  try{const r=await fetch(u.href);if(r.ok)e.waitUntil(c.put(u.href,r.clone()).catch(()=>{}));return r}catch(x){if(old)return old;throw x}})())});

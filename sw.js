// Change this number every time you update index.html so phones fetch the new version.
const CACHE='paeds-v272';
const CORE=["./", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./maskable-512.png", "./monochrome-512.png", "./apple-touch-icon.png", "./favicon-32.png", "./favicon-48.png"];
const FIGS=["./fig/dil.webp", "./fig/asthma-adult-algo.webp", "./fig/asthma-child-algo.webp", "./fig/ecb.webp", "./fig/exch.webp", "./fig/exproto.webp", "./fig/hbb.webp", "./fig/jthr.webp", "./fig/phot.webp", "./fig/resus.webp", "./fig/tsb2.webp", "./fig/tsb3.webp", "./fig/asthma-aap.webp", "./fig/asthma-act.webp", "./fig/asthma-cact.webp", "./fig/asthma-sev.webp", "./fig/pain-which.webp", "./fig/pain-rflacc.webp", "./fig/pain-painad.webp", "./fig/pain-flacc.webp", "./fig/pain-cries.webp", "./fig/pain-faces-c.webp", "./fig/pain-faces.webp", "./fig/pain-nonverbal.webp", "./fig/asthma-cact-c.webp", "./fig/asthma-aap-c.webp", "./fig/sti-ano.webp", "./fig/sti-gud.webp", "./fig/sti-ur.webp", "./fig/sti-vag.webp", "./fig/art-d0.webp", "./fig/art-d4.webp", "./fig/art-dpd.webp", "./fig/art-inf1.webp", "./fig/art-inf2.webp", "./fig/hepc.webp"];
const FILES=CORE.concat(FIGS);
// Hosts such as Cloudflare redirect /index.html to /. A redirected response must never be stored or served for a page load, so it is rebuilt first.
const clean=r=>r.redirected?r.blob().then(b=>new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers})):Promise.resolve(r);
const put=(c,u)=>fetch(u,{cache:'reload'}).then(r=>{if(!r.ok)throw new Error(u+' '+r.status);return clean(r)}).then(r=>c.put(u,r));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>put(c,u))).then(()=>Promise.allSettled(FIGS.map(u=>put(c,u))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x!=='paeds-notes').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(new URL(e.request.url).origin!==self.location.origin)return;
 if(new URL(e.request.url).pathname.indexOf('/notes/')>=0&&e.request.url.indexOf('.html')>0){e.respondWith(caches.open('paeds-notes').then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request,{cache:'reload'}).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>0));return hit}return net})));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit0=>{const hit=hit0||(e.request.mode==='navigate'?caches.match('./'):null);return Promise.resolve(hit).then(hit=>{
  const net=fetch(e.request).then(r=>{if(r&&r.ok&&!r.redirected){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
  return hit||net})}))});

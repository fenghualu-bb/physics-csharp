// 有网时用最新版，断网或太慢时用上次存下的版本
const KEY='exam-drill';const DOC=new URL('./',self.registration.scope).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(KEY).then(c=>c.add(new Request(DOC,{cache:'reload'}))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith((async()=>{const c=await caches.open(KEY),old=await c.match(DOC);
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(DOC,r.clone());return r;});
    if(!old)return net;
    return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))]);})());
});

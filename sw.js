const shell='winter-mail-7c4e-shell-1',base=self.registration.scope;
async function update(){
 const r=await fetch(base+'index.html',{cache:'no-store'});
 if(!r.ok||!(await r.clone().text()).includes('winter-mail-7c4e-data'))throw Error('not ready');
 await (await caches.open(shell)).put(base,r.clone());return r;
}
self.addEventListener('install',e=>e.waitUntil(update().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.mode!=='navigate'||![base,base+'index.html'].includes(u.origin+u.pathname))return;
 e.respondWith((async()=>{
  const saved=await (await caches.open(shell)).match(base);
  if(saved&&!u.searchParams.has('refresh'))return saved;
  try{return await update()}catch(err){return saved||Response.error()}
 })());
});

const page=new URL('FunEnglish.html',self.location.href)
const bucket='funenglish-kids-v1.2.2:'+page.pathname
self.addEventListener('install',e=>{
 e.waitUntil((async()=>{
  try{
   const cache=await caches.open(bucket)
   const res=await fetch(page.href,{cache:'no-cache'})
   if(res.ok&&(await res.clone().text()).includes('funenglishassets/gambar-v1.2.2.js')){
    await cache.put(page.href,res)
   }
  }catch{}
  await self.skipWaiting()
 })())
})
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  try{
   const keys=await caches.keys()
   await Promise.all(keys.filter(k=>k.startsWith('funenglish-kids-')&&k!==bucket).map(k=>caches.delete(k)))
  }catch{}
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url)
 if(request.mode!=='navigate'||request.method!=='GET'||url.origin!==page.origin||url.pathname!==page.pathname)return
 event.respondWith((async()=>{
  const cache=await caches.open(bucket)
  const cached=await cache.match(page.href)
  try{
   const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),4000)
   const response=await fetch(request,{cache:'no-cache',signal:ctrl.signal})
   clearTimeout(timeout)
   if(!response.ok)return cached||response
   if((await response.clone().text()).includes('funenglishassets/gambar-v1.2.2.js')){
    await cache.put(page.href,response.clone()).catch(()=>{})
   }
   return response
  }catch{
   return cached||Response.error()
  }
 })())
})

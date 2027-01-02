const page=new URL('FunEnglish.html',self.location.href)
const bucket='funenglish-kids-v1.2.1:'+page.pathname
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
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
   if((await response.clone().text()).includes('funenglishassets/gambar-v1.2.1.js'))await cache.put(page.href,response.clone()).catch(()=>{})
   return response
  }catch{return cached||Response.error()}
 })())
})

const cacheName='flowsight-app-v1';
self.addEventListener('install',event=>event.waitUntil(
 caches.open(cacheName).then(cache=>cache.addAll(['./','./index.html','./manifest.webmanifest','./192.png','./512.png']))
));
self.addEventListener('fetch',event=>{
 if(event.request.method==='GET' && event.request.url.startsWith(self.registration.scope)){
 event.respondWith(caches.open(cacheName).then(async cache=>{
 try{return await fetch(event.request)}
 catch(error){return await cache.match(event.request,{ignoreSearch:true}) || Response.error()}
 }));
 }
});

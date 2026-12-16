var CACHE="casa-v2";
var ARQUIVOS=["./","index.html","agenda.js","notif.js","manifest.webmanifest"];
self.addEventListener("install",function(e){
 self.skipWaiting();
 e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ARQUIVOS).catch(function(){})}));
});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(nomes){
  return Promise.all(nomes.filter(function(n){return n!==CACHE}).map(function(n){return caches.delete(n)}));
 }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 var url=new URL(e.request.url);
 var nosso=url.origin===self.location.origin;
 var firebase=url.hostname==="www.gstatic.com";
 if(!nosso&&!firebase)return;
 e.respondWith(caches.open(CACHE).then(function(c){
  return c.match(e.request,{ignoreSearch:true}).then(function(guardado){
   var rede=fetch(e.request).then(function(resp){
    if(resp&&resp.ok)c.put(e.request,resp.clone());
    return resp;
   }).catch(function(){return guardado});
   return guardado||rede;
  });
 }));
});

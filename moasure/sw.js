// Service worker de la Guía técnica Moasure · GETEC. Ámbito: /moasure/.
// Red primero y caché como respaldo sin conexión. Solo borra sus propias cachés (prefijo "moasure-").
var V="moasure-v2";
var B=new URL("./",self.location).pathname;
var F=["","index.html","manifest.webmanifest","logo.png","g.png","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon-32.png"].map(function(f){return B+f;});
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F);}));self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("moasure-")===0&&x!==V;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  var u=new URL(r.url);if(u.origin!==location.origin||u.pathname.indexOf(B)!==0)return;
  e.respondWith(fetch(r,{cache:"no-store"}).then(function(n){if(n.ok){var c=n.clone();caches.open(V).then(function(ca){ca.put(r,c);});}return n;}).catch(function(){return caches.match(r).then(function(x){return x||caches.match(B+"index.html");});}));
});

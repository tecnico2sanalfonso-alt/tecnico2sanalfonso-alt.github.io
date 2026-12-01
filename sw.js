// Service worker de la página de entrada. Sólo gestiona sus propios archivos:
// las apps de solicitudes y cuaderno de campo conservan su propio funcionamiento.
// Al actualizar index.html, cambie V="portal-v1" por "portal-v2".
var V="portal-v10";
var ROOT=new URL("./",self.location).pathname;
var PROPIOS=["","index.html","manifest.webmanifest","logo-san-alfonso.png","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon-32.png","coop-sanalfonso.png","coop-cofru.png","coop-agroal.png"].map(function(f){return ROOT+f;});
self.addEventListener("install",function(e){ e.waitUntil(caches.open(V).then(function(c){ return c.addAll(PROPIOS); })); self.skipWaiting(); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){return x.indexOf("portal-")===0&&x!==V;}).map(function(x){return caches.delete(x);})); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch",function(e){
  var r=e.request; if(r.method!=="GET") return;
  var u=new URL(r.url); if(u.origin!==location.origin||PROPIOS.indexOf(u.pathname)<0) return;
  e.respondWith(fetch(r,{cache:"no-store"}).then(function(n){ if(n.ok){ var c=n.clone(); caches.open(V).then(function(ca){ ca.put(r,c); }); } return n; }).catch(function(){ return caches.match(r).then(function(x){ return x||caches.match(ROOT+"index.html"); }); }));
});

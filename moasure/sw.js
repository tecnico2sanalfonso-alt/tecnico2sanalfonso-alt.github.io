// La guía se ha trasladado a https://moasure-getec-guia.netlify.app/. Este service worker se elimina a sí mismo y borra su caché.
self.addEventListener("install",function(){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("moasure-")===0;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.registration.unregister();}));});

var C="pars-1";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.add("./")}))});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||/version\.txt$/.test(u.pathname))return;
var nav=e.request.mode==="navigate",key=nav?"./":e.request;
e.respondWith(fetch(e.request).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(key,k)})}return r}).catch(function(){return caches.match(key,{ignoreSearch:true})}))});

self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));self.addEventListener('fetch',event=>{if(event.request.mode==='navigate'&&new URL(event.request.url).origin===self.location.origin){event.respondWith(fetch(event.request,{cache:'no-cache'}));}});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.destination === 'image' && url.origin === self.location.origin &&
      url.pathname.endsWith('/images/reception-table-dressee.webp')) {
    event.respondWith(fetch(event.request, {cache:'no-cache'}));
  }
});

const CACHE='zuno-v157';
const FILES=['./index.html','./manifest.json','./manifest.json?v=148','./assets/zuno-logo.png?v=148','./icon.svg','./assets/zuno-logo.png','./assets/zuno-logo.svg','./assets/zuno-logo.svg?v=148','./enhancements.js','./zuno-past-tense.js','./zuno-a1-completion.js','./zuno-question-practice.js','./zuno-a1-core-practice.js','./zuno-ui-refinements.js','./zuno-dictionary-relations.js','./zuno-starten-wir-data.js','./zuno-expanded-vocabulary.js','./zuno-weekday-sentence.js','./zuno-recovery.js?v=3','./zuno-time-relations-practice.js','./zuno-visible-content-fallback.js?v=4','./zuno-dativ-upgrade.js?v=1'];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE)
      .then(cache=>cache.addAll(FILES))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  const isAppPage=event.request.mode==='navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/mein-deutsch/');
  if(isAppPage){
    event.respondWith(
      fetch(event.request)
        .then(response=>{
          if(response && response.ok){
            const copy=response.clone();
            caches.open(CACHE).then(cache=>cache.put(event.request,copy));
          }
          return response;
        })
        .catch(()=>caches.match(event.request).then(hit=>hit||caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(hit=>hit||fetch(event.request).then(response=>{
      const copy=response.clone();
      caches.open(CACHE).then(cache=>cache.put(event.request,copy));
      return response;
    }))
  );
});

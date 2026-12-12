// Le Photobooth : mise en cache pour l'ouvrir même sans réseau (salons, mariages…)
// Après une modification du site, changer le numéro de version ci-dessous.
const VERSION='photobooth-v7';
const FILES=[
"./",
"index.html",
"manifest.webmanifest",
"slides/slide-01-1280.webp",
"slides/slide-01.webp",
"slides/slide-02-1280.webp",
"slides/slide-02.webp",
"slides/slide-03-1280.webp",
"slides/slide-03.webp",
"slides/slide-04-1280.webp",
"slides/slide-04.webp",
"slides/slide-05-1280.webp",
"slides/slide-05.webp",
"slides/slide-06-1280.webp",
"slides/slide-06.webp",
"slides/slide-07-1280.webp",
"slides/slide-07.webp",
"slides/slide-08-1280.webp",
"slides/slide-08.webp",
"audio/flash_magnesium.mp3",
"audio/projecteur_ambiance.mp3",
"audio/rideau.mp3",
"audio/silence.mp3",
"img/lambrequin.webp",
"img/logo-lanime.webp",
"img/rideau-droit.webp",
"img/rideau-gauche.webp",
"img/sieges.webp",
"img/velours-fond.webp",
"fonts/eczar-800.woff2",
"fonts/oswald-500.woff2",
"fonts/oswald-600.woff2",
"icons/apple-touch-icon.png",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/icon-maskable-512.png"
];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const url=new URL(e.request.url); if(url.origin!==location.origin) return;
  if(e.request.mode==='navigate'){ // la page : réseau d'abord (pour les mises à jour), sinon la copie
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{ const c=r.clone(); caches.open(VERSION).then(x=>x.put('index.html',c)); return r; }).catch(()=>caches.match('index.html')));
    return; }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request)));
});

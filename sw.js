// Il gioco resta sul telefono e funziona anche senza rete. La versione cambia a ogni pubblicazione.
const V='coccode-215a1cf9f3';
const FILE=["./", "a.jpg", "ad.jpg", "ambiente.json", "b.jpg", "bd.jpg", "c.jpg", "foglie-a.jpg", "foglie.jpg", "h.jpg", "hd.jpg", "k.jpg", "kd.jpg", "legno-d.jpg", "legno.jpg", "modelli.json", "morto-d.jpg", "morto.jpg", "p.jpg", "pd.jpg", "pino-d.jpg", "pino.jpg", "r.jpg", "rd.jpg", "s.jpg", "sasso-d.jpg", "sasso.jpg", "sd.jpg", "t.jpg", "td.jpg", "ter-bosco.jpg", "ter-cenere.jpg", "ter-erba.jpg", "ter-fango.jpg", "ter-ghiaccio.jpg", "ter-lava.jpg", "ter-neve.jpg", "ter-terra.jpg", "three.min.js", "icona-192.png", "manifest.webmanifest", "suoni/botta.mp3", "suoni/cocco.mp3", "suoni/fumo.mp3", "suoni/m_cenere.mp3", "suoni/m_giungla.mp3", "suoni/m_neve.mp3", "suoni/m_palude.mp3", "suoni/m_prato.mp3", "suoni/m_vulcano.mp3", "suoni/meteora.mp3", "suoni/panico.mp3", "suoni/passo.mp3", "suoni/pio.mp3", "suoni/ptero.mp3", "suoni/raptor.mp3", "suoni/rex.mp3", "suoni/splash.mp3", "suoni/trike.mp3"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(FILE.map(f=>c.add(new Request(f,{cache:'reload'})))))));
self.addEventListener('message',e=>{if(e.data==='subito')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('coccode-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(q.mode==='navigate'){e.respondWith(caches.open(V).then(c=>c.match('./')).then(r=>r||fetch(q)));return}
  const mio=u.origin===location.origin,caratteri=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';if(!mio&&!caratteri)return;
  e.respondWith(caches.open(V).then(async c=>{const r=await c.match(q.url);if(r)return r;const n=await fetch(q);if(n.ok||caratteri&&n.type==='opaque')c.put(q.url,n.clone());return n}))});

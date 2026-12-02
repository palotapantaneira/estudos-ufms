// R8: cache de release verificado; sem ativação forçada.
const PREFIX='ufms-pwa-scoped:'+self.registration.scope+':';
const CACHE=PREFIX+'20261202-r81-logica-contextual';
const HASHES={
  "index.html": "6b1ea611cc0498dc1fbcf798a426df3f00aa9c2fe6cd021b7dcb9436644b803f",
  "styles.css": "cb47696db5167906d7365e0d85433e4b5a14e3af440d8bad816c7c8b327021f0",
  "app.js": "ca088959c2fd9f464f9ca53b8786828d61c0d2a3a6d928aaab0934c446ba7267",
  "schedule.js": "541abf2e4b211f2f178411e32f6d4a87153eaaa4f743be994242653de9abfbbf",
  "lessons.js": "a80ecb48b4ed34d2e83f956587f98baa28aec25d48db2679e06728a692e86c77",
  "lessons_extra.js": "cf296cf840b0d2da61325d744a67ff2f50fa08245207d8cb33358d3592eca1fe",
  "game_questions.js": "5b93eb20ad257d6b4078d1fe7c7c94e5005bfb05db09ec4c86883367e3ead462",
  "r5_content.js": "7a02e5620644d693afcd2414c035b57a0fe5cc93972a005725c2263cf84c884d",
  "qr_local.js": "68d7e66432996fb2e34cf05b193f05744b1f30c14ce0f3b2d7c5596537b5a446",
  "r6_game.js": "cb1b6187a76af26756bb87a1dab5d3907bca4407ab9e56e4dc1cd191ed130660",
  "r7_week1.js": "4a441392d8430c9576d26e7b4a0a84b0febf16ec53344cd1835c05f7fae110e0",
  "r7_week2.js": "4a20b69517f2448e7ca0ad3b091a600bc5846e9881749f1851b98e187b4a0841",
  "r7_week3.js": "d78212c7f784bf252a6c6d8a5045f20014a0e4a60f9bdfb4a09f203aff6352db",
  "r7_week4.js": "e685afdece9b522b3f85661de19f5c4e4742581dd2d5bbeb10e1e3d36774afa2",
  "r7_week5.js": "a9417ca8a355e0d0201a202bd71270ac423168f186da717622fde8fefa17b4df",
  "r7_week6.js": "1b9f611726f17c46a431cec00cc25e411641caf3fa2f6e34b5cb7c79a38fa40a",
  "r7_week7.js": "56d011458331443fa81e04deea3a7e93cc5596ff4b143b851f3bfacf72aa6d7f",
  "r7_week8.js": "ad12064f909460438ce8b842151da495d6bfb5098abbca0e5113c6712625af2e",
  "r7_night.js": "c492358ab08ce2e1f706a080364de9017e1ad885d97f29e1d0f70fb3d9d03f08",
  "r7_game_study.js": "b5a9feaf9143f2ff52d3cec20dddaedfa58379c4b77adfb45df98042c4686d87",
  "r7_topics.js": "663db0023009e4a9f2157f8a3d74378d3ecac5de4f74b2ff5f7c091e3672cde6",
  "r7_audit.js": "58103a2755436140fa1fe0d802e4284e80bff991ec8b57a3664d56d85f9281bd",
  "manifest.webmanifest": "75bbadfd4a1391e054de701f462b4a7e1d25eb8d97a2e156f9ad363553c5ac29",
  "icon.svg": "d711e1af06421624488e6049ed9e25b5e86544b7f6f42d6cf9b9e7db1dccb5e6",
  "icon-192.png": "ad69abb39c80de39de003a45045220298ca4169b0829c128b41b857e47805bd4",
  "icon-512.png": "d200e9d41881e94f75f4548b74fe9592117d0b1e6d0151f831c74281e0bb847c",
  "r81_logic.js": "449a804e66947d26a38bebbaf2be3a6f7db09dcaf4502804ca822fb262808308"
};
const root=self.registration.scope;
const url=f=>new URL(f,root).href;
const URLS=new Set([root,...Object.keys(HASHES).map(url)]);
async function installRelease(){
 const c=await caches.open(CACHE);
 try{
  for(const [f,expected] of Object.entries(HASHES)){
   const r=await fetch(new Request(url(f),{cache:'reload'}));
   if(!r.ok||r.redirected||r.type==='opaque')throw Error('Recurso indisponível: '+f);
   const digest=await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer());
   const actual=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
   if(actual!==expected)throw Error('Recurso fora da release: '+f);
   await c.put(url(f),r);
  }
  const index=await c.match(url('index.html'));
  if(!index)throw Error('Index ausente');
  await c.put(root,index);
 }catch(e){await caches.delete(CACHE);throw e;}
}
self.addEventListener('install',e=>e.waitUntil(installRelease()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;u.search='';u.hash='';if(!URLS.has(u.href))return;e.respondWith((async()=>{const c=await caches.open(CACHE);const saved=await c.match(u.href);if(saved)return saved;return Response.error()})())});

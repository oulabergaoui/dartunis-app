/*
 * Service worker du site installé. outils/web.py remplit les quatre valeurs.
 * Pages : le réseau d'abord. Fichiers de la version : gardés sur le téléphone.
 * Le serveur (compte, commandes, prix, photos) est à une autre adresse : rien de ce qu'il répond ne passe ici, ni n'est gardé.
 */
const VERSION = '63e5cdb25245', APP = '/', FILES = ["/_expo/static/js/web/[id]-1630480446869e3ec6c3900de45ab37f.js", "/_expo/static/js/web/[id]-25fbbf97641e69a3bc2f8bfb150ed6b9.js", "/_expo/static/js/web/[id]-3421fb51c2b566a35bea2276cce33dab.js", "/_expo/static/js/web/[id]-4b3b062697c74a27ca02f56d22b0fb5f.js", "/_expo/static/js/web/__common-970de3ed48a5ac7f84aaea2c8b29247d.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-0d02011b8694321a99a1aa1ee00ca1e1.js", "/_expo/static/js/web/_layout-61c320751da776977184cb81b01d974f.js", "/_expo/static/js/web/avis-81a97e73bb1e7aecaa6f4e594bad71fb.js", "/_expo/static/js/web/boutique-fdb9211fad082a65886a47f40d1d48da.js", "/_expo/static/js/web/calendrier-0913a527a4ec1c54eea3483ef6abe713.js", "/_expo/static/js/web/categories-4ff070d606035c423be9b0eb9663b178.js", "/_expo/static/js/web/clients-03758f21b7cee6a68e5b69627565c530.js", "/_expo/static/js/web/commandes-46a5f44b38c1052c1d7c10c711dd54a2.js", "/_expo/static/js/web/connexion-40288de0011dede4ac21914a75dff3e6.js", "/_expo/static/js/web/entry-e1788e6eb504dc25b7321b804a0fbd93.js", "/_expo/static/js/web/equipe-b13319600ff1b714e0216efe323e83cb.js", "/_expo/static/js/web/gestion-be541cd9a6c1c663fe959b9c327ff85f.js", "/_expo/static/js/web/index-0f8ff774fd306786a6bdd8b2d49499a8.js", "/_expo/static/js/web/messages-ae51fd6cb096aa024215e466eb276e0c.js", "/_expo/static/js/web/nouveautes-ca50b1ff382595ec7155c27ee93280a0.js", "/_expo/static/js/web/nouvelle-c9e80ac67511c4d78eb04d0cd8eb8937.js", "/_expo/static/js/web/produits-1ecd0c49d689ce3acd80685dc3f129c7.js", "/_expo/static/js/web/promos-740ff84df5fc6553ceeabf96daccc9e9.js", "/assets/__node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/__node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/__node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/__node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/__node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/__node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/__node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/assets/_shared/assets/logo.ab27614d5d7503610b321d952f2c76b2.webp", "/assets/_shared/assets/mima-buste.e15f06efdb287a2cc87209b676491d70.webp", "/assets/_shared/assets/mima.6f959e6fc70e194954d750c84ffdca98.webp", "/assets/assets/fonts/Marcellus-Regular.b1b40a19633ecd6b31e69335bded82b0.ttf", "/assets/assets/fonts/Rakkas-Regular.f353084c80872df1b7570e5fe6550324.ttf", "/assets/assets/fonts/ReadexPro-Medium.2f9ab7e2efe0639776843c2c02087cc1.ttf", "/assets/assets/fonts/ReadexPro-Regular.0dc4478d2b22d51716dcf7848b75d670.ttf", "/assets/assets/fonts/ReadexPro-SemiBold.8c07460a20584eaa7867add8f2754391.ttf", "/manifest.json", "/icone-192.png", "/icone-barre.png"], URGENT = true;
const CACHE = 'dartunis-' + VERSION, OFFLINE = '/hors-ligne.html';
/** Un réseau très lent ne laisse pas la page blanche. */
const PATIENCE = 5000;

addEventListener('install', (e) => {
  // 'reload' : la page d'accueil vient du site, pas d'une vieille copie du navigateur.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([APP, OFFLINE, ...FILES].map((url) => new Request(url, { cache: 'reload' })))));
});
addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('dartunis-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim()));
});
addEventListener('message', (e) => {
  if (e.data === 'version') e.ports[0]?.postMessage(VERSION);
  if (e.data === 'installer') skipWaiting();
});

addEventListener('fetch', (e) => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  if (request.mode === 'navigate') e.respondWith(page(request, url));
  else if (FILES.includes(decodeURI(url.pathname))) e.respondWith(kept(request, decodeURI(url.pathname)));
});

const inApp = (path) => path === APP || (path + '/') === APP || (path.startsWith(APP) && !path.slice(APP.length).includes('.'));

/** Toutes les adresses de l'application sont la même page. */
async function page(request, url) {
  const app = inApp(url.pathname);
  try {
    const answer = await fetch(app ? APP : request, { cache: 'no-cache', ...(app && { signal: AbortSignal.timeout(PATIENCE) }) });
    if (answer.ok || !app) return answer;
  } catch { /* hors ligne, ou trop lent */ }
  const cache = await caches.open(CACHE);
  return (app && await cache.match(APP)) || (await cache.match(OFFLINE)) || Response.error();
}
async function kept(request, path) {
  const cache = await caches.open(CACHE);
  return (await cache.match(path)) ?? fetch(request);
}

/* Notifications. Le serveur envoie { title, body, orderId, page ou path }, voir backend/src/core/webpush.ts. */
addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch { /* message illisible : on prévient quand même */ }
  e.waitUntil((async () => {
    const open = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of open) c.postMessage({ kind: 'arrivee' });
    // Une notification est obligatoire à chaque message : sinon l'iPhone retire l'autorisation.
    await registration.showNotification(m.title ?? 'Dartunis', {
      body: m.body ?? '', dir: 'auto', icon: '/icone-192.png', badge: '/icone-barre.png', data: { orderId: m.orderId, page: m.page, path: m.path },
      ...(m.orderId && { tag: m.orderId, renotify: true }), // même commande, même place
      ...(m.page && { tag: 'page-' + m.page, renotify: true }),
      ...(m.path && { tag: 'nouveautes', renotify: true }),
      ...(URGENT && { requireInteraction: true, vibrate: [400, 200, 400, 200, 400] }),
    });
  })());
});
addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { orderId, page, path } = e.notification.data ?? {};
  const url = orderId ? APP + 'commande/' + encodeURIComponent(orderId) : page === 'messages' ? APP + 'gestion/messages' : /^[a-z]+(\/[0-9a-f-]{36})?$/.test(path ?? '') ? APP + path : APP;
  e.waitUntil((async () => {
    const open = (await clients.matchAll({ type: 'window' })).find((c) => inApp(new URL(c.url).pathname));
    if (!open) return clients.openWindow(url);
    if (orderId || page || path) open.postMessage({ kind: 'ouvrir', orderId, page, path });
    return open.focus();
  })());
});

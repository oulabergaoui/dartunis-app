/*
 * Service worker du site installé. outils/web.py remplit les quatre valeurs.
 * Pages : le réseau d'abord. Fichiers de la version : gardés sur le téléphone.
 * Le serveur (compte, commandes, prix, photos) est à une autre adresse : rien de ce qu'il répond ne passe ici, ni n'est gardé.
 */
const VERSION = '5b11662aae1a', APP = '/app/', FILES = ["/app/_expo/static/css/leaflet-df687fead8c4838a4e6b8bcb2f176a0e.css", "/app/_expo/static/js/web/+not-found-13f27bba7d2d33ccdd052f05be544105.js", "/app/_expo/static/js/web/[id]-2b1429d73b05b48603a6a675803e01db.js", "/app/_expo/static/js/web/[id]-8646638e3827b773cd2698a44d093c27.js", "/app/_expo/static/js/web/[id]-8c1ba61dcfe2a16a3a7c4b557e9c2731.js", "/app/_expo/static/js/web/[id]-b3fe8c6065d98d6d6d38606bf6621142.js", "/app/_expo/static/js/web/__common-1a485d2bc5fe38e49a0e0f6d7b750403.js", "/app/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/app/_expo/static/js/web/_layout-03bb95a068e8f804617ccb31b6c4aab3.js", "/app/_expo/static/js/web/_layout-14be5546213d1c5074fe75873607616a.js", "/app/_expo/static/js/web/aide-5d8ef7ff62a72812e149a0d95fb3492a.js", "/app/_expo/static/js/web/carte-cdcc0b34ad0ab6dc8b9cd01855810e00.js", "/app/_expo/static/js/web/carte-d44a3efc24467cd52b56c8ec6cb81ce3.js", "/app/_expo/static/js/web/coffret-9358e7a38727fbebdb7def060ab673a0.js", "/app/_expo/static/js/web/compte-a3a63559164b32862763e04db9bcfdc6.js", "/app/_expo/static/js/web/conditions-0910fa34353d62e3bd1f64b228fc0a9b.js", "/app/_expo/static/js/web/confidentialite-375b214866d975fc318d2929848675a3.js", "/app/_expo/static/js/web/connexion-627bd6d0e3fecf114f538dd23f6850dd.js", "/app/_expo/static/js/web/entry-fc1c3cbaa220a14fd7a40a51defca08a.js", "/app/_expo/static/js/web/index-10cfc03f55eee1dd66ca5b3c2354e2c0.js", "/app/_expo/static/js/web/leaflet-src-50a3ff647d69486ad215b1ec479a6869.js", "/app/_expo/static/js/web/livraison-df0455cb23839ab59ec90bd6d3aa4762.js", "/app/_expo/static/js/web/notifications-a3982b584d1ba69d17e46f253a6f958b.js", "/app/_expo/static/js/web/panier-286dbb44b1cf88102640f42b2f81166a.js", "/app/_expo/static/js/web/supprimer-compte-d10819ece4a28a92d0bb2ecdd3db81a4.js", "/app/_expo/static/js/web/verification-736c075da72770db4c4b99e5a4113e98.js", "/app/assets/__node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/app/assets/__node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/app/assets/__node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/app/assets/__node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/app/assets/__node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/app/assets/__node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/app/assets/__node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/app/assets/_shared/assets/logo.ab27614d5d7503610b321d952f2c76b2.webp", "/app/assets/_shared/assets/mima-buste.e15f06efdb287a2cc87209b676491d70.webp", "/app/assets/_shared/assets/mima.6f959e6fc70e194954d750c84ffdca98.webp", "/app/assets/assets/assistante.677e1065848d2c6b029d5756770067df.jpg", "/app/assets/assets/fonts/Marcellus-Regular.b1b40a19633ecd6b31e69335bded82b0.ttf", "/app/assets/assets/fonts/Rakkas-Regular.f353084c80872df1b7570e5fe6550324.ttf", "/app/assets/assets/fonts/ReadexPro-Medium.2f9ab7e2efe0639776843c2c02087cc1.ttf", "/app/assets/assets/fonts/ReadexPro-Regular.0dc4478d2b22d51716dcf7848b75d670.ttf", "/app/assets/assets/fonts/ReadexPro-SemiBold.8c07460a20584eaa7867add8f2754391.ttf", "/app/assets/assets/main.fdf78823457458827e1cb31ee0795bd6.webp", "/app/assets/assets/poignee.932b15de361c1322d38d55a2bc913438.webp", "/manifest.json", "/icone-192.png", "/icone-barre.png"], URGENT = false;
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

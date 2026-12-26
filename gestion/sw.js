/*
 * Service worker du site installé. outils/web.py remplit les quatre valeurs.
 * Pages : le réseau d'abord. Fichiers de la version : gardés sur le téléphone.
 * Le serveur (compte, commandes, prix, photos) est à une autre adresse : rien de ce qu'il répond ne passe ici, ni n'est gardé.
 */
const VERSION = '6ae81d2e8e0b', APP = '/', FILES = ["/_expo/static/js/web/[id]-3ce18a14565086cf65f4abe54a6a062b.js", "/_expo/static/js/web/[id]-9a0a9e60e12212e16dfb0da6eaef049f.js", "/_expo/static/js/web/[id]-a1065a38ab720f0de7a24f6a48cae1fb.js", "/_expo/static/js/web/[id]-b5b971f6e64e02ceb206bd01707efc95.js", "/_expo/static/js/web/__common-bb3b94dea53529d835a4bb48e01cc52f.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-299ec4b64d15eab398c112755b99c36a.js", "/_expo/static/js/web/_layout-bfb794473968a42475d7a4544fb4c836.js", "/_expo/static/js/web/avis-27be9e97dd670e4c0b076d9ecaf84257.js", "/_expo/static/js/web/boutique-41840fbb9564fba0231eb0b1ca2b471f.js", "/_expo/static/js/web/calendrier-ccd311607b488afee363a2d22e6dcc96.js", "/_expo/static/js/web/categories-7695eeb0402d3bce86e24bc508b295eb.js", "/_expo/static/js/web/clients-7d00bd9eb2b7ed6430b90896fde9c7b5.js", "/_expo/static/js/web/commandes-5421f219c7e21bb2203ce1750108dc87.js", "/_expo/static/js/web/connexion-779b61360b125c60b4c8bdb78ec81c09.js", "/_expo/static/js/web/entry-52e8e6ecf5b14e5a8f30b2ce6e44d136.js", "/_expo/static/js/web/equipe-7db56705540fe90d3faa9e6e7089506f.js", "/_expo/static/js/web/gestion-20fd9c62536ce1bfdc84b320c77df8f4.js", "/_expo/static/js/web/index-af311bbde03de319e20641ab1e608a15.js", "/_expo/static/js/web/produits-23b3399f988d45618f99e5b97369b944.js", "/_expo/static/js/web/promos-e3d4ace87c313495ef55541545b8a378.js", "/assets/__node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/__node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/__node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/__node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/__node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/__node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/__node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/assets/assets/fonts/Marcellus-Regular.b1b40a19633ecd6b31e69335bded82b0.ttf", "/assets/assets/fonts/Rakkas-Regular.f353084c80872df1b7570e5fe6550324.ttf", "/assets/assets/fonts/ReadexPro-Medium.2f9ab7e2efe0639776843c2c02087cc1.ttf", "/assets/assets/fonts/ReadexPro-Regular.0dc4478d2b22d51716dcf7848b75d670.ttf", "/assets/assets/fonts/ReadexPro-SemiBold.8c07460a20584eaa7867add8f2754391.ttf", "/manifest.json", "/icone-192.png", "/icone-barre.png"], URGENT = true;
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

/* Notifications. Le serveur envoie { title, body, orderId }, voir backend/src/core/webpush.ts. */
addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch { /* message illisible : on prévient quand même */ }
  e.waitUntil((async () => {
    const open = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of open) c.postMessage({ kind: 'arrivee' });
    // Une notification est obligatoire à chaque message : sinon l'iPhone retire l'autorisation.
    await registration.showNotification(m.title ?? 'Dartunis', {
      body: m.body ?? '', dir: 'auto', icon: '/icone-192.png', badge: '/icone-barre.png', data: { orderId: m.orderId },
      ...(m.orderId && { tag: m.orderId, renotify: true }), // même commande, même place
      ...(URGENT && { requireInteraction: true, vibrate: [400, 200, 400, 200, 400] }),
    });
  })());
});
addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { orderId } = e.notification.data ?? {};
  const url = orderId ? APP + 'commande/' + encodeURIComponent(orderId) : APP;
  e.waitUntil((async () => {
    const open = (await clients.matchAll({ type: 'window' })).find((c) => inApp(new URL(c.url).pathname));
    if (!open) return clients.openWindow(url);
    if (orderId) open.postMessage({ kind: 'ouvrir', orderId });
    return open.focus();
  })());
});

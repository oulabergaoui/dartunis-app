/*
 * Service worker du site installé. outils/web.py remplit les quatre valeurs.
 * Pages : le réseau d'abord. Fichiers de la version : gardés sur le téléphone.
 * Le serveur (compte, commandes, prix, photos) est à une autre adresse : rien de ce qu'il répond ne passe ici, ni n'est gardé.
 */
const VERSION = '3c4e6fa9e0c8', APP = '/', FILES = ["/_expo/static/js/web/[id]-1f74b41eb51a73ebbc63fc8a63298136.js", "/_expo/static/js/web/[id]-41e166361e87fac1bea89276cd32def2.js", "/_expo/static/js/web/[id]-58eee78c7d5afa1350ff41e5de2af43d.js", "/_expo/static/js/web/[id]-78575e1356784d617d6248d262945968.js", "/_expo/static/js/web/__common-c5ce844dcdf7f80a91da2033bf170712.js", "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/_expo/static/js/web/_layout-4ee2aacf6d065241f6b79e77abb5b853.js", "/_expo/static/js/web/_layout-ad5c3fd2b76be1252f5085874dfda27e.js", "/_expo/static/js/web/avis-89feadb619beb7a6dd4b7d47e42eeb98.js", "/_expo/static/js/web/boutique-3b72dff3cc4d8e3fa5f129f487c4920f.js", "/_expo/static/js/web/calendrier-b95fa3caeec978fbb541083c27df9f67.js", "/_expo/static/js/web/categories-3a4b58933214f8c741a67ef4868ce657.js", "/_expo/static/js/web/clients-26e2bf8bf09d7c2cbe37ee3894ef3b50.js", "/_expo/static/js/web/commandes-93f44d133ae7680c9aac68f528fc384e.js", "/_expo/static/js/web/connexion-62c9c5abb83a746092d7a6bda869e2b3.js", "/_expo/static/js/web/entry-60c39e85bc87024457791516317f7108.js", "/_expo/static/js/web/equipe-d295e956b4d47b8fb90eeb333fbde4dd.js", "/_expo/static/js/web/gestion-46eb7a27576728e607542714aaaa5efd.js", "/_expo/static/js/web/index-49be38d240c0c6fab55c607143fca05d.js", "/_expo/static/js/web/messages-4b019c4885f6c64799e9882ef702ee56.js", "/_expo/static/js/web/nouveautes-cc4974d3f57b5bf6847205a36794e70c.js", "/_expo/static/js/web/produits-949530a55881cfefa590f4f9c2508c30.js", "/_expo/static/js/web/promos-300cc4a316a5516a798478be76c8a581.js", "/assets/__node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/assets/__node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/assets/__node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/assets/__node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/assets/__node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/assets/__node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/assets/__node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/assets/__node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/assets/_shared/assets/mima-buste.e15f06efdb287a2cc87209b676491d70.webp", "/assets/_shared/assets/mima.6f959e6fc70e194954d750c84ffdca98.webp", "/assets/assets/fonts/Marcellus-Regular.b1b40a19633ecd6b31e69335bded82b0.ttf", "/assets/assets/fonts/Rakkas-Regular.f353084c80872df1b7570e5fe6550324.ttf", "/assets/assets/fonts/ReadexPro-Medium.2f9ab7e2efe0639776843c2c02087cc1.ttf", "/assets/assets/fonts/ReadexPro-Regular.0dc4478d2b22d51716dcf7848b75d670.ttf", "/assets/assets/fonts/ReadexPro-SemiBold.8c07460a20584eaa7867add8f2754391.ttf", "/manifest.json", "/icone-192.png", "/icone-barre.png"], URGENT = true;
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

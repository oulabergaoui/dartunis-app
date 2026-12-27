/*
 * Service worker du site installé. outils/web.py remplit les quatre valeurs.
 * Pages : le réseau d'abord. Fichiers de la version : gardés sur le téléphone.
 * Le serveur (compte, commandes, prix, photos) est à une autre adresse : rien de ce qu'il répond ne passe ici, ni n'est gardé.
 */
const VERSION = 'b9e6617c4fda', APP = '/app/', FILES = ["/app/_expo/static/js/web/+not-found-75a610b7576332a40d6303a1f5e6cd47.js", "/app/_expo/static/js/web/[id]-70eea29ea1f8ed1bb3a9ac3065969a8e.js", "/app/_expo/static/js/web/[id]-9375f91ac8b4114dec5ace1b1f650d78.js", "/app/_expo/static/js/web/__common-d50c48e91496d8e1f5637432f9d7a7ef.js", "/app/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js", "/app/_expo/static/js/web/_layout-002ac82ad5f843c5044352fd1a22df5f.js", "/app/_expo/static/js/web/_layout-3f6200fd8a1bf01f73d0d317fa0fa1ff.js", "/app/_expo/static/js/web/aide-e27cf228bce95c904df89200d6ca16ea.js", "/app/_expo/static/js/web/carte-ba5be3fdd32786a1962614de0162920f.js", "/app/_expo/static/js/web/coffret-b0b5bb2d7b2dc482bc1f29502031d8f7.js", "/app/_expo/static/js/web/compte-56c3bccca4eb42dd8b17d38b6d564118.js", "/app/_expo/static/js/web/conditions-4875cdcf9f46669434b4475ee2a8aa61.js", "/app/_expo/static/js/web/confidentialite-816b5b2bb56b68dea2b76e7ff2ad09a3.js", "/app/_expo/static/js/web/connexion-d43c461310802c1a786dfd58c9e1512e.js", "/app/_expo/static/js/web/entry-136ee464ab1058946c4950245e1d5b1b.js", "/app/_expo/static/js/web/index-f57ccc99c5e03b94d9cc41237f82c2b1.js", "/app/_expo/static/js/web/livraison-13d3aef9f7c2d2b29562776e9e6c4a9f.js", "/app/_expo/static/js/web/panier-3c6835ba0db3a5c274899f65121ac028.js", "/app/_expo/static/js/web/supprimer-compte-1371fb4f7631a01b87efc3d8f84b53bf.js", "/app/_expo/static/js/web/verification-bf36e5f88be0f9f2107e8c3ef0283020.js", "/app/assets/__node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png", "/app/assets/__node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png", "/app/assets/__node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png", "/app/assets/__node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png", "/app/assets/__node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png", "/app/assets/__node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png", "/app/assets/__node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png", "/app/assets/__node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png", "/app/assets/assets/assistante.677e1065848d2c6b029d5756770067df.jpg", "/app/assets/assets/fonts/Marcellus-Regular.b1b40a19633ecd6b31e69335bded82b0.ttf", "/app/assets/assets/fonts/Rakkas-Regular.f353084c80872df1b7570e5fe6550324.ttf", "/app/assets/assets/fonts/ReadexPro-Medium.2f9ab7e2efe0639776843c2c02087cc1.ttf", "/app/assets/assets/fonts/ReadexPro-Regular.0dc4478d2b22d51716dcf7848b75d670.ttf", "/app/assets/assets/fonts/ReadexPro-SemiBold.8c07460a20584eaa7867add8f2754391.ttf", "/manifest.json", "/icone-192.png", "/icone-barre.png"], URGENT = false;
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

/* Notifications. Le serveur envoie { title, body, orderId ou page }, voir backend/src/core/webpush.ts. */
addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch { /* message illisible : on prévient quand même */ }
  e.waitUntil((async () => {
    const open = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of open) c.postMessage({ kind: 'arrivee' });
    // Une notification est obligatoire à chaque message : sinon l'iPhone retire l'autorisation.
    await registration.showNotification(m.title ?? 'Dartunis', {
      body: m.body ?? '', dir: 'auto', icon: '/icone-192.png', badge: '/icone-barre.png', data: { orderId: m.orderId, page: m.page },
      ...(m.orderId && { tag: m.orderId, renotify: true }), // même commande, même place
      ...(m.page && { tag: 'page-' + m.page, renotify: true }),
      ...(URGENT && { requireInteraction: true, vibrate: [400, 200, 400, 200, 400] }),
    });
  })());
});
addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { orderId, page } = e.notification.data ?? {};
  const url = orderId ? APP + 'commande/' + encodeURIComponent(orderId) : page === 'messages' ? APP + 'gestion/messages' : APP;
  e.waitUntil((async () => {
    const open = (await clients.matchAll({ type: 'window' })).find((c) => inApp(new URL(c.url).pathname));
    if (!open) return clients.openWindow(url);
    if (orderId || page) open.postMessage({ kind: 'ouvrir', orderId, page });
    return open.focus();
  })());
});

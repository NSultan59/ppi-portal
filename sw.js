/* PPI Portal service worker
 * Strategy: NETWORK FIRST for everything on this site, so any update you
 * commit to GitHub shows up the next time a user opens the app.
 * Cache is only a fallback when the phone is offline.
 * Apps Script API calls (POST, other origin) are never touched.
 */
var CACHE = 'ppi-portal-v1';
var CORE = ['./', './index.html', './offline.html', './manifest.json',
            './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        if (req.mode === 'navigate') {
          return caches.match('./index.html').then(function (p) {
            return p || caches.match('./offline.html');
          });
        }
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    })
  );
});

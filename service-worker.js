var cacheName= 'petstore-v1';
var cacheFiles= [
    'index.html',
    'products.js',
    'petstore.webmanifest',
    'image/book.webp',
    'image/cat food.webp',
    'image/Dog Food.webp',
    'image/icon-store-512.png',
]
self.addEventListener('install', (e) => {
    console.log('[Service Worker] Installed');
    e.waitUntil(
        caches.open(cacheName).then((cache) => {
            console.log('[Service Worker] Caching all files');
            return cache.addAll(cacheFiles);
        })
    );
});

self.addEventListener('fetch', function (e)  {
    e.respondWith(
        caches.match(e.request).then(function (r) {
            return r || fetch(e.request).then(function (response) {
                return caches.open(cacheName).then(function (cache) {
                    cache.put(e.request, response.clone());
                    return response;
                }); 
            });
        })
    );
});
           
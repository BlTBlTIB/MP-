// sw.js

// 1. Define the cache name and the list of files to cache
const CACHE_NAME = 'mp-cache-v1';
const ASSETS_TO_CACHE = [
  './', // Caches the index file
  'cover1.jpg',
  'cover2.jpg',
  'cover3.jpg',
  'song1.mp3', // YOUR AUDIO FILES
  'song2.mp3',
  'song3.mp3',
  // You would also need to cache icon-512x512.png and manifest.json
];

// 2. Install Event: Cache all essential assets
self.addEventListener('install', (event) => {
  // Wait until the promise settles
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Opened cache and adding assets');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// 3. Fetch Event: Intercept network requests
self.addEventListener('fetch', (event) => {
  event.respondWith(
    // Try to find the request in the cache
    caches.match(event.request)
      .then((response) => {
        // If it's in the cache, return the cached response
        if (response) {
          return response;
        }
        // If not in cache, fetch it from the network
        return fetch(event.request);
      })
  );
});

// 4. Activate Event: Clean up old caches
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            // Delete old caches
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
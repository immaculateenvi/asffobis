// service-worker.js - Enhanced with auto-update
const CACHE_NAME = 'asf-bible-study-v4';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/bible-data.js',
    '/studies-data.js',
    '/quiz-data.js',
    '/manifest.json',
    '/asflogo.jpg',
    'https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/9.22.2/firebase-auth-compat.js',
    'https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore-compat.js'
];

// Install service worker
self.addEventListener('install', event => {
    console.log('Service Worker installing...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
            .then(() => self.skipWaiting())
    );
});

// Cache and return requests with network-first strategy for API calls
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);
    
    // For Firebase requests, try network first
    if (url.hostname.includes('googleapis') || url.hostname.includes('firebase')) {
        event.respondWith(
            fetch(event.request)
                .catch(() => caches.match(event.request))
        );
        return;
    }
    
    // For static assets, cache first
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request)
                    .then(response => {
                        // Cache new responses
                        if (response && response.status === 200) {
                            const responseToCache = response.clone();
                            caches.open(CACHE_NAME)
                                .then(cache => {
                                    cache.put(event.request, responseToCache);
                                });
                        }
                        return response;
                    });
            })
    );
});

// Update service worker
self.addEventListener('activate', event => {
    console.log('Service Worker activating...');
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// Handle push notifications (optional)
self.addEventListener('push', event => {
    const options = {
        body: event.data.text(),
        icon: '/asflogo.jpg',
        badge: '/asflogo.jpg',
        vibrate: [200, 100, 200],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        }
    };
    
    event.waitUntil(
        self.registration.showNotification('ASF FOBIS', options)
    );
});
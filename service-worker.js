// =========================================================================
// MochiIELTS Service Worker â€” offline-first app shell + CDN asset cache
// =========================================================================
const SW_VERSION = 'v1.2.2';
const CACHE_SHELL = `mochi-shell-${SW_VERSION}`;
const CACHE_RUNTIME = `mochi-runtime-${SW_VERSION}`;

// Local app shell: must all be cached for the app to boot offline
const APP_SHELL = [
    './',
    './index.html',
    './manifest.json',
    './css/style.css',
    './js/data.js',
    './js/srs.js',
    './js/game.js',
    './js/app.js',
    './js/ai-tutor.js',
    './js/reading-analyzer.js',
    './js/firebase-config.js',
    './js/cloud-sync.js',
    './js/ranking.js',
    './js/settings.js',
    './js/pwa.js',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/maskable-192.png',
    './icons/maskable-512.png',
    './icons/apple-touch-icon.png'
];

// Third-party assets (Tailwind, Lucide, confetti, Firebase SDK, fonts):
// cached at runtime as soon as the app requests them.
const RUNTIME_HOSTS = [
    'cdn.tailwindcss.com',
    'unpkg.com',
    'cdn.jsdelivr.net',
    'www.gstatic.com',
    'fonts.googleapis.com',
    'fonts.gstatic.com'
];

// Fetched during install (opaque, no-cors) so the very first offline launch
// still has Tailwind / icons / fonts available.
const CDN_WARMUP = [
    'https://cdn.tailwindcss.com',
    'https://unpkg.com/lucide@latest',
    'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Nunito:wght@600;700;800;900&display=swap'
];

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_SHELL);
        await Promise.all(APP_SHELL.map(async (url) => {
            try {
                await cache.add(new Request(url, { cache: 'reload' }));
            } catch (error) {
                console.warn('[SW] Cannot precache', url, error);
            }
        }));

        const runtime = await caches.open(CACHE_RUNTIME);
        await Promise.all(CDN_WARMUP.map(async (url) => {
            try {
                const response = await fetch(new Request(url, { mode: 'no-cors', cache: 'reload' }));
                if (response) await runtime.put(url, response);
            } catch (error) {
                console.warn('[SW] Cannot warm CDN asset', url);
            }
        }));
        // KhÃ´ng skipWaiting tá»± Ä‘á»™ng: báº£n má»›i chá» ngÆ°á»i dÃ¹ng báº¥m "Cáº­p nháº­t"
        // (trÃ¡nh reload giá»¯a phiÃªn há»c). pwa.js sáº½ postMessage('SKIP_WAITING').
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys
            .filter(key => key !== CACHE_SHELL && key !== CACHE_RUNTIME)
            .map(key => caches.delete(key)));
        await self.clients.claim();
    })());
});

function isRuntimeHost(url) {
    return RUNTIME_HOSTS.some(host => url.hostname === host || url.hostname.endsWith(`.${host}`));
}

async function fetchWithTimeout(request, timeoutMs) {
    let timer;
    const timeout = new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(new Error('network-timeout')), timeoutMs);
    });
    try {
        return await Promise.race([fetch(request), timeout]);
    } finally {
        clearTimeout(timer);
    }
}

async function networkFirst(request, cacheName, timeoutMs = 3000) {
    const cache = await caches.open(cacheName);
    try {
        const response = await fetchWithTimeout(request, timeoutMs);
        if (response && response.ok) {
            cache.put(request, response.clone()).catch(() => {});
        }
        return response;
    } catch (error) {
        const cached = await cache.match(request);
        if (cached) return cached;
        throw error;
    }
}

async function staleWhileRevalidate(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request, { ignoreSearch: false });
    const network = fetch(request)
        .then(response => {
            if (response && (response.ok || response.type === 'opaque')) {
                cache.put(request, response.clone()).catch(() => {});
            }
            return response;
        })
        .catch(() => null);
    return cached || (await network) || Response.error();
}

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);

    // Navigations: network first (short timeout) so updates land immediately
    // while offline still boots from cache in ~3s at worst
    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            try {
                const response = await fetchWithTimeout(request, 3500);
                const cache = await caches.open(CACHE_SHELL);
                cache.put('./index.html', response.clone()).catch(() => {});
                return response;
            } catch (error) {
                const cache = await caches.open(CACHE_SHELL);
                return (await cache.match(request))
                    || (await cache.match('./index.html'))
                    || (await cache.match('./'))
                    || Response.error();
            }
        })());
        return;
    }

    // Same-origin assets: network first so code updates land immediately,
    // cached copy only when offline.
    if (url.origin === self.location.origin) {
        event.respondWith(networkFirst(request, CACHE_SHELL));
        return;
    }

    if (isRuntimeHost(url)) {
        event.respondWith(staleWhileRevalidate(request, CACHE_RUNTIME));
    }
    // Everything else (Firestore / Auth APIs, analytics...) goes straight to network
});

self.addEventListener('message', (event) => {
    if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

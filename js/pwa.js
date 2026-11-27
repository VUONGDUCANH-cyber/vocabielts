// =========================================================================
// PWA BOOTSTRAP — service worker, cập nhật phiên bản, install / cache
// =========================================================================
const APP_VERSION = '7.0.2'; // bump cùng lúc với SW_VERSION trong service-worker.js
const UPDATE_CHECK_INTERVAL_MS = 30 * 60 * 1000; // tự kiểm tra mỗi 30 phút

let deferredInstallPrompt = null;
let swRegistration = null;
let lastUpdateCheckAt = 0;

function isStandalonePwa() {
    return window.matchMedia?.('(display-mode: standalone)').matches
        || navigator.standalone === true;
}

// -------------------------------------------------------------------------
// Cập nhật phiên bản
// -------------------------------------------------------------------------
function showUpdateBanner() {
    document.getElementById('update-banner')?.classList.remove('hidden');
}

function hideUpdateBanner() {
    document.getElementById('update-banner')?.classList.add('hidden');
}

function dismissUpdateBanner() {
    hideUpdateBanner();
}

async function applyAppUpdate() {
    const waiting = swRegistration?.waiting;
    if (!waiting) {
        window.location.reload();
        return;
    }
    // Bản mới đã cài xong và đang chờ -> cho phép nó tiếp quản rồi reload
    navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), { once: true });
    waiting.postMessage('SKIP_WAITING');
    setTimeout(() => window.location.reload(), 1500); // fallback nếu controllerchange không bắn
}

async function checkForAppUpdate(manual = false) {
    lastUpdateCheckAt = Date.now();

    if (!('serviceWorker' in navigator)) {
        if (manual) showToast('ℹ️ Trình duyệt này không hỗ trợ Service Worker.');
        return;
    }
    if (!/^https?:$/.test(location.protocol)) {
        if (manual) showToast('ℹ️ Cần chạy qua http(s) để kiểm tra bản mới.');
        return;
    }

    try {
        const registration = swRegistration || await navigator.serviceWorker.getRegistration();
        if (!registration) {
            if (manual) showToast('ℹ️ Chưa có Service Worker — tải lại trang để cài đặt.');
            return;
        }
        swRegistration = registration;
        await registration.update();
        await new Promise(resolve => setTimeout(resolve, 900));

        if (registration.waiting || registration.installing) {
            showUpdateBanner();
            if (manual) showToast('🚀 Đã có bản cập nhật — bấm "Cập nhật" để tải lại.');
        } else if (manual) {
            showToast('✅ Bạn đang dùng bản mới nhất.');
        }
    } catch (error) {
        console.warn('[PWA] Update check failed:', error);
        if (manual) showToast('⚠️ Không kiểm tra được bản mới, thử tải lại trang.');
    }
}

function scheduleUpdateChecks() {
    setInterval(() => { checkForAppUpdate(false); }, UPDATE_CHECK_INTERVAL_MS);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && Date.now() - lastUpdateCheckAt > 5 * 60 * 1000) {
            checkForAppUpdate(false);
        }
    });
    window.addEventListener('online', () => checkForAppUpdate(false));
}

// -------------------------------------------------------------------------
// Cài đặt / cache
// -------------------------------------------------------------------------
function updatePwaStatus() {
    const label = document.getElementById('pwa-install-label');
    const btn = document.getElementById('pwa-install-btn');
    const status = document.getElementById('pwa-status-text');
    const versionEl = document.getElementById('app-version-text');
    const standalone = isStandalonePwa();
    const secure = /^https?:$/.test(location.protocol);

    if (label) {
        label.textContent = standalone
            ? 'Đã cài đặt ✓'
            : (deferredInstallPrompt ? 'Cài app ra màn hình chính' : 'Hướng dẫn cài đặt (menu trình duyệt)');
    }
    if (btn) btn.classList.toggle('opacity-70', standalone);
    if (status) {
        status.textContent = !secure
            ? '⚠️ Service Worker cần chạy qua http(s) — mở bằng localhost hoặc domain https để cài app & dùng offline.'
            : (standalone
                ? '✅ App đang chạy ở chế độ đã cài đặt (standalone).'
                : 'Bản offline lưu app shell + font/icon; tiến trình học luôn nằm trên thiết bị.');
    }
    if (versionEl) {
        versionEl.textContent = `Phiên bản ${APP_VERSION}${standalone ? ' · đã cài đặt' : ''}`;
    }
}

// Backwards-compatible alias
function updateInstallButton() {
    updatePwaStatus();
}

async function promptInstallApp() {
    if (isStandalonePwa()) {
        showToast('✅ MochiIELTS đã được cài đặt trên thiết bị này.');
        return;
    }
    if (!deferredInstallPrompt) {
        showToast('💡 Mở menu trình duyệt → "Cài đặt ứng dụng" / "Thêm vào màn hình chính".');
        return;
    }
    deferredInstallPrompt.prompt();
    try {
        const choice = await deferredInstallPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
            showToast('🎉 Đã cài MochiIELTS ra màn hình chính!');
        }
    } catch (error) {
        console.error('PWA install prompt error:', error);
    }
    deferredInstallPrompt = null;
    updatePwaStatus();
}

async function clearAppCacheAndReload() {
    try {
        if ('caches' in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map(key => caches.delete(key)));
        }
        const registrations = (await navigator.serviceWorker?.getRegistrations?.()) || [];
        await Promise.all(registrations.map(reg => reg.unregister()));
        showToast('🧹 Đã xoá cache — đang tải lại...');
        setTimeout(() => window.location.reload(), 600);
    } catch (error) {
        console.error('Clear cache error:', error);
        showToast('⚠️ Không xoá được cache, hãy thử tải lại trang.');
    }
}

// -------------------------------------------------------------------------
// Đăng ký service worker
// -------------------------------------------------------------------------
function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) {
        // file:// cannot host a service worker — PWA features need http(s)
        console.info('[PWA] Service worker requires http(s); skipping on', location.protocol);
        return;
    }

    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js', { scope: './' })
            .then(registration => {
                swRegistration = registration;
                console.info('[PWA] Service worker registered:', registration.scope, 'v' + APP_VERSION);

                // Đã có bản mới đang chờ từ lần tải trước
                if (registration.waiting) showUpdateBanner();

                registration.addEventListener('updatefound', () => {
                    const worker = registration.installing;
                    if (!worker) return;
                    worker.addEventListener('statechange', () => {
                        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
                            // Bản mới đã tải xong: hiện banner thay vì reload giữa phiên học
                            showUpdateBanner();
                        }
                    });
                });

                scheduleUpdateChecks();
            })
            .catch(error => console.warn('[PWA] Service worker registration failed:', error));
    });
}

window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    updatePwaStatus();
});

window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    updatePwaStatus();
    showToast('🎉 MochiIELTS đã được cài đặt! Bạn có thể học cả khi không có mạng.');
});

window.addEventListener('online', () => {
    if (window.cloudPersistence?.isConnected()) {
        window.cloudPersistence.syncNow?.();
    }
});

registerServiceWorker();
window.addEventListener('DOMContentLoaded', updatePwaStatus);

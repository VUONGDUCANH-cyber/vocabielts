// =========================================================================
// SETTINGS DRAWER — learning/sound, AI assistant, JSON data, PWA
// =========================================================================
let settingsDrawerOpen = false;

function renderSettingsUI() {
    const goal = state.settings?.dailyGoal ?? 20;
    document.querySelectorAll('.daily-goal-btn').forEach(btn => {
        const active = Number(btn.dataset.goal) === goal;
        btn.className = `daily-goal-btn py-2 rounded-xl font-display font-extrabold text-xs border-2 transition-all ${
            active
                ? 'bg-mochi-yellow border-amber-500 text-gray-900 shadow-sm'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-amber-50'
        }`;
    });

    const autoTts = document.getElementById('auto-tts-toggle');
    if (autoTts) autoTts.checked = Boolean(state.settings?.autoTts);

    const rateInput = document.getElementById('speech-rate-input');
    const rateLabel = document.getElementById('speech-rate-label');
    const rate = Number(state.settings?.speechRate) || 0.95;
    if (rateInput) rateInput.value = rate;
    if (rateLabel) rateLabel.textContent = `${rate.toFixed(2)}x`;

    const soundLabel = document.getElementById('sound-state-label');
    if (soundLabel) {
        soundLabel.textContent = state.soundEnabled ? 'Đang bật' : 'Đang tắt';
        soundLabel.className = `text-xs font-extrabold ${state.soundEnabled ? 'text-emerald-700' : 'text-gray-400'}`;
    }

    const aiStatus = document.getElementById('ai-settings-status');
    if (aiStatus && typeof isAiConfigured === 'function') {
        aiStatus.textContent = isAiConfigured()
            ? `✅ AI Tutor đã sẵn sàng (${getAiConfig().model}).`
            : '⚠️ Chưa có API key — tính năng AI (chấm câu, mẹo nhớ) sẽ chưa hoạt động.';
    }

    if (typeof getAiConfig === 'function') {
        const cfg = getAiConfig();
        const keyInput = document.getElementById('ai-api-key');
        const urlInput = document.getElementById('ai-base-url');
        const modelInput = document.getElementById('ai-model');
        if (keyInput && !keyInput.value) keyInput.value = cfg.apiKey;
        if (urlInput && !urlInput.value) urlInput.value = cfg.baseUrl;
        if (modelInput && !modelInput.value) modelInput.value = cfg.model;
    }

    if (typeof updatePwaStatus === 'function') updatePwaStatus();
    if (window.lucide) lucide.createIcons();
}

function openSettingsDrawer(sectionId) {
    const drawer = document.getElementById('settings-drawer');
    const panel = document.getElementById('settings-panel');
    if (!drawer || !panel) return;

    renderSettingsUI();
    drawer.classList.remove('hidden');
    settingsDrawerOpen = true;
    requestAnimationFrame(() => panel.classList.remove('translate-x-full'));

    if (sectionId) {
        const target = document.getElementById(`settings-section-${sectionId}`);
        if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 260);
    }
}

function closeSettingsDrawer() {
    const drawer = document.getElementById('settings-drawer');
    const panel = document.getElementById('settings-panel');
    if (!drawer || !panel) return;
    panel.classList.add('translate-x-full');
    settingsDrawerOpen = false;
    setTimeout(() => {
        if (!settingsDrawerOpen) drawer.classList.add('hidden');
    }, 300);
}

// AI settings entry points (also used by the L5 AI evaluator / mnemonic button)
function openAiSettings() {
    openSettingsDrawer('ai');
}

function closeAiSettings() {
    closeSettingsDrawer();
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && settingsDrawerOpen) closeSettingsDrawer();
});

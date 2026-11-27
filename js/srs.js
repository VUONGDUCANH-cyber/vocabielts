// =========================================================================
// 2. APPLICATION STATE & SPACED REPETITION ENGINE (1H / 1D / 3D / 7D / 30D)
// =========================================================================
let state = {
    vocabulary: [],
    progress: {}, // { wordId: { level: 1..5, nextReviewAt, nextReview (alias), interval, ease, reps, lapses, hibernated, learnedAt, updatedAt } }
    streak: 1,
    lastStudyDate: null,
    soundEnabled: true,
    settings: {
        dailyGoal: 20,
        autoTts: true,
        speechRate: 0.95
    },
    daily: { date: '', ids: [] } // unique words practised today (for the daily goal)
};
window.state = state;

const DAILY_GOAL_OPTIONS = [10, 15, 20, 30];

function todayKey() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function ensureDailyBucket() {
    const key = todayKey();
    if (!state.daily || state.daily.date !== key || !Array.isArray(state.daily.ids)) {
        state.daily = { date: key, ids: [] };
    }
    return state.daily;
}

function getTodayLearnedCount() {
    return ensureDailyBucket().ids.length;
}

function markDailyLearned(wordId) {
    const bucket = ensureDailyBucket();
    if (!wordId || bucket.ids.includes(wordId)) return false;
    bucket.ids.push(wordId);
    return true;
}

function setDailyGoal(goal) {
    const value = Number(goal);
    state.settings.dailyGoal = DAILY_GOAL_OPTIONS.includes(value) ? value : 20;
    saveState();
    if (typeof renderSettingsUI === 'function') renderSettingsUI();
    if (typeof renderHeaderStats === 'function') renderHeaderStats();
    if (typeof renderDashboard === 'function') renderDashboard();
}

function setAutoTts(enabled) {
    state.settings.autoTts = Boolean(enabled);
    saveState();
    if (typeof renderSettingsUI === 'function') renderSettingsUI();
}

function setSpeechRate(rate) {
    const value = Math.min(1.2, Math.max(0.8, Number(rate) || 0.95));
    state.settings.speechRate = Math.round(value * 100) / 100;
    saveState();
    if (typeof renderSettingsUI === 'function') renderSettingsUI();
}

function autoSpeak(text, slow = false) {
    if (!state.settings.autoTts) return;
    speakText(text, slow);
}

// Nominal intervals used for labels / level description (the real schedule is SM-2)
const SRS_INTERVALS = {
    1: 1 * 60 * 60 * 1000,       // Level 1 -> sau 1 giờ
    2: 24 * 60 * 60 * 1000,      // Level 2 -> sau 1 ngày
    3: 3 * 24 * 60 * 60 * 1000,  // Level 3 -> sau 3 ngày
    4: 7 * 24 * 60 * 60 * 1000,  // Level 4 -> sau 7 ngày
    5: 30 * 24 * 60 * 60 * 1000  // Level 5 -> sau 30 ngày (Ngủ đông)
};

// -------------------------------------------------------------------------
// SM-2 SPACED REPETITION
// Each word stores its own review history so the "golden time" comes from
// real right/wrong answers (ease + interval + repetitions) instead of a
// static level table. Level 1..5 stays as the mastery indicator in the UI.
// -------------------------------------------------------------------------
const DAY_MS = 24 * 60 * 60 * 1000;
const FIRST_STEP_DAYS = 1 / 24;      // brand-new word -> review again in 1 hour
const RELEARN_MS = 10 * 60 * 1000;   // failed word -> back in 10 minutes
const MAX_INTERVAL_DAYS = 365;
const SM2_DEFAULT_EASE = 2.5;
const SM2_MIN_EASE = 1.3;
const SM2_MAX_EASE = 2.8;

function clampEase(ease) {
    return Math.min(SM2_MAX_EASE, Math.max(SM2_MIN_EASE, ease));
}

// Legacy records only had `level` -> infer a matching SM-2 starting point
function sm2SeedForLevel(level) {
    const seeds = {
        1: { interval: FIRST_STEP_DAYS, reps: 1 },
        2: { interval: 1, reps: 2 },
        3: { interval: 3, reps: 3 },
        4: { interval: 7, reps: 4 },
        5: { interval: 30, reps: 5 }
    };
    return seeds[level] || seeds[1];
}

function normalizeProgressRecord(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const rawLevel = Number(source.level);
    const level = Number.isFinite(rawLevel) ? Math.min(5, Math.max(1, Math.floor(rawLevel))) : 1;
    const seed = sm2SeedForLevel(level);

    const legacyDue = Number(source.nextReviewAt) || Number(source.nextReview) || Date.now();
    const interval = Number(source.interval);
    const ease = Number(source.ease);
    const reps = Number(source.reps);
    const lapses = Number(source.lapses);
    const lastQuality = Number(source.lastQuality);

    return {
        level,
        nextReviewAt: legacyDue,
        nextReview: legacyDue,
        interval: Number.isFinite(interval) && interval > 0 ? interval : seed.interval,
        ease: Number.isFinite(ease) ? clampEase(ease) : SM2_DEFAULT_EASE,
        reps: Number.isFinite(reps) ? Math.max(0, Math.floor(reps)) : seed.reps,
        lapses: Number.isFinite(lapses) ? Math.max(0, Math.floor(lapses)) : 0,
        lastQuality: Number.isFinite(lastQuality) ? lastQuality : null,
        hibernated: Boolean(source.hibernated),
        learnedAt: Number(source.learnedAt) || Date.now(),
        updatedAt: Number(source.updatedAt) || Number(source.learnedAt) || Date.now()
    };
}

function createProgressRecord(options = {}) {
    const level = Math.min(5, Math.max(1, Math.floor(Number(options.level) || 1)));
    const seed = sm2SeedForLevel(level);
    const now = Date.now();
    const dueAt = Number(options.nextReviewAt ?? options.nextReview);
    return normalizeProgressRecord({
        level,
        nextReviewAt: Number.isFinite(dueAt) ? dueAt : now,
        interval: options.interval ?? seed.interval,
        reps: options.reps ?? seed.reps,
        ease: options.ease,
        hibernated: Boolean(options.hibernated),
        learnedAt: options.learnedAt || now,
        updatedAt: now
    });
}

// Pure SM-2 step: returns the new scheduling fields for a quality score 0..5
function sm2Schedule(record, quality) {
    const prog = normalizeProgressRecord(record);
    const q = Math.min(5, Math.max(0, Math.floor(Number(quality) || 0)));

    let ease = prog.ease;
    let reps = prog.reps;
    let interval = prog.interval;
    let lapses = prog.lapses;

    if (q < 3) {
        // Failed recall -> relearn from scratch, show the word again soon
        reps = 0;
        interval = 0;
        lapses += 1;
    } else {
        if (reps === 0) interval = FIRST_STEP_DAYS;
        else if (reps === 1) interval = 1;
        else if (reps === 2) interval = 3;
        else interval = Math.max(1, Math.round(interval * ease));
        interval = Math.min(MAX_INTERVAL_DAYS, interval);
        reps += 1;
    }

    // Standard SM-2 ease-factor update
    ease = clampEase(ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));

    const waitMs = q < 3 ? RELEARN_MS : Math.round(interval * DAY_MS);
    const nextReviewAt = Date.now() + waitMs;

    return {
        level: prog.level,
        nextReviewAt,
        nextReview: nextReviewAt,
        interval,
        ease,
        reps,
        lapses,
        lastQuality: q,
        hibernated: prog.hibernated,
        learnedAt: prog.learnedAt,
        updatedAt: Date.now()
    };
}

// Apply one review result (correct/incorrect) on top of the level transition
function applyReviewResult(record, options = {}) {
    const prog = normalizeProgressRecord(record);
    const quality = Number.isFinite(Number(options.quality))
        ? Number(options.quality)
        : (options.isCorrect ? 5 : 2);
    const scheduled = sm2Schedule(prog, quality);
    const level = Math.min(5, Math.max(1, Math.floor(Number(options.level) || prog.level)));

    return {
        ...scheduled,
        level,
        hibernated: Boolean(options.hibernated),
        learnedAt: prog.learnedAt,
        updatedAt: Date.now()
    };
}

function isProgressDue(prog, now = Date.now()) {
    if (!prog || prog.hibernated) return false;
    return (Number(prog.nextReviewAt) || Number(prog.nextReview) || 0) <= now;
}

function resetProgressForRelearning(record) {
    const prog = normalizeProgressRecord(record);
    return {
        ...prog,
        level: 1,
        hibernated: false,
        interval: 0,
        reps: 0,
        nextReviewAt: Date.now(),
        nextReview: Date.now(),
        updatedAt: Date.now()
    };
}

const LOCAL_STORAGE_KEY = 'mochiielts_learning_state_v1';

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function showSyncStatusToast() {
    if (typeof openAccountModal === 'function') {
        openAccountModal();
        return;
    }
    const totalLearned = Object.keys(state.progress).length;
    showToast(`💾 Tiến trình (${totalLearned} từ đã học, Streak ${state.streak} ngày) đang được lưu trên thiết bị này.`);
}

function persistLocalState() {
    const customWords = state.vocabulary.filter(word => String(word.id).startsWith('custom_'));
    const payload = {
        version: 2,
        savedAt: Date.now(),
        progress: state.progress,
        customWords,
        settings: {
            dailyGoal: state.settings.dailyGoal,
            autoTts: state.settings.autoTts,
            speechRate: state.settings.speechRate
        },
        daily: state.daily,
        stats: {
            streak: state.streak,
            lastStudyDate: state.lastStudyDate,
            soundEnabled: state.soundEnabled
        }
    };

    try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
        console.error('Local progress save error:', error);
        if (typeof showToast === 'function') {
            showToast('⚠️ Không thể lưu tiến độ trên thiết bị. Vui lòng kiểm tra quyền lưu trữ của trình duyệt.');
        }
    }
}
window.persistLocalState = persistLocalState;

function saveState(changedWordId = null, newCustomWord = null) {
    persistLocalState();
    if (typeof window.rankingQueueUpsert === 'function') window.rankingQueueUpsert();
    if (!window.cloudPersistence) return;
    if (changedWordId && state.progress[changedWordId]) {
        window.cloudPersistence.queueProgressSave(changedWordId, state.progress[changedWordId]);
    }
    if (newCustomWord) {
        window.cloudPersistence.queueCustomWordSave(newCustomWord);
    }
    window.cloudPersistence.queueStatsSave({
        streak: state.streak,
        lastStudyDate: state.lastStudyDate,
        soundEnabled: state.soundEnabled
    });
}

function updateStreakCheck() {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (state.lastStudyDate && state.lastStudyDate !== today && state.lastStudyDate !== yesterday) {
        state.streak = 1;
        saveState();
    }
    const streakEl = document.getElementById('streak-count');
    if (streakEl) streakEl.textContent = state.streak;
    if (typeof renderSettingsUI === 'function') renderSettingsUI();
}

function recordStudyActivity() {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (state.lastStudyDate !== today) {
        if (state.lastStudyDate === yesterday) {
            state.streak += 1;
        } else if (!state.lastStudyDate) {
            state.streak = Math.max(1, state.streak);
        } else {
            state.streak = 1;
        }
        state.lastStudyDate = today;
        saveState();
    }
    const streakEl = document.getElementById('streak-count');
    if (streakEl) streakEl.textContent = state.streak;
}

function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    if (typeof renderSettingsUI === 'function') renderSettingsUI();
    showToast(state.soundEnabled ? '🔊 Đã bật hiệu ứng âm thanh' : '🔇 Đã tắt hiệu ứng âm thanh');
}

function playTone(type) {
    if (!state.soundEnabled) return;
    try {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        if (type === 'correct') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, now);
            osc.frequency.setValueAtTime(659.25, now + 0.08);
            osc.frequency.setValueAtTime(783.99, now + 0.16);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        } else {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(165, now + 0.22);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        }
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.34);
    } catch (e) {}
}

function speakText(text, slow = false) {
    if (!state.soundEnabled || !('speechSynthesis' in window)) return;
    try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-GB';
        const baseRate = Number(state.settings?.speechRate) || 0.95;
        utterance.rate = slow ? Math.max(0.5, baseRate * 0.7) : baseRate;
        const voices = window.speechSynthesis.getVoices();
        const ukVoice = voices.find(v => v.lang.includes('en-GB')) || voices.find(v => v.lang.includes('en'));
        if (ukVoice) utterance.voice = ukVoice;
        window.speechSynthesis.speak(utterance);
    } catch (e) {}
}

function loadState() {
    state.vocabulary = [...DEFAULT_VOCABULARY];
    try {
        const savedState = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (savedState) {
            const parsed = JSON.parse(savedState);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
                throw new TypeError('Saved progress must be a JSON object.');
            }

            if (parsed.progress && typeof parsed.progress === 'object' && !Array.isArray(parsed.progress)) {
                state.progress = {};
                Object.entries(parsed.progress).forEach(([wordId, progress]) => {
                    if (!progress || typeof progress !== 'object' || Array.isArray(progress)) return;
                    state.progress[wordId] = normalizeProgressRecord(progress);
                });
            }

            if (Array.isArray(parsed.customWords)) {
                const customWords = parsed.customWords.filter(word =>
                    word &&
                    typeof word === 'object' &&
                    String(word.id).startsWith('custom_') &&
                    typeof word.word === 'string' &&
                    typeof word.meaning === 'string'
                );
                state.vocabulary = [...customWords, ...state.vocabulary];
            }

            if (parsed.stats && typeof parsed.stats === 'object') {
                const streak = Number(parsed.stats.streak);
                if (Number.isFinite(streak)) state.streak = Math.max(1, Math.floor(streak));
                if (typeof parsed.stats.lastStudyDate === 'string' || parsed.stats.lastStudyDate === null) {
                    state.lastStudyDate = parsed.stats.lastStudyDate;
                }
                if (typeof parsed.stats.soundEnabled === 'boolean') {
                    state.soundEnabled = parsed.stats.soundEnabled;
                }
            }

            if (parsed.settings && typeof parsed.settings === 'object') {
                const goal = Number(parsed.settings.dailyGoal);
                if (DAILY_GOAL_OPTIONS.includes(goal)) state.settings.dailyGoal = goal;
                if (typeof parsed.settings.autoTts === 'boolean') state.settings.autoTts = parsed.settings.autoTts;
                const rate = Number(parsed.settings.speechRate);
                if (Number.isFinite(rate) && rate >= 0.8 && rate <= 1.2) {
                    state.settings.speechRate = Math.round(rate * 100) / 100;
                }
            }

            if (parsed.daily && typeof parsed.daily === 'object' && parsed.daily.date === todayKey() && Array.isArray(parsed.daily.ids)) {
                state.daily = { date: parsed.daily.date, ids: parsed.daily.ids.filter(id => typeof id === 'string') };
            } else {
                state.daily = { date: todayKey(), ids: [] };
            }
        }
    } catch (error) {
        console.error('Local progress load error:', error);
        if (typeof showToast === 'function') {
            showToast('⚠️ Không thể đọc tiến độ đã lưu trên thiết bị.');
        }
    }

    populateTopicDropdowns();
    updateStreakCheck();
}

function populateTopicDropdowns() {
    const nbCourseSelect = document.getElementById('notebook-course-filter');
    const gameSelect = document.getElementById('game-topic-select');

    if (nbCourseSelect) {
        nbCourseSelect.innerHTML = `<option value="all">Tất cả 5 khóa học</option>` +
            COURSES_CONFIG.map(c => `<option value="${c.id}">${c.emoji} ${c.number}. ${c.shortTitle}</option>`).join('');
    }
    if (gameSelect) {
        gameSelect.innerHTML = `
            <option value="ALL">🌌 Tất cả ${DEFAULT_VOCABULARY.length} từ vựng</option>
            <option value="LEARNED">⭐ Từ đã học trong Sổ tay</option>
        ` + COURSES_CONFIG.map(c => `<option value="COURSE:${c.id}">${c.emoji} Khóa ${c.number}: ${c.shortTitle} (${c.targetCount})</option>`).join('');
    }
}

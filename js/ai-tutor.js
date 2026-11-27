// =========================================================================
// AI TUTOR (MODULE 1)
// - Config {apiKey, baseUrl, model} in localStorage (OpenAI-compatible)
// - L5 exercise option: AI sentence evaluator
// - L1-L2 vocab card: smart mnemonic (cached per word)
// =========================================================================
const AI_CONFIG_KEY = 'mochiielts_ai_config_v1';
const AI_CACHE_KEY = 'mochiielts_ai_cache_v1';
const AI_DEFAULT_CONFIG = {
    apiKey: '',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini'
};

function getAiConfig() {
    try {
        const parsed = JSON.parse(localStorage.getItem(AI_CONFIG_KEY) || '{}');
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { ...AI_DEFAULT_CONFIG };
        return {
            apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '',
            baseUrl: (typeof parsed.baseUrl === 'string' && parsed.baseUrl.trim()) || AI_DEFAULT_CONFIG.baseUrl,
            model: (typeof parsed.model === 'string' && parsed.model.trim()) || AI_DEFAULT_CONFIG.model
        };
    } catch (error) {
        return { ...AI_DEFAULT_CONFIG };
    }
}

function isAiConfigured() {
    return Boolean(getAiConfig().apiKey);
}

function updateAiSettingsIndicator() {
    if (typeof renderSettingsUI === 'function') renderSettingsUI();
}

function saveAiSettings(event) {
    event.preventDefault();
    const config = {
        apiKey: (document.getElementById('ai-api-key')?.value || '').trim(),
        baseUrl: (document.getElementById('ai-base-url')?.value || '').trim() || AI_DEFAULT_CONFIG.baseUrl,
        model: (document.getElementById('ai-model')?.value || '').trim() || AI_DEFAULT_CONFIG.model
    };
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config));
    updateAiSettingsIndicator();
    showToast(config.apiKey ? '🤖 Đã lưu cấu hình AI Tutor!' : 'Đã xoá API key. Các tính năng AI sẽ tạm tắt.');
}

function clearAiSettings() {
    localStorage.removeItem(AI_CONFIG_KEY);
    ['ai-api-key', 'ai-base-url', 'ai-model'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    updateAiSettingsIndicator();
    showToast('🧹 Đã xoá cấu hình AI Tutor.');
}

function readAiCache() {
    try {
        const parsed = JSON.parse(localStorage.getItem(AI_CACHE_KEY) || '{}');
        window.aiCache = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (error) {
        window.aiCache = {};
    }
    return window.aiCache;
}

function writeAiCache(cache) {
    window.aiCache = cache;
    try {
        localStorage.setItem(AI_CACHE_KEY, JSON.stringify(cache));
    } catch (error) {
        console.error('AI cache save error:', error);
    }
}

function parseAiJson(rawContent) {
    const text = String(rawContent || '').trim();
    if (!text) throw new Error('AI trả về nội dung rỗng.');
    const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fenced ? fenced[1].trim() : text;
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    const jsonText = start !== -1 && end > start ? candidate.slice(start, end + 1) : candidate;
    return JSON.parse(jsonText);
}

async function callAiJson(userPrompt, systemPrompt = 'You are a helpful IELTS tutor for Vietnamese learners.') {
    const cfg = getAiConfig();
    if (!cfg.apiKey) {
        if (typeof openSettingsDrawer === 'function') openSettingsDrawer('ai');
        throw new Error('Chưa cấu hình API key cho AI Tutor.');
    }
    const endpoint = `${cfg.baseUrl.replace(/\/+$/, '')}/chat/completions`;
    const payload = {
        model: cfg.model,
        temperature: 0.4,
        messages: [
            { role: 'system', content: `${systemPrompt} Always reply with a single valid JSON object and nothing else.` },
            { role: 'user', content: userPrompt }
        ],
        response_format: { type: 'json_object' }
    };

    const send = body => fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cfg.apiKey}`
        },
        body: JSON.stringify(body)
    });

    let response = await send(payload);
    // Some OpenAI-compatible gateways reject response_format -> retry as plain chat
    if (response.status === 400) {
        const fallback = { ...payload };
        delete fallback.response_format;
        response = await send(fallback);
    }
    if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new Error(`AI lỗi ${response.status}${detail ? `: ${detail.slice(0, 180)}` : ''}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    return parseAiJson(content);
}

function renderAiEvaluation(w, result, sentence) {
    const box = document.getElementById('ai-eval-result');
    if (!box) return;
    const isValid = result.valid === true;
    const rewrite = String(result.band75Rewrite || '').trim();
    box.innerHTML = `
        <div class="rounded-2xl border-2 p-4 space-y-2.5 text-left ${isValid ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'}">
            <p class="font-display font-black text-sm ${isValid ? 'text-emerald-700' : 'text-rose-700'}">
                ${isValid ? '✅ Câu hợp lệ — bạn đã hoàn thành Cấp 5!' : '❌ AI thấy câu chưa đạt — cùng xem góp ý nhé'}
            </p>
            <p class="text-xs text-gray-700"><strong>Ngữ pháp:</strong> ${result.grammarVi || '—'}</p>
            <p class="text-xs text-gray-700"><strong>Collocation:</strong> ${result.collocationVi || '—'}</p>
            <div class="bg-white/80 rounded-xl p-3 border ${isValid ? 'border-emerald-200' : 'border-rose-200'}">
                <span class="block text-[10px] font-extrabold uppercase ${isValid ? 'text-emerald-700' : 'text-rose-700'}">⭐ Câu viết lại chuẩn Band 7.5+</span>
                <p class="text-sm font-semibold text-gray-900 leading-relaxed">${rewrite || '—'}</p>
            </div>
            <p class="text-[11px] text-gray-500 italic">Câu của bạn: "${sentence}"</p>
        </div>
    `;
}

async function submitAiSentence() {
    if (session.currentAnswerEvaluated) return;
    const step = session.queue[session.currentIndex];
    const w = step?.wordObj;
    const input = document.getElementById('ai-sentence-input');
    const sentence = (input?.value || '').trim();
    if (!w) return;
    if (!sentence) {
        showToast('Hãy viết một câu tiếng Anh trước nhé!');
        input?.focus();
        return;
    }
    if (sentence.split(/\s+/).length < 4) {
        showToast('Câu quá ngắn — hãy viết một câu hoàn chỉnh (tối thiểu 4 từ).');
        input?.focus();
        return;
    }

    const submitBtn = document.getElementById('ai-sentence-submit');
    const resultBox = document.getElementById('ai-eval-result');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '⏳ AI đang chấm câu...';
    }
    if (resultBox) {
        resultBox.innerHTML = '<p class="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">🤖 Đang gửi câu cho AI chấm...</p>';
    }

    try {
        const result = await callAiJson(
            `Evaluate IELTS sentence using '${w.word}' (${w.pos}: ${w.meaning}). Return JSON only: {valid: bool, grammarVi: string, collocationVi: string, band75Rewrite: string}.\nSentence: ${sentence}`,
            'You are a strict but encouraging IELTS writing examiner.'
        );
        renderAiEvaluation(w, result, sentence);
        evaluateQuizAnswer(result.valid === true, w, { typedAnswer: sentence, modeLabel: 'Tự đặt câu (AI chấm)' });
    } catch (error) {
        console.error('AI sentence evaluation error:', error);
        if (resultBox) {
            resultBox.innerHTML = `<div class="rounded-2xl border-2 border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700">⚠️ ${error.message}<br><span class="font-normal">Kiểm tra lại API key / Base URL trong cấu hình AI.</span></div>`;
        }
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = '🤖 Nhờ AI chấm câu';
        }
    }
}

function renderMnemonicHtml(w, entry) {
    return `
        <div class="rounded-2xl border border-amber-200 bg-white/80 p-3 space-y-1.5 text-left">
            <p class="text-[10px] font-extrabold uppercase text-amber-700">🌱 Cấu tạo từ (prefix / root)</p>
            <p class="text-xs font-semibold text-gray-700">${entry.etymology || '—'}</p>
            <p class="text-[10px] font-extrabold uppercase text-emerald-700 pt-1">💡 Mẹo nhớ</p>
            <p class="text-xs font-semibold text-emerald-900">${entry.hookVi || '—'}</p>
        </div>
    `;
}

async function showAiMnemonic(wordId) {
    const w = state.vocabulary.find(item => item.id === wordId)
        || state.vocabulary.find(item => String(item.id).replace(/[^a-zA-Z0-9_-]/g, '_') === String(wordId))
        || state.vocabulary.find(item => item.word.toLowerCase() === String(wordId).toLowerCase());
    if (!w) return;

    const box = document.getElementById(`ai-mnemonic-${domSafeId(w.id)}`);
    if (!box) return;
    box.classList.remove('hidden');

    const cacheKey = w.word.toLowerCase();
    const cached = readAiCache()[cacheKey];
    if (cached) {
        box.innerHTML = renderMnemonicHtml(w, cached);
        return;
    }

    box.innerHTML = '<p class="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">🤖 AI đang tìm mẹo nhớ cho bạn...</p>';
    try {
        const result = await callAiJson(
            `Analyze '${w.word}' (${w.meaning}) for IELTS learner. Return JSON only: {etymology: 'prefix/root breakdown', hookVi: '1-sentence vivid Vietnamese memory tip'}.`,
            'You are an etymology and memory-hook expert for Vietnamese IELTS learners.'
        );
        const entry = {
            etymology: String(result.etymology || ''),
            hookVi: String(result.hookVi || ''),
            cachedAt: Date.now()
        };
        const cache = readAiCache();
        cache[cacheKey] = entry;
        writeAiCache(cache);
        box.innerHTML = renderMnemonicHtml(w, entry);
    } catch (error) {
        console.error('AI mnemonic error:', error);
        box.innerHTML = `<p class="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">⚠️ ${error.message}</p>`;
    }
}

// Ctrl/⌘ + Enter submits the AI sentence
document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && event.target?.id === 'ai-sentence-input') {
        event.preventDefault();
        submitAiSentence();
    }
});

window.addEventListener('DOMContentLoaded', updateAiSettingsIndicator);

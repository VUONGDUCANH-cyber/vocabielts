// =========================================================================
// READING ANALYZER (MODULE 2) — zero-API vocabulary scanning
// Builds an index over state.vocabulary, highlights hits in a pasted passage
// and lets the learner save found words straight into the notebook.
// =========================================================================
let readingWordMap = null;
let readingPhraseMap = null;
let readingIrregularMap = null;
let readingIndexSize = -1;
let readingHits = [];
let readingTotalMatches = 0;
let readingPopoverWordId = null;
let readingHideTimer = null;

const READING_TOKEN_REGEX = /[A-Za-z]+(?:['’\-][A-Za-z]+)*/g;
const READING_MAX_PHRASE_TOKENS = 5;

function readingEscapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function buildReadingInflections(token) {
    const forms = [];
    const push = candidate => {
        if (candidate && candidate.length > 1 && !forms.includes(candidate)) forms.push(candidate);
    };
    const t = String(token).toLowerCase();
    push(t);

    if (t.endsWith("'s")) push(t.slice(0, -2));
    if (t.endsWith('ies')) push(`${t.slice(0, -3)}y`);
    if (t.endsWith('es')) {
        push(t.slice(0, -2));
        push(t.slice(0, -1));
    }
    if (t.endsWith('s') && !t.endsWith('ss')) push(t.slice(0, -1));
    if (t.endsWith('ied')) push(`${t.slice(0, -3)}y`);
    if (t.endsWith('ed')) {
        push(t.slice(0, -2));
        push(t.slice(0, -1));
        if (t.length > 4 && t[t.length - 3] === t[t.length - 4]) push(t.slice(0, -3));
    }
    if (t.endsWith('ing')) {
        push(t.slice(0, -3));
        push(`${t.slice(0, -3)}e`);
        if (t.length > 5 && t[t.length - 4] === t[t.length - 5]) push(t.slice(0, -4));
    }
    return forms;
}

function ensureReadingIndex() {
    if (readingWordMap && readingIndexSize === state.vocabulary.length) return;

    const wordMap = new Map();
    const phraseMap = new Map();
    state.vocabulary.forEach(item => {
        const key = String(item.word || '').toLowerCase().trim().replace(/\s+/g, ' ');
        if (!key) return;
        if (key.includes(' ')) {
            if (!phraseMap.has(key)) phraseMap.set(key, item);
        } else if (!wordMap.has(key)) {
            wordMap.set(key, item);
        }
    });

    const irregular = new Map();
    if (typeof IRREGULAR_VERBS !== 'undefined' && IRREGULAR_VERBS) {
        Object.entries(IRREGULAR_VERBS).forEach(([base, forms]) => {
            if (!wordMap.has(base)) return;
            ['s', 'ing', 'pp'].forEach(slot => {
                const form = String(forms?.[slot] || '').toLowerCase().trim();
                if (form && !irregular.has(form)) irregular.set(form, base);
            });
        });
    }

    readingWordMap = wordMap;
    readingPhraseMap = phraseMap;
    readingIrregularMap = irregular;
    readingIndexSize = state.vocabulary.length;
}

function resolveReadingMatch(matchedText) {
    const lower = String(matchedText).toLowerCase();
    if (readingWordMap.has(lower)) return { item: readingWordMap.get(lower), key: lower };
    if (readingIrregularMap.has(lower)) {
        const base = readingIrregularMap.get(lower);
        if (readingWordMap.has(base)) return { item: readingWordMap.get(base), key: base };
    }
    const forms = buildReadingInflections(lower);
    for (let i = 0; i < forms.length; i++) {
        if (readingWordMap.has(forms[i])) return { item: readingWordMap.get(forms[i]), key: forms[i] };
    }
    return null;
}

function buildHighlightedPassage(text) {
    const hitMap = new Map();
    let total = 0;
    let html = '';
    let cursor = 0;

    const tokens = [];
    READING_TOKEN_REGEX.lastIndex = 0;
    let tokenMatch;
    while ((tokenMatch = READING_TOKEN_REGEX.exec(text)) !== null) {
        tokens.push({
            text: tokenMatch[0],
            lower: tokenMatch[0].toLowerCase(),
            start: tokenMatch.index,
            end: tokenMatch.index + tokenMatch[0].length
        });
    }

    let i = 0;
    while (i < tokens.length) {
        let resolved = null;
        let span = 1;

        // Greedy multi-word phrase match (longest first)
        const maxWindow = Math.min(READING_MAX_PHRASE_TOKENS, tokens.length - i);
        for (let size = maxWindow; size >= 2; size--) {
            const phraseKey = tokens.slice(i, i + size).map(token => token.lower).join(' ');
            if (readingPhraseMap.has(phraseKey)) {
                resolved = { item: readingPhraseMap.get(phraseKey), key: phraseKey };
                span = size;
                break;
            }
        }
        if (!resolved) resolved = resolveReadingMatch(tokens[i].lower);

        if (!resolved) {
            i += 1;
            continue;
        }

        const start = tokens[i].start;
        const end = tokens[i + span - 1].end;
        const matchedText = text.slice(start, end);

        html += readingEscapeHtml(text.slice(cursor, start));
        html += `<mark class="vocab-hit" data-id="${readingEscapeHtml(resolved.item.id)}" data-word="${readingEscapeHtml(resolved.item.word)}">${readingEscapeHtml(matchedText)}</mark>`;
        cursor = end;

        total += 1;
        const existing = hitMap.get(resolved.item.id);
        if (existing) {
            existing.count += 1;
            existing.forms.add(matchedText);
        } else {
            hitMap.set(resolved.item.id, { item: resolved.item, count: 1, forms: new Set([matchedText]) });
        }

        i += span;
    }
    html += readingEscapeHtml(text.slice(cursor));

    return { html, hits: Array.from(hitMap.values()).sort((a, b) => b.count - a.count), total };
}

function scanReadingPassage() {
    const input = document.getElementById('reading-input');
    const output = document.getElementById('reading-output');
    if (!input || !output) return;

    const text = input.value;
    if (!text.trim()) {
        showToast('Hãy dán một đoạn văn tiếng Anh trước khi quét nhé!');
        input.focus();
        return;
    }
    if (text.length > 200000) {
        showToast('Đoạn văn quá dài (tối đa 200.000 ký tự). Hãy chia nhỏ để quét.');
        return;
    }

    ensureReadingIndex();
    hideVocabPopover();
    const started = performance.now();
    const result = buildHighlightedPassage(text);
    readingHits = result.hits;
    readingTotalMatches = result.total;

    output.innerHTML = result.total === 0
        ? '<p class="text-sm font-semibold text-gray-400 text-center py-6">Không tìm thấy từ vựng nào trong kho 2.075 từ. Hãy thử đoạn văn khác nhé!</p>'
        : result.html;

    refreshReadingMarkStates();
    updateReadingSummary();
    showToast(`🔍 Quét xong trong ${Math.round(performance.now() - started)}ms — tìm thấy ${result.total} lượt khớp.`);
}

function updateReadingSummary() {
    const summary = document.getElementById('reading-summary');
    const batchBtn = document.getElementById('reading-save-all');
    if (!summary) return;

    const newCount = readingHits.filter(hit => !state.progress[hit.item.id]).length;
    const savedCount = readingHits.length - newCount;

    summary.innerHTML = readingHits.length === 0
        ? '<span class="text-gray-400 font-semibold">Chưa quét đoạn văn nào</span>'
        : `<span class="inline-flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-extrabold">${readingTotalMatches} lượt khớp</span>
            <span class="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 font-extrabold">${readingHits.length} từ</span>
            <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold">${newCount} từ mới</span>
            ${savedCount > 0 ? `<span class="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 font-extrabold">${savedCount} đã lưu</span>` : ''}
        </span>`;

    if (batchBtn) {
        batchBtn.textContent = `＋ Lưu tất cả từ mới (${newCount})`;
        batchBtn.disabled = newCount === 0;
    }
}

function refreshReadingMarkStates() {
    document.querySelectorAll('#reading-output .vocab-hit').forEach(mark => {
        const wordId = mark.dataset.id;
        mark.classList.toggle('vocab-hit--saved', Boolean(wordId && state.progress[wordId]));
    });
}

function clearReadingPassage() {
    const input = document.getElementById('reading-input');
    const output = document.getElementById('reading-output');
    if (input) input.value = '';
    if (output) output.innerHTML = '';
    readingHits = [];
    readingTotalMatches = 0;
    hideVocabPopover();
    updateReadingSummary();
}

function renderReadingModule() {
    ensureReadingIndex();
    updateReadingSummary();
    refreshReadingMarkStates();
}

function readingLevelChip(wordId) {
    const progress = state.progress[wordId];
    if (!progress) return '';
    return `<span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">Cấp ${progress.level}</span>`;
}

function renderVocabPopoverContent(item) {
    const exampleVi = item.example_vi || item.exampleVi || '';
    const saved = Boolean(state.progress[item.id]);
    return `
        <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-display font-black text-lg text-gray-900">${readingEscapeHtml(item.word)}</span>
                    <span class="font-mono text-xs text-gray-500">${readingEscapeHtml(item.ipa || '')}</span>
                    <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 uppercase">${readingEscapeHtml(item.pos || '')}</span>
                </div>
                <p class="font-display font-bold text-sm text-amber-700 mt-0.5">${readingEscapeHtml(item.meaning)}</p>
            </div>
            <button type="button" onclick="hideVocabPopover()" class="p-1 rounded-lg hover:bg-gray-100 text-gray-400 shrink-0" aria-label="Đóng">✕</button>
        </div>
        <div class="bg-amber-50/80 rounded-xl p-2.5 border border-amber-100 space-y-1">
            <p class="text-xs text-gray-800 leading-relaxed">${readingEscapeHtml(item.example || '')}</p>
            ${exampleVi ? `<p class="text-[11px] text-gray-500 italic">${readingEscapeHtml(exampleVi)}</p>` : ''}
        </div>
        <div class="flex items-center justify-between gap-2 pt-0.5">
            <button type="button" onclick="speakText('${escapeJsArg(item.word)}')" class="btn-3d px-3 py-2 rounded-xl bg-mochi-yellow border-b-4 border-mochi-yellowDark font-bold text-xs text-gray-900 flex items-center gap-1.5" title="Nghe phát âm">
                🔊 Nghe
            </button>
            ${saved
                ? `<div class="flex items-center gap-1.5">${readingLevelChip(item.id)}<span class="text-[11px] font-semibold text-gray-400">đã có trong Sổ tay</span></div>`
                : `<button type="button" onclick="saveReadingWord('${readingEscapeHtml(item.id)}')" class="btn-3d px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700 font-display font-black text-xs text-white">＋ Lưu vào Sổ tay</button>`}
        </div>
    `;
}

function showVocabPopover(wordId, anchor, pinned = false) {
    const item = state.vocabulary.find(word => word.id === wordId);
    const popover = document.getElementById('vocab-popover');
    if (!item || !popover || !anchor) return;

    if (readingHideTimer) {
        clearTimeout(readingHideTimer);
        readingHideTimer = null;
    }
    readingPopoverWordId = item.id;
    popover.dataset.pinned = pinned ? 'true' : 'false';
    popover.innerHTML = renderVocabPopoverContent(item);
    popover.classList.remove('hidden');
    popover.style.visibility = 'hidden';

    const rect = anchor.getBoundingClientRect();
    const size = popover.getBoundingClientRect();
    let top = rect.top - size.height - 10;
    if (top < 8) top = Math.min(window.innerHeight - size.height - 8, rect.bottom + 10);
    let left = rect.left + rect.width / 2 - size.width / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - size.width - 8));

    popover.style.top = `${Math.max(8, top)}px`;
    popover.style.left = `${left}px`;
    popover.style.visibility = 'visible';
    if (window.lucide) lucide.createIcons();
}

function hideVocabPopover() {
    const popover = document.getElementById('vocab-popover');
    if (!popover) return;
    popover.classList.add('hidden');
    popover.dataset.pinned = 'false';
    readingPopoverWordId = null;
}

function scheduleHideVocabPopover() {
    if (readingHideTimer) clearTimeout(readingHideTimer);
    readingHideTimer = setTimeout(() => {
        const popover = document.getElementById('vocab-popover');
        if (popover && popover.dataset.pinned === 'true') return;
        hideVocabPopover();
    }, 220);
}

function saveReadingWord(wordId) {
    const item = state.vocabulary.find(word => word.id === wordId);
    if (!item) return;
    const existing = state.progress[item.id];
    if (existing) {
        showToast(`"${item.word}" đã có trong Sổ tay (Cấp ${existing.level}).`);
        return;
    }
    state.progress[item.id] = createProgressRecord({ level: 1 });
    saveState(item.id);
    showToast(`✅ Đã lưu "${item.word}" vào Sổ tay (Cấp 1)!`);
    refreshReadingMarkStates();
    updateReadingSummary();
    if (readingPopoverWordId === item.id) {
        const popover = document.getElementById('vocab-popover');
        if (popover) popover.innerHTML = renderVocabPopoverContent(item);
    }
    if (typeof renderNotebook === 'function') renderNotebook();
    if (typeof renderDashboard === 'function') renderDashboard();
}

function saveAllReadingHits() {
    const pending = readingHits.filter(hit => !state.progress[hit.item.id]);
    if (pending.length === 0) {
        showToast('Tất cả từ vừa quét đã có trong Sổ tay rồi!');
        return;
    }
    const now = Date.now();
    pending.forEach(hit => {
        state.progress[hit.item.id] = createProgressRecord({ level: 1, learnedAt: now });
    });
    // One storage write for the whole batch, then queue each word for cloud sync
    if (typeof persistLocalState === 'function') persistLocalState();
    if (window.cloudPersistence) {
        pending.forEach(hit => window.cloudPersistence.queueProgressSave(hit.item.id, state.progress[hit.item.id]));
        window.cloudPersistence.queueStatsSave({
            streak: state.streak,
            lastStudyDate: state.lastStudyDate,
            soundEnabled: state.soundEnabled
        });
    }
    showToast(`🎉 Đã lưu ${pending.length} từ mới vào Sổ tay (Cấp 1)!`);
    refreshReadingMarkStates();
    updateReadingSummary();
    refreshReadingPopoverIfOpen();
    if (typeof renderNotebook === 'function') renderNotebook();
    if (typeof renderDashboard === 'function') renderDashboard();
}

function refreshReadingPopoverIfOpen() {
    const popover = document.getElementById('vocab-popover');
    if (!popover || popover.classList.contains('hidden') || !readingPopoverWordId) return;
    const item = state.vocabulary.find(word => word.id === readingPopoverWordId);
    if (item) popover.innerHTML = renderVocabPopoverContent(item);
}

// Click / hover interactions on highlighted words (event delegation)
document.addEventListener('DOMContentLoaded', () => {
    const output = document.getElementById('reading-output');
    if (output) {
        output.addEventListener('click', event => {
            const mark = event.target.closest('.vocab-hit');
            if (!mark) return;
            event.preventDefault();
            showVocabPopover(mark.dataset.id, mark, true);
        });
        output.addEventListener('mouseover', event => {
            const mark = event.target.closest('.vocab-hit');
            if (mark) showVocabPopover(mark.dataset.id, mark, false);
        });
        output.addEventListener('mouseout', event => {
            if (event.target.closest('.vocab-hit')) scheduleHideVocabPopover();
        });
    }

    const popover = document.getElementById('vocab-popover');
    if (popover) {
        popover.addEventListener('mouseenter', () => {
            if (readingHideTimer) clearTimeout(readingHideTimer);
        });
        popover.addEventListener('mouseleave', scheduleHideVocabPopover);
    }

    document.addEventListener('click', event => {
        if (event.target.closest('.vocab-hit') || event.target.closest('#vocab-popover')) return;
        hideVocabPopover();
    });
    window.addEventListener('scroll', hideVocabPopover, true);
    window.addEventListener('resize', hideVocabPopover);
});

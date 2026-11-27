// =========================================================================
// LEARNER RANKING — leaderboard/{uid} in Firestore + local XP preview
// XP = totalLearned*10 + masteredCount*30 + streak*20
// =========================================================================
const RANKING_LIMIT = 50;
const RANKING_FILTER_FIELDS = { xp: 'xp', streak: 'streak', mastered: 'masteredCount' };
const TIER_STYLES = {
    Bronze: 'bg-orange-100 text-orange-700 border-orange-200',
    Silver: 'bg-gray-200 text-gray-700 border-gray-300',
    Gold: 'bg-amber-200 text-amber-800 border-amber-300',
    Platinum: 'bg-cyan-100 text-cyan-700 border-cyan-200',
    Diamond: 'bg-violet-100 text-violet-700 border-violet-200'
};
const MEDALS = ['🥇', '🥈', '🥉'];

let rankingFilter = 'xp';
let rankingRows = [];
let rankingLoading = false;
let rankingError = '';
let rankingMyRank = null;
let rankingUpsertTimer = null;
let rankingCacheAt = 0;
let rankingNeedsAuth = false;

function escapeRankingText(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function tierBadge(tier) {
    const style = TIER_STYLES[tier] || TIER_STYLES.Bronze;
    return `<span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${style}">${escapeRankingText(tier || 'Bronze')}</span>`;
}

function rankingMetricLabel() {
    if (rankingFilter === 'streak') return 'ngày streak';
    if (rankingFilter === 'mastered') return 'từ thành thạo';
    return 'XP';
}

function rankingMetricValue(row) {
    if (rankingFilter === 'streak') return Number(row.streak) || 0;
    if (rankingFilter === 'mastered') return Number(row.masteredCount) || 0;
    return Number(row.xp) || 0;
}

function setRankingFilter(filter) {
    rankingFilter = Object.keys(RANKING_FILTER_FIELDS).includes(filter) ? filter : 'xp';
    ['xp', 'streak', 'mastered'].forEach(key => {
        const btn = document.getElementById(`rank-filter-${key}`);
        if (!btn) return;
        const active = key === rankingFilter;
        btn.className = `py-2 px-2 rounded-xl font-display font-extrabold text-[11px] sm:text-xs transition-all ${
            active ? 'bg-white text-gray-900 shadow-sm' : 'text-amber-800'
        }`;
    });
    renderRanking(true);
}

// -------------------------------------------------------------------------
// XP + leaderboard writes
// -------------------------------------------------------------------------
function rankingQueueUpsert() {
    if (!window.cloudPersistence?.isConnected()) return;
    if (rankingUpsertTimer) clearTimeout(rankingUpsertTimer);
    rankingUpsertTimer = setTimeout(() => { upsertLeaderboardEntry(); }, 1500);
}

async function upsertLeaderboardEntry() {
    const ctx = window.cloudPersistence?.getContext?.();
    if (!ctx?.user || !ctx.db) return;
    const metrics = typeof getRankingMetrics === 'function'
        ? getRankingMetrics()
        : { xp: 0, streak: 1, totalLearned: 0, masteredCount: 0, tier: 'Bronze' };

    const { db, sdk, user } = ctx;
    const displayName = user.displayName || (user.email ? user.email.split('@')[0] : 'Học viên');
    try {
        await sdk.setDoc(sdk.doc(db, 'leaderboard', user.uid), {
            uid: user.uid,
            displayName,
            photoURL: user.photoURL || '',
            xp: metrics.xp,
            streak: metrics.streak,
            totalLearned: metrics.totalLearned,
            masteredCount: metrics.masteredCount,
            tier: metrics.tier,
            updatedAt: Date.now()
        }, { merge: true });

        const idx = rankingRows.findIndex(row => row.uid === user.uid || row.id === user.uid);
        if (idx !== -1) {
            rankingRows[idx] = {
                ...rankingRows[idx],
                displayName, photoURL: user.photoURL || '',
                xp: metrics.xp, streak: metrics.streak,
                masteredCount: metrics.masteredCount, tier: metrics.tier
            };
        }
        if (typeof practiceTab !== 'undefined' && practiceTab === 'ranking') renderRankingContent();
    } catch (error) {
        console.error('Leaderboard upsert error:', error);
    }
}

async function fetchLeaderboardRows() {
    const ctx = window.cloudPersistence?.getContext?.();
    if (!ctx?.db) return [];
    const { db, sdk } = ctx;
    const field = RANKING_FILTER_FIELDS[rankingFilter] || 'xp';
    const q = sdk.query(
        sdk.collection(db, 'leaderboard'),
        sdk.orderBy(field, 'desc'),
        sdk.limit(RANKING_LIMIT)
    );
    const snapshot = await sdk.getDocs(q);
    const rows = [];
    snapshot.forEach(docSnap => rows.push({ id: docSnap.id, ...docSnap.data() }));
    return rows;
}

async function fetchMyRank(rows) {
    const ctx = window.cloudPersistence?.getContext?.();
    const user = ctx?.user;
    if (!user) return null;
    const inList = rows.findIndex(row => row.uid === user.uid || row.id === user.uid);
    if (inList !== -1) return { rank: inList + 1, row: rows[inList], above: inList > 0 ? rows[inList - 1] : null };

    // Not in the top 50 -> count how many are ahead (best effort)
    const myValue = typeof getRankingMetrics === 'function'
        ? (rankingFilter === 'streak' ? getRankingMetrics().streak
            : rankingFilter === 'mastered' ? getRankingMetrics().masteredCount
                : getRankingMetrics().xp)
        : 0;
    try {
        const { db, sdk } = ctx;
        const field = RANKING_FILTER_FIELDS[rankingFilter] || 'xp';
        const q = sdk.query(
            sdk.collection(db, 'leaderboard'),
            sdk.where(field, '>', myValue)
        );
        if (typeof sdk.getCountFromServer === 'function') {
            const snap = await sdk.getCountFromServer(q);
            return { rank: snap.data().count + 1, row: null, above: null };
        }
    } catch (error) {
        console.warn('Rank count unavailable:', error);
    }
    return { rank: null, row: null, above: null };
}

// -------------------------------------------------------------------------
// Rendering
// -------------------------------------------------------------------------
function renderRanking(force = false) {
    const container = document.getElementById('ranking-content');
    if (!container) return;

    const configured = Boolean(window.cloudPersistence?.isConfigured?.());
    const connected = Boolean(window.cloudPersistence?.isConnected?.());

    if (!configured) {
        rankingRows = [];
        renderRankingContent();
        renderRankingBar();
        return;
    }
    if (!force && Date.now() - rankingCacheAt < 3000 && rankingRows.length > 0) {
        renderRankingContent();
        renderRankingBar();
        return;
    }

    rankingLoading = true;
    rankingError = '';
    rankingNeedsAuth = false;
    renderRankingContent();

    (async () => {
        try {
            if (typeof ensureCloudBooted === 'function') await ensureCloudBooted();
            if (window.cloudPersistence?.isConnected?.()) await upsertLeaderboardEntry();
            rankingRows = await fetchLeaderboardRows();
            rankingMyRank = await fetchMyRank(rankingRows);
            rankingCacheAt = Date.now();
        } catch (error) {
            console.error('Leaderboard fetch error:', error);
            const code = String(error?.code || '');
            const guest = !window.cloudPersistence?.isConnected?.();
            const authIssue = code.includes('permission-denied') || code.includes('unauthenticated') || /insufficient permissions/i.test(error?.message || '');
            if (guest && authIssue) {
                // Rules require sign-in: show the CTA instead of a scary error
                rankingNeedsAuth = true;
                rankingError = '';
            } else {
                rankingError = error.message || 'Không tải được bảng xếp hạng.';
            }
            rankingRows = [];
            rankingMyRank = null;
        } finally {
            rankingLoading = false;
            renderRankingContent();
            renderRankingBar();
            if (window.lucide) lucide.createIcons();
        }
    })();
}

function renderRankingContent() {
    const container = document.getElementById('ranking-content');
    if (!container) return;

    const connected = Boolean(window.cloudPersistence?.isConnected?.());
    const configured = Boolean(window.cloudPersistence?.isConfigured?.());
    const metrics = typeof getRankingMetrics === 'function'
        ? getRankingMetrics()
        : { xp: 0, streak: 1, totalLearned: 0, masteredCount: 0, tier: 'Bronze' };

    const previewCard = `
        <div class="bg-gradient-to-br from-amber-50 to-white border-2 border-amber-200 rounded-2xl p-4">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                <div>
                    <p class="text-[11px] font-extrabold uppercase tracking-wide text-amber-700">Thành tích của bạn (ước tính)</p>
                    <p class="font-display font-black text-2xl text-gray-900">${metrics.xp.toLocaleString('vi-VN')} XP</p>
                </div>
                ${tierBadge(metrics.tier)}
            </div>
            <div class="grid grid-cols-3 gap-2 pt-3 text-center">
                <div class="bg-white/80 rounded-xl py-2 border border-amber-100">
                    <span class="block font-display font-black text-lg text-gray-800">${metrics.totalLearned}</span>
                    <span class="text-[10px] font-bold text-gray-400">từ đã học</span>
                </div>
                <div class="bg-white/80 rounded-xl py-2 border border-amber-100">
                    <span class="block font-display font-black text-lg text-gray-800">${metrics.masteredCount}</span>
                    <span class="text-[10px] font-bold text-gray-400">thành thạo</span>
                </div>
                <div class="bg-white/80 rounded-xl py-2 border border-amber-100">
                    <span class="block font-display font-black text-lg text-gray-800">${metrics.streak}</span>
                    <span class="text-[10px] font-bold text-gray-400">streak</span>
                </div>
            </div>
        </div>`;

    const cta = `
        <div class="bg-white border-2 border-dashed border-amber-300 rounded-2xl p-4 text-center space-y-2.5">
            <p class="text-sm font-bold text-gray-700">${configured ? 'Đăng nhập Google để ghi danh lên bảng xếp hạng' : 'Cấu hình Firebase để mở bảng xếp hạng toàn cầu'}</p>
            <div class="flex flex-wrap justify-center gap-2">
                <button onclick="openAccountModal()" class="btn-3d px-4 py-2.5 rounded-xl bg-white border-2 border-gray-200 hover:border-gray-300 font-display font-bold text-sm text-gray-700 flex items-center justify-center gap-2">
                    <svg class="w-4 h-4" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                    ${configured ? 'Đăng nhập Google để ghi danh' : 'Mở cài đặt tài khoản'}
                </button>
            </div>
        </div>`;

    if (rankingLoading) {
        container.innerHTML = `${previewCard}<p class="text-center text-sm font-semibold text-gray-400 py-6">⏳ Đang tải bảng xếp hạng...</p>`;
        return;
    }

    if (rankingError) {
        container.innerHTML = `${previewCard}
            <div class="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-center space-y-2">
                <p class="text-sm font-bold text-rose-700">⚠️ ${escapeRankingText(rankingError)}</p>
                <p class="text-[11px] text-rose-600">Kiểm tra Firestore Rules (cho phép đọc <code>leaderboard</code>) và cấu hình Firebase.</p>
            </div>
            ${connected ? '' : cta}`;
        return;
    }

    if (rankingRows.length === 0) {
        const emptyCard = rankingNeedsAuth
            ? `<div class="text-center py-8 space-y-1.5">
                <p class="text-3xl">🔒</p>
                <p class="text-sm font-bold text-gray-700">Đăng nhập để xem bảng xếp hạng</p>
                <p class="text-xs text-gray-400">Firestore Rules hiện yêu cầu tài khoản đã đăng nhập để đọc <code>leaderboard</code>.</p>
            </div>`
            : `<div class="text-center py-8 space-y-1">
                <p class="text-3xl">🏅</p>
                <p class="text-sm font-bold text-gray-600">Bảng xếp hạng đang trống</p>
                <p class="text-xs text-gray-400">Hãy là người đầu tiên ghi danh!</p>
            </div>`;
        container.innerHTML = `${previewCard}${emptyCard}${connected ? '' : cta}`;
        return;
    }

    const podiumRows = rankingRows.slice(0, 3);
    const restRows = rankingRows.slice(3);
    const podiumOrder = podiumRows.length === 3 ? [podiumRows[1], podiumRows[0], podiumRows[2]] : podiumRows;
    const podiumHeights = podiumRows.length === 3 ? ['h-24', 'h-32', 'h-20'] : ['h-28', 'h-24', 'h-20'];
    const podiumColors = ['from-gray-100 to-gray-200', 'from-amber-100 to-amber-200', 'from-orange-100 to-orange-200'];

    const podiumHtml = podiumRows.length === 0 ? '' : `
        <div class="grid grid-cols-3 gap-2 items-end pt-2">
            ${podiumOrder.map((row, i) => {
                const realRank = rankingRows.indexOf(row) + 1;
                const isMe = Boolean(cloudUserRef() && (row.uid === cloudUserRef().uid || row.id === cloudUserRef().uid));
                return `
                <div class="text-center space-y-1.5">
                    <div class="w-12 h-12 mx-auto rounded-2xl overflow-hidden bg-white border-2 ${isMe ? 'border-amber-400' : 'border-white'} shadow-sm flex items-center justify-center text-sm font-black text-amber-700">
                        ${row.photoURL ? `<img src="${escapeRankingText(row.photoURL)}" alt="" class="w-full h-full object-cover">` : escapeRankingText(String(row.displayName || '?').slice(0, 2).toUpperCase())}
                    </div>
                    <p class="text-[11px] font-extrabold text-gray-700 truncate px-0.5">${escapeRankingText(row.displayName || 'Học viên')}</p>
                    <p class="font-display font-black text-sm text-amber-700">${rankingMetricValue(row).toLocaleString('vi-VN')}</p>
                    <div class="rounded-t-xl bg-gradient-to-t ${podiumColors[i]} ${podiumHeights[i]} flex flex-col items-center justify-start pt-1.5">
                        <span class="text-xl">${MEDALS[realRank - 1] || ''}</span>
                        <span class="text-[10px] font-extrabold text-gray-600">#${realRank}</span>
                        ${tierBadge(row.tier)}
                    </div>
                </div>`;
            }).join('')}
        </div>`;

    const listHtml = restRows.length === 0 ? '' : `
        <div class="bg-white rounded-2xl border border-amber-100 divide-y divide-gray-50 overflow-hidden">
            ${restRows.map((row, i) => {
                const rank = i + 4;
                const me = cloudUserRef() && (row.uid === cloudUserRef().uid || row.id === cloudUserRef().uid);
                return `
                <div class="flex items-center gap-2.5 px-3.5 py-2.5 ${me ? 'bg-amber-50' : ''}">
                    <span class="w-6 text-center font-display font-black text-xs text-gray-400">${rank}</span>
                    <div class="w-8 h-8 rounded-xl overflow-hidden bg-amber-50 border border-amber-100 flex items-center justify-center text-[11px] font-black text-amber-700 shrink-0">
                        ${row.photoURL ? `<img src="${escapeRankingText(row.photoURL)}" alt="" class="w-full h-full object-cover">` : escapeRankingText(String(row.displayName || '?').slice(0, 2).toUpperCase())}
                    </div>
                    <div class="min-w-0 flex-1">
                        <p class="text-xs font-extrabold text-gray-800 truncate">${escapeRankingText(row.displayName || 'Học viên')}</p>
                        <p class="text-[10px] text-gray-400">${Number(row.totalLearned) || 0} từ · ${Number(row.streak) || 0}🔥</p>
                    </div>
                    ${tierBadge(row.tier)}
                    <span class="font-display font-black text-sm text-amber-700 shrink-0">${rankingMetricValue(row).toLocaleString('vi-VN')}</span>
                </div>`;
            }).join('')}
        </div>`;

    container.innerHTML = `
        ${previewCard}
        ${podiumHtml}
        ${listHtml}
        ${connected ? '' : cta}
        <p class="text-center text-[10px] font-semibold text-gray-400">Top ${RANKING_LIMIT} · sắp xếp theo ${rankingMetricLabel()}</p>
    `;
}

function cloudUserRef() {
    return window.cloudPersistence?.getUser?.() || null;
}

function renderRankingBar() {
    const bar = document.getElementById('ranking-me-bar');
    if (!bar) return;

    const user = cloudUserRef();
    const metrics = typeof getRankingMetrics === 'function'
        ? getRankingMetrics()
        : { xp: 0, tier: 'Bronze' };

    if (!user) {
        bar.innerHTML = '';
        return;
    }

    const myRank = rankingMyRank?.rank || null;
    const above = rankingMyRank?.above || null;
    const myValue = rankingFilter === 'streak' ? metrics.streak
        : rankingFilter === 'mastered' ? metrics.masteredCount
            : metrics.xp;
    const gap = above ? Math.max(0, rankingMetricValue(above) - myValue) : 0;

    bar.innerHTML = `
        <div class="sticky bottom-20 lg:bottom-4 z-10">
            <div class="bg-gray-900 text-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
                <span class="text-lg">🏅</span>
                <div class="min-w-0 flex-1">
                    <p class="text-[11px] font-bold text-amber-300 truncate">${escapeRankingText(getDisplayName(user))} · ${rankingMetricValue({ xp: metrics.xp, streak: metrics.streak, masteredCount: metrics.masteredCount }).toLocaleString('vi-VN')} ${rankingMetricLabel()}</p>
                    <p class="text-xs font-extrabold">
                        ${myRank ? `Hạng #${myRank}` : 'Ngoài top 50'}
                        ${above ? `· còn ${gap.toLocaleString('vi-VN')} để vượt #${Math.max(1, (myRank || RANKING_LIMIT + 1) - 1)}` : ''}
                    </p>
                </div>
                <div class="shrink-0">${tierBadge(metrics.tier)}</div>
            </div>
        </div>`;
}

// Called by cloud-sync.js when the auth state changes
window.rankingOnAuthChanged = () => {
    rankingCacheAt = 0;
    if (typeof practiceTab !== 'undefined' && practiceTab === 'ranking') {
        renderRanking(true);
    }
    if (window.cloudPersistence?.isConnected()) rankingQueueUpsert();
};

window.rankingQueueUpsert = rankingQueueUpsert;

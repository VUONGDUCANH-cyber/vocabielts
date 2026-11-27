// =========================================================================
// 3. DASHBOARD & 3-TIER COURSE HIERARCHY (COURSES -> TOPICS -> VOCAB)
// =========================================================================
let hierarchyNav = {
    level: 'courses', // 'courses' | 'topics' | 'vocab'
    selectedCourseId: 'basic_1000',
    selectedTopicId: null,
    vocabPage: 1
};

function renderDashboard() {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let totalLearned = 0;
    const now = Date.now();
    let dueCount = 0;

    state.vocabulary.forEach(w => {
        const prog = state.progress[w.id];
        if (prog && prog.level >= 1 && prog.level <= 5) {
            counts[prog.level] += 1;
            totalLearned += 1;
            if (isProgressDue(prog, now)) {
                dueCount += 1;
            }
        }
    });

    document.getElementById('total-learned-count').textContent = totalLearned;
    document.getElementById('due-count-badge').textContent = dueCount;

    renderDailyGoal(totalLearned);
    renderHeaderStats();

    const maxCount = Math.max(5, ...Object.values(counts));
    for (let lvl = 1; lvl <= 5; lvl++) {
        document.getElementById(`lvl-${lvl}-count`).textContent = counts[lvl];
        const pct = counts[lvl] === 0 ? 10 : Math.min(100, Math.max(16, Math.round((counts[lvl] / maxCount) * 100)));
        document.getElementById(`lvl-${lvl}-bar`).style.height = `${pct}%`;
    }

    const titleEl = document.getElementById('golden-title');
    const subEl = document.getElementById('golden-subtitle');
    if (dueCount > 0) {
        titleEl.textContent = `Đã đến "Thời điểm vàng" ôn ${dueCount} từ!`;
        subEl.textContent = 'Ôn tập ngay bây giờ để nâng cấp trí nhớ (Cấp 1 → Cấp 5) — lịch ôn SM-2 sẽ tự giãn ra khi bạn nhớ tốt.';
    } else if (totalLearned > 0) {
        titleEl.textContent = 'Bạn đã hoàn thành hết từ đến hạn!';
        subEl.textContent = `Hãy khám phá thêm 5 Khóa học (${state.vocabulary.length.toLocaleString('vi-VN')} từ) hoặc luyện phản xạ với Game Bắn Gà Từ Vựng nhé.`;
    } else {
        titleEl.textContent = `Sẵn sàng chinh phục ${state.vocabulary.length.toLocaleString('vi-VN')} từ vựng!`;
        subEl.textContent = 'Thuật toán SM-2 tự tính “Thời điểm vàng” cho từng từ dựa trên lịch sử đúng/sai, độ khó và hệ số ghi nhớ riêng.';
    }
}

function getRankingMetrics() {
    const progress = state.progress || {};
    const totalLearned = Object.keys(progress).length;
    let masteredCount = 0;
    Object.values(progress).forEach(prog => {
        if (Number(prog?.level) >= 4) masteredCount += 1;
    });
    const streak = Math.max(1, Number(state.streak) || 1);
    const xp = (totalLearned * 10) + (masteredCount * 30) + (streak * 20);
    return { totalLearned, masteredCount, streak, xp, tier: getXpTier(xp) };
}

function getXpTier(xp) {
    if (xp >= 7000) return 'Diamond';
    if (xp >= 3500) return 'Platinum';
    if (xp >= 1500) return 'Gold';
    if (xp >= 500) return 'Silver';
    return 'Bronze';
}

function renderDailyGoal(totalLearned = null) {
    const goal = state.settings?.dailyGoal || 20;
    const today = getTodayLearnedCount();
    const pct = Math.min(100, Math.round((today / goal) * 100));

    const bar = document.getElementById('daily-goal-bar');
    const label = document.getElementById('daily-goal-label');
    if (bar) bar.style.width = `${pct}%`;
    if (label) {
        label.textContent = today >= goal
            ? `${today}/${goal} từ · 🎉 Đạt mục tiêu!`
            : `${today}/${goal} từ`;
    }

    const pill = document.getElementById('goal-progress-pill');
    if (pill) pill.textContent = `${today}/${goal}`;
    const streakEl = document.getElementById('streak-count');
    if (streakEl) streakEl.textContent = state.streak;

    if (totalLearned === null && typeof getRankingMetrics === 'function') {
        // keep header in sync even when called outside the dashboard
    }
}

function renderHeaderStats() {
    renderDailyGoal();
    const pill = document.getElementById('goal-streak-pill');
    const goal = state.settings?.dailyGoal || 20;
    const today = getTodayLearnedCount();
    if (pill) {
        pill.title = `Học hôm nay ${today}/${goal} từ · Chuỗi ${state.streak} ngày`;
        pill.classList.toggle('bg-emerald-50', today >= goal);
        pill.classList.toggle('border-emerald-200', today >= goal);
    }
    if (typeof renderAccountPill === 'function') renderAccountPill();
}

function showCoursesOverview() {
    hierarchyNav.level = 'courses';
    hierarchyNav.selectedTopicId = null;
    renderTopics();
}

function selectCourse(courseId) {
    hierarchyNav.level = 'topics';
    hierarchyNav.selectedCourseId = courseId;
    hierarchyNav.selectedTopicId = null;
    renderTopics();
    document.getElementById('view-topics').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openTopicVocabList(courseId, topicId) {
    hierarchyNav.level = 'vocab';
    hierarchyNav.selectedCourseId = courseId;
    hierarchyNav.selectedTopicId = topicId;
    hierarchyNav.vocabPage = 1;
    renderTopics();
    document.getElementById('view-topics').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function changeHierarchyVocabPage(delta) {
    hierarchyNav.vocabPage = Math.max(1, hierarchyNav.vocabPage + delta);
    renderTopics();
    document.getElementById('view-topics').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderTopics() {
    const stage = document.getElementById('course-hierarchy-stage');
    const breadcrumb = document.getElementById('course-breadcrumb');
    const titleEl = document.getElementById('course-view-title');
    const subEl = document.getElementById('course-view-subtitle');
    const switcherWrap = document.getElementById('quick-course-switcher');
    const switcherPills = document.getElementById('quick-course-pills');
    if (!stage) return;

    // Render Instant 5-Course Switcher Pills
    switcherPills.innerHTML = COURSES_CONFIG.map(c => {
        const isActive = hierarchyNav.selectedCourseId === c.id && hierarchyNav.level !== 'courses';
        return `
            <button onclick="selectCourse('${c.id}')" class="px-3.5 py-2 rounded-xl font-display font-extrabold text-xs flex items-center gap-1.5 transition-all ${
                isActive
                    ? 'bg-mochi-yellow text-gray-900 shadow-xs border border-amber-400'
                    : 'bg-amber-50/60 hover:bg-amber-100 text-gray-700'
            }">
                <span>${c.emoji}</span>
                <span>${c.number}. ${c.shortTitle}</span>
            </button>
        `;
    }).join('');

    // -------------------- LEVEL 1: 5 COURSES LIST --------------------
    if (hierarchyNav.level === 'courses') {
        switcherWrap.classList.add('hidden');
        const totalUniqueVocab = state.vocabulary.length;
        breadcrumb.innerHTML = `<span>📚 Hệ thống 5 Khóa học chuẩn hóa (${totalUniqueVocab} từ vựng & cụm từ duy nhất)</span>`;
        titleEl.textContent = 'Danh sách 5 Khóa học';
        subEl.textContent = 'Chọn một khóa học để khám phá các chủ đề bài học chi tiết';

        stage.innerHTML = `
            <div class="grid grid-cols-1 gap-4">
                ${COURSES_CONFIG.map(c => {
                    const courseWords = state.vocabulary.filter(w => w.courseId === c.id);
                    const learnedCount = courseWords.filter(w => state.progress[w.id]).length;
                    const totalCount = courseWords.length;
                    const pct = totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0;

                    return `
                        <div onclick="selectCourse('${c.id}')" class="group cursor-pointer bg-white rounded-3xl p-5 sm:p-6 border-2 border-amber-100 hover:border-amber-400 transition-all shadow-xs hover:shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                            <div class="flex items-start gap-4 flex-1">
                                <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-3xl shrink-0 group-hover:scale-105 transition-transform">
                                    ${c.emoji}
                                </div>
                                <div class="space-y-1.5 flex-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">Khóa ${c.number}</span>
                                        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">${c.levelBadge}</span>
                                        <span class="text-xs font-bold text-gray-400">${c.topics.length} chủ đề • ${totalCount} từ</span>
                                    </div>
                                    <h2 class="font-display font-black text-xl text-gray-900 group-hover:text-amber-600 transition-colors">${c.title}</h2>
                                    <p class="text-xs sm:text-sm text-gray-600 leading-relaxed">${c.description}</p>

                                    <div class="pt-1.5 space-y-1 max-w-md">
                                        <div class="flex justify-between text-xs font-bold">
                                            <span class="text-gray-500">Tiến độ đã học</span>
                                            <span class="text-amber-700">${learnedCount} / ${totalCount} từ (${pct}%)</span>
                                        </div>
                                        <div class="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div class="h-full bg-gradient-to-r from-mochi-yellow to-amber-500 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button class="btn-3d self-stretch sm:self-center px-5 py-3 rounded-2xl bg-mochi-yellow group-hover:bg-amber-400 border-b-4 border-mochi-yellowDark font-display font-black text-sm text-gray-900 flex items-center justify-center gap-1.5 shrink-0">
                                <span>Vào khóa học</span>
                                <i data-lucide="arrow-right" class="w-4 h-4"></i>
                            </button>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        lucide.createIcons();
        return;
    }

    const course = COURSES_CONFIG.find(c => c.id === hierarchyNav.selectedCourseId) || COURSES_CONFIG[0];
    switcherWrap.classList.remove('hidden');

    // -------------------- LEVEL 2: TOPICS IN SELECTED COURSE --------------------
    if (hierarchyNav.level === 'topics') {
        breadcrumb.innerHTML = `
            <button onclick="showCoursesOverview()" class="hover:underline flex items-center gap-1 text-amber-700">
                <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Tất cả 5 khóa học
            </button>
            <span>/</span>
            <span class="text-gray-600">Khóa ${course.number}: ${course.shortTitle}</span>
        `;
        titleEl.textContent = `${course.emoji} ${course.title}`;
        subEl.textContent = `${course.description}`;

        stage.innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${course.topics.map(t => {
                    const topicWords = state.vocabulary.filter(w => w.courseId === course.id && w.topicId === t.id);
                    const learned = topicWords.filter(w => state.progress[w.id]).length;
                    const total = topicWords.length;
                    const pct = total > 0 ? Math.round((learned / total) * 100) : 0;

                    let statusBadge = `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">Chưa học</span>`;
                    if (learned > 0 && learned >= total) {
                        statusBadge = `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">✓ Đã học xong</span>`;
                    } else if (learned > 0) {
                        statusBadge = `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">Đang học (${learned}/${total})</span>`;
                    }

                    return `
                        <div class="bg-white rounded-3xl p-5 border-2 border-amber-100 hover:border-amber-300 transition-all shadow-xs flex flex-col justify-between gap-4">
                            <div class="flex items-start justify-between gap-3">
                                <div class="flex items-center gap-3">
                                    <div class="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl shrink-0">
                                        ${t.emoji}
                                    </div>
                                    <div>
                                        <h3 class="font-display font-black text-base text-gray-900">${t.nameEn}</h3>
                                        <p class="text-xs font-semibold text-gray-500">${t.nameVi} • ${total} từ</p>
                                    </div>
                                </div>
                                ${statusBadge}
                            </div>

                            <div class="space-y-3">
                                <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div class="h-full bg-gradient-to-r from-mochi-yellow to-amber-500 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                                </div>
                                <div class="flex gap-2">
                                    <button onclick="openTopicVocabList('${course.id}', '${t.id}')" class="btn-3d px-3.5 py-2.5 rounded-2xl bg-white hover:bg-gray-50 border-2 border-gray-200 border-b-4 font-display font-bold text-xs text-gray-700 flex items-center justify-center gap-1" title="Xem danh sách toàn bộ từ vựng trong chủ đề">
                                        <i data-lucide="list" class="w-4 h-4 text-amber-600"></i>
                                        <span>Danh sách từ</span>
                                    </button>
                                    <button onclick="openTopicSessionSetup('${course.id}', '${t.id}')" class="btn-3d flex-1 py-2.5 rounded-2xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark font-display font-extrabold text-xs sm:text-sm text-gray-900 flex items-center justify-center gap-1.5">
                                        <i data-lucide="sparkles" class="w-4 h-4"></i>
                                        <span>Chọn số từ học</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        lucide.createIcons();
        return;
    }

    // -------------------- LEVEL 3: VOCABULARY LIST OF SELECTED TOPIC --------------------
    const topic = course.topics.find(t => t.id === hierarchyNav.selectedTopicId) || course.topics[0];
    const topicWords = state.vocabulary.filter(w => w.courseId === course.id && w.topicId === topic.id);
    const pageSize = 25;
    const totalPages = Math.max(1, Math.ceil(topicWords.length / pageSize));
    if (hierarchyNav.vocabPage > totalPages) hierarchyNav.vocabPage = totalPages;
    const startIdx = (hierarchyNav.vocabPage - 1) * pageSize;
    const pageWords = topicWords.slice(startIdx, startIdx + pageSize);

    breadcrumb.innerHTML = `
        <button onclick="showCoursesOverview()" class="hover:underline text-amber-700">5 Khóa học</button>
        <span>/</span>
        <button onclick="selectCourse('${course.id}')" class="hover:underline text-amber-700">${course.shortTitle}</button>
        <span>/</span>
        <span class="text-gray-600">${topic.nameEn}</span>
    `;
    titleEl.textContent = `${topic.emoji} ${topic.nameEn} (${topic.nameVi})`;
    subEl.textContent = `Danh sách ${topicWords.length} từ vựng trong bài học • Trang ${hierarchyNav.vocabPage}/${totalPages}`;

    stage.innerHTML = `
        <div class="space-y-4">
            <div class="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div class="text-xs sm:text-sm text-amber-950">
                    <strong>Mẹo học hiệu quả:</strong> Nhấn <em>"Học bài này (Flashcard + Quiz)"</em> để đưa từ vựng vào <strong>Sổ tay cá nhân</strong> và kích hoạt lịch nhắc nhở Spaced Repetition!
                </div>
                <button onclick="openTopicSessionSetup('${course.id}', '${topic.id}')" class="btn-3d shrink-0 px-5 py-2.5 rounded-2xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark font-display font-black text-sm text-gray-900 flex items-center gap-1.5">
                    <i data-lucide="play" class="w-4 h-4 fill-current"></i> Học bài này ngay
                </button>
            </div>

            <div class="space-y-2.5">
                ${pageWords.map(w => {
                    const prog = state.progress[w.id];
                    const statusHtml = prog
                        ? (prog.hibernated
                            ? `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700">💤 Ngủ đông (Cấp 5)</span>`
                            : `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">✓ Đã học • Cấp ${prog.level}</span>`)
                        : `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500">Chưa học</span>`;

                    return `
                        <div class="bg-white rounded-2xl p-4 border border-amber-100 hover:border-amber-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div class="space-y-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="font-display font-black text-base sm:text-lg text-gray-900">${w.word}</span>
                                    <span class="font-mono text-xs sm:text-sm text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg">${w.ipa || ''}</span>
                                    <span class="text-xs font-semibold text-gray-400">(${w.pos})</span>
                                    ${statusHtml}
                                </div>
                                <p class="text-sm font-semibold text-gray-700">${w.meaning}</p>
                                <p class="text-xs text-gray-700 italic">"${w.example}"</p>
                                ${w.exampleVi ? `<p class="text-[11px] text-gray-500">→ ${w.exampleVi}</p>` : ''}
                                ${w.collocations ? `<p class="text-xs text-emerald-700 font-semibold">Collocations: ${w.collocations}</p>` : ''}
                            </div>
                            <div class="flex items-center gap-2 self-end sm:self-center shrink-0">
                                <button onclick="speakText('${w.word.replace(/'/g, "\\'")}')" class="p-2.5 rounded-xl bg-amber-50 hover:bg-mochi-yellow text-amber-700 hover:text-gray-900 transition-colors" title="Nghe phát âm">
                                    <i data-lucide="volume-2" class="w-5 h-5"></i>
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>

            ${totalPages > 1 ? `
                <div class="flex justify-center items-center gap-2 pt-2">
                    <button onclick="changeHierarchyVocabPage(-1)" ${hierarchyNav.vocabPage <= 1 ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl bg-white border border-amber-200 text-xs font-bold text-gray-700 disabled:opacity-40 hover:bg-amber-50">
                        ← Trang trước
                    </button>
                    <span class="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800 text-xs font-extrabold">Trang ${hierarchyNav.vocabPage} / ${totalPages}</span>
                    <button onclick="changeHierarchyVocabPage(1)" ${hierarchyNav.vocabPage >= totalPages ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl bg-white border border-amber-200 text-xs font-bold text-gray-700 disabled:opacity-40 hover:bg-amber-50">
                        Trang sau →
                    </button>
                </div>
            ` : ''}
        </div>
    `;
    lucide.createIcons();
}

let practiceTab = 'reading';

function switchTab(tabName, subTab) {
    hideFeedbackDrawer();
    // Pause shooter game if leaving the practice lab
    if (tabName !== 'practice' && typeof shooterState !== 'undefined' && shooterState.isRunning && !shooterState.isPaused) {
        togglePauseShooter();
    }

    hideAllViews();
    const target = document.getElementById(`view-${tabName}`);
    if (target) target.classList.remove('hidden');

    // Update Desktop Nav styling
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-mochi-yellow', 'text-gray-900', 'shadow-sm');
        btn.classList.add('text-gray-600');
    });
    const activeDesktop = document.getElementById(`nav-${tabName}`);
    if (activeDesktop) {
        activeDesktop.classList.add('bg-mochi-yellow', 'text-gray-900', 'shadow-sm');
        activeDesktop.classList.remove('text-gray-600');
    }

    // Update Mobile Nav styling
    document.querySelectorAll('.m-nav-btn').forEach(btn => {
        btn.classList.remove('text-amber-600', 'font-bold');
        btn.classList.add('text-gray-500', 'font-semibold');
    });
    const activeMobile = document.getElementById(`m-nav-${tabName}`);
    if (activeMobile) {
        activeMobile.classList.add('text-amber-600', 'font-bold');
        activeMobile.classList.remove('text-gray-500', 'font-semibold');
    }

    if (tabName === 'home') renderDashboard();
    if (tabName === 'topics') renderTopics();
    if (tabName === 'notebook') renderNotebook();
    if (tabName === 'practice') setPracticeTab(subTab || practiceTab, true);

    lucide.createIcons();
}

function setPracticeTab(tab, fromRouter = false) {
    const tabs = ['reading', 'game', 'ranking'];
    const next = tabs.includes(tab) ? tab : 'reading';
    practiceTab = next;

    if (!fromRouter) {
        const view = document.getElementById('view-practice');
        if (view && view.classList.contains('hidden')) {
            switchTab('practice', next);
            return;
        }
    }

    tabs.forEach(name => {
        const panel = document.getElementById(`practice-panel-${name}`);
        if (panel) panel.classList.toggle('hidden', name !== next);

        const btn = document.getElementById(`practice-tab-${name}`);
        if (!btn) return;
        const active = name === next;
        btn.classList.toggle('bg-white', active);
        btn.classList.toggle('text-gray-900', active);
        btn.classList.toggle('shadow-sm', active);
        btn.classList.toggle('text-amber-800', !active);
    });

    // Stop the game loop when its panel is hidden
    if (next !== 'game' && typeof shooterState !== 'undefined' && shooterState.isRunning && !shooterState.isPaused) {
        togglePauseShooter();
    }
    if (next === 'game') initShooterCanvas();
    if (next === 'reading' && typeof renderReadingModule === 'function') renderReadingModule();
    if (next === 'ranking' && typeof renderRanking === 'function') renderRanking();

    lucide.createIcons();
}

// =========================================================================
// 4. PERSONAL NOTEBOOK (ONLY LEARNED WORDS: 1. REVIEWING | 2. HIBERNATED)
// =========================================================================
let notebookSubTab = 'reviewing'; // 'reviewing' | 'hibernated'
let notebookPage = 1;
const NOTEBOOK_PAGE_SIZE = 30;

function setNotebookSubTab(tab) {
    notebookSubTab = tab;
    notebookPage = 1;

    const tabRev = document.getElementById('nb-tab-reviewing');
    const tabHib = document.getElementById('nb-tab-hibernated');

    if (tab === 'reviewing') {
        tabRev.className = 'py-3 px-4 rounded-2xl font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all bg-white text-gray-900 shadow-sm';
        tabHib.className = 'py-3 px-4 rounded-2xl font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all text-gray-600 hover:text-gray-900';
    } else {
        tabHib.className = 'py-3 px-4 rounded-2xl font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all bg-white text-gray-900 shadow-sm';
        tabRev.className = 'py-3 px-4 rounded-2xl font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all text-gray-600 hover:text-gray-900';
    }
    renderNotebook();
}

function toggleHibernateWord(wordId) {
    const prog = state.progress[wordId];
    if (!prog) return;

    if (prog.hibernated) {
        // Wake up word -> back to Reviewing at Level 1 with a fresh SM-2 history
        state.progress[wordId] = resetProgressForRelearning(prog);
        showToast('⏰ Đã đánh thức từ vựng về danh sách Từ ôn tập (Cấp 1)!');
    } else {
        // Put word into Hibernation (Mastered / Level 5 -> no more reminders)
        const mastered = applyReviewResult(prog, { isCorrect: true, quality: 5, level: 5, hibernated: true });
        mastered.nextReviewAt = Date.now() + SRS_INTERVALS[5];
        mastered.nextReview = mastered.nextReviewAt;
        state.progress[wordId] = mastered;
        showToast('💤 Đã đưa từ vào danh sách Ngủ đông (Cấp 5 thành thạo)!');
    }
    saveState(wordId);
    renderNotebook();
    renderDashboard();
}

function formatNextReviewTime(nextReviewTs) {
    const diff = nextReviewTs - Date.now();
    if (diff <= 0) return '<span class="text-rose-600 font-extrabold">🔥 Đến giờ ôn tập ngay!</span>';
    const mins = Math.round(diff / 60000);
    if (mins < 60) return `Ôn lại sau ${mins} phút`;
    const hours = Math.round(diff / 3600000);
    if (hours < 24) return `Ôn lại sau ${hours} giờ`;
    const days = Math.round(diff / 86400000);
    return `Ôn lại sau ${days} ngày`;
}

// Human readable SM-2 state, e.g. "SM-2 · Ease 2.50 · 4 lần đúng · 1 lần quên"
function formatSm2Summary(prog) {
    if (!prog) return '';
    const ease = Number(prog.ease || 2.5).toFixed(2);
    const reps = Number(prog.reps || 0);
    const lapses = Number(prog.lapses || 0);
    return `SM-2 · Ease ${ease} · ${reps} lần đúng · ${lapses} lần quên`;
}

function resetNotebookPageAndRender() {
    notebookPage = 1;
    renderNotebook();
}

function changeNotebookPage(delta) {
    notebookPage = Math.max(1, notebookPage + delta);
    renderNotebook();
    document.getElementById('view-notebook').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderNotebook() {
    const query = document.getElementById('notebook-search').value.toLowerCase().trim();
    const filterLvl = document.getElementById('notebook-filter').value;
    const filterCourse = document.getElementById('notebook-course-filter')?.value || 'all';
    const listEl = document.getElementById('notebook-list');
    const countLabel = document.getElementById('notebook-count-label');
    const bannerEl = document.getElementById('notebook-tab-banner');
    const pagTop = document.getElementById('notebook-pagination-top');
    const pagBottom = document.getElementById('notebook-pagination-bottom');

    // ONLY consider words that the user has ACTUALLY LEARNED (present in state.progress)
    const allLearnedWords = state.vocabulary.filter(w => Boolean(state.progress[w.id]));
    const reviewingWords = allLearnedWords.filter(w => !state.progress[w.id].hibernated);
    const hibernatedWords = allLearnedWords.filter(w => Boolean(state.progress[w.id].hibernated));

    // Update tab badges
    document.getElementById('nb-reviewing-badge').textContent = reviewingWords.length;
    document.getElementById('nb-hibernated-badge').textContent = hibernatedWords.length;

    // Update contextual banner
    if (notebookSubTab === 'reviewing') {
        bannerEl.innerHTML = `
            <div>
                <strong>🔄 Từ ôn tập (${reviewingWords.length} từ):</strong> Các từ bạn đã học đang trong chu trình ghi nhớ (Cấp 1 → Cấp 4). Khi đạt Cấp 5 hoặc bấm <em>Ngủ đông</em>, từ sẽ chuyển sang tab bên cạnh.
            </div>
            ${reviewingWords.length > 0 ? `<button onclick="startReviewSession()" class="btn-3d shrink-0 px-4 py-2 rounded-xl bg-mochi-yellow border-b-2 border-mochi-yellowDark font-display font-extrabold text-xs text-gray-900">Ôn tập ngay</button>` : ''}
        `;
    } else {
        bannerEl.innerHTML = `
            <div>
                <strong>💤 Những từ đã ngủ đông (${hibernatedWords.length} từ):</strong> Những từ đã thành thạo (Cấp 5) được tạm nghỉ khỏi lịch ôn tập hàng ngày để không làm phiền bạn. Bạn có thể đánh thức bất cứ lúc nào.
            </div>
        `;
    }

    const basePool = notebookSubTab === 'reviewing' ? reviewingWords : hibernatedWords;

    const filtered = basePool.filter(w => {
        const lvl = state.progress[w.id]?.level || 1;
        const matchesLvl = filterLvl === 'all' || String(lvl) === filterLvl;
        const matchesCourse = filterCourse === 'all' || w.courseId === filterCourse;
        const matchesQuery = !query ||
            w.word.toLowerCase().includes(query) ||
            w.meaning.toLowerCase().includes(query) ||
            w.topic.toLowerCase().includes(query);
        return matchesLvl && matchesCourse && matchesQuery;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / NOTEBOOK_PAGE_SIZE));
    if (notebookPage > totalPages) notebookPage = totalPages;

    const startIdx = (notebookPage - 1) * NOTEBOOK_PAGE_SIZE;
    const pageItems = filtered.slice(startIdx, startIdx + NOTEBOOK_PAGE_SIZE);

    if (countLabel) {
        countLabel.textContent = `Hiển thị ${filtered.length} từ đã học (Trang ${notebookPage}/${totalPages})`;
    }

    const paginationHtml = totalPages > 1 ? `
        <button onclick="changeNotebookPage(-1)" ${notebookPage <= 1 ? 'disabled' : ''} class="px-3 py-1.5 rounded-xl bg-white border border-amber-200 text-xs font-bold text-gray-700 disabled:opacity-40 hover:bg-amber-50">
            ← Trước
        </button>
        <span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-extrabold">${notebookPage} / ${totalPages}</span>
        <button onclick="changeNotebookPage(1)" ${notebookPage >= totalPages ? 'disabled' : ''} class="px-3 py-1.5 rounded-xl bg-white border border-amber-200 text-xs font-bold text-gray-700 disabled:opacity-40 hover:bg-amber-50">
            Sau →
        </button>
    ` : '';

    if (pagTop) pagTop.innerHTML = paginationHtml;
    if (pagBottom) pagBottom.innerHTML = paginationHtml;

    if (pageItems.length === 0) {
        const emptyTitle = notebookSubTab === 'reviewing'
            ? (reviewingWords.length === 0 ? 'Bạn chưa có từ nào trong danh sách Ôn tập' : 'Không tìm thấy từ phù hợp')
            : (hibernatedWords.length === 0 ? 'Chưa có từ nào được đưa vào Ngủ đông' : 'Không tìm thấy từ phù hợp');
        const emptySub = notebookSubTab === 'reviewing'
            ? 'Hãy vào mục "5 Khóa học" để học bài mới — các từ hoàn thành sẽ tự động lưu vào đây!'
            : 'Khi từ đạt Cấp độ 5 hoặc bạn bấm nút "Cho ngủ đông", từ sẽ xuất hiện tại đây.';

        listEl.innerHTML = `
            <div class="bg-white rounded-3xl p-10 text-center border border-amber-100 space-y-3">
                <div class="text-4xl">${notebookSubTab === 'reviewing' ? '📚' : '💤'}</div>
                <p class="font-display font-bold text-gray-800">${emptyTitle}</p>
                <p class="text-xs text-gray-500 max-w-md mx-auto">${emptySub}</p>
                ${reviewingWords.length === 0 && notebookSubTab === 'reviewing' ? `
                    <button onclick="switchTab('topics')" class="btn-3d mt-2 px-5 py-2.5 rounded-2xl bg-mochi-yellow border-b-4 border-mochi-yellowDark font-display font-extrabold text-sm text-gray-900">
                        Khám phá 5 Khóa học ngay
                    </button>
                ` : ''}
            </div>
        `;
        return;
    }

    const levelBadges = {
        1: { text: 'Cấp 1', cls: 'bg-rose-100 text-rose-700' },
        2: { text: 'Cấp 2', cls: 'bg-amber-100 text-amber-700' },
        3: { text: 'Cấp 3', cls: 'bg-emerald-100 text-emerald-700' },
        4: { text: 'Cấp 4', cls: 'bg-blue-100 text-blue-700' },
        5: { text: 'Cấp 5', cls: 'bg-purple-100 text-purple-700' },
    };

    listEl.innerHTML = pageItems.map(w => {
        const prog = state.progress[w.id];
        const lvl = prog?.level || 1;
        const badge = levelBadges[lvl] || levelBadges[1];
        const dueAt = Number(prog?.nextReviewAt) || Number(prog?.nextReview) || Date.now();
        const scheduleText = prog.hibernated ? 'Đã ngủ đông • Nghỉ ôn tập' : formatNextReviewTime(dueAt);
        const sm2Text = formatSm2Summary(prog);

        return `
            <div class="bg-white rounded-2xl p-4 sm:p-5 border border-amber-100 hover:border-amber-300 transition-all shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="font-display font-black text-lg text-gray-900">${w.word}</span>
                        <span class="font-mono text-xs sm:text-sm text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg">${w.ipa || ''}</span>
                        <span class="text-xs font-semibold text-gray-400">(${w.pos})</span>
                        <span class="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-orange-50 text-orange-700">${w.courseTitle || 'IELTS'} • ${w.topic}</span>
                        <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${badge.cls}">${badge.text}</span>
                    </div>
                    <p class="text-sm font-medium text-gray-700">${w.meaning}</p>
                    <p class="text-xs text-gray-700 italic">"${w.example}"</p>
                    ${w.exampleVi ? `<p class="text-[11px] text-gray-500">→ ${w.exampleVi}</p>` : ''}
                    <p class="text-[11px] text-gray-400 pt-0.5">⏱ ${scheduleText} <span class="text-gray-300">·</span> <span class="text-gray-400">${sm2Text}</span></p>
                </div>
                <div class="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button onclick="toggleHibernateWord('${w.id}')" class="px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                        prog.hibernated
                            ? 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800'
                            : 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700'
                    }" title="${prog.hibernated ? 'Đưa từ trở lại lịch ôn tập' : 'Đưa từ vào ngủ đông nếu đã thuộc lòng'}">
                        ${prog.hibernated ? '⏰ Đánh thức' : '💤 Ngủ đông'}
                    </button>
                    <button onclick="speakText('${w.word.replace(/'/g, "\\'")}')" class="p-2.5 rounded-xl bg-amber-50 hover:bg-mochi-yellow text-amber-700 hover:text-gray-900 transition-colors" title="Nghe phát âm">
                        <i data-lucide="volume-2" class="w-5 h-5"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
}

function domSafeId(value) {
    return String(value ?? '').replace(/[^a-zA-Z0-9_-]/g, '_');
}

function buildVocabCardHTML(wordObj, level = 0) {
    const exampleVi = getExampleVi(wordObj);
    const showMnemonic = level >= 1 && level <= 2;
    return `
        <div class="bg-white rounded-2xl border border-amber-200 p-4 space-y-3 text-left shadow-xs">
            <div class="flex items-start justify-between gap-3 flex-wrap">
                <div class="min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="font-display font-black text-2xl text-gray-900">${wordObj.word}</span>
                        <span class="font-mono text-sm text-gray-500">${wordObj.ipa || ''}</span>
                        <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 uppercase">${wordObj.pos}</span>
                    </div>
                    <p class="font-display font-bold text-lg text-amber-700 mt-1">${wordObj.meaning}</p>
                </div>
                <div class="flex items-center gap-1.5">
                    <button type="button" onclick="speakText('${escapeJsArg(wordObj.word)}')" class="btn-3d w-10 h-10 rounded-xl bg-mochi-yellow border-b-4 border-mochi-yellowDark flex items-center justify-center text-gray-900" title="Nghe phát âm">
                        <i data-lucide="volume-2" class="w-5 h-5"></i>
                    </button>
                    <button type="button" onclick="speakText('${escapeJsArg(wordObj.word)}', true)" class="btn-3d w-10 h-10 rounded-xl bg-amber-50 border-2 border-amber-200 border-b-4 flex items-center justify-center text-base" title="Nghe chậm">🐢</button>
                </div>
            </div>
            <div class="bg-amber-50/70 rounded-xl p-3 border border-amber-100 space-y-1">
                <p class="text-sm text-gray-800 leading-relaxed">${highlightWordInSentence(wordObj.example || '', wordObj.word)}</p>
                ${exampleVi ? `<p class="text-xs text-gray-500 italic">${exampleVi}</p>` : ''}
            </div>
            ${showMnemonic ? `
                <div class="pt-0.5">
                    <button type="button" onclick="showAiMnemonic('${domSafeId(wordObj.id)}')" class="btn-3d px-3 py-2 rounded-xl bg-white border-2 border-amber-200 border-b-4 font-display font-extrabold text-xs text-amber-800 hover:bg-amber-50">
                        ✨ Mẹo nhớ AI
                    </button>
                    <div id="ai-mnemonic-${domSafeId(wordObj.id)}" class="hidden mt-2"></div>
                </div>
            ` : ''}
        </div>
    `;
}

function showFeedbackDrawer(isCorrect, wordObj, answerInfo = {}) {
    const drawer = document.getElementById('feedback-drawer');
    const box = document.getElementById('feedback-box');
    const icon = document.getElementById('feedback-icon');
    const title = document.getElementById('feedback-title');
    const wordInfo = document.getElementById('feedback-word-info');
    const card = document.getElementById('feedback-card');
    const nextBtn = document.getElementById('feedback-next-btn');

    if (isCorrect) {
        box.className = 'max-w-3xl mx-auto max-h-[82vh] overflow-y-auto rounded-t-3xl p-6 sm:p-7 border-t-4 bg-emerald-50 border-emerald-500 text-emerald-950';
        icon.className = 'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-2xl shadow-sm bg-emerald-500 text-white';
        icon.textContent = '🎉';
        title.textContent = ['Chính xác!', 'Tuyệt vời!', 'Xuất sắc!', 'Chuẩn Band 7.0+!'][Math.floor(Math.random() * 4)];
        title.className = 'font-display font-black text-xl text-emerald-700';
        nextBtn.className = 'btn-3d w-full sm:w-auto px-8 py-3.5 rounded-2xl font-display font-black text-base text-white shrink-0 bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700';
    } else {
        box.className = 'max-w-3xl mx-auto max-h-[82vh] overflow-y-auto rounded-t-3xl p-6 sm:p-7 border-t-4 bg-rose-50 border-rose-500 text-rose-950';
        icon.className = 'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-2xl shadow-sm bg-rose-500 text-white';
        icon.textContent = '💡';
        title.textContent = 'Chưa chính xác, ghi nhớ nhé!';
        title.className = 'font-display font-black text-xl text-rose-700';
        nextBtn.className = 'btn-3d w-full sm:w-auto px-8 py-3.5 rounded-2xl font-display font-black text-base text-white shrink-0 bg-rose-500 hover:bg-rose-600 border-b-4 border-rose-700';
    }

    const info = LEVEL_MODE_INFO[answerInfo.level] || LEVEL_MODE_INFO[1];
    const modeName = answerInfo.modeLabel || info.name;
    const answerLine = answerInfo.typedAnswer
        ? `<span class="block font-normal opacity-80 mt-0.5">${isCorrect ? 'Bạn đã trả lời' : 'Bạn đã trả lời sai'}: "${answerInfo.typedAnswer}"</span>`
        : '';
    wordInfo.innerHTML = `${info.emoji} Cấp ${answerInfo.level} → Cấp ${answerInfo.nextLevel} · ${modeName}${answerLine}`;
    if (card) card.innerHTML = buildVocabCardHTML(wordObj, answerInfo.level);
    if (window.lucide) lucide.createIcons();

    drawer.classList.remove('translate-y-full');
    setTimeout(() => nextBtn.focus(), 100);
}

function hideFeedbackDrawer() {
    document.getElementById('feedback-drawer').classList.add('translate-y-full');
}

// =========================================================================
// 5. ACTIVE LEARNING SESSION (FLASHCARDS + INTERACTIVE QUIZZES)
// =========================================================================
let session = {
    mode: 'topic',
    queue: [],
    currentIndex: 0,
    totalWords: 0,
    correctCount: 0,
    attemptsCount: 0,
    currentAnswerEvaluated: false,
    currentLevel: 1,
    l5Mode: 'order',
    sentenceState: null,
    isFlipped: false
};

function startReviewSession() {
    const now = Date.now();
    let dueWords = state.vocabulary.filter(w => {
        const prog = state.progress[w.id];
        return prog && isProgressDue(prog, now);
    });

    if (dueWords.length === 0) {
        const activeLearnedWords = state.vocabulary.filter(w => state.progress[w.id] && !state.progress[w.id].hibernated);
        if (activeLearnedWords.length === 0) {
            showToast('Bạn chưa có từ nào cần ôn tập. Hãy vào "5 Khóa học" để học từ mới nhé!');
            switchTab('topics');
            return;
        }
        showToast('Chưa có từ đến hạn, mở phiên ôn luyện nhanh các từ trong Sổ tay!');
        dueWords = shuffleArray(activeLearnedWords).slice(0, 6);
    } else {
        dueWords = shuffleArray(dueWords).slice(0, 10);
    }

    session = {
        mode: 'review',
        queue: dueWords.map(w => ({ wordObj: w, stage: 'quiz', level: getWordLevel(w) })),
        currentIndex: 0,
        totalWords: dueWords.length,
        correctCount: 0,
        attemptsCount: 0,
        currentAnswerEvaluated: false,
        currentLevel: 1,
        l5Mode: 'order',
        sentenceState: null,
        isFlipped: false
    };

    launchSessionView();
}

let pendingTopicSession = null;

function openTopicSessionSetup(courseId, topicId) {
    const topicWords = state.vocabulary.filter(w => w.courseId === courseId && w.topicId === topicId);
    if (topicWords.length === 0) {
        showToast('Chủ đề này hiện chưa có từ vựng để học.');
        return;
    }

    const unlearnedCount = topicWords.filter(w => !state.progress[w.id]).length;
    const availableCount = Math.min(100, unlearnedCount || topicWords.length);
    const quantityInput = document.getElementById('topic-session-quantity');
    quantityInput.max = availableCount;
    quantityInput.value = Math.min(5, availableCount);

    document.getElementById('topic-session-availability').textContent = unlearnedCount > 0
        ? `Chủ đề còn ${unlearnedCount} từ mới. Bạn có thể chọn tối đa ${availableCount} từ cho buổi này.`
        : `Bạn đã học hết từ mới trong chủ đề; có thể chọn tối đa ${availableCount} từ để luyện lại.`;

    pendingTopicSession = { courseId, topicId };
    document.getElementById('topic-session-modal').classList.remove('hidden');
    quantityInput.focus();
    quantityInput.select();
}

function closeTopicSessionSetup() {
    pendingTopicSession = null;
    document.getElementById('topic-session-modal').classList.add('hidden');
}

function startTopicSessionFromDialog(event) {
    event.preventDefault();
    if (!pendingTopicSession) {
        showToast('Vui lòng chọn một chủ đề trước khi bắt đầu.');
        return;
    }

    const quantityInput = document.getElementById('topic-session-quantity');
    const quantity = Number(quantityInput.value);
    const maxQuantity = Number(quantityInput.max);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > maxQuantity) {
        quantityInput.focus();
        showToast(`Hãy chọn số từ từ 1 đến ${maxQuantity}.`);
        return;
    }

    const { courseId, topicId } = pendingTopicSession;
    closeTopicSessionSetup();
    startTopicSession(courseId, topicId, quantity);
}

function startTopicSession(courseId, topicId, quantity = 5) {
    const topicWords = state.vocabulary.filter(w => w.courseId === courseId && w.topicId === topicId);
    if (topicWords.length === 0) return;

    const unlearned = topicWords.filter(w => !state.progress[w.id]);
    const selectedCount = Math.max(1, Math.min(100, Math.floor(Number(quantity) || 5)));
    const selected = (unlearned.length > 0 ? shuffleArray(unlearned) : shuffleArray(topicWords)).slice(0, selectedCount);

    const flashcardSteps = selected.map(w => ({ wordObj: w, stage: 'flashcard' }));
    const quizSteps = shuffleArray(selected).map(w => ({ wordObj: w, stage: 'quiz', level: getWordLevel(w) }));

    session = {
        mode: 'topic',
        queue: [...flashcardSteps, ...quizSteps],
        currentIndex: 0,
        totalWords: selected.length,
        correctCount: 0,
        attemptsCount: 0,
        currentAnswerEvaluated: false,
        currentLevel: 1,
        l5Mode: 'order',
        sentenceState: null,
        isFlipped: false
    };

    launchSessionView();
}

const APP_VIEW_IDS = ['home', 'topics', 'notebook', 'practice', 'session', 'complete'];

// Single source of truth for hiding every top-level view (null-safe)
function hideAllViews() {
    APP_VIEW_IDS.forEach(id => {
        document.getElementById(`view-${id}`)?.classList.add('hidden');
    });
}

function showView(viewId) {
    hideAllViews();
    document.getElementById(`view-${viewId}`)?.classList.remove('hidden');
}

function launchSessionView() {
    hideFeedbackDrawer();
    showView('session');
    renderCurrentSessionStep();
}

function renderCurrentSessionStep() {
    hideFeedbackDrawer();
    session.currentAnswerEvaluated = false;
    session.isFlipped = false;

    const totalSteps = session.queue.length;
    const currentStep = session.queue[session.currentIndex];
    const pct = Math.round(((session.currentIndex + 1) / totalSteps) * 100);

    document.getElementById('session-progress-bar').style.width = `${pct}%`;
    document.getElementById('session-counter').textContent = `${session.currentIndex + 1}/${totalSteps}`;

    session.currentLevel = 1;
    session.l5Mode = 'order';
    session.sentenceState = null;
    if (currentStep.stage === 'flashcard') {
        renderFlashcardIntro(currentStep.wordObj);
    } else {
        currentStep.level = getWordLevel(currentStep.wordObj);
        renderQuizExercise(currentStep);
    }
    lucide.createIcons();
}

function flipFlashcard() {
    const inner = document.getElementById('flashcard-inner');
    if (!inner) return;
    session.isFlipped = !session.isFlipped;
    inner.classList.toggle('flipped', session.isFlipped);
}

function renderFlashcardIntro(w) {
    const stage = document.getElementById('session-stage');
    stage.innerHTML = `
        <div class="space-y-4">
            <div class="text-center">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">
                    ${w.emoji || '📘'} ${w.topicVi} • Chạm vào thẻ để lật mặt sau
                </span>
            </div>

            <!-- 3D Flip Card -->
            <div onclick="flipFlashcard()" class="perspective-1000 w-full h-[330px] sm:h-[350px] cursor-pointer select-none">
                <div id="flashcard-inner" class="flip-card-inner">
                    <!-- Front Side -->
                    <div class="flip-card-front bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-200 shadow-md flex flex-col items-center justify-center text-center space-y-4">
                        <div class="flex items-center gap-3" onclick="event.stopPropagation()">
                            <button onclick="speakText('${w.word.replace(/'/g, "\\'")}')" class="w-12 h-12 rounded-2xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark flex items-center justify-center text-gray-900 shadow-xs" title="Nghe phát âm chuẩn">
                                <i data-lucide="volume-2" class="w-6 h-6"></i>
                            </button>
                            <button onclick="speakText('${w.word.replace(/'/g, "\\'")}', true)" class="w-11 h-11 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-200 flex items-center justify-center text-lg" title="Nghe phát âm chậm">
                                🐢
                            </button>
                        </div>

                        <div class="space-y-1">
                            <h2 class="font-display font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">${w.word}</h2>
                            <div class="flex items-center justify-center gap-2 text-sm">
                                <span class="font-bold text-amber-600">(${w.pos})</span>
                                <span class="font-mono text-gray-500">${w.ipa || ''}</span>
                            </div>
                        </div>

                        <p class="text-xs text-gray-400 font-semibold flex items-center gap-1 pt-2">
                            <i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i> Nhấn vào thẻ để xem nghĩa & ví dụ IELTS
                        </p>
                    </div>

                    <!-- Back Side -->
                    <div class="flip-card-back bg-gradient-to-br from-amber-50 to-white rounded-3xl p-6 sm:p-7 border-2 border-amber-300 shadow-md flex flex-col justify-between text-left overflow-y-auto">
                        <div class="space-y-2">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600">Nghĩa tiếng Việt</span>
                                <button onclick="event.stopPropagation(); speakText('${w.word.replace(/'/g, "\\'")}')" class="p-1.5 rounded-xl bg-amber-100 text-amber-800 hover:bg-mochi-yellow">
                                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                                </button>
                            </div>
                            <p class="font-display font-black text-xl sm:text-2xl text-gray-900">${w.meaning}</p>
                        </div>

                        <div class="bg-white/90 rounded-2xl p-4 border border-amber-100 space-y-1.5">
                            <span class="text-[11px] font-extrabold uppercase text-gray-400 block">Ví dụ ngữ cảnh IELTS</span>
                            <p class="text-sm text-gray-800 leading-relaxed">${highlightWordInSentence(w.example, w.word)}</p>
                            ${w.exampleVi ? `<p class="text-xs text-gray-500 italic">${w.exampleVi}</p>` : ''}
                        </div>

                        ${w.collocations ? `
                            <div class="bg-emerald-50/90 rounded-2xl px-3.5 py-2.5 border border-emerald-200">
                                <span class="text-[11px] font-extrabold text-emerald-700 uppercase">Collocations 7.0+: </span>
                                <span class="text-xs font-semibold text-emerald-900">${w.collocations}</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>

            <!-- Navigation Controls with Back Button & Keyboard Shortcuts -->
            <div class="flex gap-2.5 sm:gap-3 pt-2">
                <button onclick="prevSessionStep()" ${session.currentIndex === 0 ? 'disabled' : ''} class="btn-3d px-4 py-3.5 rounded-2xl bg-white border-2 border-gray-200 border-b-4 font-display font-bold text-gray-700 text-sm sm:text-base flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:pointer-events-none" title="Quay lại thẻ trước (Phím ←)">
                    <i data-lucide="arrow-left" class="w-4 h-4"></i>
                    <span>Quay lại</span>
                </button>
                <button onclick="flipFlashcard()" class="btn-3d flex-1 py-3.5 rounded-2xl bg-white border-2 border-amber-200 border-b-4 font-display font-bold text-amber-800 text-sm sm:text-base flex items-center justify-center gap-1.5" title="Lật thẻ (Phím Space)">
                    <i data-lucide="refresh-cw" class="w-4 h-4"></i>
                    <span>Lật thẻ</span>
                </button>
                <button onclick="nextSessionStep()" class="btn-3d flex-[1.5] py-3.5 rounded-2xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark font-display font-black text-gray-900 text-sm sm:text-base flex items-center justify-center gap-1.5" title="Tiếp tục (Phím →)">
                    <span>Tiếp tục</span>
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
            </div>
            <p class="hidden sm:block text-center text-[11px] font-semibold text-gray-400">
                ⌨️ Phím tắt: <kbd class="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-gray-600">Space</kbd> Lật thẻ • <kbd class="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-gray-600">←</kbd> / <kbd class="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-gray-600">→</kbd> Chuyển thẻ
            </p>
        </div>
    `;
    // Automatically pronounce the word when card appears
    setTimeout(() => autoSpeak(w.word), 250);
}

function prevSessionStep() {
    if (session.currentIndex > 0) {
        session.currentIndex -= 1;
        renderCurrentSessionStep();
    }
}

// -------------------------------------------------------------------------
// Level-mapped exercise modes: L1 MCQ meaning -> L5 sentence ordering
// -------------------------------------------------------------------------
const LEVEL_MODE_INFO = {
    1: { name: 'Nhìn từ chọn nghĩa', emoji: '🅰️' },
    2: { name: 'Nghe chọn từ', emoji: '🎧' },
    3: { name: 'Gõ lại từ vựng', emoji: '⌨️' },
    4: { name: 'Điền từ vào ngữ cảnh', emoji: '📖' },
    5: { name: 'Sắp xếp câu', emoji: '🧩' }
};

function getExampleVi(wordObj) {
    return wordObj.example_vi || wordObj.exampleVi || '';
}

function getWordLevel(wordObj) {
    const progressLevel = Number(state.progress[wordObj.id]?.level);
    const staticLevel = Number(wordObj.level);
    const level = Number.isFinite(progressLevel) ? progressLevel : (Number.isFinite(staticLevel) ? staticLevel : 1);
    return Math.min(5, Math.max(1, Math.floor(level)));
}

function escapeJsArg(str) {
    return String(str ?? '')
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;');
}

function normalizeSentenceForCompare(str) {
    return String(str ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function levelBadge(level) {
    const info = LEVEL_MODE_INFO[level] || LEVEL_MODE_INFO[1];
    return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold">${info.emoji} Cấp ${level} • ${info.name}</span>`;
}

function levelPips(level) {
    return `<span class="inline-flex items-center gap-1" title="Cấp hiện tại ${level}/5">
        ${[1, 2, 3, 4, 5].map(i => `<span class="w-1.5 h-1.5 rounded-full ${i <= level ? 'bg-amber-500' : 'bg-gray-200'}"></span>`).join('')}
    </span>`;
}

function pickMeaningOptions(wordObj) {
    const pool = state.vocabulary.filter(o => o.id !== wordObj.id && o.meaning && o.meaning !== wordObj.meaning);
    const preferred = shuffleArray(pool.filter(o => o.pos === wordObj.pos));
    const rest = shuffleArray(pool.filter(o => o.pos !== wordObj.pos));
    const seen = new Set([wordObj.meaning]);
    const distractors = [];
    [...preferred, ...rest].forEach(o => {
        if (distractors.length >= 3 || seen.has(o.meaning)) return;
        seen.add(o.meaning);
        distractors.push(o.meaning);
    });
    return shuffleArray([
        { text: wordObj.meaning, isCorrect: true },
        ...distractors.map(text => ({ text, isCorrect: false }))
    ]);
}

function pickWordOptions(wordObj) {
    const targetWord = String(wordObj.word).toLowerCase();
    const targetFirst = targetWord.trim().charAt(0);
    const targetLen = targetWord.replace(/[^a-z]/g, '').length;

    const scored = state.vocabulary
        .filter(o => o.id !== wordObj.id && o.word && String(o.word).toLowerCase() !== targetWord)
        .map(o => {
            const candidate = String(o.word).toLowerCase();
            let score = 0;
            if (candidate.trim().charAt(0) === targetFirst) score += 3;
            const lenDiff = Math.abs(candidate.replace(/[^a-z]/g, '').length - targetLen);
            score += lenDiff === 0 ? 3 : (lenDiff <= 2 ? 1 : 0);
            if (o.pos === wordObj.pos) score += 1;
            return { word: o.word, score };
        })
        .sort((a, b) => b.score - a.score);

    const chosen = new Set([targetWord]);
    const distractors = [];
    shuffleArray(scored.slice(0, 12)).forEach(candidate => {
        const key = candidate.word.toLowerCase();
        if (distractors.length >= 3 || chosen.has(key)) return;
        chosen.add(key);
        distractors.push(candidate.word);
    });
    return shuffleArray([
        { text: wordObj.word, isCorrect: true },
        ...distractors.map(text => ({ text, isCorrect: false }))
    ]);
}

function buildMaskHintTokens(word) {
    return String(word).trim().split(/\s+/).filter(Boolean).map(token => {
        const chars = Array.from(token);
        const letterIndexes = [];
        chars.forEach((c, i) => { if (/[a-z]/i.test(c)) letterIndexes.push(i); });
        const reveal = new Set();
        if (letterIndexes.length > 0) reveal.add(letterIndexes[0]);
        if (letterIndexes.length > 3) reveal.add(letterIndexes[letterIndexes.length - 1]);
        return chars.map((c, i) => (/[a-z]/i.test(c) && !reveal.has(i) ? '_' : c)).join(' ');
    });
}

function buildClozeSentence(example, targetWord) {
    const sentence = String(example || '');
    const masked = maskWordInSentence(sentence, targetWord);
    if (masked !== sentence) return masked;
    return sentence.replace(
        new RegExp(escapeRegExp(targetWord), 'gi'),
        '<span class="inline-block px-4 py-0.5 mx-1 bg-amber-100 border-b-2 border-amber-500 rounded-lg text-amber-700 font-black">________</span>'
    );
}

function buildSentenceChunks(example, targetWord) {
    const sentence = String(example || '').trim();
    const tokens = sentence.split(/\s+/).filter(Boolean);
    if (tokens.length < 3) return [];

    const match = buildWordMatchRegex(targetWord).exec(sentence);
    let targetStart = -1;
    let targetEnd = -1;
    if (match) {
        let cursor = 0;
        tokens.forEach((token, i) => {
            const tokenStart = sentence.indexOf(token, cursor);
            const tokenEnd = tokenStart + token.length;
            cursor = tokenEnd;
            if (tokenStart < match.index + match[0].length && tokenEnd > match.index) {
                if (targetStart === -1) targetStart = i;
                targetEnd = i;
            }
        });
    }

    const chunkCount = tokens.length < 4
        ? tokens.length
        : Math.min(6, Math.max(4, Math.round(tokens.length / 3)));

    const boundaries = [];
    for (let i = 1; i < chunkCount; i++) {
        let b = Math.round((i * tokens.length) / chunkCount);
        if (targetStart !== -1 && b > targetStart && b <= targetEnd) {
            // Never split the target phrase across two chunks.
            b = targetStart > 0 ? targetStart : targetEnd + 1;
        }
        b = Math.min(tokens.length - 1, Math.max(1, b));
        if (!boundaries.includes(b)) boundaries.push(b);
    }
    boundaries.sort((a, b) => a - b);

    const chunks = [];
    let from = 0;
    boundaries.concat(tokens.length).forEach(to => {
        if (to > from) chunks.push(tokens.slice(from, to).join(' '));
        from = to;
    });
    return chunks.map((text, i) => ({ id: 'chunk_' + i + '_' + Math.random().toString(36).slice(2, 7), text }));
}

function shuffleSentenceChunks(chunks) {
    if (chunks.length < 2) return [...chunks];
    const signature = list => list.map(c => c.text).join('|');
    const original = signature(chunks);
    let shuffled = shuffleArray(chunks);
    let guard = 0;
    while (signature(shuffled) === original && guard < 8) {
        shuffled = shuffleArray(chunks);
        guard += 1;
    }
    if (signature(shuffled) === original) shuffled = [...chunks.slice(1), chunks[0]];
    return shuffled;
}

function renderQuizExercise(item) {
    const w = item.wordObj;
    let level = item.level;

    // Custom words may miss example context -> gracefully drop to recall typing.
    if (level >= 4 && !w.example) level = 3;

    session.currentLevel = level;
    session.sentenceState = null;
    item.level = level;

    if (level === 5) {
        const chunks = buildSentenceChunks(w.example, w.word);
        if (chunks.length >= 2) {
            renderSentenceOrderExercise(w, level, chunks);
            lucide.createIcons();
            return;
        }
        session.currentLevel = 4;
        item.level = 4;
        renderClozeExercise(w, 4);
    } else if (level === 4) {
        renderClozeExercise(w, level);
    } else if (level === 3) {
        renderRecallExercise(w, level);
    } else if (level === 2) {
        renderAudioMcqExercise(w, level);
    } else {
        renderMeaningMcqExercise(w, level);
    }
    lucide.createIcons();
}

function renderMeaningMcqExercise(w, level) {
    const options = pickMeaningOptions(w);
    document.getElementById('session-stage').innerHTML = `
        <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-100 shadow-sm space-y-6">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                ${levelBadge(level)}
                ${levelPips(level)}
            </div>
            <div class="text-center space-y-2">
                <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600">Chọn nghĩa đúng của từ</span>
                <div class="flex items-center justify-center gap-3 pt-1">
                    <button type="button" onclick="speakText('${escapeJsArg(w.word)}')" class="p-2.5 rounded-2xl bg-amber-100 hover:bg-mochi-yellow text-amber-900" title="Nghe phát âm">
                        <i data-lucide="volume-2" class="w-5 h-5"></i>
                    </button>
                    <h2 class="font-display font-black text-3xl text-gray-900">${w.word}</h2>
                </div>
                <p class="text-sm">
                    <span class="font-mono text-gray-500">${w.ipa || ''}</span>
                    <span class="font-bold text-gray-400">(${w.pos})</span>
                </p>
            </div>

            <div class="grid grid-cols-1 gap-3">
                ${options.map((opt, i) => `
                    <button type="button" onclick="selectMcOption(this, ${opt.isCorrect})" data-correct="${opt.isCorrect}" class="mc-opt-btn btn-3d w-full text-left p-4 rounded-2xl bg-gray-50 hover:bg-amber-50 border-2 border-gray-200 border-b-4 font-semibold text-sm sm:text-base text-gray-800 flex items-center gap-3">
                        <span class="w-7 h-7 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-display font-extrabold text-xs text-gray-500 shrink-0">${i + 1}</span>
                        <span>${opt.text}</span>
                    </button>
                `).join('')}
            </div>
            <p class="hidden sm:block text-center text-[11px] font-semibold text-gray-400">⌨️ Nhấn phím 1 – 4 để chọn nhanh đáp án</p>
        </div>
    `;
    setTimeout(() => autoSpeak(w.word), 200);
}

function renderAudioMcqExercise(w, level) {
    const options = pickWordOptions(w);
    document.getElementById('session-stage').innerHTML = `
        <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-100 shadow-sm space-y-6">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                ${levelBadge(level)}
                ${levelPips(level)}
            </div>
            <div class="text-center space-y-3">
                <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600">Nghe phát âm và chọn từ đúng</span>
                <div class="flex items-center justify-center gap-3 pt-1">
                    <button type="button" onclick="speakText('${escapeJsArg(w.word)}')" class="btn-3d w-16 h-16 rounded-3xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark flex items-center justify-center text-gray-900 shadow-sm" title="Nghe lại">
                        <i data-lucide="volume-2" class="w-8 h-8"></i>
                    </button>
                    <button type="button" onclick="speakText('${escapeJsArg(w.word)}', true)" class="btn-3d w-12 h-12 rounded-2xl bg-amber-50 border-2 border-amber-200 border-b-4 flex items-center justify-center text-xl" title="Nghe chậm">🐢</button>
                </div>
                <p class="text-xs font-semibold text-gray-400">Nhấn nút loa để nghe lại bất cứ lúc nào</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${options.map((opt, i) => `
                    <button type="button" onclick="selectMcOption(this, ${opt.isCorrect})" data-correct="${opt.isCorrect}" class="mc-opt-btn btn-3d w-full text-left p-4 rounded-2xl bg-gray-50 hover:bg-amber-50 border-2 border-gray-200 border-b-4 font-display font-extrabold text-base sm:text-lg text-gray-800 flex items-center gap-3">
                        <span class="w-7 h-7 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-display font-extrabold text-xs text-gray-500 shrink-0">${i + 1}</span>
                        <span>${opt.text}</span>
                    </button>
                `).join('')}
            </div>
            <p class="hidden sm:block text-center text-[11px] font-semibold text-gray-400">⌨️ Nhấn phím 1 – 4 để chọn nhanh đáp án</p>
        </div>
    `;
    setTimeout(() => autoSpeak(w.word), 250);
}

function renderRecallExercise(w, level) {
    const hintTokens = buildMaskHintTokens(w.word);
    const letterCount = String(w.word).replace(/\s+/g, '').length;
    document.getElementById('session-stage').innerHTML = `
        <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-100 shadow-sm space-y-6">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                ${levelBadge(level)}
                ${levelPips(level)}
            </div>
            <div class="text-center space-y-2">
                <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600">Nhìn nghĩa, gõ lại từ tiếng Anh</span>
                <p class="font-display font-black text-2xl text-gray-900">${w.meaning}</p>
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[11px] font-extrabold uppercase">${w.pos}</span>
            </div>

            <div class="bg-amber-50/70 rounded-2xl p-4 border border-amber-100 space-y-2">
                <span class="block text-[11px] font-extrabold uppercase text-amber-700">Gợi ý ký tự</span>
                <div class="flex flex-wrap items-center justify-center gap-2">
                    ${hintTokens.map(token => `<span class="font-mono font-bold text-lg sm:text-xl text-gray-700 bg-white border border-amber-200 rounded-xl px-2.5 py-1 tracking-[0.25em]">${token}</span>`).join('')}
                </div>
                <p class="text-center text-[11px] font-semibold text-gray-400">${letterCount} ký tự (không tính dấu cách)</p>
            </div>

            <form onsubmit="submitTypedAnswer(event)" class="space-y-4">
                <input type="text" id="quiz-text-input" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" required
                    placeholder="Gõ chính xác từ tiếng Anh..."
                    class="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-mochi-yellow focus:outline-none font-display font-extrabold text-lg text-center text-gray-900">
                <button type="submit" id="quiz-submit-btn" class="btn-3d w-full py-3.5 rounded-2xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark font-display font-black text-gray-900 text-base">
                    Kiểm tra đáp án
                </button>
            </form>
        </div>
    `;
    setTimeout(() => document.getElementById('quiz-text-input')?.focus(), 120);
}

function renderClozeExercise(w, level) {
    const exampleVi = getExampleVi(w);
    document.getElementById('session-stage').innerHTML = `
        <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-100 shadow-sm space-y-6">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                ${levelBadge(level)}
                ${levelPips(level)}
            </div>
            <div class="space-y-2">
                <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600">Điền từ tiếng Anh phù hợp vào ngữ cảnh</span>
                <p class="text-base sm:text-lg text-gray-800 leading-relaxed bg-amber-50/70 p-4 rounded-2xl border border-amber-100">
                    "${buildClozeSentence(w.example, w.word)}"
                </p>
                ${exampleVi ? `<p class="text-sm text-gray-500 italic">${exampleVi}</p>` : ''}
                <p class="text-sm text-gray-600 font-medium">💡 Nghĩa: <strong>${w.meaning}</strong> (${w.pos})</p>
            </div>

            <form onsubmit="submitTypedAnswer(event)" class="space-y-4">
                <input type="text" id="quiz-text-input" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" required
                    placeholder="Nhập từ tiếng Anh còn thiếu..."
                    class="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-mochi-yellow focus:outline-none font-display font-extrabold text-lg text-center text-gray-900">
                <button type="submit" id="quiz-submit-btn" class="btn-3d w-full py-3.5 rounded-2xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark font-display font-black text-gray-900 text-base">
                    Kiểm tra đáp án
                </button>
            </form>
        </div>
    `;
    setTimeout(() => document.getElementById('quiz-text-input')?.focus(), 120);
}

function renderSentenceOrderExercise(w, level, chunks) {
    const mode = session.l5Mode === 'write' ? 'write' : 'order';
    session.sentenceState = null;
    const tabClass = isActive => isActive
        ? 'bg-white text-gray-900 shadow-sm'
        : 'text-amber-800 hover:text-gray-900';

    document.getElementById('session-stage').innerHTML = `
        <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-100 shadow-sm space-y-5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                ${levelBadge(level)}
                ${levelPips(level)}
            </div>
            <div class="grid grid-cols-2 gap-1.5 bg-amber-100/70 p-1.5 rounded-2xl border border-amber-200/80">
                <button type="button" onclick="setL5Mode('order')" class="py-2.5 px-2 rounded-xl font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all ${tabClass(mode === 'order')}">🧩 Sắp xếp cụm từ</button>
                <button type="button" onclick="setL5Mode('write')" class="py-2.5 px-2 rounded-xl font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all ${tabClass(mode === 'write')}">✍️ Tự đặt câu AI</button>
            </div>
            <div id="l5-body" class="space-y-5"></div>
        </div>
    `;

    if (mode === 'write') {
        renderL5WritingBody(w);
    } else {
        renderL5OrderingBody(w, chunks);
    }
}

function setL5Mode(mode) {
    if (session.currentAnswerEvaluated) return;
    session.l5Mode = mode === 'write' ? 'write' : 'order';
    renderQuizExercise(session.queue[session.currentIndex]);
}

function renderL5WritingBody(w) {
    const exampleVi = getExampleVi(w);
    document.getElementById('l5-body').innerHTML = `
        <div class="space-y-3">
            <div class="space-y-1">
                <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600">Tự đặt câu — AI chấm theo chuẩn IELTS</span>
                <p class="text-sm text-gray-700">Viết 1 câu tiếng Anh (mục tiêu Band 7.5) có dùng <strong class="text-gray-900">${w.word}</strong>
                    <span class="text-gray-400">(${w.pos})</span> — nghĩa: <strong>${w.meaning}</strong></p>
                ${exampleVi ? `<p class="text-xs text-gray-500 italic">Gợi ý ngữ cảnh: ${exampleVi}</p>` : ''}
            </div>
            <textarea id="ai-sentence-input" rows="3" placeholder="VD: ... ${escapeJsArg(w.word)} ..."
                class="w-full px-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-mochi-yellow focus:outline-none text-sm font-semibold text-gray-900"></textarea>
            <button type="button" id="ai-sentence-submit" onclick="submitAiSentence()"
                class="btn-3d w-full py-3.5 rounded-2xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark font-display font-black text-gray-900 text-base">
                🤖 Nhờ AI chấm câu
            </button>
            <div id="ai-eval-result"></div>
            <p class="hidden sm:block text-center text-[11px] font-semibold text-gray-400">⌨️ Ctrl / ⌘ + Enter để gửi nhanh</p>
        </div>
    `;
    setTimeout(() => document.getElementById('ai-sentence-input')?.focus(), 120);
}

function renderL5OrderingBody(w, chunks) {
    const exampleVi = getExampleVi(w);
    const shuffled = shuffleSentenceChunks(chunks);
    session.sentenceState = {
        chunks,
        placed: [],
        pool: shuffled.map(c => c.id)
    };
    document.getElementById('l5-body').innerHTML = `
        <div class="space-y-1">
            <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600">Sắp xếp các cụm từ thành câu đúng</span>
            <p class="text-sm text-gray-700 font-semibold">${exampleVi || `💡 ${w.meaning}`}</p>
        </div>

        <div id="sentence-answer-zone" class="min-h-[92px] rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/60 p-3 flex flex-wrap gap-2 items-start"></div>
        <div id="sentence-pool" class="flex flex-wrap gap-2"></div>

        <button type="button" id="quiz-submit-btn" onclick="submitSentenceOrder()" disabled
            class="btn-3d w-full py-3.5 rounded-2xl bg-mochi-yellow hover:bg-amber-400 border-b-4 border-mochi-yellowDark font-display font-black text-gray-900 text-base disabled:opacity-40 disabled:pointer-events-none">
            Kiểm tra câu
        </button>
        <p class="hidden sm:block text-center text-[11px] font-semibold text-gray-400">💡 Nhấn cụm từ để thêm vào câu — nhấn lại để bỏ ra</p>
    `;
    refreshSentenceOrderUI();
}

function refreshSentenceOrderUI() {
    const st = session.sentenceState;
    if (!st) return;
    const answerZone = document.getElementById('sentence-answer-zone');
    const pool = document.getElementById('sentence-pool');
    const submitBtn = document.getElementById('quiz-submit-btn');
    if (!answerZone || !pool) return;

    const textOf = id => (st.chunks.find(c => c.id === id) || { text: '' }).text;

    answerZone.innerHTML = st.placed.length === 0
        ? '<p class="text-xs font-bold text-amber-700/70 px-1 py-2">Câu của bạn sẽ xuất hiện ở đây...</p>'
        : st.placed.map((id, idx) => `
            <button type="button" onclick="unpickSentenceChunk('${id}')" class="btn-3d px-3 py-2 rounded-xl bg-mochi-yellow border-b-4 border-mochi-yellowDark font-bold text-sm text-gray-900 text-left">
                <span class="font-display font-black text-[10px] text-amber-800/70 mr-1.5">${idx + 1}</span>${textOf(id)}
            </button>
        `).join('');

    pool.innerHTML = st.pool.map(id => `
        <button type="button" onclick="pickSentenceChunk('${id}')" class="btn-3d px-3 py-2 rounded-xl bg-white border-2 border-gray-200 border-b-4 font-bold text-sm text-gray-800 text-left hover:bg-amber-50">
            ${textOf(id)}
        </button>
    `).join('');

    if (submitBtn) submitBtn.disabled = st.pool.length !== 0;
}

function pickSentenceChunk(chunkId) {
    const st = session.sentenceState;
    if (!st || session.currentAnswerEvaluated) return;
    const idx = st.pool.indexOf(chunkId);
    if (idx === -1) return;
    st.pool.splice(idx, 1);
    st.placed.push(chunkId);
    refreshSentenceOrderUI();
}

function unpickSentenceChunk(chunkId) {
    const st = session.sentenceState;
    if (!st || session.currentAnswerEvaluated) return;
    const idx = st.placed.indexOf(chunkId);
    if (idx === -1) return;
    st.placed.splice(idx, 1);
    st.pool.push(chunkId);
    refreshSentenceOrderUI();
}

function submitSentenceOrder() {
    if (session.currentAnswerEvaluated) return;
    const st = session.sentenceState;
    if (!st || st.pool.length > 0) return;
    const w = session.queue[session.currentIndex].wordObj;
    const assembled = st.placed.map(id => (st.chunks.find(c => c.id === id) || { text: '' }).text).join(' ');
    const isCorrect = normalizeSentenceForCompare(assembled) === normalizeSentenceForCompare(w.example);
    evaluateQuizAnswer(isCorrect, w, { typedAnswer: assembled });
}

function selectMcOption(btn, isCorrect) {
    if (session.currentAnswerEvaluated) return;
    const currentWord = session.queue[session.currentIndex].wordObj;
    document.querySelectorAll('.mc-opt-btn').forEach(b => {
        b.disabled = true;
        if (b.dataset.correct === 'true') {
            b.classList.remove('bg-gray-50', 'border-gray-200');
            b.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-900');
        }
    });
    if (!isCorrect) {
        btn.classList.remove('bg-gray-50', 'border-gray-200');
        btn.classList.add('bg-rose-100', 'border-rose-500', 'text-rose-900', 'animate-shake');
    }
    evaluateQuizAnswer(isCorrect, currentWord);
}

function submitTypedAnswer(e) {
    e.preventDefault();
    if (session.currentAnswerEvaluated) return;
    const input = document.getElementById('quiz-text-input');
    if (!input) return;
    const value = input.value.trim();
    if (!value) {
        input.focus();
        return;
    }
    const currentWord = session.queue[session.currentIndex].wordObj;
    const isCorrect = value.toLowerCase() === String(currentWord.word).trim().toLowerCase();
    evaluateQuizAnswer(isCorrect, currentWord, { typedAnswer: value });
}

function submitCurrentQuizStep() {
    if (session.currentAnswerEvaluated) return;
    if (session.sentenceState) {
        const btn = document.getElementById('quiz-submit-btn');
        if (btn && !btn.disabled) btn.click();
        return;
    }
    const form = document.querySelector('#session-stage form');
    if (!form) return;
    if (typeof form.requestSubmit === 'function') {
        form.requestSubmit();
    } else {
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }
}

function evaluateQuizAnswer(isCorrect, wordObj, answerInfo = {}) {
    session.currentAnswerEvaluated = true;
    session.attemptsCount += 1;

    const existingProg = state.progress[wordObj.id];
    const currentLevel = session.currentLevel || getWordLevel(wordObj);
    const baseRecord = existingProg || createProgressRecord({ level: currentLevel });

    let nextLevel;
    if (isCorrect) {
        session.correctCount += 1;
        playTone('correct');
        nextLevel = Math.min(5, currentLevel + 1);
    } else {
        playTone('wrong');
        nextLevel = currentLevel <= 2 ? 1 : currentLevel - 1;
    }

    // Quality 0..5 for SM-2: harder production exercises (L3-L5) count as stronger recall
    const quality = isCorrect ? (currentLevel >= 3 ? 5 : 4) : 2;
    state.progress[wordObj.id] = applyReviewResult(baseRecord, {
        quality,
        level: nextLevel,
        hibernated: isCorrect && nextLevel === 5
    });

    saveState(wordObj.id);

    if (!isCorrect) {
        // Re-queue missed word at the end of the session so user repeats until getting it right
        session.queue.push({ wordObj, stage: 'quiz' });
    }

    if (markDailyLearned(wordObj.id)) {
        if (typeof renderHeaderStats === 'function') renderHeaderStats();
    }

    autoSpeak(wordObj.word);
    showFeedbackDrawer(isCorrect, wordObj, {
        level: currentLevel,
        nextLevel,
        typedAnswer: answerInfo.typedAnswer || '',
        modeLabel: answerInfo.modeLabel || ''
    });
}

function nextSessionStep() {
    hideFeedbackDrawer();
    session.currentIndex += 1;
    if (session.currentIndex >= session.queue.length) {
        completeSession();
    } else {
        renderCurrentSessionStep();
    }
}

function completeSession() {
    recordStudyActivity();
    const accuracy = session.attemptsCount > 0
        ? Math.round((session.correctCount / session.attemptsCount) * 100)
        : 100;

    document.getElementById('complete-words-count').textContent = session.totalWords;
    document.getElementById('complete-accuracy').textContent = `${accuracy}%`;

    showView('complete');

    if (typeof confetti === 'function') {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
}

// =========================================================================
// 6. CUSTOM WORD MODAL & HELPERS
// =========================================================================
function updateAddWordTopicOptions(courseSelectId = 'new-course', topicSelectId = 'new-topic') {
    const courseId = document.getElementById(courseSelectId)?.value || 'ielts_advanced';
    const topicSelect = document.getElementById(topicSelectId);
    if (!topicSelect) return;
    const course = COURSES_CONFIG.find(c => c.id === courseId) || COURSES_CONFIG[3];
    topicSelect.innerHTML = course.topics.map(t => `<option value="${t.id}">${t.nameVi}</option>`).join('');
}

function setCustomWordMode(mode) {
    const isBulk = mode === 'bulk';
    document.getElementById('add-single-word-form').classList.toggle('hidden', isBulk);
    document.getElementById('add-bulk-words-form').classList.toggle('hidden', !isBulk);

    const singleTab = document.getElementById('add-single-tab');
    const bulkTab = document.getElementById('add-bulk-tab');
    const activeClasses = 'py-2.5 px-3 rounded-xl font-display font-extrabold text-sm bg-white text-gray-900 shadow-sm';
    const inactiveClasses = 'py-2.5 px-3 rounded-xl font-display font-extrabold text-sm text-gray-600';
    singleTab.className = isBulk ? inactiveClasses : activeClasses;
    bulkTab.className = isBulk ? activeClasses : inactiveClasses;
}

function openAddWordModal(mode = 'single') {
    updateAddWordTopicOptions();
    updateAddWordTopicOptions('bulk-course', 'bulk-topic');
    setCustomWordMode(mode);
    document.getElementById('bulk-words-format-error').classList.add('hidden');
    document.getElementById('add-word-modal').classList.remove('hidden');
}

function closeAddWordModal() {
    document.getElementById('add-word-modal').classList.add('hidden');
}

function createCustomWordId(reservedIds = new Set()) {
    let timestamp = Date.now();
    let id = `custom_${timestamp}`;
    while (state.vocabulary.some(word => word.id === id) || reservedIds.has(id)) {
        timestamp += 1;
        id = `custom_${timestamp}`;
    }
    reservedIds.add(id);
    return id;
}

function handleAddCustomWord(e) {
    e.preventDefault();
    const word = document.getElementById('new-word').value.trim();
    const pos = document.getElementById('new-pos')?.value || 'vocab';
    const ipa = document.getElementById('new-ipa').value.trim();
    const courseId = document.getElementById('new-course')?.value || 'ielts_advanced';
    const topicId = document.getElementById('new-topic')?.value;
    const meaning = document.getElementById('new-meaning').value.trim();
    const example = document.getElementById('new-example').value.trim();
    const collocations = document.getElementById('new-collocations').value.trim();

    const course = COURSES_CONFIG.find(c => c.id === courseId) || COURSES_CONFIG[3];
    const selectedTopic = course.topics.find(t => t.id === topicId) || course.topics[0];

    const newEntry = {
        id: createCustomWordId(),
        courseId: course.id,
        courseTitle: course.shortTitle,
        topicId: selectedTopic.id,
        topic: selectedTopic.nameEn,
        topicVi: selectedTopic.nameVi,
        emoji: selectedTopic.emoji || course.emoji,
        word,
        pos,
        ipa: ipa || generateAccurateIPA(word),
        meaning,
        example,
        exampleVi: '',
        collocations
    };

    state.vocabulary.unshift(newEntry);
    // Automatically save to Notebook under "Từ ôn tập" at Level 1
    state.progress[newEntry.id] = createProgressRecord({ level: 1 });
    saveState(newEntry.id, newEntry);

    e.target.reset();
    closeAddWordModal();
    showToast(`Đã thêm "${word}" vào Sổ tay cá nhân (Từ ôn tập - Cấp 1)!`);
    renderDashboard();
    renderTopics();
    renderNotebook();
}

function handleAddCustomWordList(e) {
    e.preventDefault();
    const input = document.getElementById('bulk-words-input');
    const errorEl = document.getElementById('bulk-words-format-error');
    const courseId = document.getElementById('bulk-course').value;
    const topicId = document.getElementById('bulk-topic').value;
    const course = COURSES_CONFIG.find(item => item.id === courseId) || COURSES_CONFIG[3];
    const selectedTopic = course.topics.find(item => item.id === topicId) || course.topics[0];
    const makeEntryKey = (word, meaning) =>
        `${String(word).trim().toLocaleLowerCase()}|${String(meaning).trim().toLocaleLowerCase()}`;
    const knownEntries = new Set(state.vocabulary.map(word => makeEntryKey(word.word, word.meaning)));
    const reservedIds = new Set();
    const newEntries = [];
    const invalidLines = [];
    let duplicateCount = 0;

    input.value.split(/\r?\n/).forEach((rawLine, index) => {
        const line = rawLine.trim();
        if (!line) return;

        const columns = line.includes('|') ? line.split('|') : line.split('\t');
        const word = (columns[0] || '').trim();
        const meaning = (columns[1] || '').trim();
        if (!word || !meaning) {
            invalidLines.push(index + 1);
            return;
        }

        const entryKey = makeEntryKey(word, meaning);
        if (knownEntries.has(entryKey)) {
            duplicateCount += 1;
            return;
        }
        knownEntries.add(entryKey);

        newEntries.push({
            id: createCustomWordId(reservedIds),
            courseId: course.id,
            courseTitle: course.shortTitle,
            topicId: selectedTopic.id,
            topic: selectedTopic.nameEn,
            topicVi: selectedTopic.nameVi,
            emoji: selectedTopic.emoji || course.emoji,
            word,
            pos: (columns[2] || '').trim() || 'noun',
            ipa: (columns[3] || '').trim() || generateAccurateIPA(word),
            meaning,
            example: '',
            exampleVi: '',
            collocations: ''
        });
    });

    if (newEntries.length === 0) {
        const details = invalidLines.length
            ? `Dòng thiếu từ hoặc nghĩa: ${invalidLines.join(', ')}.`
            : 'Các từ trong danh sách đã có trong từ điển.';
        errorEl.textContent = details;
        errorEl.classList.remove('hidden');
        showToast(details);
        return;
    }

    const learnedAt = Date.now();
    newEntries.forEach(entry => {
        state.progress[entry.id] = createProgressRecord({ level: 1, learnedAt });
    });
    state.vocabulary.unshift(...newEntries);
    saveState();

    if (window.cloudPersistence) {
        newEntries.forEach(entry => {
            window.cloudPersistence.queueCustomWordSave(entry);
            window.cloudPersistence.queueProgressSave(entry.id, state.progress[entry.id]);
        });
    }

    const details = [];
    if (duplicateCount) details.push(`${duplicateCount} từ trùng đã bỏ qua`);
    if (invalidLines.length) details.push(`dòng lỗi ${invalidLines.join(', ')}`);
    showToast(`✅ Đã thêm ${newEntries.length} từ vào Sổ tay${details.length ? `; ${details.join('; ')}` : ''}.`);
    input.value = '';
    errorEl.classList.add('hidden');
    closeAddWordModal();
    renderDashboard();
    renderTopics();
    renderNotebook();
}

function confirmExitSession() {
    document.getElementById('exit-confirm-modal').classList.remove('hidden');
}

function closeExitModal() {
    document.getElementById('exit-confirm-modal').classList.add('hidden');
}

function exitSessionNow() {
    closeExitModal();
    switchTab('home');
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'bg-gray-900 text-white px-4 py-3 rounded-2xl shadow-lg text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all duration-300 transform translate-x-0';
    toast.innerHTML = `<span class="text-mochi-yellow">🍡</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildWordMatchRegex(targetWord) {
    const tokens = targetWord.trim().split(/\s+/).filter(Boolean);
    const tokenPatterns = tokens.map(tok => {
        const lower = tok.toLowerCase();
        if (lower === "one's" || lower === "someone's") {
            return "(?:one's|their|his|her|my|our|your|another\\s+person's)";
        }
        if (lower === 'someone') {
            return '(?:someone|colleagues|people|others)';
        }
        if (lower === 'oneself') {
            return '(?:oneself|themselves|himself|herself|myself|ourselves|yourself)';
        }

        const variants = new Set([escapeRegExp(tok)]);
        // Flexible stem removing trailing -e or -y (e.g. mitigate -> mitigat(ing), exemplify -> exemplif(ies))
        if (tok.length > 3 && /(e|y)$/i.test(tok)) {
            const stem = escapeRegExp(tok.replace(/(e|y)$/i, ''));
            variants.add(`${stem}(?:e|es|ed|ing|ies|ied|s|er|est|ation|al|ly)?`);
        } else {
            variants.add(`${escapeRegExp(tok)}[a-z']*`);
        }

        // Include irregular verb forms (e.g. take -> takes/taking/taken, forget -> forgets/forgetting/forgotten)
        const irr = IRREGULAR_VERBS[lower];
        if (irr) {
            if (irr.s) variants.add(escapeRegExp(irr.s));
            if (irr.ing) variants.add(escapeRegExp(irr.ing));
            if (irr.pp) variants.add(escapeRegExp(irr.pp));
        }

        return `(?:${Array.from(variants).join('|')})`;
    });

    return new RegExp(`\\b(${tokenPatterns.join('\\s+')})\\b`, 'gi');
}

function highlightWordInSentence(sentence, targetWord) {
    const regex = buildWordMatchRegex(targetWord);
    return sentence.replace(regex, '<span class="text-amber-600 font-extrabold underline decoration-amber-300 decoration-2">$1</span>');
}

function maskWordInSentence(sentence, targetWord) {
    const regex = buildWordMatchRegex(targetWord);
    return sentence.replace(regex, '<span class="inline-block px-4 py-0.5 mx-1 bg-amber-100 border-b-2 border-amber-500 rounded-lg text-amber-700 font-black">________</span>');
}

// Export & Import JSON Backup for Learning Progress
function exportLearningDataJSON() {
    try {
        const customWords = state.vocabulary.filter(w => String(w.id).startsWith('custom_'));
        const backupPayload = {
            app: 'MochiIELTS 7.0',
            version: 2,
            exportedAt: new Date().toISOString(),
            stats: {
                streak: state.streak,
                lastStudyDate: state.lastStudyDate,
                soundEnabled: state.soundEnabled
            },
            progress: state.progress,
            customWords
        };

        const jsonStr = JSON.stringify(backupPayload, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const dateTag = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `MochiIELTS_Backup_${dateTag}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        const learnedCount = Object.keys(state.progress).length;
        showToast(`📦 Đã xuất file sao lưu JSON (${learnedCount} từ đã học, ${customWords.length} từ tự thêm)!`);
    } catch (err) {
        console.error('Export JSON error:', err);
        showToast('⚠️ Không thể xuất file sao lưu, vui lòng thử lại.');
    }
}

function triggerImportJSON() {
    const fileInput = document.getElementById('import-json-input');
    if (fileInput) {
        fileInput.value = '';
        fileInput.click();
    }
}

function handleImportJSONFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            if (!parsed || typeof parsed !== 'object' || !parsed.progress || typeof parsed.progress !== 'object') {
                showToast('⚠️ File JSON không hợp lệ hoặc thiếu dữ liệu tiến độ học tập.');
                return;
            }

            // 1. Restore custom words if included
            let importedCustomCount = 0;
            if (Array.isArray(parsed.customWords)) {
                const existingIds = new Set(state.vocabulary.map(w => w.id));
                parsed.customWords.forEach(cw => {
                    if (cw && cw.id && cw.word && cw.meaning && !existingIds.has(cw.id)) {
                        state.vocabulary.unshift(cw);
                        existingIds.add(cw.id);
                        importedCustomCount += 1;
                        if (window.cloudPersistence) {
                            window.cloudPersistence.queueCustomWordSave(cw);
                        }
                    }
                });
            }

            // 2. Merge & restore SRS progress
            let importedProgressCount = 0;
            Object.entries(parsed.progress).forEach(([wordId, prog]) => {
                if (prog && typeof prog === 'object') {
                    state.progress[wordId] = normalizeProgressRecord(prog);
                    importedProgressCount += 1;
                    if (window.cloudPersistence) {
                        window.cloudPersistence.queueProgressSave(wordId, state.progress[wordId]);
                    }
                }
            });

            // 3. Restore stats
            if (parsed.stats && typeof parsed.stats === 'object') {
                if (typeof parsed.stats.streak === 'number') {
                    state.streak = Math.max(state.streak, parsed.stats.streak);
                }
                if (parsed.stats.lastStudyDate) {
                    state.lastStudyDate = parsed.stats.lastStudyDate;
                }
                if (typeof parsed.stats.soundEnabled === 'boolean') {
                    state.soundEnabled = parsed.stats.soundEnabled;
                }
                updateStreakCheck();
            }

            saveState();
            renderDashboard();
            renderTopics();
            renderNotebook();
            lucide.createIcons();
            showToast(`✅ Đã khôi phục thành công ${importedProgressCount} từ đã học${importedCustomCount > 0 ? ` và ${importedCustomCount} từ tự thêm` : ''}!`);
        } catch (err) {
            console.error('Import JSON parse error:', err);
            showToast('⚠️ Lỗi đọc file JSON. Vui lòng chọn đúng file sao lưu của MochiIELTS.');
        }
    };
    reader.readAsText(file);
}

// Keyboard shortcuts:
// - Space: Flip flashcard
// - ArrowLeft / ArrowRight: Navigate flashcards or advance feedback drawer
// - 1..4: Quick select multiple choice option (L1 / L2)
// - Enter: Submit answer, then advance to the next step
document.addEventListener('keydown', (e) => {
    const sessionView = document.getElementById('view-session');
    if (!sessionView || sessionView.classList.contains('hidden')) return;

    const drawer = document.getElementById('feedback-drawer');
    const isDrawerOpen = drawer && !drawer.classList.contains('translate-y-full');

    if (session.currentAnswerEvaluated && isDrawerOpen && (e.key === 'Enter' || e.key === 'ArrowRight')) {
        e.preventDefault();
        nextSessionStep();
        return;
    }

    const currentStep = session.queue[session.currentIndex];
    if (!currentStep) return;

    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
    if (isTyping) return;

    if (currentStep.stage === 'flashcard') {
        if (e.code === 'Space' || e.key === ' ') {
            e.preventDefault();
            flipFlashcard();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSessionStep();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextSessionStep();
        }
    } else if (currentStep.stage === 'quiz' && !session.currentAnswerEvaluated) {
        if (['1', '2', '3', '4'].includes(e.key)) {
            const optBtns = document.querySelectorAll('.mc-opt-btn');
            const idx = Number(e.key) - 1;
            if (optBtns[idx] && !optBtns[idx].disabled) {
                e.preventDefault();
                optBtns[idx].click();
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            submitCurrentQuizStep();
        }
    }
});

// Initialize App on Load
window.addEventListener('DOMContentLoaded', () => {
    loadState();
    renderDashboard();
    lucide.createIcons();
    // Preload speech synthesis voices
    if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
    }
    window.addEventListener('resize', () => {
        if (!document.getElementById('practice-panel-game')?.classList.contains('hidden')) {
            initShooterCanvas();
        }
    });
});

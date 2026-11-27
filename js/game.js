// =========================================================================
// 7. SPACE CHICKEN VOCABULARY SHOOTER GAME (CHICKEN INVADERS STYLE)
// =========================================================================
let shooterState = {
    langMode: 'EN_TO_VI', // 'EN_TO_VI' (Anh rơi -> nhập Việt) | 'VI_TO_EN' (Việt rơi -> nhập Anh)
    isRunning: false,
    isPaused: false,
    score: 0,
    wave: 1,
    combo: 1,
    kills: 0,
    lives: 3,
    enemies: [],
    lasers: [],
    particles: [],
    floatingTexts: [],
    stars: [],
    shipX: 0,
    shipY: 0,
    shipAngle: 0,
    lastSpawnTime: 0,
    spawnInterval: 3400,
    lastFrameTime: 0,
    animFrameId: null,
    wordPool: []
};

function initShooterCanvas() {
    const container = document.getElementById('shooter-canvas-container');
    const canvas = document.getElementById('shooter-canvas');
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    shooterState.width = rect.width;
    shooterState.height = rect.height;
    shooterState.shipX = rect.width / 2;
    shooterState.shipY = rect.height - 42;

    // Initialize background stars if empty
    if (shooterState.stars.length === 0) {
        for (let i = 0; i < 65; i++) {
            shooterState.stars.push({
                x: Math.random() * rect.width,
                y: Math.random() * rect.height,
                size: Math.random() * 2 + 0.6,
                speed: Math.random() * 28 + 12,
                alpha: Math.random() * 0.7 + 0.3
            });
        }
    }

    drawShooterFrame();
}

function setShooterLangMode(mode) {
    shooterState.langMode = mode;
    const btnEnVi = document.getElementById('mode-en-vi');
    const btnViEn = document.getElementById('mode-vi-en');
    const inputEl = document.getElementById('shooter-input');

    if (mode === 'EN_TO_VI') {
        btnEnVi.className = 'px-3 py-1.5 rounded-xl font-display font-extrabold text-xs bg-mochi-yellow text-gray-900 shadow-2xs transition-all';
        btnViEn.className = 'px-3 py-1.5 rounded-xl font-display font-extrabold text-xs text-gray-600 hover:text-gray-900 transition-all';
        inputEl.placeholder = 'Nhập nghĩa tiếng Việt của từ đang rơi xuống...';
    } else {
        btnViEn.className = 'px-3 py-1.5 rounded-xl font-display font-extrabold text-xs bg-mochi-yellow text-gray-900 shadow-2xs transition-all';
        btnEnVi.className = 'px-3 py-1.5 rounded-xl font-display font-extrabold text-xs text-gray-600 hover:text-gray-900 transition-all';
        inputEl.placeholder = 'Gõ từ tiếng Anh tương ứng với nghĩa đang rơi...';
    }

    inputEl.value = '';
    document.getElementById('shooter-hint-banner').textContent = '';
    restartShooterIfActive();
}

function restartShooterIfActive() {
    if (shooterState.isRunning) {
        startShooterGame();
    }
}

function getShooterWordPool() {
    const topicVal = document.getElementById('game-topic-select').value;
    let pool = [];
    if (topicVal === 'ALL') {
        pool = [...state.vocabulary];
    } else if (topicVal === 'LEARNED') {
        pool = state.vocabulary.filter(w => state.progress[w.id]);
        if (pool.length < 5) {
            showToast(`Sổ tay chưa đủ 5 từ đã học, tạm dùng toàn bộ kho ${state.vocabulary.length} từ!`);
            pool = [...state.vocabulary];
        }
    } else if (topicVal.startsWith('COURSE:')) {
        const cId = topicVal.replace('COURSE:', '');
        pool = state.vocabulary.filter(w => w.courseId === cId);
    } else {
        pool = state.vocabulary.filter(w => w.topic === topicVal);
    }
    return shuffleArray(pool);
}

function startShooterGame() {
    initShooterCanvas();
    const speedMode = document.getElementById('game-speed-select').value;
    const baseInterval = speedMode === 'slow' ? 4300 : speedMode === 'fast' ? 2400 : 3300;

    shooterState.isRunning = true;
    shooterState.isPaused = false;
    shooterState.score = 0;
    shooterState.wave = 1;
    shooterState.combo = 1;
    shooterState.kills = 0;
    shooterState.lives = 3;
    shooterState.enemies = [];
    shooterState.lasers = [];
    shooterState.particles = [];
    shooterState.floatingTexts = [];
    shooterState.spawnInterval = baseInterval;
    shooterState.lastSpawnTime = performance.now() - baseInterval + 400;
    shooterState.lastFrameTime = performance.now();
    shooterState.wordPool = getShooterWordPool();

    document.getElementById('shooter-overlay').classList.add('hidden');
    document.getElementById('shooter-final-stats').classList.add('hidden');
    document.getElementById('shooter-hint-banner').textContent = '';
    document.getElementById('game-pause-btn').textContent = '⏸ Tạm dừng';

    const startBtn = document.getElementById('shooter-start-btn');
    if (startBtn) {
        startBtn.innerHTML = `<i data-lucide="play" class="w-5 h-5 fill-current"></i> Bắt đầu bắn từ!`;
        startBtn.onclick = startShooterGame;
    }

    updateShooterHUD();
    document.getElementById('shooter-input').focus();
    if (shooterState.animFrameId) cancelAnimationFrame(shooterState.animFrameId);
    shooterState.animFrameId = requestAnimationFrame(shooterGameLoop);
}

function updateShooterHUD() {
    const scoreEl = document.getElementById('game-score');
    const waveEl = document.getElementById('game-wave');
    const comboEl = document.getElementById('game-combo');
    const livesEl = document.getElementById('game-lives');

    if (scoreEl) scoreEl.textContent = shooterState.score;
    if (waveEl) waveEl.textContent = shooterState.wave;
    if (comboEl) comboEl.textContent = `x${shooterState.combo}`;
    if (livesEl) {
        const hearts = Math.max(0, shooterState.lives);
        livesEl.textContent = hearts > 0 ? '❤️'.repeat(hearts) : '💀';
    }
}

function togglePauseShooter() {
    if (!shooterState.isRunning) return;
    shooterState.isPaused = !shooterState.isPaused;
    const pauseBtn = document.getElementById('game-pause-btn');
    const overlay = document.getElementById('shooter-overlay');

    if (shooterState.isPaused) {
        if (pauseBtn) pauseBtn.textContent = '▶ Tiếp tục';
        document.getElementById('shooter-overlay-emoji').textContent = '⏸️🚀';
        document.getElementById('shooter-overlay-title').textContent = 'Trò chơi đang tạm dừng';
        document.getElementById('shooter-overlay-desc').textContent = 'Nhấn nút bên dưới để tiếp tục bắn hạ đàn gà từ vựng!';
        document.getElementById('shooter-final-stats').classList.add('hidden');
        const startBtn = document.getElementById('shooter-start-btn');
        if (startBtn) {
            startBtn.innerHTML = `<i data-lucide="play" class="w-5 h-5 fill-current"></i> Tiếp tục chơi`;
            startBtn.onclick = togglePauseShooter;
        }
        overlay.classList.remove('hidden');
        lucide.createIcons();
    } else {
        if (pauseBtn) pauseBtn.textContent = '⏸ Tạm dừng';
        overlay.classList.add('hidden');
        shooterState.lastFrameTime = performance.now();
        shooterState.animFrameId = requestAnimationFrame(shooterGameLoop);
        document.getElementById('shooter-input').focus();
    }
}

function spawnShooterEnemy() {
    if (shooterState.wordPool.length === 0) {
        shooterState.wordPool = getShooterWordPool();
    }
    const wordObj = shooterState.wordPool.pop();
    if (!wordObj) return;

    const speedMode = document.getElementById('game-speed-select').value;
    const baseVy = speedMode === 'slow' ? 24 : speedMode === 'fast' ? 48 : 34;
    const waveMultiplier = 1 + (shooterState.wave - 1) * 0.12;
    const margin = 80;
    const x = margin + Math.random() * Math.max(60, shooterState.width - margin * 2);
    const chickenPalette = ['#F59E0B', '#EC4899', '#38BDF8', '#A855F7', '#10B981'];

    const promptText = shooterState.langMode === 'EN_TO_VI' ? wordObj.word : wordObj.meaning;
    const targetAnswer = shooterState.langMode === 'EN_TO_VI' ? wordObj.meaning : wordObj.word;

    shooterState.enemies.push({
        id: 'enemy_' + Date.now() + '_' + Math.random(),
        wordObj,
        promptText,
        targetAnswer,
        x,
        y: 28,
        vy: baseVy * waveMultiplier,
        wingPhase: Math.random() * Math.PI * 2,
        chickenColor: chickenPalette[Math.floor(Math.random() * chickenPalette.length)],
        isLocked: false
    });
}

function normalizeTextForShooter(str) {
    return String(str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9\s'-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function doesInputMatchEnemy(rawInput, enemy, strictFull = false) {
    const normInput = normalizeTextForShooter(rawInput);
    if (!normInput || normInput.length < 2) return false;

    const normTarget = normalizeTextForShooter(enemy.targetAnswer);
    if (shooterState.langMode === 'VI_TO_EN') {
        return strictFull ? normInput === normTarget : (normTarget.startsWith(normInput) && normInput.length >= Math.min(3, normTarget.length));
    }

    // EN_TO_VI: match full meaning or meaningful Vietnamese phrase/keyword (>= 3 chars)
    if (normInput === normTarget) return true;
    if (!strictFull) {
        return normTarget.includes(normInput) && normInput.length >= 4;
    }
    return normTarget.includes(normInput) && normInput.length >= 3;
}

function handleShooterLiveInput() {
    const indicator = document.getElementById('shooter-lock-indicator');
    if (!shooterState.isRunning || shooterState.isPaused) {
        if (indicator) indicator.classList.add('hidden');
        return;
    }
    const val = document.getElementById('shooter-input').value;
    let lockedEnemy = null;

    // Sort lowest first so closest danger gets locked first
    const sorted = [...shooterState.enemies].sort((a, b) => b.y - a.y);
    shooterState.enemies.forEach(e => e.isLocked = false);

    for (const enemy of sorted) {
        if (doesInputMatchEnemy(val, enemy, false)) {
            enemy.isLocked = true;
            lockedEnemy = enemy;
            break;
        }
    }

    if (lockedEnemy) {
        if (indicator) indicator.classList.remove('hidden');
        shooterState.shipAngle = Math.atan2(lockedEnemy.x - shooterState.shipX, shooterState.shipY - lockedEnemy.y);
        // Auto-fire if exact full match typed
        const normVal = normalizeTextForShooter(val);
        const normTarget = normalizeTextForShooter(lockedEnemy.targetAnswer);
        if (normVal === normTarget) {
            fireLaserAtEnemy(lockedEnemy);
            document.getElementById('shooter-input').value = '';
            document.getElementById('shooter-hint-banner').textContent = '';
            if (indicator) indicator.classList.add('hidden');
        }
    } else {
        if (indicator) indicator.classList.add('hidden');
    }
}

function handleShooterSubmit(e) {
    e.preventDefault();
    if (!shooterState.isRunning || shooterState.isPaused) return;
    const inputEl = document.getElementById('shooter-input');
    const val = inputEl.value;
    if (!val.trim()) return;

    const sorted = [...shooterState.enemies].sort((a, b) => b.y - a.y);
    const targetEnemy = sorted.find(en => en.isLocked) || sorted.find(en => doesInputMatchEnemy(val, en, true));

    if (targetEnemy) {
        fireLaserAtEnemy(targetEnemy);
        inputEl.value = '';
        document.getElementById('shooter-hint-banner').textContent = '';
        document.getElementById('shooter-lock-indicator')?.classList.add('hidden');
    } else {
        shooterState.combo = 1;
        updateShooterHUD();
        inputEl.classList.add('animate-shake', 'border-rose-500');
        setTimeout(() => inputEl.classList.remove('animate-shake', 'border-rose-500'), 350);
    }
}

function fireLaserAtEnemy(enemy) {
    const idx = shooterState.enemies.indexOf(enemy);
    if (idx === -1) return;

    shooterState.enemies.splice(idx, 1);
    shooterState.shipAngle = Math.atan2(enemy.x - shooterState.shipX, shooterState.shipY - enemy.y);

    shooterState.lasers.push({
        x1: shooterState.shipX,
        y1: shooterState.shipY - 20,
        x2: enemy.x,
        y2: enemy.y - 12,
        alpha: 1
    });

    playLaserSound();
    spawnExplosion(enemy.x, enemy.y - 15, enemy.chickenColor);
    speakText(enemy.wordObj.word);

    const gained = 10 * shooterState.combo;
    shooterState.score += gained;
    shooterState.kills += 1;
    shooterState.combo = Math.min(10, shooterState.combo + 1);

    if (shooterState.kills % 8 === 0) {
        shooterState.wave += 1;
        shooterState.spawnInterval = Math.max(1700, shooterState.spawnInterval - 220);
        shooterState.floatingTexts.push({
            x: shooterState.width / 2,
            y: shooterState.height / 2,
            text: `🚀 MÀN ${shooterState.wave}! TỐC ĐỘ TĂNG!`,
            color: '#38BDF8',
            life: 1.6
        });
    }

    shooterState.floatingTexts.push({
        x: enemy.x,
        y: enemy.y - 25,
        text: `+${gained} (${enemy.wordObj.word})`,
        color: '#FDE047',
        life: 1.2
    });

    updateShooterHUD();
}

function triggerShooterHint() {
    if (!shooterState.isRunning || shooterState.enemies.length === 0) return;
    // Pick lowest enemy (closest to danger)
    const lowest = [...shooterState.enemies].sort((a, b) => b.y - a.y)[0];
    shooterState.score = Math.max(0, shooterState.score - 20);
    updateShooterHUD();

    const banner = document.getElementById('shooter-hint-banner');
    if (shooterState.langMode === 'EN_TO_VI') {
        banner.textContent = `💡 Gợi ý cho "${lowest.wordObj.word}": ${lowest.wordObj.meaning}`;
    } else {
        const word = lowest.wordObj.word;
        banner.textContent = `💡 Gợi ý cho "${lowest.wordObj.meaning}": ${word[0]}${' _'.repeat(word.length - 1)} (${word.length} chữ cái)`;
    }
    document.getElementById('shooter-input').focus();
}

function spawnExplosion(x, y, color) {
    const colors = [color, '#FFCB08', '#F97316', '#FFFFFF'];
    for (let i = 0; i < 24; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 140 + 40;
        shooterState.particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 4.5 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 0.7 + Math.random() * 0.3
        });
    }
}

function playLaserSound() {
    if (!state.soundEnabled) return;
    try {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
    } catch (e) {}
}

function shooterGameLoop(timestamp) {
    if (!shooterState.isRunning || shooterState.isPaused) return;

    const dt = Math.min(0.05, (timestamp - shooterState.lastFrameTime) / 1000);
    shooterState.lastFrameTime = timestamp;

    // Spawn new word enemy periodically
    if (timestamp - shooterState.lastSpawnTime >= shooterState.spawnInterval && shooterState.enemies.length < 5) {
        spawnShooterEnemy();
        shooterState.lastSpawnTime = timestamp;
    }

    // Update stars
    shooterState.stars.forEach(s => {
        s.y += s.speed * dt;
        if (s.y > shooterState.height) {
            s.y = 0;
            s.x = Math.random() * shooterState.width;
        }
    });

    // Update enemies
    const dangerLineY = shooterState.height - 68;
    for (let i = shooterState.enemies.length - 1; i >= 0; i--) {
        const e = shooterState.enemies[i];
        e.y += e.vy * dt;
        e.wingPhase += dt * 10;

        if (e.y >= dangerLineY) {
            // Enemy breached defenses!
            shooterState.enemies.splice(i, 1);
            shooterState.lives -= 1;
            shooterState.combo = 1;
            playTone('wrong');
            spawnExplosion(e.x, dangerLineY, '#EF4444');
            shooterState.floatingTexts.push({
                x: e.x,
                y: dangerLineY - 20,
                text: `💥 Bỏ lỡ: ${e.wordObj.word} = ${e.wordObj.meaning}`,
                color: '#F87171',
                life: 1.8
            });
            updateShooterHUD();

            if (shooterState.lives <= 0) {
                endShooterGame();
                return;
            }
        }
    }

    // Update laser fade
    for (let i = shooterState.lasers.length - 1; i >= 0; i--) {
        shooterState.lasers[i].alpha -= dt * 5.5;
        if (shooterState.lasers[i].alpha <= 0) shooterState.lasers.splice(i, 1);
    }

    // Update particles
    for (let i = shooterState.particles.length - 1; i >= 0; i--) {
        const p = shooterState.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) shooterState.particles.splice(i, 1);
    }

    // Update floating texts
    for (let i = shooterState.floatingTexts.length - 1; i >= 0; i--) {
        const ft = shooterState.floatingTexts[i];
        ft.y -= 28 * dt;
        ft.life -= dt;
        if (ft.life <= 0) shooterState.floatingTexts.splice(i, 1);
    }

    drawShooterFrame();
    shooterState.animFrameId = requestAnimationFrame(shooterGameLoop);
}

function drawShooterFrame() {
    const canvas = document.getElementById('shooter-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = shooterState.width;
    const h = shooterState.height;

    // Deep Space Gradient Background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#020617');
    bgGrad.addColorStop(1, '#0F172A');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Stars
    shooterState.stars.forEach(s => {
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
    });

    // Danger Defense Line
    const dangerY = h - 68;
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.35)';
    ctx.setLineDash([8, 6]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, dangerY);
    ctx.lineTo(w, dangerY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Lasers
    shooterState.lasers.forEach(l => {
        ctx.save();
        ctx.strokeStyle = `rgba(56, 189, 248, ${l.alpha})`;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(l.x1, l.y1);
        ctx.lineTo(l.x2, l.y2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${l.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(l.x1, l.y1);
        ctx.lineTo(l.x2, l.y2);
        ctx.stroke();
        ctx.restore();
    });

    // Draw Space Chicken Enemies + Word Shields
    shooterState.enemies.forEach(e => {
        ctx.save();
        ctx.translate(e.x, e.y);

        // Flapping Space Chicken Wings
        const wingFlap = Math.sin(e.wingPhase) * 7;
        ctx.fillStyle = e.chickenColor;
        // Left wing
        ctx.beginPath();
        ctx.ellipse(-22, -16 + wingFlap * 0.4, 12, 6, -0.4, 0, Math.PI * 2);
        ctx.fill();
        // Right wing
        ctx.beginPath();
        ctx.ellipse(22, -16 + wingFlap * 0.4, 12, 6, 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Space Chicken Body
        ctx.fillStyle = '#FFFDF7';
        ctx.beginPath();
        ctx.arc(0, -18, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = e.chickenColor;
        ctx.stroke();

        // Red Comb on Head
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(0, -35, 5, 0, Math.PI * 2);
        ctx.fill();

        // Chicken Eyes & Beak
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(-5, -20, 2.2, 0, Math.PI * 2);
        ctx.arc(5, -20, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.moveTo(-4, -15);
        ctx.lineTo(4, -15);
        ctx.lineTo(0, -10);
        ctx.closePath();
        ctx.fill();

        // Target Lock Reticle if matched
        if (e.isLocked) {
            ctx.strokeStyle = '#22C55E';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, -18, 26, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Word Pill Badge below the Space Chicken
        const label = e.promptText.length > 26 ? e.promptText.slice(0, 25) + '…' : e.promptText;
        ctx.font = '800 14px Nunito, Inter, sans-serif';
        const textWidth = ctx.measureText(label).width;
        const pillW = Math.max(84, textWidth + 24);
        const pillH = 30;

        ctx.fillStyle = e.isLocked ? '#064E3B' : 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = e.isLocked ? '#22C55E' : '#FFCB08';
        ctx.lineWidth = e.isLocked ? 2.5 : 1.8;

        roundRect(ctx, -pillW / 2, 2, pillW, pillH, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = e.isLocked ? '#6EE7B7' : '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, 17);

        ctx.restore();
    });

    // Draw Player Starfighter at Bottom
    ctx.save();
    ctx.translate(shooterState.shipX, shooterState.shipY);
    ctx.rotate(shooterState.shipAngle * 0.45);

    // Thruster Flame
    const flameH = 12 + Math.random() * 8;
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.moveTo(-8, 16);
    ctx.lineTo(8, 16);
    ctx.lineTo(0, 16 + flameH);
    ctx.closePath();
    ctx.fill();

    // Spaceship Wings
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(26, 16);
    ctx.lineTo(0, 8);
    ctx.lineTo(-26, 16);
    ctx.closePath();
    ctx.fill();

    // Spaceship Hull
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.lineTo(12, 14);
    ctx.lineTo(-12, 14);
    ctx.closePath();
    ctx.fill();

    // Cockpit Glass
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(0, -2, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Draw Explosion Particles
    shooterState.particles.forEach(p => {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    });

    // Draw Floating Score / Alerts
    shooterState.floatingTexts.forEach(ft => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ft.life);
        ctx.font = '900 15px Nunito, Inter, sans-serif';
        ctx.fillStyle = ft.color;
        ctx.textAlign = 'center';
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
    });
}

function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

function endShooterGame() {
    shooterState.isRunning = false;
    recordStudyActivity();

    const overlay = document.getElementById('shooter-overlay');
    document.getElementById('shooter-overlay-emoji').textContent = '💥🛸';
    document.getElementById('shooter-overlay-title').textContent = 'Hết lượt bảo vệ!';
    document.getElementById('shooter-overlay-desc').textContent = 'Đàn gà không gian đã vượt qua phòng tuyến. Luyện tập thêm để phản xạ từ vựng IELTS nhanh hơn nhé!';
    document.getElementById('shooter-stat-score').textContent = shooterState.score;
    document.getElementById('shooter-stat-kills').textContent = `${shooterState.kills} từ`;
    document.getElementById('shooter-final-stats').classList.remove('hidden');

    const startBtn = document.getElementById('shooter-start-btn');
    startBtn.innerHTML = `<i data-lucide="rotate-ccw" class="w-5 h-5"></i> Chơi lại ngay`;
    startBtn.onclick = startShooterGame;

    overlay.classList.remove('hidden');
    lucide.createIcons();
}

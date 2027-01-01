import { allLectures } from './lectures/index.js';

/* ===== أيقونات Google Material Rounded (SVG مدمجة تعمل بدون إنترنت) ===== */
const ICONS = {
    check: '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',
    checkCircle: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>',
    close: '<path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z"/>',
    cancel: '<path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    replay: '<path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>',
    trash: '<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>',
    bulb: '<path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/>',
    quiz: '<path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>',
    flame: '<path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>',
    flag: '<path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z"/>',
    chevronLeft: '<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>',
    star: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
    help: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>',
    timer: '<path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42A8.962 8.962 0 0 0 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9a8.994 8.994 0 0 0 7.03-14.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/>'
};

const icon = (name, cls = 'icon icon-sm') =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/* ===== حالة التطبيق ===== */
let currentLectureIndex = 0;
let currentMode = 'quick';
let currentQuestions = [];
let currentIndex = 0;
let isTranslated = false;

let roundNumber = 1;
let wrongQuestionsQueue = [];
let sessionStats = { correct: 0, wrong: 0, streak: 0, bestStreak: 0 };

let animationTimeouts = [];
let countdownInterval = null;
let typeWriterActive = false;

let pendingConfirmAction = null;

function readStorage(key) {
    try { return localStorage.getItem(key); } catch { return null; }
}
function writeStorage(key, val) {
    try { localStorage.setItem(key, val); } catch {}
}
function removeStorage(key) {
    try { localStorage.removeItem(key); } catch {}
}

let userWaitTime = parseInt(readStorage('quiz_wait_time'), 10) || 5;

/* ===== حفظ التقدم ===== */
const PROGRESS_PREFIX = 'pharm_progress_';
const progressKey = (lecIdx, mode) => `${PROGRESS_PREFIX}${lecIdx}_${mode}`;

function loadProgress(lecIdx, mode) {
    try {
        const raw = readStorage(progressKey(lecIdx, mode));
        return raw ? JSON.parse(raw) : null;
    } catch { return null; }
}

function saveProgress() {
    const answers = {};
    const base = allLectures[currentLectureIndex].questions || [];
    const prev = loadProgress(currentLectureIndex, currentMode);
    if (prev && prev.answers) Object.assign(answers, prev.answers);
    currentQuestions.forEach(q => {
        if (q.userAnswerIndex !== null && q.userAnswerIndex !== undefined) {
            answers[q.id] = { a: q.userAnswerIndex, ok: q.userAnswerIndex === q.correct };
        }
    });
    if (currentMode === 'comprehensive') {
        wrongQuestionsQueue.forEach(q => { delete answers[q.id]; });
    }
    const inRound = currentMode === 'comprehensive' && roundNumber > 1;
    const data = {
        index: currentIndex,
        answers,
        round: roundNumber,
        wrongIds: wrongQuestionsQueue.map(q => q.id),
        queueIds: inRound ? currentQuestions.map(q => q.id) : null,
        stats: { correct: sessionStats.correct, wrong: sessionStats.wrong },
        completed: false,
        total: base.length,
        updatedAt: Date.now()
    };
    if (!Object.keys(answers).length && currentIndex === 0 && roundNumber === 1 && !wrongQuestionsQueue.length) {
        removeStorage(progressKey(currentLectureIndex, currentMode));
        return;
    }
    writeStorage(progressKey(currentLectureIndex, currentMode), JSON.stringify(data));
}

function markCompleted() {
    const prev = loadProgress(currentLectureIndex, currentMode) || {};
    prev.completed = true;
    prev.index = 0;
    prev.queueIds = null;
    prev.wrongIds = [];
    prev.round = 1;
    prev.updatedAt = Date.now();
    writeStorage(progressKey(currentLectureIndex, currentMode), JSON.stringify(prev));
}

function clearProgress(lecIdx, mode) {
    if (mode) removeStorage(progressKey(lecIdx, mode));
    else ['quick', 'comprehensive'].forEach(m => removeStorage(progressKey(lecIdx, m)));
}

function lectureProgressSummary(lecIdx) {
    const total = (allLectures[lecIdx].questions || []).length;
    let answered = 0, correct = 0, any = false, completedModes = 0;
    const modes = {};
    ['quick', 'comprehensive'].forEach(mode => {
        const p = loadProgress(lecIdx, mode);
        if (!p) { modes[mode] = null; return; }
        any = true;
        const ans = Object.values(p.answers || {});
        const ok = ans.filter(x => x.ok).length;
        modes[mode] = {
            answered: ans.length,
            correct: ok,
            completed: !!p.completed,
            percent: total ? Math.round((ans.length / total) * 100) : 0
        };
        answered += ans.length;
        correct += ok;
        if (p.completed) completedModes++;
    });
    const bestPercent = Math.max(modes.quick?.percent || 0, modes.comprehensive?.percent || 0);
    const uniqueAnswered = Math.min(total, Math.max(modes.quick?.answered || 0, modes.comprehensive?.answered || 0));
    return { total, answered, uniqueAnswered, correct, any, modes, bestPercent, completedModes };
}

function getLectureNumber(lec, index) {
    const range = (lec.title_en || '').match(/Lecture\s*(\d+)\s*(?:&|and)\s*(\d+)/i);
    if (range) return '\u2066' + range[1] + '&' + range[2] + '\u2069';
    const m = (lec.title_en || '').match(/Lecture\s*(\d+)/i);
    return m ? m[1] : String(index + 2);
}

/* ===== التهيئة وربط الأحداث ===== */
document.addEventListener('DOMContentLoaded', () => {
    renderLecturesGrid();
    syncTimerButtons();
    startTenMinuteFlash();

    document.getElementById('clear-all-btn')?.addEventListener('click', () => {
        openConfirmModal(
            'مسح كل التقدم؟',
            'متأكد إنك عاوز تمسح تقدمك وإجاباتك في كل المحاضرات؟',
            () => {
                allLectures.forEach((_, i) => clearProgress(i));
                renderLecturesGrid();
            }
        );
    });

    document.getElementById('exit-quiz-btn')?.addEventListener('click', goHome);
    document.getElementById('translate-btn')?.addEventListener('click', toggleTranslation);
    document.getElementById('skip-review-btn')?.addEventListener('click', skipToQuestion);
    document.getElementById('prev-btn')?.addEventListener('click', goPrev);
    document.getElementById('next-btn')?.addEventListener('click', goNext);

    document.getElementById('win-restart-btn')?.addEventListener('click', restartCurrent);
    document.getElementById('win-home-btn')?.addEventListener('click', goHome);

    document.getElementById('confirm-cancel-btn')?.addEventListener('click', closeConfirmModal);
    document.getElementById('confirm-ok-btn')?.addEventListener('click', () => {
        const fn = pendingConfirmAction;
        closeConfirmModal();
        if (typeof fn === 'function') fn();
    });
    document.getElementById('confirm-overlay')?.addEventListener('click', (e) => {
        if (e.target.id === 'confirm-overlay') closeConfirmModal();
    });

    document.querySelectorAll('#timer-segmented .timer-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            changeTimerDuration(parseInt(btn.dataset.sec, 10));
        });
    });

    document.getElementById('lecture-seekbar')?.addEventListener('click', (e) => {
        const seg = e.target.closest('[data-jump]');
        if (!seg) return;
        const idx = parseInt(seg.dataset.jump, 10);
        const card = document.getElementById(`lecture-card-${idx}`);
        if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.remove('highlight-pulse');
            void card.offsetWidth;
            card.classList.add('highlight-pulse');
        }
    });

    document.getElementById('lectures-grid')?.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-action]');
        if (!actionBtn) return;
        const idx = parseInt(actionBtn.dataset.index, 10);
        const action = actionBtn.dataset.action;
        if (action === 'start') {
            startMode(idx, actionBtn.dataset.mode);
        } else if (action === 'reset') {
            openConfirmModal(
                'مسح تقدم المحاضرة؟',
                `متأكد إنك عاوز تمسح تقدم "${allLectures[idx].title_ar}" في الوضعين؟`,
                () => {
                    clearProgress(idx);
                    renderLecturesGrid();
                }
            );
        }
    });

    document.addEventListener('keydown', onKeyDown);
});

function openConfirmModal(title, desc, onConfirm) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-desc').textContent = desc;
    pendingConfirmAction = onConfirm;
    document.getElementById('confirm-overlay').classList.add('open');
}

function closeConfirmModal() {
    pendingConfirmAction = null;
    document.getElementById('confirm-overlay').classList.remove('open');
}

function startTenMinuteFlash() {
    setInterval(() => {
        const watermark = document.getElementById('flash-watermark');
        if (watermark) {
            watermark.classList.add('show-flash');
            setTimeout(() => watermark.classList.remove('show-flash'), 500);
        }
    }, 10 * 60 * 1000);
}

function onKeyDown(e) {
    if (document.getElementById('confirm-overlay')?.classList.contains('open')) {
        if (e.key === 'Escape') closeConfirmModal();
        return;
    }
    const quizActive = document.getElementById('quiz-screen')?.classList.contains('active');
    if (!quizActive) return;

    if (['1', '2', '3', '4'].includes(e.key)) {
        const btns = document.querySelectorAll('#opt-box .option-btn:not(:disabled)');
        const btn = btns[parseInt(e.key, 10) - 1];
        if (btn) btn.click();
    } else if (e.key === 'ArrowLeft') {
        const next = document.getElementById('next-btn');
        if (next && !next.disabled) goNext();
    } else if (e.key === 'ArrowRight') {
        if (currentIndex > 0) goPrev();
    }
}

function syncTimerButtons() {
    document.querySelectorAll('#timer-segmented .timer-pill').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.sec, 10) === userWaitTime);
    });
}

function changeTimerDuration(seconds) {
    userWaitTime = seconds || 5;
    writeStorage('quiz_wait_time', String(userWaitTime));
    syncTimerButtons();
}

/* ===== الشاشة الرئيسية وشريط الـ Seekbar المقسم ===== */
function renderLecturesGrid() {
    const grid = document.getElementById('lectures-grid');
    const seekbar = document.getElementById('lecture-seekbar');
    grid.innerHTML = '';
    seekbar.innerHTML = '';

    let totUniqueAnswered = 0, totQuestions = 0, anyProgress = false;

    allLectures.forEach((lec, index) => {
        const s = lectureProgressSummary(index);
        totUniqueAnswered += s.uniqueAnswered;
        totQuestions += s.total;
        if (s.any) anyProgress = true;

        const lecNum = getLectureNumber(lec, index);
        const isDone = s.completedModes > 0 || s.bestPercent === 100;
        const isInProgress = !isDone && s.bestPercent > 0;

        // بناء مقطع الـ Seekbar للمحاضرة
        const seg = document.createElement('button');
        seg.type = 'button';
        seg.className = `seek-segment ${isDone ? 'done' : isInProgress ? 'active-prog' : ''}`;
        seg.dataset.jump = String(index);
        seg.title = `${lec.title_ar} — ${s.bestPercent}%`;
        seg.setAttribute('aria-label', `${lec.title_ar}، التقدم ${s.bestPercent}%`);
        seg.innerHTML = `
            <span class="seek-fill" style="width:${s.bestPercent}%"></span>
            <span class="seek-fill-bar" style="width:${s.bestPercent}%"></span>
            <span class="seek-label">${isDone ? icon('check', 'icon icon-xs') : lecNum}<span class="seek-pct">${s.bestPercent}%</span></span>
        `;
        seekbar.appendChild(seg);

        // بناء بطاقة المحاضرة
        const statusChip = s.completedModes === 2
            ? `<span class="chip green">${icon('check', 'icon icon-xs')} مكتملة</span>`
            : s.completedModes === 1
                ? `<span class="chip green">${icon('check', 'icon icon-xs')} وضع مكتمل</span>`
                : s.any
                    ? `<span class="chip gold">${icon('timer', 'icon icon-xs')} قيد التقدم</span>`
                    : `<span class="chip blue">${icon('star', 'icon icon-xs')} جديدة</span>`;

        const quickLabel = s.modes.quick?.completed
            ? `${icon('replay')} <span>إعادة المراجعة</span>`
            : s.modes.quick
                ? `${icon('play')} <span>متابعة (${s.modes.quick.percent}%)</span>`
                : `${icon('bulb')} <span>مراجعة وحل</span>`;

        const compLabel = s.modes.comprehensive?.completed
            ? `${icon('replay')} <span>إعادة الاختبار</span>`
            : s.modes.comprehensive
                ? `${icon('play')} <span>متابعة (${s.modes.comprehensive.percent}%)</span>`
                : `${icon('quiz')} <span>اختبار شامل</span>`;

        const card = document.createElement('article');
        card.id = `lecture-card-${index}`;
        card.className = `lecture-card ${isDone ? 'completed' : ''}`;
        card.innerHTML = `
            <div class="lecture-card-top">
                <div class="lecture-emblem">${isDone ? icon('check', 'icon icon-lg') : lecNum}</div>
                <div class="lecture-card-info">
                    <h3 class="lecture-title-ar">${lec.title_ar}</h3>
                    <p class="lecture-title-en">${lec.title_en}</p>
                </div>
                ${s.any ? `
                    <button class="icon-danger-btn sm" data-action="reset" data-index="${index}" title="مسح تقدم المحاضرة" aria-label="مسح تقدم المحاضرة">
                        ${icon('trash', 'icon icon-xs')}
                    </button>` : ''}
            </div>
            <div class="lecture-badges">
                ${statusChip}
                <span class="chip">${icon('help', 'icon icon-xs')} ${s.total} سؤال</span>
                ${s.answered ? `<span class="chip green">${icon('checkCircle', 'icon icon-xs')} ${s.correct} صح</span>` : ''}
            </div>
            <div class="card-progress-block">
                <div class="card-progress-meta">
                    <span>التقدم</span>
                    <span class="pct">${s.bestPercent}%</span>
                </div>
                <div class="card-progress-track">
                    <div class="card-progress-fill ${s.bestPercent === 100 ? 'done' : ''}" style="width:${s.bestPercent}%"></div>
                </div>
            </div>
            <div class="card-buttons-row">
                <button class="btn-3d btn-blue btn-sm" data-action="start" data-index="${index}" data-mode="quick">${quickLabel}</button>
                <button class="btn-3d btn-green btn-sm" data-action="start" data-index="${index}" data-mode="comprehensive">${compLabel}</button>
            </div>
        `;
        grid.appendChild(card);
    });

    const overallPct = totQuestions ? Math.round((totUniqueAnswered / totQuestions) * 100) : 0;
    document.getElementById('lectures-count-badge').textContent = `${allLectures.length} محاضرات`;
    document.getElementById('topbar-pct-val').textContent = `${overallPct}%`;
    document.getElementById('seekbar-meta').textContent = `${totUniqueAnswered} / ${totQuestions} سؤال`;
    document.getElementById('clear-all-btn').style.display = anyProgress ? 'inline-flex' : 'none';
}

/* ===== المؤقت والحركات ===== */
function clearAllAnimations() {
    animationTimeouts.forEach(clearTimeout);
    animationTimeouts = [];
    if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
    typeWriterActive = false;
    const cdBox = document.getElementById('countdown-box');
    if (cdBox) cdBox.style.display = 'none';
}

function skipToQuestion() {
    clearAllAnimations();
    revealQuestionView(currentQuestions[currentIndex]);
}

function toggleTranslation() {
    isTranslated = !isTranslated;
    document.getElementById('translate-btn-label').textContent = isTranslated ? 'عربي' : 'EN';
    updateNoteTitle();

    const data = currentQuestions[currentIndex];
    if (!data) return;
    const questionCard = document.getElementById('question-card');
    if (questionCard && questionCard.style.display === 'block') {
        showQuestionOptions(data);
        if (data.userAnswerIndex !== null) showExplanationBox(data);
    } else {
        loadQuestionUI();
    }
}

function updateNoteTitle() {
    const noteTitle = document.getElementById('note-title');
    if (noteTitle) {
        noteTitle.innerHTML = `${icon('bulb', 'icon icon-sm')} <span>${isTranslated ? 'ملاحظة توضيحية:' : 'Explanation Note:'}</span>`;
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function goHome() {
    clearAllAnimations();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('home-screen').classList.add('active');
    document.getElementById('win-overlay').classList.remove('open');
    document.getElementById('translate-btn').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
    renderLecturesGrid();
}

function restartCurrent() {
    clearProgress(currentLectureIndex, currentMode);
    document.getElementById('win-overlay').classList.remove('open');
    startMode(currentLectureIndex, currentMode);
}

function startMode(lectureIndex, mode) {
    currentMode = mode;
    currentLectureIndex = lectureIndex;
    const lecture = allLectures[currentLectureIndex];
    const baseQuestions = lecture.questions ? JSON.parse(JSON.stringify(lecture.questions)) : [];

    let saved = loadProgress(lectureIndex, mode);
    if (saved && saved.completed) {
        clearProgress(lectureIndex, mode);
        saved = null;
    }

    roundNumber = saved?.round || 1;
    sessionStats = { correct: saved?.stats?.correct || 0, wrong: saved?.stats?.wrong || 0, streak: 0, bestStreak: 0 };
    wrongQuestionsQueue = [];

    let pool = baseQuestions;
    if (saved?.queueIds?.length) {
        const byId = Object.fromEntries(baseQuestions.map(q => [q.id, q]));
        const queued = saved.queueIds.map(id => byId[id]).filter(Boolean);
        if (queued.length) pool = queued;
    }

    currentQuestions = pool.map(q => {
        q.shuffledIndices = mode === 'quick'
            ? Array.from(Array(q.opts_en.length).keys())
            : shuffleArray(Array.from(Array(q.opts_en.length).keys()));
        const prevAns = saved?.answers?.[q.id];
        q.userAnswerIndex = prevAns ? prevAns.a : null;
        return q;
    });

    if (saved?.wrongIds?.length && mode === 'comprehensive') {
        const byId = Object.fromEntries(currentQuestions.map(q => [q.id, q]));
        wrongQuestionsQueue = saved.wrongIds.map(id => byId[id]).filter(Boolean);
    }

    currentIndex = Math.min(saved?.index || 0, Math.max(0, currentQuestions.length - 1));

    const transBtn = document.getElementById('translate-btn');
    if (mode === 'comprehensive') {
        transBtn.classList.remove('hidden');
    } else {
        transBtn.classList.add('hidden');
        isTranslated = false;
        document.getElementById('translate-btn-label').textContent = 'EN';
    }

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('quiz-screen').classList.add('active');
    window.scrollTo({ top: 0, behavior: 'auto' });

    updateNoteTitle();
    document.getElementById('note-box').style.display = 'none';
    loadQuestionUI();
}

function updateScoreBar() {
    const bar = document.getElementById('score-bar');
    if (!bar) return;
    bar.innerHTML = `
        <span class="score-chip ok">${icon('check', 'icon icon-xs')} ${sessionStats.correct}</span>
        <span class="score-chip bad">${icon('close', 'icon icon-xs')} ${sessionStats.wrong}</span>
        ${sessionStats.streak >= 2 ? `<span class="score-chip streak">${icon('flame', 'icon icon-xs')} ${sessionStats.streak}</span>` : ''}
    `;
}

function loadQuestionUI() {
    clearAllAnimations();
    saveProgress();
    updateScoreBar();
    const lecture = allLectures[currentLectureIndex];

    document.getElementById('lecture-tag').textContent = lecture.title_ar;
    document.getElementById('quiz-mode-label').textContent = currentMode === 'comprehensive'
        ? `اختبار شامل — الجولة ${roundNumber}`
        : 'مراجعة وحل';

    const noteBox = document.getElementById('note-box');
    const questionCard = document.getElementById('question-card');
    const optBox = document.getElementById('opt-box');
    const quickReviewBox = document.getElementById('quick-review-box');

    noteBox.style.display = 'none';
    questionCard.style.display = 'none';
    optBox.style.display = 'none';
    quickReviewBox.style.display = 'none';

    if (currentQuestions.length === 0) {
        document.getElementById('q-txt').textContent = 'لا توجد أسئلة متاحة حالياً.';
        questionCard.style.display = 'block';
        optBox.innerHTML = '';
        return;
    }

    const data = currentQuestions[currentIndex];
    const total = currentQuestions.length;
    const currentNum = currentIndex + 1;

    document.getElementById('counter').textContent = `${currentNum} / ${total}`;
    document.getElementById('bar').style.width = `${(currentNum / total) * 100}%`;

    const countdownBox = document.getElementById('countdown-box');
    const transBtn = document.getElementById('translate-btn');

    optBox.innerHTML = '';
    document.getElementById('prev-btn').disabled = (currentIndex === 0);
    const nextBtn = document.getElementById('next-btn');
    const isAnswered = data.userAnswerIndex !== null;
    nextBtn.disabled = !isAnswered;
    nextBtn.innerHTML = (currentIndex === total - 1)
        ? `<span>إنهاء</span> ${icon('flag', 'icon icon-sm')}`
        : `<span>التالي</span> ${icon('chevronLeft', 'icon icon-sm')}`;

    if (currentMode === 'quick') {
        const enTextDiv = document.getElementById('typewriter-text-en');
        const arTextDiv = document.getElementById('typewriter-text-ar');
        enTextDiv.textContent = '';
        arTextDiv.textContent = '';
        countdownBox.style.display = 'none';
        if (!isAnswered) transBtn.classList.add('hidden');

        if (isAnswered) {
            revealQuestionView(data);
        } else {
            quickReviewBox.style.display = 'flex';
            typeWriterActive = true;
            const enText = data.info_en || '';
            const arText = data.info_ar || '';
            let i = 0, j = 0;

            (function typeEN() {
                if (i < enText.length && typeWriterActive) {
                    enTextDiv.textContent += enText.charAt(i);
                    i++;
                    animationTimeouts.push(setTimeout(typeEN, 16));
                }
            })();
            (function typeAR() {
                if (j < arText.length && typeWriterActive) {
                    arTextDiv.textContent += arText.charAt(j);
                    j++;
                    animationTimeouts.push(setTimeout(typeAR, 16));
                }
            })();

            const typingDuration = Math.max(enText.length, arText.length) * 16;
            animationTimeouts.push(setTimeout(() => {
                if (!typeWriterActive) return;
                let timeLeft = userWaitTime;
                const countdownNum = document.getElementById('countdown-num');
                countdownNum.textContent = timeLeft;
                countdownBox.style.display = 'inline-flex';
                countdownInterval = setInterval(() => {
                    timeLeft--;
                    if (timeLeft > 0) {
                        countdownNum.textContent = timeLeft;
                    } else {
                        clearInterval(countdownInterval);
                        countdownInterval = null;
                        revealQuestionView(data);
                    }
                }, 1000);
            }, typingDuration + 200));
        }
    } else {
        revealQuestionView(data);
    }
}

function revealQuestionView(data) {
    if (!data) return;
    clearAllAnimations();
    const quickReviewBox = document.getElementById('quick-review-box');
    const questionCard = document.getElementById('question-card');
    const optBox = document.getElementById('opt-box');
    const transBtn = document.getElementById('translate-btn');

    if (quickReviewBox) quickReviewBox.style.display = 'none';
    if (transBtn) transBtn.classList.remove('hidden');

    questionCard.style.display = 'block';
    optBox.style.display = 'grid';
    showQuestionOptions(data);
    if (data.userAnswerIndex !== null) showExplanationBox(data);
}

function renderQuestionStem(el, text) {
    el.textContent = '';
    const parts = String(text || '').split(/\*([^*]+)\*/g);
    for (let i = 0; i < parts.length; i++) {
        if (!parts[i]) continue;
        if (i % 2 === 1) {
            const cue = document.createElement('span');
            cue.className = 'q-cue';
            cue.textContent = parts[i];
            el.appendChild(cue);
        } else {
            el.appendChild(document.createTextNode(parts[i].replace(/\*/g, '')));
        }
    }
}

function showQuestionOptions(qData) {
    const qTxt = document.getElementById('q-txt');
    const optBox = document.getElementById('opt-box');

    renderQuestionStem(qTxt, isTranslated ? qData.q_ar : qData.q_en);
    qTxt.style.direction = isTranslated ? 'rtl' : 'ltr';
    qTxt.style.textAlign = isTranslated ? 'right' : 'left';

    const options = isTranslated ? qData.opts_ar : qData.opts_en;
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    optBox.innerHTML = '';
    qData.shuffledIndices.forEach((originalIdx, pos) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.style.direction = isTranslated ? 'rtl' : 'ltr';

        const keycap = document.createElement('span');
        keycap.className = 'opt-keycap';
        keycap.textContent = letters[pos] || (pos + 1);

        const label = document.createElement('span');
        label.className = 'opt-text';
        label.textContent = options[originalIdx];

        const status = document.createElement('span');
        status.className = 'opt-status';

        btn.append(keycap, label, status);

        if (qData.userAnswerIndex !== null) {
            btn.disabled = true;
            if (originalIdx === qData.correct) {
                btn.classList.add('correct');
                status.innerHTML = icon('checkCircle', 'icon icon-sm');
            } else if (originalIdx === qData.userAnswerIndex) {
                btn.classList.add('wrong');
                status.innerHTML = icon('cancel', 'icon icon-sm');
            }
        } else {
            btn.addEventListener('click', () => selectOption(btn, originalIdx, qData));
        }
        optBox.appendChild(btn);
    });
}

function selectOption(selectedBtn, originalIdx, qData) {
    const allBtns = document.getElementById('opt-box').querySelectorAll('.option-btn');

    if (currentMode === 'quick') {
        if (originalIdx === qData.correct) {
            qData.userAnswerIndex = originalIdx;
            sessionStats.correct++;
            sessionStats.streak++;
            sessionStats.bestStreak = Math.max(sessionStats.bestStreak, sessionStats.streak);
            selectedBtn.classList.add('correct');
            const st = selectedBtn.querySelector('.opt-status');
            if (st) st.innerHTML = icon('checkCircle', 'icon icon-sm');
            allBtns.forEach(b => { b.disabled = true; });
            document.getElementById('next-btn').disabled = false;
            showExplanationBox(qData);
        } else {
            sessionStats.wrong++;
            sessionStats.streak = 0;
            selectedBtn.classList.add('wrong');
            const st = selectedBtn.querySelector('.opt-status');
            if (st) st.innerHTML = icon('cancel', 'icon icon-sm');
            selectedBtn.disabled = true;
        }
    } else {
        qData.userAnswerIndex = originalIdx;
        if (originalIdx === qData.correct) {
            sessionStats.correct++;
            sessionStats.streak++;
            sessionStats.bestStreak = Math.max(sessionStats.bestStreak, sessionStats.streak);
        } else {
            sessionStats.wrong++;
            sessionStats.streak = 0;
            if (!wrongQuestionsQueue.find(q => q.id === qData.id)) wrongQuestionsQueue.push(qData);
        }
        qData.shuffledIndices.forEach((idx, pos) => {
            const btn = allBtns[pos];
            const st = btn.querySelector('.opt-status');
            if (idx === qData.correct) {
                btn.classList.add('correct');
                if (st) st.innerHTML = icon('checkCircle', 'icon icon-sm');
            } else if (idx === qData.userAnswerIndex) {
                btn.classList.add('wrong');
                if (st) st.innerHTML = icon('cancel', 'icon icon-sm');
            }
            btn.disabled = true;
        });
        document.getElementById('next-btn').disabled = false;
        showExplanationBox(qData);
    }
    updateScoreBar();
    saveProgress();
}

function showExplanationBox(qData) {
    const note = isTranslated ? qData.note_ar : qData.note_en;
    const noteBox = document.getElementById('note-box');
    if (note) {
        updateNoteTitle();
        noteBox.style.display = 'block';
        document.getElementById('note-content').textContent = note;
        noteBox.style.direction = isTranslated ? 'rtl' : 'ltr';
        noteBox.style.textAlign = isTranslated ? 'right' : 'left';
    } else {
        noteBox.style.display = 'none';
    }
}

function goPrev() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestionUI();
    }
}

function goNext() {
    if (currentIndex < currentQuestions.length - 1) {
        currentIndex++;
        loadQuestionUI();
    } else if (currentMode === 'comprehensive' && wrongQuestionsQueue.length > 0) {
        roundNumber++;
        currentQuestions = wrongQuestionsQueue.map(q => {
            q.userAnswerIndex = null;
            q.shuffledIndices = shuffleArray(Array.from(Array(q.opts_en.length).keys()));
            return q;
        });
        wrongQuestionsQueue = [];
        currentIndex = 0;
        saveProgress();
        loadQuestionUI();
    } else {
        markCompleted();
        const total = sessionStats.correct + sessionStats.wrong;
        const acc = total ? Math.round((sessionStats.correct / total) * 100) : 100;
        document.getElementById('win-stats').innerHTML = `
            <div class="win-stat-card ok"><span class="win-stat-num">${sessionStats.correct}</span><span class="win-stat-lbl">صح</span></div>
            <div class="win-stat-card bad"><span class="win-stat-num">${sessionStats.wrong}</span><span class="win-stat-lbl">غلط</span></div>
            <div class="win-stat-card blue"><span class="win-stat-num">${acc}%</span><span class="win-stat-lbl">الدقة</span></div>
            <div class="win-stat-card gold"><span class="win-stat-num">${sessionStats.bestStreak}</span><span class="win-stat-lbl">أطول سلسلة</span></div>
        `;
        document.getElementById('win-overlay').classList.add('open');

        const fireConfetti = () => {
            if (typeof confetti === 'function') {
                confetti({ particleCount: 150, spread: 75, origin: { y: 0.6 }, disableForReducedMotion: true });
            }
        };
        if (typeof confetti === 'function') fireConfetti();
        else {
            const sc = document.createElement('script');
            sc.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
            sc.onload = fireConfetti;
            document.head.appendChild(sc);
        }
    }
}

// ==========================================================================
// Zatouna — Pharmaceutics I, lectures 6-12
// Shell, styling and screens follow the Scientific Writing Practical site.
// English is the default language; the button reveals the Arabic translation.
// ==========================================================================
let currentLang = 'en';
let currentLectureId = null;
let currentIndex = 0;

const uiStrings = {
    en: {
        pill: "Zatouna",
        subtitle: "Lectures 6 to 12 — key points and guaranteed questions",
        revTitle: "Revision",
        quizTitle: "Questions",
        termsTitle: "Terminology",
        answer: "Answer",
        hint: "From the doctor's words",
        prev: "Previous",
        next: "Next",
        revBtn: "Revision",
        solveBtn: "Questions",
        noQuestions: "No questions for this lecture yet.",
        pointWord: "points",
        termWord: "terms",
        qWord: "questions",
        termCol: "Term",
        defCol: "Definition"
    },
    ar: {
        pill: "زتونة الفاينل",
        subtitle: "المحاضرات 6 إلى 12 — النقاط المهمة والأسئلة المضمونة",
        revTitle: "المراجعة",
        quizTitle: "الأسئلة",
        termsTitle: "المصطلحات",
        answer: "الإجابة",
        hint: "من كلام الدكتورة",
        prev: "السابق",
        next: "التالي",
        revBtn: "الشرح",
        solveBtn: "الأسئلة",
        noQuestions: "لا توجد أسئلة لهذه المحاضرة.",
        pointWord: "نقطة",
        termWord: "مصطلح",
        qWord: "سؤال",
        termCol: "المصطلح",
        defCol: "التعريف"
    }
};

const CARD_COLORS = ['duo-card-blue', 'duo-card-green', 'duo-card-orange', 'duo-card-purple'];
const SECTION_COLORS = ['#1CB0F6', '#58CC02', '#FF9600', '#CE82FF', '#FF4B4B'];

function t() { return uiStrings[currentLang]; }

function esc(str) {
    return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function formatText(str) {
    if (str == null) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\*\*(.+?)\*\*/g, '<span class="hl-correct">$1</span>')
        .replace(/\*(.+?)\*/g, '<span class="hl-pink">$1</span>');
}

// ==========================================================================
// Language
// ==========================================================================
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    const root = document.getElementById('html-root');
    root.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    root.lang = currentLang;
    document.getElementById('lang-fab-label').innerText = currentLang === 'en' ? 'AR' : 'EN';

    if (document.getElementById('revision-screen').classList.contains('active')) {
        renderRevision();
    } else if (document.getElementById('quiz-screen').classList.contains('active')) {
        renderQuestion();
    } else {
        renderHome();
    }
}

// ==========================================================================
// Navigation
// ==========================================================================
function navigateToScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');
    window.scrollTo(0, 0);
}

function goHome() {
    currentLectureId = null;
    navigateToScreen('home-screen');
    renderHome();
}

// ==========================================================================
// Home: one card per lecture
// ==========================================================================
const ARROW = '<svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg>';

function renderHome() {
    document.getElementById('home-pill').innerText = t().pill;
    document.getElementById('home-subtitle').innerText = t().subtitle;
    const grid = document.getElementById('home-grid');
    grid.innerHTML = '';

    allLectures.forEach((lec, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'duo-card ' + CARD_COLORS[i % CARD_COLORS.length];
        btn.setAttribute('onclick', "openRevision('" + lec.id + "')");
        btn.innerHTML =
            '<div class="card-icon-bubble"><span style="font-weight:900;font-size:24px;">' + lec.num + '</span></div>' +
            '<div class="card-content"><h2>' + esc(lec.title[currentLang]) + '</h2>' +
            '<p>' + lec.points.length + ' ' + t().pointWord + ' · ' +
            lec.terms.length + ' ' + t().termWord + ' · ' +
            lec.questions.length + ' ' + t().qWord + '</p></div>' +
            '<span class="card-arrow">' + ARROW + '</span>';
        grid.appendChild(btn);
    });
}

// ==========================================================================
// Revision screen: the doctor's key points, then the terminology block
// ==========================================================================
function openRevision(lecId) {
    currentLectureId = lecId;
    navigateToScreen('revision-screen');
    renderRevision();
}

function renderRevision() {
    const lec = allLectures.find(l => l.id === currentLectureId);
    if (!lec) return;

    document.getElementById('rev-title').innerText = t().revTitle + ' — ' + lec.title[currentLang];
    document.getElementById('rev-to-solve').innerText = t().solveBtn;

    const board = document.getElementById('revision-board');
    let html = '';

    lec.points.forEach((p, index) => {
        const color = SECTION_COLORS[index % SECTION_COLORS.length];
        let items = '';
        p.bullets[currentLang].forEach(b => { items += '<li>' + esc(b) + '</li>'; });

        let tableHTML = '';
        if (p.table) {
            const tb = p.table[currentLang];
            let head = '';
            tb.head.forEach(h => { head += '<th>' + esc(h) + '</th>'; });
            let rows = '';
            tb.rows.forEach(r => {
                rows += '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>';
            });
            tableHTML = '<div class="rev-table-wrap"><table class="rev-table"><thead><tr>' + head +
                        '</tr></thead><tbody>' + rows + '</tbody></table></div>';
        }

        html +=
            '<div class="rev-section-card" style="border-color:' + color + '; box-shadow:0 4px 0 ' + color + ';">' +
                '<div class="rev-section-title" style="background:' + color + ';">' +
                    '<span class="essay-q-num">' + p.n + '</span>' +
                    '<span>' + esc(p.title[currentLang]) + '</span>' +
                '</div>' +
                '<div class="rev-section-body">' +
                    '<p class="rev-para">' + esc(p.para[currentLang]) + '</p>' +
                    (items ? '<ul class="rev-bullets" style="--dot:' + color + ';">' + items + '</ul>' : '') +
                    tableHTML +
                '</div>' +
            '</div>';
    });

    if (lec.terms.length) {
        let rows = '';
        lec.terms.forEach(term => {
            rows += '<tr><th scope="row">' + esc(term.name) + '</th><td>' + esc(term.def) + '</td></tr>';
        });
        html +=
            '<div class="rev-section-card" style="border-color:#CE82FF; box-shadow:0 4px 0 #CE82FF;">' +
                '<div class="rev-section-title" style="background:#CE82FF;">' + t().termsTitle + '</div>' +
                '<div class="rev-section-body">' +
                    '<div class="rev-table-wrap"><table class="rev-table terms-table"><thead><tr><th>' +
                        t().termCol + '</th><th>' + t().defCol + '</th></tr></thead><tbody>' + rows +
                    '</tbody></table></div>' +
                '</div>' +
            '</div>';
    }

    board.innerHTML = html;
}

// ==========================================================================
// Solving screen: the guaranteed questions with their answers
// ==========================================================================
function startSolving(lecId) {
    currentLectureId = lecId;
    const lec = allLectures.find(l => l.id === currentLectureId);
    if (!lec || !lec.questions.length) { alert(t().noQuestions); return; }
    currentIndex = 0;
    navigateToScreen('quiz-screen');
    renderQuestion();
}

function renderQuestion() {
    const lec = allLectures.find(l => l.id === currentLectureId);
    if (!lec) return;
    const q = lec.questions[currentIndex];
    const total = lec.questions.length;

    document.getElementById('quiz-title').innerText = t().quizTitle + ' — ' + lec.title[currentLang];
    document.getElementById('quiz-to-rev').innerText = t().revBtn;
    document.getElementById('counter').innerText = (currentIndex + 1) + ' / ' + total;
    document.getElementById('prev-label').innerText = t().prev;
    document.getElementById('next-label').innerText = t().next;
    document.getElementById('hint-title').innerText = t().hint;
    document.getElementById('ans-label').innerText = t().answer;

    const qTxt = document.getElementById('q-txt');
    qTxt.setAttribute('dir', 'ltr');
    qTxt.innerHTML = formatText(q.stem);

    const optBox = document.getElementById('opt-box');
    optBox.innerHTML = '';
    optBox.dataset.answered = '0';
    q.options.forEach((o, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'option-btn';
        b.setAttribute('dir', 'ltr');
        b.innerHTML = '<span class="opt-letter">' + 'ABCD'[i] + '</span><span class="opt-text">' + formatText(o.text) + '</span>';
        b.addEventListener('click', () => selectOption(b, i));
        optBox.appendChild(b);
    });

    const ansBox = document.getElementById('ans-box');
    ansBox.classList.remove('open');
    const ansText = document.getElementById('ans-text');
    ansText.setAttribute('dir', 'ltr');
    ansText.innerHTML = formatText(q.ans);

    const hint = document.getElementById('hint-content');
    hint.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    hint.innerHTML = formatText(q.hint[currentLang]);
    document.getElementById('hint-box').style.display = q.hint[currentLang] ? 'block' : 'none';

    document.getElementById('prev-btn').disabled = currentIndex === 0;
    document.getElementById('next-btn').disabled = currentIndex === total - 1;
    document.querySelector('.quiz-scroll-body').scrollTop = 0;
}

function selectOption(btn, index) {
    const lec = allLectures.find(l => l.id === currentLectureId);
    const q = lec.questions[currentIndex];
    const optBox = document.getElementById('opt-box');
    if (optBox.dataset.answered === '1') return;
    optBox.dataset.answered = '1';

    Array.from(optBox.children).forEach((b, i) => {
        if (q.options[i].correct) b.classList.add('opt-correct');
        else if (b === btn) b.classList.add('opt-wrong');
    });
    document.getElementById('ans-box').classList.add('open');
}

function goPrev() {
    if (currentIndex > 0) { currentIndex--; renderQuestion(); }
}

function goNext() {
    const lec = allLectures.find(l => l.id === currentLectureId);
    if (lec && currentIndex < lec.questions.length - 1) { currentIndex++; renderQuestion(); }
}

// ==========================================================================
// Boot
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    renderHome();
});

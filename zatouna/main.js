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
        tapReveal: "Tap to reveal the term",
        tapHide: "Tap to hide"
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
        tapReveal: "اضغط لتعرف المصطلح",
        tapHide: "اضغط للإخفاء"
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
        p.bullets[currentLang].forEach(b => {
            items += '<li>' + esc(b) + '</li>';
        });
        html +=
            '<div class="rev-section-card" style="border-color:' + color + '; box-shadow:0 4px 0 ' + color + ';">' +
                '<div class="rev-section-title" style="background:' + color + ';">' +
                    '<span class="essay-q-num">' + p.n + '</span>' +
                    '<span>' + esc(p.title[currentLang]) + '</span>' +
                '</div>' +
                '<div class="rev-section-body">' +
                    '<ul class="rev-bullets" style="--dot:' + color + ';">' + items + '</ul>' +
                '</div>' +
            '</div>';
    });

    if (lec.terms.length) {
        let termsHTML =
            '<div class="rev-section-card" style="border-color:#CE82FF; box-shadow:0 4px 0 #CE82FF;">' +
                '<div class="rev-section-title" style="background:#CE82FF;">' + t().termsTitle + '</div>' +
                '<div class="rev-section-body">';
        lec.terms.forEach(term => {
            termsHTML +=
                '<div class="rev-flip-card term-card" role="button" tabindex="0" onclick="this.classList.toggle(\'open\')" style="border-inline-start:5px solid #CE82FF;">' +
                    '<div class="term-def">' + esc(term.def) + '</div>' +
                    '<div class="term-curtain">' +
                        '<span class="term-name">' + esc(term.name) + '</span>' +
                        '<span class="term-cta">' +
                            '<span class="cta-closed">' + t().tapReveal + '</span>' +
                            '<span class="cta-open">' + t().tapHide + '</span>' +
                            '<span class="rev-flip-icon">▾</span>' +
                        '</span>' +
                    '</div>' +
                '</div>';
        });
        termsHTML += '</div></div>';
        html += termsHTML;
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
    qTxt.textContent = q.stem;

    const ansBox = document.getElementById('ans-box');
    ansBox.classList.remove('open');
    const ansText = document.getElementById('ans-text');
    ansText.setAttribute('dir', 'ltr');
    ansText.textContent = q.ans;

    const hint = document.getElementById('hint-content');
    hint.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    hint.textContent = q.hint[currentLang];
    document.getElementById('hint-box').style.display = q.hint[currentLang] ? 'block' : 'none';

    document.getElementById('prev-btn').disabled = currentIndex === 0;
    document.getElementById('next-btn').disabled = currentIndex === total - 1;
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

// 1. SISTEM NAVIGASI
const pages = document.querySelectorAll('.page');
function switchPage(targetPageId) {
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(`page-${targetPageId}`).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if(item.getAttribute('data-page') === targetPageId) item.classList.add('active');
    });
    window.scrollTo({top: 0, behavior: 'smooth'});
}

document.body.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-item') || e.target.classList.contains('dynamic-nav')) {
        e.preventDefault();
        switchPage(e.target.getAttribute('data-page'));
    }
    if (e.target.closest('#nav-logo')) switchPage('home');
    if (e.target.id === 'hero-start-btn') switchPage('kuis');
});

// 2. SISTEM KUIS
const quizData = [
    { q: "Kapan terakhir kali kamu ngobrol mendalam dengan orang tua?", opt: ["Hari ini/Kemarin", "Minggu lalu", "Sudah lama sekali"] },
    { q: "Apakah kamu tahu impian atau ketakutan terbesar orang tuamu?", opt: ["Sangat Tahu", "Tahu sedikit", "Tidak tahu"] },
    { q: "Jika hari ini hari terakhir bersama mereka, apa kamu menyesal?", opt: ["Tidak menyesal", "Sedikit menyesal", "Sangat menyesal"] }
];
let qIdx = 0, score = 0;

function loadQuiz() {
    document.getElementById('quiz-body').classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('current-q').textContent = qIdx + 1;
    document.getElementById('question-text').textContent = quizData[qIdx].q;
    
    const opts = document.getElementById('options-block');
    opts.innerHTML = '';
    quizData[qIdx].opt.forEach((o, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = o;
        btn.onclick = () => { score += (i+1); qIdx++; qIdx < quizData.length ? loadQuiz() : showResult(); };
        opts.appendChild(btn);
    });
}

function showResult() {
    document.getElementById('quiz-body').classList.add('hidden');
    document.getElementById('quiz-result').classList.remove('hidden');
    let res = score <= 4 ? "Luar biasa! Hubunganmu sangat erat." : score <= 7 ? "Cukup baik, tapi mulai ada jarak karena kesibukan." : "Peringatan! Waktu berjalan cepat, segera sapa mereka.";
    document.getElementById('result-desc').textContent = res;
}

document.getElementById('btn-restart-quiz').onclick = () => { qIdx = 0; score = 0; loadQuiz(); };
loadQuiz();

// 3. SISTEM TEMBOK INSPIRASI
document.getElementById('wall-form').onsubmit = (e) => {
    e.preventDefault();
    const val = document.getElementById('wall-input').value.trim();
    if(val) {
        const card = document.createElement('div');
        card.className = 'msg-card';
        card.innerHTML = `<p>"${val}"</p><span class="msg-meta"><i class="fa-solid fa-user-secret"></i> Anonim • Baru saja</span>`;
        document.getElementById('wall-messages').prepend(card);
        document.getElementById('wall-input').value = '';
    }
};

// 4. SISTEM AUDIO
const audio = document.getElementById('main-audio');
const disc = document.getElementById('vinyl-disc');
const btnPlay = document.getElementById('btn-play-pause');

btnPlay.onclick = () => {
    if (audio.paused) {
        audio.play();
        btnPlay.innerHTML = `<i class="fa-solid fa-pause"></i>`;
        disc.classList.add('playing');
        document.getElementById('track-status').textContent = "Status: Memutar Musik...";
    } else {
        audio.pause();
        btnPlay.innerHTML = `<i class="fa-solid fa-play"></i>`;
        disc.classList.remove('playing');
        document.getElementById('track-status').textContent = "Status: Dijeda";
    }
};

document.getElementById('btn-stop').onclick = () => {
    audio.pause(); audio.currentTime = 0;
    btnPlay.innerHTML = `<i class="fa-solid fa-play"></i>`;
    disc.classList.remove('playing');
    document.getElementById('track-status').textContent = "Status: Berhenti";
};
// Simulasi database menggunakan localStorage
const users = [
    { username: 'siswa1', password: 'pass123', role: 'siswa', name: 'Ahmad Siswa' },
    { username: 'guru1', password: 'pass123', role: 'guru', name: 'Budi Guru' },
    { username: 'admin1', password: 'pass123', role: 'admin', name: 'Cici Admin' }
];

// Simpan ke localStorage jika belum ada
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Elemen DOM
const loginPage = document.getElementById('login-page');
const dashboard = document.getElementById('dashboard');
const evaluationPage = document.getElementById('evaluation-page');
const loginForm = document.getElementById('login-form');
const errorMsg = document.getElementById('error-msg');
const userName = document.getElementById('user-name');
const logoutBtn = document.getElementById('logout');
const goToEvaluationBtn = document.getElementById('go-to-evaluation');
const backToDashboardBtn = document.getElementById('back-to-dashboard');
const quizForm = document.getElementById('quiz-form');
const quizResult = document.getElementById('quiz-result');
const scoreEl = document.getElementById('score');
const feedbackEl = document.getElementById('feedback');

// Fungsi login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    const storedUsers = JSON.parse(localStorage.getItem('users'));
    const user = storedUsers.find(u => u.username === username && u.password === password && u.role === role);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        loginPage.classList.add('hidden');
        dashboard.classList.remove('hidden');
        userName.textContent = user.name;
    } else {
        errorMsg.classList.remove('hidden');
    }
});

// Fungsi logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    dashboard.classList.add('hidden');
    loginPage.classList.remove('hidden');
    errorMsg.classList.add('hidden');
});

// Cek jika sudah login saat load
window.addEventListener('load', () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        loginPage.classList.add('hidden');
        dashboard.classList.remove('hidden');
        userName.textContent = currentUser.name;
    }
});

// Fungsi untuk navigasi ke evaluasi
goToEvaluationBtn.addEventListener('click', () => {
    dashboard.classList.add('hidden');
    evaluationPage.classList.remove('hidden');
    quizResult.classList.add('hidden');
    quizForm.reset();
});

// Fungsi untuk kembali ke dashboard
backToDashboardBtn.addEventListener('click', () => {
    evaluationPage.classList.add('hidden');
    dashboard.classList.remove('hidden');
});

// Fungsi submit quiz
quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const answers = {
        q1: document.getElementById('q1').value,
        q2: document.getElementById('q2').value,
        q3: document.getElementById('q3').value,
        q4: document.getElementById('q4').value,
        q5: document.getElementById('q5').value
    };

    const correctAnswers = {
        q1: 'a',
        q2: 'a',
        q3: 'a',
        q4: 'a',
        q5: 'a'
    };

    let score = 0;
    for (let q in answers) {
        if (answers[q] === correctAnswers[q]) {
            score++;
        }
    }

    let feedback = '';
    if (score === 5) {
        feedback = 'Luar biasa! Anda memahami materi dengan sangat baik.';
    } else if (score >= 4) {
        feedback = 'Bagus! Anda memiliki pemahaman yang baik, tapi ada sedikit yang perlu diperbaiki.';
    } else if (score >= 3) {
        feedback = 'Cukup baik. Coba pelajari lagi materi yang belum dipahami.';
    } else {
        feedback = 'Perlu ditingkatkan. Silakan ulangi pembelajaran dan evaluasi lagi.';
    }

    scoreEl.textContent = `Skor Anda: ${score}/5`;
    feedbackEl.textContent = feedback;
    quizResult.classList.remove('hidden');

    // Simpan skor ke localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const userScores = JSON.parse(localStorage.getItem('userScores')) || {};
        userScores[currentUser.username] = score;
        localStorage.setItem('userScores', JSON.stringify(userScores));
    }
});


const API_BASE_URL = 'http://localhost:3001';

const authSection = document.getElementById('authSection');
const questionSection = document.getElementById('questionSection');
const answerSection = document.getElementById('answerSection');
const userBar = document.getElementById('userBar');
const authMessage = document.getElementById('authMessage');

const authTabs = document.querySelectorAll('.auth-tab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

const userAvatar = document.getElementById('userAvatar');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');


const questionForm = document.getElementById('questionForm');
const questionInput = document.getElementById('questionInput');
const askBtn = document.getElementById('askBtn');
const answerContent = document.getElementById('answerContent');


function getToken() {
    return localStorage.getItem('mathTeacherToken');
}

function setToken(token) {
    localStorage.setItem('mathTeacherToken', token);
}

function removeToken() {
    localStorage.removeItem('mathTeacherToken');
    localStorage.removeItem('mathTeacherUser');
}

function getUser() {
    const user = localStorage.getItem('mathTeacherUser');
    return user ? JSON.parse(user) : null;
}

function setUser(user) {
    localStorage.setItem('mathTeacherUser', JSON.stringify(user));
}


function showMessage(message, type = 'error') {
    authMessage.textContent = message;
    authMessage.className = `message visible ${type}`;

    setTimeout(() => {
        authMessage.classList.remove('visible');
    }, 5000);
}

function showLoading(element, text = 'Yükleniyor...') {
    element.innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
            <span>${text}</span>
        </div>
    `;
}

function updateUIForLoggedIn(user) {
    authSection.style.display = 'none';
    userBar.classList.add('visible');
    questionSection.classList.add('visible');

    if (user) {
        userAvatar.textContent = user.name ? user.name.charAt(0).toUpperCase() : 'U';
        userName.textContent = user.name || 'Kullanıcı';
    }
}

function updateUIForLoggedOut() {
    authSection.style.display = 'block';
    userBar.classList.remove('visible');
    questionSection.classList.remove('visible');
    answerSection.classList.remove('visible');
    answerContent.textContent = '';
    questionInput.value = '';
}



async function apiCall(endpoint, options = {}) {
    const token = getToken();

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
            ...options.headers,
        },
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Bir hata oluştu');
    }

    return data;
}

async function login(email, password) {
    const data = await apiCall('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });

    if (data.status === 'success' && data.token) {
        setToken(data.token);
        await fetchProfile();
        return true;
    }

    throw new Error(data.message || 'Giriş başarısız');
}

async function register(name, email, password) {
    const data = await apiCall('/signup', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
    });

    if (data.status === 'success' && data.token) {
        setToken(data.token);
        setUser({ name, email });
        return true;
    }

    throw new Error(data.message || 'Kayıt başarısız');
}

async function fetchProfile() {
    try {
        const data = await apiCall('/profile', {
            method: 'POST',
        });

        if (data.status === 'success' && data.user) {
            setUser(data.user);
            return data.user;
        }
    } catch (error) {
        console.error('Profile fetch error:', error);
    }
    return null;
}

async function askQuestion(question) {
    const data = await apiCall('/ask', {
        method: 'POST',
        body: JSON.stringify({ question }),
    });

    if (data.status === 'success') {
        return data.comment;
    }

    throw new Error(data.message || 'Cevap alınamadı');
}

authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.dataset.tab;

        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        if (targetTab === 'login') {
            loginForm.classList.add('active');
            registerForm.classList.remove('active');
        } else {
            loginForm.classList.remove('active');
            registerForm.classList.add('active');
        }

        authMessage.classList.remove('visible');
    });
})


loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const loginBtn = document.getElementById('loginBtn');

    loginBtn.disabled = true;
    loginBtn.textContent = 'Giriş yapılıyor...';

    try {
        await login(email, password);
        const user = getUser();
        updateUIForLoggedIn(user);
        loginForm.reset();
    } catch (error) {
        showMessage(error.message, 'error');
    } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'Giriş Yap';
    }
});


registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const registerBtn = document.getElementById('registerBtn');

    registerBtn.disabled = true;
    registerBtn.textContent = 'Kayıt olunuyor...';

    try {
        await register(name, email, password);
        const user = getUser();
        updateUIForLoggedIn(user);
        registerForm.reset();
    } catch (error) {
        showMessage(error.message, 'error');
    } finally {
        registerBtn.disabled = false;
        registerBtn.textContent = 'Kayıt Ol';
    }
});

logoutBtn.addEventListener('click', () => {
    removeToken();
    updateUIForLoggedOut();
});


questionForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const question = questionInput.value.trim();
    if (!question) return;

    askBtn.disabled = true;
    askBtn.textContent = 'Cevap alınıyor...';

    answerSection.classList.add('visible');
    showLoading(answerContent, 'AI düşünüyor...');
    answerContent.classList.remove('error');

    try {
        const answer = await askQuestion(question);
        answerContent.textContent = answer;
    } catch (error) {
        answerContent.textContent = error.message;
        answerContent.classList.add('error');
    } finally {
        askBtn.disabled = false;
        askBtn.textContent = 'Sor';
    }
});



function init() {
    const token = getToken();

    if (token) {
        const user = getUser();
        updateUIForLoggedIn(user);

        fetchProfile().then(user => {
            if (user) {
                updateUIForLoggedIn(user);
            } else {
                removeToken();
                updateUIForLoggedOut();
            }
        });
    } else {
        updateUIForLoggedOut();
    }
}

init();

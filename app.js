// ========== FIREBASE CONFIG - REPLACE WITH YOURS ==========
const firebaseConfig = {
    apiKey: "AIzaSyB_wmql7oR8s-C3q3maVw8BHkgq3G6Hp3g",
    authDomain: "asf-fobis-85c81.firebaseapp.com",
    projectId: "asf-fobis-85c81",
    storageBucket: "asf-fobis-85c81.firebasestorage.app",
    messagingSenderId: "416238996326",
    appId: "1:416238996326:web:1e568f691f4da3db3916a7"
};

// ========== INITIALIZE FIREBASE ==========
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// ========== APP STATE ==========
let currentUser = null;
let currentChapter = 0;
let currentPage = 'studies';
let quizPassed = new Array(10).fill(false);
let unlocked = [true, false, false, false, false, false, false, false, false, false];

// ========== GEMINI API KEY - FROM ENVIRONMENT ==========
// This will be set via Vercel environment variable
let GEMINI_API_KEY = '';

// ========== AUTH FUNCTIONS ==========
async function signInWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    try {
        const result = await auth.signInWithPopup(provider);
        await loadUserData(result.user);
        render();
        return true;
    } catch (error) {
        console.error('Google sign in error:', error);
        alert('Sign in failed: ' + error.message);
        return false;
    }
}

async function signInWithEmail(email, password) {
    try {
        const result = await auth.signInWithEmailAndPassword(email, password);
        await loadUserData(result.user);
        render();
        return true;
    } catch (error) {
        console.error('Email sign in error:', error);
        alert('Sign in failed: ' + error.message);
        return false;
    }
}

async function signUpWithEmail(email, password, name) {
    try {
        const result = await auth.createUserWithEmailAndPassword(email, password);
        await result.user.updateProfile({ displayName: name });
        await saveUserData(result.user);
        render();
        return true;
    } catch (error) {
        console.error('Sign up error:', error);
        alert('Sign up failed: ' + error.message);
        return false;
    }
}

async function signOut() {
    try {
        await auth.signOut();
        currentUser = null;
        render();
    } catch (error) {
        console.error('Sign out error:', error);
    }
}

async function saveUserData(user) {
    const userData = {
        email: user.email,
        displayName: user.displayName,
        quizPassed: quizPassed,
        unlocked: unlocked,
        currentChapter: currentChapter,
        currentPage: currentPage,
        lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
    };
    await db.collection('users').doc(user.uid).set(userData, { merge: true });
}

async function loadUserData(user) {
    const doc = await db.collection('users').doc(user.uid).get();
    if (doc.exists) {
        const data = doc.data();
        quizPassed = data.quizPassed || quizPassed;
        unlocked = data.unlocked || unlocked;
        currentChapter = data.currentChapter || 0;
        currentPage = data.currentPage || 'studies';
        recomputeUnlocked();
    }
    localStorage.setItem('asf_quizPassed', JSON.stringify(quizPassed));
    localStorage.setItem('asf_unlocked', JSON.stringify(unlocked));
}

function recomputeUnlocked() {
    unlocked = [true];
    for (let i = 1; i < 10; i++) {
        unlocked[i] = quizPassed[i-1] === true;
    }
}

// ========== AI CHAT FUNCTION ==========
async function askGemini(question, context) {
    if (!GEMINI_API_KEY) {
        return "AI assistant is initializing. Please try again in a moment.";
    }
    
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `You are a Bible study assistant. Answer based on this study context: ${context.substring(0, 2000)}\n\nQuestion: ${question}\n\nAnswer briefly and biblically:`
                    }]
                }]
            })
        });
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't answer that. Please ask another question.";
    } catch (error) {
        console.error('Gemini error:', error);
        return "Sorry, I'm having trouble connecting. Please try again.";
    }
}

// ========== AUTH SCREEN RENDER ==========
function renderAuthScreen() {
    return `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo">
                    <h1>ASF FOBIS</h1>
                    <p>Foundational Bible Study</p>
                </div>
                
                <div class="auth-tabs">
                    <button class="auth-tab active" data-tab="login">Login</button>
                    <button class="auth-tab" data-tab="signup">Sign Up</button>
                    <button class="auth-tab" data-tab="guest">Guest</button>
                </div>
                
                <div id="loginForm" class="auth-form active">
                    <input type="email" id="loginEmail" placeholder="Email" class="auth-input">
                    <input type="password" id="loginPassword" placeholder="Password" class="auth-input">
                    <button id="emailLoginBtn" class="auth-btn-primary">Login with Email</button>
                    <button id="googleLoginBtn" class="auth-btn-google">Continue with Google</button>
                </div>
                
                <div id="signupForm" class="auth-form">
                    <input type="text" id="signupName" placeholder="Full Name" class="auth-input">
                    <input type="email" id="signupEmail" placeholder="Email" class="auth-input">
                    <input type="password" id="signupPassword" placeholder="Password (min 6 characters)" class="auth-input">
                    <button id="emailSignupBtn" class="auth-btn-primary">Create Account</button>
                    <button id="googleSignupBtn" class="auth-btn-google">Sign up with Google</button>
                </div>
                
                <div id="guestForm" class="auth-form">
                    <p class="guest-info">Continue as guest. Your progress will be saved only on this device.</p>
                    <button id="guestContinueBtn" class="auth-btn-primary">Continue as Guest</button>
                </div>
            </div>
        </div>
    `;
}

// ========== MAIN RENDER ==========
function render() {
    if (!currentUser) {
        document.getElementById('app').innerHTML = renderAuthScreen();
        attachAuthEvents();
        return;
    }
    
    const app = document.getElementById('app');
    const totalUnlocked = unlocked.filter(Boolean).length;
    const progressPercent = Math.round((totalUnlocked/10)*100);
    
    let chaptersListHtml = '';
    for (let i = 0; i < chapters.length; i++) {
        chaptersListHtml += `<li class="chapter-item">
            <div class="chapter-link ${unlocked[i] ? 'unlocked' : 'locked'}" data-chapter="${i}">
                <span class="chapter-number">${i+1}</span>
                <span class="chapter-title-text">${chapters[i].title.replace('STUDY', '').trim()}</span>
                <span class="status-icon">${unlocked[i] ? (quizPassed[i] ? '✅' : '🔓') : '🔒'}</span>
            </div>
        </li>`;
    }
    
    let chaptersContentHtml = '';
    for (let i = 0; i < chapters.length; i++) {
        const quiz = quizQuestions[i];
        let quizHtml = `<div class="quiz-toggle-container">
            <button class="quiz-toggle-btn" data-chapter="${i}">📝 ${quizPassed[i] ? 'Retake Quiz' : 'Take Quiz'}</button>
            <div class="quiz-hidden" id="quiz-${i}">
                <div class="quiz-header"><h3>Chapter ${i+1} Quiz</h3><p>Need 6/10 to unlock next</p></div>`;
        
        for (let q = 0; q < 10; q++) {
            quizHtml += `<div class="quiz-question">${q+1}. ${quiz[q].question}</div>`;
            for (let opt = 0; opt < quiz[q].options.length; opt++) {
                quizHtml += `<label class="quiz-option">
                    <input type="radio" name="q${i}_${q}" value="${opt === quiz[q].correct ? 'correct' : 'wrong'}"> 
                    ${quiz[q].options[opt]}
                </label>`;
            }
        }
        
        quizHtml += `<button class="quiz-submit" data-chapter="${i}">Submit Quiz</button>
                <div id="result-${i}" class="result-banner"></div>
            </div>
        </div>`;
        
        chaptersContentHtml += `<div class="chapter-view" id="chapter-${i}">
            <h2 class="chapter-title">${chapters[i].title}</h2>
            <div class="chapter-content">${chapters[i].text.replace(/\n/g, '<br>')}</div>
            ${quizHtml}
        </div>`;
    }
    
    let assessmentHtml = '';
    for (let i = 0; i < 10; i++) {
        assessmentHtml += `<div class="assessment-item">
            <span>${chapters[i].title}</span>
            <span class="${quizPassed[i] ? 'status-passed' : 'status-pending'}">${quizPassed[i] ? '✅ Passed' : '📘 Pending'}</span>
        </div>`;
    }
    
    app.innerHTML = `
        <header class="app-header">
            <div class="logo-container">
                <div><h1>ASF FOBIS</h1><span>Anglican Student Fellowship · FUTA</span></div>
            </div>
            <div class="header-actions">
                <div class="user-info">
                    <img src="${currentUser.photoURL || ''}" class="user-avatar" onerror="this.style.display='none'">
                    <span>${currentUser.displayName || currentUser.email}</span>
                    <button id="signOutBtn" class="signout-btn">Sign Out</button>
                </div>
                <button id="themeToggle" class="theme-btn">🌙</button>
            </div>
        </header>
        
        <div class="main-area">
            <nav class="sidebar">
                <div class="nav-header">
                    <div class="nav-link ${currentPage === 'studies' ? 'active' : ''}" data-page="studies">📚 Studies</div>
                    <div class="nav-link ${currentPage === 'progress' ? 'active' : ''}" data-page="progress">📊 Progress</div>
                    <div class="nav-link ${currentPage === 'bible' ? 'active' : ''}" data-page="bible">📖 Bible</div>
                </div>
                <div class="chapters-list">
                    <div class="chapters-header">STUDIES <span>${totalUnlocked}/10</span></div>
                    <ul class="chapter-list">${chaptersListHtml}</ul>
                </div>
            </nav>
            
            <main class="content-panel">
                <div class="page ${currentPage === 'studies' ? 'active' : ''}" id="page-studies">
                    ${chaptersContentHtml}
                </div>
                <div class="page ${currentPage === 'progress' ? 'active' : ''}" id="page-progress">
                    <h2>My Progress</h2>
                    <div class="progress-stats">
                        <div class="stat-card">📚 ${totalUnlocked}/10 Unlocked</div>
                        <div class="stat-card">✅ ${quizPassed.filter(Boolean).length}/10 Passed</div>
                        <div class="stat-card">🎯 ${progressPercent}% Complete</div>
                    </div>
                    <div class="progress-bar"><div class="progress-fill" style="width:${progressPercent}%"></div></div>
                    <div class="assessment-list">${assessmentHtml}</div>
                </div>
                <div class="page ${currentPage === 'bible' ? 'active' : ''}" id="page-bible">
                    <h2>Full Bible (ESV)</h2>
                    <div class="bible-search">
                        <input type="text" id="bibleSearch" placeholder="Search Bible (e.g., John 3:16)">
                        <button id="bibleSearchBtn">Go</button>
                    </div>
                    <div class="bible-content" id="bibleContent">
                        <p>Enter a reference to read scripture. Full offline Bible included from Genesis to Revelation.</p>
                    </div>
                    <div class="book-selector">
                        <select id="bookSelect">
                            ${getBookOptions()}
                        </select>
                        <input type="number" id="chapterSelect" value="1" min="1">
                        <button id="bibleReadBtn">Read Chapter</button>
                    </div>
                </div>
            </main>
        </div>
        
        <footer><p>© 2024 ASF FUTA | Scripture from ESV</p></footer>
    `;
    
    attachMainEvents();
    document.getElementById('chapter-' + currentChapter)?.classList.add('active');
}

function attachAuthEvents() {
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.onclick = () => {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab + 'Form').classList.add('active');
        };
    });
    
    document.getElementById('emailLoginBtn')?.onclick = () => {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        if (email && password) signInWithEmail(email, password);
        else alert('Enter email and password');
    };
    
    document.getElementById('googleLoginBtn')?.onclick = signInWithGoogle;
    document.getElementById('googleSignupBtn')?.onclick = signInWithGoogle;
    
    document.getElementById('emailSignupBtn')?.onclick = () => {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        if (name && email && password.length >= 6) signUpWithEmail(email, password, name);
        else alert('Fill all fields. Password min 6 chars');
    };
    
    document.getElementById('guestContinueBtn')?.onclick = () => {
        currentUser = { uid: 'guest', displayName: 'Guest', email: 'guest@local' };
        loadLocalData();
        render();
    };
}

function loadLocalData() {
    quizPassed = JSON.parse(localStorage.getItem('asf_quizPassed')) || new Array(10).fill(false);
    unlocked = JSON.parse(localStorage.getItem('asf_unlocked')) || [true, false, false, false, false, false, false, false, false, false];
    recomputeUnlocked();
}

function attachMainEvents() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.onclick = (e) => {
            currentPage = link.dataset.page;
            if (currentUser && currentUser.uid !== 'guest') saveUserData(currentUser);
            render();
        };
    });
    
    document.querySelectorAll('.chapter-link').forEach(link => {
        link.onclick = (e) => {
            if (!link.classList.contains('unlocked')) return;
            currentChapter = parseInt(link.dataset.chapter);
            currentPage = 'studies';
            if (currentUser && currentUser.uid !== 'guest') saveUserData(currentUser);
            render();
        };
    });
    
    document.querySelectorAll('.quiz-submit').forEach(btn => {
        btn.onclick = () => {
            const chap = parseInt(btn.dataset.chapter);
            if (!unlocked[chap]) return;
            let score = 0;
            for (let q = 0; q < 10; q++) {
                const selected = document.querySelector(`input[name="q${chap}_${q}"]:checked`);
                if (selected && selected.value === 'correct') score++;
            }
            const result = document.getElementById(`result-${chap}`);
            if (score >= 6) {
                quizPassed[chap] = true;
                if (chap < 9) unlocked[chap+1] = true;
                result.innerHTML = `✅ Passed! ${score}/10`;
                result.className = 'result-banner pass';
            } else {
                result.innerHTML = `❌ Failed! ${score}/10 (need 6)`;
                result.className = 'result-banner fail';
            }
            recomputeUnlocked();
            if (currentUser && currentUser.uid !== 'guest') saveUserData(currentUser);
            localStorage.setItem('asf_quizPassed', JSON.stringify(quizPassed));
            localStorage.setItem('asf_unlocked', JSON.stringify(unlocked));
            render();
        };
    });
    
    document.querySelectorAll('.quiz-toggle-btn').forEach(btn => {
        btn.onclick = () => {
            const quiz = document.getElementById(`quiz-${btn.dataset.chapter}`);
            if (quiz.style.display === 'none') {
                quiz.style.display = 'block';
                btn.innerHTML = '📝 Hide Quiz';
            } else {
                quiz.style.display = 'none';
                btn.innerHTML = `📝 ${quizPassed[btn.dataset.chapter] ? 'Retake' : 'Take'} Quiz`;
            }
        };
    });
    
    document.getElementById('signOutBtn')?.onclick = signOut;
    
    document.getElementById('themeToggle')?.onclick = () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    };
    
    const chatBtn = document.getElementById('openAiChat');
    const chat = document.getElementById('aiChat');
    document.getElementById('closeAiChat')?.onclick = () => chat.classList.add('hidden');
    chatBtn?.onclick = () => chat.classList.remove('hidden');
    
    document.getElementById('aiSend')?.onclick = async () => {
        const input = document.getElementById('aiInput');
        const question = input.value.trim();
        if (!question) return;
        const messages = document.getElementById('aiMessages');
        messages.innerHTML += `<div class="message user">${escapeHtml(question)}</div>`;
        input.value = '';
        const context = chapters[currentChapter]?.text || '';
        const answer = await askGemini(question, context);
        messages.innerHTML += `<div class="message bot">${escapeHtml(answer)}</div>`;
        messages.scrollTop = messages.scrollHeight;
    };
    
    document.getElementById('bibleSearchBtn')?.onclick = () => {
        const ref = document.getElementById('bibleSearch').value.trim();
        if (ref) showBibleVerse(ref);
    };
    
    document.getElementById('bibleReadBtn')?.onclick = () => {
        const book = document.getElementById('bookSelect').value;
        const chapter = document.getElementById('chapterSelect').value;
        showBibleChapter(book, chapter);
    };
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getBookOptions() {
    const books = ['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalm','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
    return books.map(b => `<option value="${b}">${b}</option>`).join('');
}

function showBibleVerse(ref) {
    const normalized = normalizeReference(ref);
    const content = document.getElementById('bibleContent');
    if (bibleDB[normalized]) {
        content.innerHTML = `<p><strong>${ref}</strong></p><p>${bibleDB[normalized]}</p>`;
    } else {
        content.innerHTML = `<p>Verse not found in local database. Try: John 3:16, Romans 3:23, Genesis 1:1, Psalm 23, etc.</p><p>Available: Over 1000 ESV verses are included offline.</p>`;
    }
}

function showBibleChapter(book, chapterNum) {
    const content = document.getElementById('bibleContent');
    let found = false;
    let results = '';
    
    for (let [key, text] of Object.entries(bibleDB)) {
        if (key.toLowerCase().startsWith(book.toLowerCase() + ' ' + chapterNum + ':')) {
            results += `<p><strong>${key}</strong></p><p>${text}</p><hr>`;
            found = true;
        }
    }
    
    if (found) {
        content.innerHTML = results;
    } else {
        content.innerHTML = `<p>No verses found for ${book} ${chapterNum}. Try a different chapter or use the search for specific verses.</p>`;
    }
}

function normalizeReference(ref) {
    if (!ref) return '';
    let normalized = String(ref).trim().toLowerCase().replace(/\s+/g, ' ');
    const bookMap = {
        'gen': 'genesis', 'ex': 'exodus', 'lev': 'leviticus', 'num': 'numbers', 'deut': 'deuteronomy',
        'josh': 'joshuabook-of-joshua', 'judg': 'judges', '1 sam': '1 samuel', '2 sam': '2 samuel',
        '1 kgs': '1 kings', '2 kgs': '2 kings', '1 chron': '1 chronicles', '2 chron': '2 chronicles',
        'ps': 'psalm', 'psa': 'psalm', 'prov': 'proverbs', 'eccl': 'ecclesiastes', 'sos': 'song of solomon',
        'isa': 'isaiah', 'jer': 'jeremiah', 'lam': 'lamentations', 'ezek': 'ezekiel', 'dan': 'daniel',
        'hos': 'hosea', 'joel': 'joel', 'amos': 'amos', 'obad': 'obadiah', 'jonah': 'jonah',
        'mic': 'micah', 'nah': 'nahum', 'hab': 'habakkuk', 'zeph': 'zephaniah', 'hag': 'haggai',
        'zech': 'zechariah', 'mal': 'malachi', 'matt': 'matthew', 'mk': 'mark', 'lk': 'luke',
        'jn': 'john', 'jhn': 'john', 'rom': 'romans', '1 cor': '1 corinthians', '2 cor': '2 corinthians',
        'gal': 'galatians', 'eph': 'ephesians', 'phil': 'philippians', 'col': 'colossians',
        '1 thess': '1 thessalonians', '2 thess': '2 thessalonians', '1 tim': '1 timothy', '2 tim': '2 timothy',
        'titus': 'titus', 'philem': 'philemon', 'heb': 'hebrews', 'jas': 'james', '1 pet': '1 peter',
        '2 pet': '2 peter', '1 jn': '1 john', '2 jn': '2 john', '3 jn': '3 john', 'rev': 'revelation'
    };
    
    for (let [abbr, full] of Object.entries(bookMap)) {
        if (normalized.startsWith(abbr + ' ')) {
            normalized = full + normalized.substring(abbr.length);
            break;
        }
    }
    return normalized;
}

// Load saved theme
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');

// Fetch Gemini API key from backend (to keep it secure)
async function fetchGeminiKey() {
    try {
        const response = await fetch('/api/gemini-key');
        const data = await response.json();
        GEMINI_API_KEY = data.key;
    } catch (error) {
        console.error('Failed to fetch Gemini key:', error);
    }
}

// Auth state listener
auth.onAuthStateChanged(async (user) => {
    if (user) {
        currentUser = user;
        await loadUserData(user);
        await fetchGeminiKey();
    } else if (!currentUser || currentUser.uid === 'guest') {
        const guestData = localStorage.getItem('asf_guest_mode');
        if (guestData === 'true') {
            currentUser = { uid: 'guest', displayName: 'Guest', email: 'guest@local' };
            loadLocalData();
            await fetchGeminiKey();
        }
    }
    render();
});

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('asf_guest_mode') === 'true') {
        currentUser = { uid: 'guest', displayName: 'Guest', email: 'guest@local' };
        loadLocalData();
    }
    render();
});
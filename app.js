// app.js - Updated with Authentication & Cloud Sync
// Main Application Logic with Google Auth & Firebase Sync

// ========== CONFIGURATION ==========
const VERSION = '4.0.0-fobis';
const APP_CACHE_KEY = 'asf_app_data';

// Firebase Configuration (Replace with your Firebase project config)
// Get this from https://console.firebase.google.com/
const firebaseConfig = {
    apiKey: "AIzaSyA1CEwdJo98u_8gQ-K-c3aS4FeSjjtGelM",
    authDomain: "asf-fobis.firebaseapp.com",
    projectId: "asf-fobis",
    storageBucket: "asf-fobis.firebasestorage.app",
    messagingSenderId: "498878372188",
    appId: "G-R9RGQ83C1G"
};

// ========== INITIALIZE FIREBASE ==========
let db;
let auth;
let currentUser = null;

// Check if we need to clear cache (for updates)
if (localStorage.getItem('asf_version') !== VERSION) {
    const theme = localStorage.getItem('asf_theme');
    const oldData = localStorage.getItem(APP_CACHE_KEY);
    
    localStorage.clear();
    
    if (theme) localStorage.setItem('asf_theme', theme);
    localStorage.setItem('asf_version', VERSION);
    
    if (oldData) {
        try {
            const parsed = JSON.parse(oldData);
            console.log('Migrating from old version');
        } catch (e) {}
    }
}

// ========== STATE MANAGEMENT ==========
let quizPassed = JSON.parse(localStorage.getItem('asf_quizPassed')) || Array(10).fill(false);
let unlocked = JSON.parse(localStorage.getItem('asf_unlocked')) || [true, false, false, false, false, false, false, false, false, false];
let currentPage = localStorage.getItem('asf_currentPage') || 'studies';
let currentChapter = parseInt(localStorage.getItem('asf_currentChapter')) || 0;
let syncInProgress = false;
let syncQueue = [];

function saveState() {
    localStorage.setItem('asf_quizPassed', JSON.stringify(quizPassed));
    localStorage.setItem('asf_unlocked', JSON.stringify(unlocked));
    localStorage.setItem('asf_currentPage', currentPage);
    localStorage.setItem('asf_currentChapter', currentChapter);
    
    // Queue sync if user is logged in
    if (currentUser && !syncInProgress) {
        queueSync();
    }
}

function recomputeUnlocked() {
    let newUnlocked = [true];
    for (let i = 1; i < chapters.length; i++) {
        newUnlocked[i] = quizPassed[i-1] === true;
    }
    unlocked = newUnlocked;
    saveState();
}

if (quizPassed.length !== 10) quizPassed = Array(10).fill(false);
recomputeUnlocked();

// ========== SYNC QUEUE SYSTEM ==========
function queueSync() {
    if (syncQueue.length === 0) {
        syncQueue.push({
            quizPassed: [...quizPassed],
            unlocked: [...unlocked],
            currentPage,
            currentChapter,
            timestamp: Date.now()
        });
    } else {
        syncQueue[syncQueue.length - 1] = {
            quizPassed: [...quizPassed],
            unlocked: [...unlocked],
            currentPage,
            currentChapter,
            timestamp: Date.now()
        };
    }
    
    // Debounce sync
    if (window.syncTimeout) clearTimeout(window.syncTimeout);
    window.syncTimeout = setTimeout(syncToCloud, 2000);
}

async function syncToCloud() {
    if (!currentUser || syncInProgress) return;
    
    syncInProgress = true;
    const lastSync = syncQueue[syncQueue.length - 1];
    if (!lastSync) {
        syncInProgress = false;
        return;
    }
    
    try {
        const userRef = db.collection('users').doc(currentUser.uid);
        await userRef.set({
            quizPassed: lastSync.quizPassed,
            unlocked: lastSync.unlocked,
            currentPage: lastSync.currentPage,
            currentChapter: lastSync.currentChapter,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp(),
            email: currentUser.email,
            displayName: currentUser.displayName
        }, { merge: true });
        
        console.log('Sync successful');
        syncQueue = [];
        updateSyncStatus('Synced');
    } catch (error) {
        console.error('Sync failed:', error);
        updateSyncStatus('Offline - will retry');
    } finally {
        syncInProgress = false;
    }
}

async function loadFromCloud() {
    if (!currentUser) return false;
    
    try {
        const userRef = db.collection('users').doc(currentUser.uid);
        const doc = await userRef.get();
        
        if (doc.exists) {
            const data = doc.data();
            quizPassed = data.quizPassed || quizPassed;
            unlocked = data.unlocked || unlocked;
            currentPage = data.currentPage || currentPage;
            currentChapter = data.currentChapter || currentChapter;
            recomputeUnlocked();
            saveState();
            render();
            return true;
        }
    } catch (error) {
        console.error('Load from cloud failed:', error);
    }
    return false;
}

function updateSyncStatus(message) {
    const statusEl = document.getElementById('syncStatus');
    if (statusEl) {
        statusEl.textContent = message;
        setTimeout(() => {
            if (statusEl.textContent === message) {
                statusEl.textContent = currentUser ? 'Synced' : 'Offline mode';
            }
        }, 3000);
    }
}

// ========== AUTHENTICATION ==========
async function initFirebase() {
    // Check if Firebase is already loaded
    if (typeof firebase === 'undefined') {
        console.warn('Firebase not loaded yet, waiting...');
        return false;
    }
    
    try {
        // Initialize Firebase if not already initialized
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        
        auth = firebase.auth();
        db = firebase.firestore();
        
        // Enable offline persistence for Firestore
        await db.enablePersistence({ synchronizeTabs: true });
        
        // Set up auth state listener
        auth.onAuthStateChanged(async (user) => {
            currentUser = user;
            const authBtn = document.getElementById('authButton');
            const userAvatar = document.getElementById('userAvatar');
            const userName = document.getElementById('userName');
            
            if (user) {
                // User is signed in
                if (authBtn) authBtn.textContent = 'Sign Out';
                if (userAvatar && user.photoURL) userAvatar.src = user.photoURL;
                if (userName) userName.textContent = user.displayName || user.email;
                
                // Load data from cloud
                await loadFromCloud();
                updateSyncStatus('Connected');
            } else {
                // User is signed out
                if (authBtn) authBtn.textContent = 'Sign In';
                if (userAvatar) userAvatar.src = '';
                if (userName) userName.textContent = 'Guest';
                updateSyncStatus('Offline mode');
            }
            
            // Update UI to show auth state
            updateAuthUI();
            render(); // Re-render to update any auth-dependent UI
        });
        
        return true;
    } catch (error) {
        console.error('Firebase initialization error:', error);
        return false;
    }
}

async function signInWithGoogle() {
    if (!auth) {
        alert('Authentication service is initializing. Please try again.');
        return;
    }
    
    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        const result = await auth.signInWithPopup(provider);
        console.log('Signed in:', result.user);
        
        // Initial sync
        await syncToCloud();
        render();
    } catch (error) {
        console.error('Sign in error:', error);
        if (error.code === 'auth/popup-blocked') {
            alert('Please allow popups for this site to sign in with Google.');
        } else {
            alert('Sign in failed: ' + error.message);
        }
    }
}

async function signOut() {
    if (!auth) return;
    
    try {
        // Final sync before sign out
        await syncToCloud();
        await auth.signOut();
        render();
    } catch (error) {
        console.error('Sign out error:', error);
    }
}

function toggleAuth() {
    if (currentUser) {
        signOut();
    } else {
        signInWithGoogle();
    }
}

function updateAuthUI() {
    const authBtn = document.getElementById('authButton');
    if (authBtn) {
        authBtn.onclick = toggleAuth;
    }
}

// ========== BIBLE REFERENCE NORMALIZATION ==========
function normalizeReference(ref) {
    // Remove extra spaces and standardize
    let normalized = ref.trim()
        .replace(/\s+/g, ' ')
        .replace(/[;:,.]$/, '')
        .toLowerCase();
    
    // Standardize book abbreviations
    const bookMap = {
        'gen': 'genesis', 'ge': 'genesis',
        'ex': 'exodus', 'exo': 'exodus',
        'lev': 'leviticus', 'le': 'leviticus',
        'num': 'numbers', 'nu': 'numbers',
        'deut': 'deuteronomy', 'de': 'deuteronomy',
        'josh': 'joshua', 'jos': 'joshua',
        'judg': 'judges', 'jdg': 'judges',
        'ruth': 'ruth', 'rth': 'ruth', 'ru': 'ruth',
        '1 sam': '1 samuel', '1 samuel': '1 samuel',
        '2 sam': '2 samuel', '2 samuel': '2 samuel',
        '1 kgs': '1 kings', '1 kings': '1 kings',
        '2 kgs': '2 kings', '2 kings': '2 kings',
        '1 chron': '1 chronicles', '1 chronicles': '1 chronicles',
        '2 chron': '2 chronicles', '2 chronicles': '2 chronicles',
        'ezra': 'ezra', 'ezr': 'ezra',
        'neh': 'nehemiah',
        'est': 'esther',
        'job': 'job', 'jb': 'job',
        'ps': 'psalm', 'psa': 'psalm', 'psalms': 'psalm',
        'prov': 'proverbs', 'pro': 'proverbs', 'pr': 'proverbs',
        'eccl': 'ecclesiastes', 'ecc': 'ecclesiastes',
        'song': 'song of solomon', 'sos': 'song of solomon',
        'isa': 'isaiah', 'is': 'isaiah',
        'jer': 'jeremiah', 'je': 'jeremiah',
        'lam': 'lamentations', 'la': 'lamentations',
        'ezek': 'ezekiel', 'eze': 'ezekiel',
        'dan': 'daniel', 'da': 'daniel',
        'hos': 'hosea', 'ho': 'hosea',
        'joel': 'joel', 'joe': 'joel', 'jl': 'joel',
        'amos': 'amos', 'am': 'amos',
        'obad': 'obadiah', 'ob': 'obadiah',
        'jonah': 'jonah', 'jon': 'jonah', 'jnh': 'jonah',
        'mic': 'micah', 'mi': 'micah',
        'nah': 'nahum', 'na': 'nahum',
        'hab': 'habakkuk', 'hb': 'habakkuk',
        'zeph': 'zephaniah', 'zep': 'zephaniah', 'zp': 'zephaniah',
        'hag': 'haggai', 'hg': 'haggai',
        'zech': 'zechariah', 'zec': 'zechariah', 'zc': 'zechariah',
        'mal': 'malachi', 'ml': 'malachi',
        'matt': 'matthew', 'mt': 'matthew',
        'mark': 'mark', 'mk': 'mark', 'mr': 'mark',
        'luke': 'luke', 'lk': 'luke', 'lu': 'luke',
        'john': 'john', 'jn': 'john', 'jhn': 'john',
        'acts': 'acts', 'ac': 'acts',
        'rom': 'romans', 'ro': 'romans',
        '1 cor': '1 corinthians', '1 corinthians': '1 corinthians',
        '2 cor': '2 corinthians', '2 corinthians': '2 corinthians',
        'gal': 'galatians', 'ga': 'galatians',
        'eph': 'ephesians', 'ep': 'ephesians',
        'phil': 'philippians', 'php': 'philippians',
        'col': 'colossians', 'co': 'colossians',
        '1 thess': '1 thessalonians', '1 thessalonians': '1 thessalonians',
        '2 thess': '2 thessalonians', '2 thessalonians': '2 thessalonians',
        '1 tim': '1 timothy', '1 timothy': '1 timothy',
        '2 tim': '2 timothy', '2 timothy': '2 timothy',
        'titus': 'titus', 'tit': 'titus',
        'philem': 'philemon', 'phm': 'philemon',
        'heb': 'hebrews',
        'james': 'james', 'jas': 'james', 'jm': 'james',
        '1 pet': '1 peter', '1 peter': '1 peter',
        '2 pet': '2 peter', '2 peter': '2 peter',
        '1 john': '1 john', '1 jn': '1 john', '1 jo': '1 john',
        '2 john': '2 john', '2 jn': '2 john', '2 jo': '2 john',
        '3 john': '3 john', '3 jn': '3 john', '3 jo': '3 john',
        'jude': 'jude', 'jud': 'jude',
        'rev': 'revelation', 're': 'revelation'
    };
    
    // Replace abbreviations
    for (let [abbr, full] of Object.entries(bookMap)) {
        if (normalized.startsWith(abbr + ' ')) {
            normalized = full + normalized.substring(abbr.length);
            break;
        }
    }
    
    return normalized;
}

// ========== BIBLE REFERENCE PARSING HELPER ==========
function processBibleReferences(text) {
    if (!text) return text;
    
    const bibleRegex = /\b(?:Genesis|Gen|Ge|Exodus|Ex|Exo|Leviticus|Lev|Le|Numbers|Num|Nu|Deuteronomy|Deut|De|Joshua|Josh|Jos|Judges|Judg|Jdg|Ruth|Rth|Ru|1\s*Samuel|1\s*Sam|1\s*Sa|2\s*Samuel|2\s*Sam|2\s*Sa|1\s*Kings|1\s*Kgs|1\s*Ki|2\s*Kings|2\s*Kgs|2\s*Ki|1\s*Chronicles|1\s*Chron|1\s*Chr|2\s*Chronicles|2\s*Chron|2\s*Chr|Ezra|Ezr|Nehemiah|Neh|Ne|Esther|Est|Es|Job|Jb|Psalm|Ps|Psa|Psalms|Proverbs|Prov|Pro|Pr|Ecclesiastes|Eccl|Ecc|Qoheleth|Song\s*of\s*Solomon|Song\s*of\s*Songs|Song|SOS|Isaiah|Isa|Is|Jeremiah|Jer|Je|Lamentations|Lam|La|Ezekiel|Ezek|Eze|Daniel|Dan|Da|Hosea|Hos|Ho|Joel|Joe|Jl|Amos|Am|Obadiah|Obad|Ob|Jonah|Jon|Jnh|Micah|Mic|Mi|Nahum|Nah|Na|Habakkuk|Hab|Hb|Zephaniah|Zeph|Zep|Zp|Haggai|Hag|Hg|Zechariah|Zech|Zec|Zc|Malachi|Mal|Ml|Matthew|Matt|Mt|Mark|Mk|Mr|Luke|Lk|Lu|John|Jn|Jhn|Acts|Ac|Romans|Rom|Ro|1\s*Corinthians|1\s*Cor|1\s*Co|2\s*Corinthians|2\s*Cor|2\s*Co|Galatians|Gal|Ga|Ephesians|Eph|Ep|Philippians|Phil|Php|Colossians|Col|Co|1\s*Thessalonians|1\s*Thess|1\s*Th|2\s*Thessalonians|2\s*Thess|2\s*Th|1\s*Timothy|1\s*Tim|1\s*Ti|2\s*Timothy|2\s*Tim|2\s*Ti|Titus|Tit|Philemon|Philem|Phm|Hebrews|Heb|James|Jas|Jm|1\s*Peter|1\s*Pet|1\s*Pe|2\s*Peter|2\s*Pet|2\s*Pe|1\s*John|1\s*Jn|1\s*Jo|2\s*John|2\s*Jn|2\s*Jo|3\s*John|3\s*Jn|3\s*Jo|Jude|Jud|Revelation|Rev|Re)\s*\d{1,3}(?::\d{1,3}(?:[–-]\d{1,3})?)?(?:\s*[;,]?\s*(?:\d{1,3}(?::\d{1,3}(?:[–-]\d{1,3})?)?)?)*/gi;
    
    return text.replace(bibleRegex, function(match) {
        let cleanRef = match.trim().replace(/\s+/g, ' ');
        return `<span class="bible-ref" data-ref="${cleanRef}">${cleanRef}</span>`;
    });
}

// ========== BIBLE POPUP ==========
function showBiblePopup(reference) {
    const popup = document.getElementById('biblePopup');
    const popupRef = document.getElementById('popupReference');
    const popupText = document.getElementById('popupText');
    
    popupRef.textContent = reference;
    popupText.innerHTML = '<div class="loading-spinner"></div> Loading...';
    popup.classList.add('active');
    
    setTimeout(() => {
        const bibleText = getBibleText(reference);
        popupText.innerHTML = bibleText;
    }, 10);
}

// ========== VERSION UPDATE MANAGER ==========
async function checkForUpdates() {
    try {
        const registration = await navigator.serviceWorker.ready;
        await registration.update();
        console.log('Checked for service worker updates');
    } catch (error) {
        console.log('Update check failed:', error);
    }
}

// Listen for controller change (new service worker)
let newWorker = null;
function setupAutoUpdate() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            console.log('New service worker activated, refreshing...');
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        });
        
        // Check for updates every hour
        setInterval(checkForUpdates, 60 * 60 * 1000);
        
        // Check on page load
        checkForUpdates();
    }
}

// ========== RENDER FUNCTION ==========
function render() {
    const theme = localStorage.getItem('asf_theme') || 'light';
    document.body.className = theme;

    const app = document.getElementById('app');
    
    const totalUnlocked = unlocked.filter(Boolean).length;
    const progressPercent = Math.round((totalUnlocked/10)*100);
    
    // Generate chapters list for sidebar
    let chaptersListHtml = '';
    for (let i = 0; i < chapters.length; i++) {
        chaptersListHtml += `<li class="chapter-item">
            <a href="#" class="chapter-link ${unlocked[i] ? 'unlocked' : 'locked'}" data-chapter="${i}">
                <span class="chapter-number">${i+1}</span>
                <span class="chapter-title-text">${chapters[i].title.replace('STUDY', '').trim()}</span>
                <span class="status-icon">${unlocked[i] ? (quizPassed[i] ? '✅' : '🔓') : '🔒'}</span>
            </a>
        </li>`;
    }

    // Generate chapters content
    let chaptersContentHtml = '';
    for (let i = 0; i < chapters.length; i++) {
        let processedText = processBibleReferences(chapters[i].text);
        const quizHtml = `
            <div class="quiz-toggle-container">
                <button class="quiz-toggle-btn" data-chapter="${i}">
                    <span class="quiz-icon">📝</span> 
                    <span>${quizPassed[i] ? 'Retake Quiz' : 'Take Quiz'} (Chapter ${i+1})</span>
                </button>
                <div class="quiz-hidden" id="quiz-${i}" style="display: none;">
                    <div class="quiz-header">
                        <h3>📝 Chapter ${i+1} Quiz</h3>
                        <p class="quiz-subtitle">Need 6/10 to unlock next chapter</p>
                    </div>
                    ${generateQuiz(i)}
                    <button class="quiz-submit" data-chapter="${i}" id="submitQuiz-${i}" ${!unlocked[i] ? 'disabled' : ''}>Submit Quiz</button>
                    <div id="quizResult-${i}" class="result-banner"></div>
                </div>
            </div>
        `;
        
        chaptersContentHtml += `<div class="chapter-view" id="chapter-${i}">
            <h2 class="chapter-title">${chapters[i].title}</h2>
            <div class="chapter-content">${processedText.replace(/\n/g, '<br>')}</div>
            ${quizHtml}
        </div>`;
    }

    // Generate assessment items
    let assessmentHtml = '';
    for(let i = 0; i < 10; i++) {
        assessmentHtml += `<div class="assessment-item">
            <div class="assessment-info">
                <span class="assessment-number">${i+1}</span>
                <span>${chapters[i].title}</span>
            </div>
            <span class="assessment-status ${quizPassed[i] ? 'status-passed' : 'status-pending'}">
                ${quizPassed[i] ? '✅ Passed' : '📘 Pending'}
            </span>
        </div>`;
    }

    // Auth user info display
    const userDisplayHtml = currentUser ? `
        <div class="user-info">
            <img src="${currentUser.photoURL || ''}" alt="${currentUser.displayName || 'User'}" class="user-avatar-small" onerror="this.style.display='none'">
            <span class="user-name">${currentUser.displayName || currentUser.email?.split('@')[0] || 'User'}</span>
        </div>
    ` : '<span class="guest-label">Guest Mode</span>';

    app.innerHTML = `
        <header class="app-header">
            <div class="logo-container">
                <img src="asflogo.jpg" alt="ASF Logo" class="logo-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="logo-fallback" style="display: none;">ASF</div>
                <div class="header-title">
                    <h1>FOUNDATIONAL BIBLE STUDY</h1>
                    <span class="header-subtitle">Anglican Student Fellowship · FUTA</span>
                </div>
            </div>
            <div class="header-actions">
                <span class="offline-badge" id="syncStatus" title="Sync status">${currentUser ? 'Synced' : 'Offline mode'}</span>
                <div class="user-section">
                    <button class="auth-btn" id="authButton">
                        <span class="auth-icon">👤</span>
                        <span>${currentUser ? 'Sign Out' : 'Sign In'}</span>
                    </button>
                    <div class="user-profile" id="userProfile">
                        ${userDisplayHtml}
                    </div>
                </div>
                <div class="theme-switcher">
                    <button id="themeLight" class="theme-btn ${theme === 'light' ? 'active' : ''}" title="Light mode">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="5"/>
                            <line x1="12" y1="1" x2="12" y2="3"/>
                            <line x1="12" y1="21" x2="12" y2="23"/>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                            <line x1="1" y1="12" x2="3" y2="12"/>
                            <line x1="21" y1="12" x2="23" y2="12"/>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                        </svg>
                    </button>
                    <button id="themeDark" class="theme-btn ${theme === 'dark' ? 'active' : ''}" title="Dark mode">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </header>
        
        <div class="main-area">
            <nav class="sidebar">
                <div class="sidebar-header">
                    <a href="#" class="nav-link ${currentPage === 'studies' ? 'active' : ''}" data-page="studies">
                        <span class="nav-icon">📚</span> Studies
                    </a>
                    <a href="#" class="nav-link ${currentPage === 'progress' ? 'active' : ''}" data-page="progress">
                        <span class="nav-icon">📊</span> Progress
                    </a>
                </div>
                
                <div class="chapters-container">
                    <div class="chapters-header">
                        <span class="chapters-title">STUDIES</span>
                        <span class="chapters-progress">${totalUnlocked}/10</span>
                    </div>
                    <ul class="chapter-list">${chaptersListHtml}</ul>
                </div>
            </nav>
            
            <main class="content-panel">
                <div class="page ${currentPage === 'studies' ? 'active' : ''}" id="page-studies">
                    ${chaptersContentHtml}
                </div>
                
                <div class="page ${currentPage === 'progress' ? 'active' : ''}" id="page-progress">
                    <div class="progress-header">
                        <h2 class="page-title">My Progress</h2>
                        <span class="progress-badge">${progressPercent}% Complete</span>
                    </div>
                    
                    <div class="progress-stats">
                        <div class="stats-grid">
                            <div class="stat-card">
                                <div class="stat-icon">📚</div>
                                <div class="stat-value">${totalUnlocked}/10</div>
                                <div class="stat-label">Studies Unlocked</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">✅</div>
                                <div class="stat-value">${quizPassed.filter(Boolean).length}/10</div>
                                <div class="stat-label">Quizzes Passed</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-icon">🎯</div>
                                <div class="stat-value">${10 - totalUnlocked}</div>
                                <div class="stat-label">Remaining</div>
                            </div>
                        </div>
                        
                        <div class="progress-track">
                            <div class="progress-bar-bg">
                                <div class="progress-fill" style="width: ${progressPercent}%"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="assessment-grid">
                        <h3 class="assessment-title">📋 Detailed Assessment</h3>
                        <div class="assessment-list">
                            ${assessmentHtml}
                        </div>
                    </div>
                </div>
            </main>
        </div>
        
        <footer class="footer">
            <div class="footer-content">
                <span class="footer-copyright">© ${new Date().getFullYear()} ASF FUTA</span>
                <span class="footer-divider">|</span>
                <span class="footer-text">First adopted by <a href="https://www.facebook.com/Asffutang" target="_blank">ASF FUTA</a></span>
                <span class="footer-text"> Scripture quotations are from the ESV® Bible, copyright 2001 by Crossway. Used by permission.</span>
                <span class="footer-divider">|</span>
                <span class="footer-text">Developed by <a href="https://eimc.vercel.app" target="_blank">Envilinks Interconnectivity Media Concept</a></span>
            </div>
        </footer>
    `;

    // ========== EVENT LISTENERS ==========
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            currentPage = page;
            saveState();
            render();
        });
    });

    // Chapter navigation
    document.querySelectorAll('.chapter-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (link.classList.contains('locked')) return;
            
            const idx = parseInt(link.dataset.chapter);
            currentPage = 'studies';
            currentChapter = idx;
            saveState();
            render();
        });
    });

    // Bible reference clicks
    document.querySelectorAll('.bible-ref').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const ref = el.dataset.ref || el.innerText.trim();
            showBiblePopup(ref);
        });
        el.style.cursor = 'pointer';
    });

    // Quiz toggle buttons
    document.querySelectorAll('.quiz-toggle-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const chap = btn.dataset.chapter;
            const quizDiv = document.getElementById(`quiz-${chap}`);
            if (quizDiv.style.display === 'none') {
                quizDiv.style.display = 'block';
                btn.innerHTML = `<span class="quiz-icon">📝</span> <span>Hide Quiz (Chapter ${Number(chap)+1})</span>`;
            } else {
                quizDiv.style.display = 'none';
                btn.innerHTML = `<span class="quiz-icon">📝</span> <span>${quizPassed[chap] ? 'Retake Quiz' : 'Take Quiz'} (Chapter ${Number(chap)+1})</span>`;
            }
        });
    });

    // Quiz submit
    document.querySelectorAll('.quiz-submit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            let chap = parseInt(btn.dataset.chapter);
            if (!unlocked[chap]) return;
            
            let score = 0;
            for (let q = 0; q < 10; q++) {
                let radios = document.getElementsByName(`quiz_q${chap}_${q}`);
                for (let opt of radios) {
                    if (opt.checked && opt.value === 'correct') {
                        score++;
                        break;
                    }
                }
            }
            
            let resultDiv = document.getElementById(`quizResult-${chap}`);
            if (score >= 6) {
                quizPassed[chap] = true;
                resultDiv.innerHTML = `<span class="result-icon">✅</span> Passed! (${score}/10)`;
                resultDiv.className = 'result-banner pass';
                if (chap < 9) unlocked[chap+1] = true;
            } else {
                resultDiv.innerHTML = `<span class="result-icon">❌</span> Score ${score}/10, need 6 to pass`;
                resultDiv.className = 'result-banner fail';
            }
            recomputeUnlocked();
            saveState();
            render();
        });
    });

    // Theme buttons
    const themeLight = document.getElementById('themeLight');
    const themeDark = document.getElementById('themeDark');
    
    if (themeLight) {
        themeLight.onclick = () => { 
            localStorage.setItem('asf_theme', 'light'); 
            render(); 
        };
    }
    
    if (themeDark) {
        themeDark.onclick = () => { 
            localStorage.setItem('asf_theme', 'dark'); 
            render(); 
        };
    }

    // Auth button
    const authBtn = document.getElementById('authButton');
    if (authBtn) {
        authBtn.onclick = toggleAuth;
    }

    // Set active chapter in studies page
    if (currentPage === 'studies') {
        document.querySelectorAll('.chapter-view').forEach(v => v.classList.remove('active'));
        const activeChapter = document.getElementById(`chapter-${currentChapter}`);
        if (activeChapter) {
            activeChapter.classList.add('active');
            
            document.querySelectorAll('.chapter-link').forEach(l => l.classList.remove('active'));
            const activeLink = document.querySelector(`.chapter-link[data-chapter="${currentChapter}"]`);
            if (activeLink) activeLink.classList.add('active');
        } else {
            let firstUnlocked = unlocked.findIndex(u => u);
            if (firstUnlocked >= 0) {
                const fallbackChapter = document.getElementById(`chapter-${firstUnlocked}`);
                if (fallbackChapter) fallbackChapter.classList.add('active');
                const fallbackLink = document.querySelector(`.chapter-link[data-chapter="${firstUnlocked}"]`);
                if (fallbackLink) fallbackLink.classList.add('active');
            }
        }
    }
}

// Quiz generation helper
function generateQuiz(chap) {
    let html = '';
    const questions = quizQuestions[chap] || quizQuestions[0];
    
    for (let i = 0; i < 10; i++) {
        const q = questions[i];
        html += `<div class="quiz-question">${i+1}. ${q.question}</div>`;
        
        for (let optIdx = 0; optIdx < q.options.length; optIdx++) {
            const isCorrect = (optIdx === q.correct);
            html += `<label class="quiz-option">
                <input type="radio" name="quiz_q${chap}_${i}" value="${isCorrect ? 'correct' : 'wrong'}"> 
                <span class="option-text">${q.options[optIdx]}</span>
            </label>`;
        }
    }
    return html;
}

// Bible popup controls
document.addEventListener('click', (e) => {
    const popup = document.getElementById('biblePopup');
    const closeBtn = document.getElementById('closePopup');
    
    if (closeBtn && closeBtn.contains(e.target)) {
        popup.classList.remove('active');
    }
    
    if (popup && popup.classList.contains('active') && e.target === popup) {
        popup.classList.remove('active');
    }
});

// Add CSS for bible references dynamically
function addBibleReferenceStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .bible-ref {
            color: var(--oxblood);
            font-weight: 600;
            cursor: pointer;
            text-decoration: underline dotted;
            background: var(--bg-chapter);
            padding: 0.2rem 0.5rem;
            border-radius: 12px;
            transition: all 0.2s;
            display: inline-block;
            margin: 0 0.2rem;
            border: 1px solid transparent;
        }
        
        .bible-ref:hover {
            background: var(--oxblood-light);
            color: white;
            transform: scale(1.05);
            border-color: var(--oxblood-dark);
        }
        
        body.dark .bible-ref {
            background: #3a3a3a;
            color: var(--oxblood-light);
        }
        
        body.dark .bible-ref:hover {
            background: var(--oxblood-light);
            color: white;
        }
        
        .loading-spinner {
            display: inline-block;
            width: 20px;
            height: 20px;
            border: 3px solid rgba(139, 30, 30, 0.3);
            border-radius: 50%;
            border-top-color: var(--oxblood);
            animation: spin 1s ease-in-out infinite;
            margin-right: 10px;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        /* User section styles */
        .user-section {
            display: flex;
            align-items: center;
            gap: 0.8rem;
            background: rgba(255,255,255,0.1);
            padding: 0.3rem 0.8rem 0.3rem 0.5rem;
            border-radius: 40px;
            backdrop-filter: blur(10px);
        }
        
        .auth-btn {
            background: rgba(255,255,255,0.15);
            border: 1px solid rgba(255,255,255,0.2);
            color: white;
            padding: 0.4rem 1rem;
            border-radius: 40px;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-weight: 500;
        }
        
        .auth-btn:hover {
            background: rgba(255,255,255,0.25);
            transform: translateY(-1px);
        }
        
        .user-profile {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .user-avatar-small {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid rgba(255,255,255,0.3);
        }
        
        .user-name {
            font-size: 0.85rem;
            font-weight: 500;
            max-width: 120px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        
        .guest-label {
            font-size: 0.85rem;
            opacity: 0.8;
        }
        
        .offline-badge {
            background: rgba(255,255,255,0.15);
            backdrop-filter: blur(10px);
            padding: 0.4rem 1rem;
            border-radius: 40px;
            font-size: 0.8rem;
            font-weight: 500;
            border: 1px solid rgba(255,255,255,0.2);
        }
        
        @media (max-width: 768px) {
            .user-section {
                padding: 0.2rem 0.6rem;
            }
            
            .user-name {
                display: none;
            }
            
            .auth-btn span:last-child {
                display: none;
            }
            
            .auth-btn {
                padding: 0.3rem 0.7rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========== PWA INSTALL PROMPT ==========
let deferredPrompt;
const installPrompt = document.getElementById('installPrompt');
const installButton = document.getElementById('installApp');
const closeInstallPrompt = document.getElementById('closeInstallPrompt');
const installLater = document.getElementById('installLater');

const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                     window.navigator.standalone || 
                     document.referrer.includes('android-app://');

if (!isStandalone) {
    const promptDismissed = localStorage.getItem('asf_install_prompt_dismissed');
    const promptDismissedTime = promptDismissed ? parseInt(promptDismissed) : 0;
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    
    if (!promptDismissed || (now - promptDismissedTime) > oneDay) {
        setTimeout(() => {
            if (deferredPrompt) {
                showInstallPrompt();
            }
        }, 3000);
    }
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    const promptDismissed = localStorage.getItem('asf_install_prompt_dismissed');
    const promptDismissedTime = promptDismissed ? parseInt(promptDismissed) : 0;
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    
    if (!promptDismissed || (now - promptDismissedTime) > oneDay) {
        setTimeout(() => {
            if (deferredPrompt && !isStandalone) {
                showInstallPrompt();
            }
        }, 5000);
    }
});

function showInstallPrompt() {
    if (installPrompt && !isStandalone) {
        installPrompt.style.display = 'flex';
    }
}

if (installButton) {
    installButton.addEventListener('click', async () => {
        if (!deferredPrompt) {
            installPrompt.style.display = 'none';
            return;
        }
        
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);
        deferredPrompt = null;
        installPrompt.style.display = 'none';
        
        if (outcome === 'accepted') {
            localStorage.setItem('asf_install_accepted', 'true');
        }
    });
}

if (closeInstallPrompt) {
    closeInstallPrompt.addEventListener('click', () => {
        installPrompt.style.display = 'none';
        localStorage.setItem('asf_install_prompt_dismissed', Date.now().toString());
    });
}

if (installLater) {
    installLater.addEventListener('click', () => {
        installPrompt.style.display = 'none';
        localStorage.setItem('asf_install_prompt_dismissed', Date.now().toString());
    });
}

window.addEventListener('appinstalled', (evt) => {
    console.log('ASF FOBIS was installed successfully');
    if (installPrompt) {
        installPrompt.style.display = 'none';
    }
    deferredPrompt = null;
    localStorage.setItem('asf_installed', 'true');
});

// ========== SERVICE WORKER REGISTRATION with AUTO-UPDATE ==========
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
            .then(registration => {
                console.log('ServiceWorker registered successfully');
                
                // Check for updates on load
                registration.update();
                
                // Listen for new service worker
                registration.addEventListener('updatefound', () => {
                    newWorker = registration.installing;
                    console.log('New service worker found, updating...');
                    
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            console.log('New content available, reloading...');
                            showUpdateNotification();
                        }
                    });
                });
            })
            .catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}

function showUpdateNotification() {
    // Create a subtle notification
    const notification = document.createElement('div');
    notification.className = 'update-notification';
    notification.innerHTML = `
        <div class="update-content">
            <span>🔄 New update available!</span>
            <button onclick="location.reload()">Update Now</button>
        </div>
    `;
    notification.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        background: var(--accent);
        color: white;
        padding: 0.8rem 1.2rem;
        border-radius: 40px;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideUp 0.3s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) notification.remove();
    }, 10000);
}

// Add styles for update notification
const updateStyle = document.createElement('style');
updateStyle.textContent = `
    .update-notification button {
        background: white;
        color: var(--oxblood);
        border: none;
        padding: 0.3rem 0.8rem;
        border-radius: 40px;
        margin-left: 0.8rem;
        cursor: pointer;
        font-weight: 600;
    }
    
    .update-notification button:hover {
        transform: scale(1.05);
    }
`;
document.head.appendChild(updateStyle);

// ========== INITIALIZATION ==========
addBibleReferenceStyles();
setupAutoUpdate();

// Initialize Firebase and then render
document.addEventListener('DOMContentLoaded', async () => {
    // Try to initialize Firebase
    const firebaseInitialized = await initFirebase();
    
    if (!firebaseInitialized) {
        console.log('Firebase not available, running in offline-only mode');
        updateSyncStatus('Offline mode');
    }
    
    render();
    console.log('ASF Bible Study App initialized successfully');
});

// Save state periodically
setInterval(() => {
    if (currentUser) {
        syncToCloud();
    }
}, 30000); // Every 30 seconds

// Save before page unload
window.addEventListener('beforeunload', () => {
    if (currentUser) {
        syncToCloud();
    }
});
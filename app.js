// ========== FIREBASE (already initialized in firebase-config.js) ==========
// These are already declared globally in firebase-config.js
// const auth = firebase.auth();
// const db = firebase.firestore();

// ========== APP STATE ==========
let currentUser = null;
let currentChapter = 0;
let currentPage = 'studies';
let quizPassed = new Array(10).fill(false);
let unlocked = [true, false, false, false, false, false, false, false, false, false];
let aiChatVisible = false;
let genAI = null;

// ========== GEMINI AI INITIALIZATION ==========
async function initGemini() {
    try {
        const API_KEY = 'AIzaSyBkm3n5VxTO2AAItQcjXK0T2ZwD6qHuQJw';
        // Using the global GoogleGenerativeAI from the CDN
        if (typeof GoogleGenerativeAI !== 'undefined') {
            genAI = new GoogleGenerativeAI(API_KEY);
            console.log('Gemini AI initialized successfully');
        } else {
            console.warn('GoogleGenerativeAI not loaded yet');
        }
    } catch (error) {
        console.error('Gemini init failed:', error);
    }
}

// Send message to Gemini AI
async function sendToGemini(message) {
    if (!genAI) {
        await initGemini();
        if (!genAI) {
            return "AI assistant is initializing. Please try again in a moment.";
        }
    }
    
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const context = `You are a Bible study assistant for ASF FOBIS (Anglican Student Fellowship, Federal University of Technology Akure). 
        Answer questions about the Bible, Christian faith, and the 10 study chapters: 
        Study 1: Salvation, Study 2: Assurance of Salvation, Study 3: New Birth, Study 4: Burning the Bridge, 
        Study 5: Personal Walk with God, Study 6: Fellowship with One Another, Study 7: The Holy Spirit, 
        Study 8: Soul Winning, Study 9: Kingdom Financial Plan, Study 10: Christian Stewardship.
        
        Current study chapter: ${currentChapter + 1} - ${chapters[currentChapter]?.title || 'General'}
        
        Keep answers faithful to Scripture (ESV translation), encouraging, practical for university students, and concise.
        If asked about non-faith topics, politely redirect to Bible and faith discussions.`;
        
        const result = await model.generateContent(`${context}\n\nUser question: ${message}`);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Gemini error:', error);
        return "I'm having trouble responding right now. Please check your connection and try again. If the problem persists, you can still access all study materials offline.";
    }
}

// ========== AUTH FUNCTIONS (Login Only - No Sign Up) ==========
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

// Sign up function removed - only login allowed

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
    try {
        const doc = await db.collection('users').doc(user.uid).get();
        if (doc.exists) {
            const data = doc.data();
            quizPassed = data.quizPassed || quizPassed;
            unlocked = data.unlocked || unlocked;
            currentChapter = data.currentChapter || 0;
            currentPage = data.currentPage || 'studies';
            recomputeUnlocked();
        }
    } catch (error) {
        console.error('Load user data error:', error);
        loadLocalData();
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

function loadLocalData() {
    const savedQuiz = localStorage.getItem('asf_quizPassed');
    const savedUnlocked = localStorage.getItem('asf_unlocked');
    if (savedQuiz) quizPassed = JSON.parse(savedQuiz);
    if (savedUnlocked) unlocked = JSON.parse(savedUnlocked);
    recomputeUnlocked();
}

// ========== AUTH SCREEN RENDER (Login Only) ==========
function renderAuthScreen() {
    return `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo">
                    <img src="asflogo.jpg" alt="ASF Logo" style="width: 80px; height: 80px; border-radius: 16px; margin-bottom: 16px; object-fit: cover;">
                    <h1>✝️ ASF FOBIS</h1>
                    <p>Foundational Bible Study</p>
                </div>
                
                <div class="auth-tabs">
                    <button class="auth-tab active" data-tab="login">Login</button>
                    <button class="auth-tab" data-tab="guest">Guest</button>
                </div>
                
                <div id="loginForm" class="auth-form active">
                    <input type="email" id="loginEmail" placeholder="Email" class="auth-input">
                    <input type="password" id="loginPassword" placeholder="Password" class="auth-input">
                    <button id="emailLoginBtn" class="auth-btn-primary">Login with Email</button>
                    <button id="googleLoginBtn" class="auth-btn-google">Continue with Google</button>
                </div>
                
                <div id="guestForm" class="auth-form">
                    <p class="guest-info">Continue as guest. Your progress will be saved only on this device.</p>
                    <button id="guestContinueBtn" class="auth-btn-primary">Continue as Guest</button>
                </div>
            </div>
        </div>
    `;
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
    
    document.getElementById('emailLoginBtn')?.addEventListener('click', () => {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        if (email && password) signInWithEmail(email, password);
        else alert('Enter email and password');
    });
    
    document.getElementById('googleLoginBtn')?.addEventListener('click', signInWithGoogle);
    
    document.getElementById('guestContinueBtn')?.addEventListener('click', () => {
        currentUser = { uid: 'guest', displayName: 'Guest', email: 'guest@local' };
        localStorage.setItem('asf_guest_mode', 'true');
        loadLocalData();
        render();
    });
}

// ========== BIBLE FUNCTIONS ==========
function getBookOptions() {
    const books = ['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalm','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
    return books.map(b => `<option value="${b}">${b}</option>`).join('');
}

function showBibleVerse(ref) {
    const content = document.getElementById('bibleContent');
    if (!content) return;
    
    const verseText = getBibleText(ref);
    
    if (verseText && !verseText.includes('not found') && !verseText.includes('available verses')) {
        content.innerHTML = `<div style="background: #f0f0f0; padding: 16px; border-radius: 12px;"><strong>📖 ${ref}</strong><br><br>${verseText}</div>`;
    } else {
        content.innerHTML = `<p>Verse not found. Try: John 3:16, Romans 3:23, Genesis 1:1, Psalm 23, Ephesians 2:8</p>`;
    }
}

function showBibleChapter(book, chapterNum) {
    const content = document.getElementById('bibleContent');
    if (!content) return;
    
    let found = false;
    let results = '';
    
    for (let [key, text] of Object.entries(bibleDB)) {
        if (key.toLowerCase().startsWith(book.toLowerCase() + ' ' + chapterNum + ':')) {
            results += `<div style="margin-bottom: 16px; padding: 12px; background: #f9f9f9; border-radius: 8px;"><strong>📖 ${key}</strong><br><br>${text}</div>`;
            found = true;
        }
    }
    
    if (found) {
        content.innerHTML = results;
    } else {
        content.innerHTML = `<p>No verses found for ${book} ${chapterNum}. Try a different chapter or use the search for specific verses.</p>`;
    }
}

// Show Bible references for current chapter
function showChapterBibleReferences(chapterIndex) {
    const content = document.getElementById('chapterBibleRefs');
    if (!content) return;
    
    if (typeof getChapterReferences !== 'undefined') {
        const references = getChapterReferences(chapterIndex);
        if (references && references.length > 0) {
            let html = `<h3>📖 Bible References for this Study</h3>
                        <p style="margin-bottom: 12px; color: #666;">Key verses used in ${chapters[chapterIndex].title}:</p>
                        <ul style="list-style: none; padding: 0;">`;
            for (let ref of references) {
                html += `<li style="padding: 10px 0; border-bottom: 1px solid #ddd; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;">
                    <div><strong>${ref.ref}</strong><br><span style="font-size: 0.85em; color: #666;">${ref.description}</span></div>
                    <button class="read-ref-btn" data-ref="${ref.ref}" style="padding: 6px 16px; background: #8b1e1e; color: white; border: none; border-radius: 20px; cursor: pointer; font-size: 12px;">Read</button>
                </li>`;
            }
            html += `</ul>`;
            content.innerHTML = html;
            
            // Attach read buttons
            document.querySelectorAll('.read-ref-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const ref = btn.dataset.ref;
                    showBibleVerse(ref);
                    // Switch to Bible tab to show the verse
                    currentPage = 'bible';
                    render();
                });
            });
        } else {
            content.innerHTML = `<p>📖 No specific Bible references documented for this chapter. Try using the Bible search above.</p>`;
        }
    } else {
        content.innerHTML = `<p>📖 Use the Bible tab above to read scripture references mentioned in this study.</p>`;
    }
}

// ========== AI CHAT FUNCTIONS ==========
function attachAIEvents() {
    const fab = document.getElementById('aiChatFab');
    const modal = document.getElementById('aiChatModal');
    const closeBtn = document.getElementById('closeAiChat');
    const sendBtn = document.getElementById('sendAiMessage');
    const input = document.getElementById('aiChatInput');
    
    if (!fab) return;
    
    fab.addEventListener('click', () => {
        modal.classList.toggle('hidden');
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }
    
    if (sendBtn && input) {
        sendBtn.addEventListener('click', async () => {
            const message = input.value.trim();
            if (!message) return;
            
            const messagesDiv = document.getElementById('aiChatMessages');
            messagesDiv.innerHTML += `<div class="message user">${escapeHtml(message)}</div>`;
            input.value = '';
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
            
            const loadingMsg = document.createElement('div');
            loadingMsg.className = 'message bot';
            loadingMsg.textContent = '🤔 Thinking...';
            messagesDiv.appendChild(loadingMsg);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
            
            const response = await sendToGemini(message);
            loadingMsg.remove();
            messagesDiv.innerHTML += `<div class="message bot">${escapeHtml(response)}</div>`;
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        });
        
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendBtn.click();
        });
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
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
            <div class="quiz-hidden" id="quiz-${i}" style="display:none">
                <div class="quiz-header"><h3>Chapter ${i+1} Quiz</h3><p>Need 6/10 to unlock next chapter</p></div>`;
        
        for (let q = 0; q < 10; q++) {
            quizHtml += `<div class="quiz-question"><strong>${q+1}. ${quiz[q].question}</strong></div>`;
            for (let opt = 0; opt < quiz[q].options.length; opt++) {
                const isCorrect = opt === quiz[q].correct;
                quizHtml += `<label class="quiz-option">
                    <input type="radio" name="q${i}_${q}" value="${isCorrect ? 'correct' : 'wrong'}"> 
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
                <img src="asflogo.jpg" alt="ASF Logo" class="logo-img" style="width: 48px; height: 48px; border-radius: 12px; object-fit: cover;">
                <div><h1>✝️ ASF FOBIS</h1><span>Anglican Student Fellowship · FUTA</span></div>
            </div>
            <div class="header-actions">
                <div class="user-info">
                    ${currentUser.photoURL ? `<img src="${currentUser.photoURL}" class="user-avatar" onerror="this.style.display='none'">` : ''}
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
                    <div id="chapterBibleRefs" class="chapter-bible-refs" style="margin-top: 30px; padding: 20px; background: #f9e6e6; border-radius: 16px;"></div>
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
                        <input type="text" id="bibleSearch" placeholder="Search Bible (e.g., John 3:16, Romans 8:28)">
                        <button id="bibleSearchBtn">Go</button>
                    </div>
                    <div class="bible-content" id="bibleContent">
                        <p>📖 Enter a Bible reference above to read Scripture. Full offline Bible included from Genesis to Revelation.</p>
                        <p><em>Examples: John 3:16, Romans 12:1-2, Psalm 23, Genesis 1:1</em></p>
                    </div>
                    <div class="book-selector">
                        <label>Or read a whole chapter:</label>
                        <div style="display: flex; gap: 8px; margin-top: 8px;">
                            <select id="bookSelect" style="flex:2;">
                                ${getBookOptions()}
                            </select>
                            <input type="number" id="chapterSelect" value="1" min="1" max="150" style="flex:1;">
                            <button id="bibleReadBtn" style="flex:1;">Read</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
        
        <!-- AI Chat Floating Button & Modal -->
        <button id="aiChatFab" class="ai-fab">🤖</button>
        <div id="aiChatModal" class="ai-chat hidden">
            <div class="ai-chat-header">
                <span>🤖 Bible Study Assistant</span>
                <button id="closeAiChat" style="background: none; border: none; color: white; font-size: 20px; cursor: pointer;">✕</button>
            </div>
            <div class="ai-chat-messages" id="aiChatMessages">
                <div class="message bot">👋 Hello! I'm your ASF Bible study assistant. Ask me anything about:<br>
                • Bible verses and their meanings<br>
                • The 10 study chapters<br>
                • Christian faith and living<br>
                • Questions from your studies</div>
            </div>
            <div class="ai-chat-input">
                <input type="text" id="aiChatInput" placeholder="Ask a question about the Bible or your studies...">
                <button id="sendAiMessage">Send</button>
            </div>
        </div>
        
        <footer><p>© 2024 ASF FUTA | Scripture from ESV® Bible | Study offline with PWA</p></footer>
    `;
    
    attachMainEvents();
    attachAIEvents();
    
    // Show the current chapter
    document.getElementById('chapter-' + currentChapter)?.classList.add('active');
    
    // Update Bible references for current chapter if on studies page
    if (currentPage === 'studies') {
        setTimeout(() => {
            showChapterBibleReferences(currentChapter);
        }, 100);
    }
}

function attachMainEvents() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            currentPage = link.dataset.page;
            if (currentUser && currentUser.uid !== 'guest') saveUserData(currentUser);
            render();
        });
    });
    
    // Chapter selection
    document.querySelectorAll('.chapter-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (!link.classList.contains('unlocked')) {
                alert('Complete the previous chapter\'s quiz (score 6/10) to unlock this chapter.');
                return;
            }
            currentChapter = parseInt(link.dataset.chapter);
            currentPage = 'studies';
            if (currentUser && currentUser.uid !== 'guest') saveUserData(currentUser);
            render();
        });
    });
    
    // Quiz submission
    document.querySelectorAll('.quiz-submit').forEach(btn => {
        btn.addEventListener('click', () => {
            const chap = parseInt(btn.dataset.chapter);
            if (!unlocked[chap]) {
                alert('Please unlock this chapter first by completing the previous quiz.');
                return;
            }
            let score = 0;
            for (let q = 0; q < 10; q++) {
                const selected = document.querySelector(`input[name="q${chap}_${q}"]:checked`);
                if (selected && selected.value === 'correct') score++;
            }
            const result = document.getElementById(`result-${chap}`);
            if (score >= 6) {
                quizPassed[chap] = true;
                if (chap < 9) unlocked[chap+1] = true;
                result.innerHTML = `✅ Passed! ${score}/10 - Chapter ${chap+2} unlocked!`;
                result.className = 'result-banner pass';
                // Also unlock if it's the last chapter
                recomputeUnlocked();
            } else {
                result.innerHTML = `❌ Failed! ${score}/10 (need 6/10 to pass). Please review the chapter and try again.`;
                result.className = 'result-banner fail';
            }
            recomputeUnlocked();
            if (currentUser && currentUser.uid !== 'guest') saveUserData(currentUser);
            localStorage.setItem('asf_quizPassed', JSON.stringify(quizPassed));
            localStorage.setItem('asf_unlocked', JSON.stringify(unlocked));
            
            // Re-render to update UI
            setTimeout(() => render(), 500);
        });
    });
    
    // Quiz toggle
    document.querySelectorAll('.quiz-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const quizDiv = document.getElementById(`quiz-${btn.dataset.chapter}`);
            if (quizDiv.style.display === 'none' || !quizDiv.style.display) {
                quizDiv.style.display = 'block';
                btn.innerHTML = '📝 Hide Quiz';
            } else {
                quizDiv.style.display = 'none';
                btn.innerHTML = `📝 ${quizPassed[btn.dataset.chapter] ? 'Retake' : 'Take'} Quiz`;
            }
        });
    });
    
    // Sign out
    document.getElementById('signOutBtn')?.addEventListener('click', signOut);
    
    // Theme toggle
    document.getElementById('themeToggle')?.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
    
    // Bible search
    document.getElementById('bibleSearchBtn')?.addEventListener('click', () => {
        const ref = document.getElementById('bibleSearch').value.trim();
        if (ref) showBibleVerse(ref);
        else alert('Enter a Bible reference (e.g., John 3:16)');
    });
    
    // Bible read chapter
    document.getElementById('bibleReadBtn')?.addEventListener('click', () => {
        const book = document.getElementById('bookSelect').value;
        const chapter = document.getElementById('chapterSelect').value;
        if (book && chapter) showBibleChapter(book, chapter);
    });
    
    // Enter key in Bible search
    document.getElementById('bibleSearch')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('bibleSearchBtn')?.click();
        }
    });
}

// ========== INITIALIZATION ==========

// Load saved theme
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');

// Initialize Gemini AI when app loads
document.addEventListener('DOMContentLoaded', () => {
    // Initialize local data for guest mode
    if (localStorage.getItem('asf_guest_mode') === 'true') {
        currentUser = { uid: 'guest', displayName: 'Guest', email: 'guest@local' };
        loadLocalData();
    }
    
    // Initialize Gemini AI
    initGemini();
    
    render();
});

// Auth state listener
auth.onAuthStateChanged(async (user) => {
    if (user) {
        currentUser = user;
        await loadUserData(user);
    } else {
        const guestMode = localStorage.getItem('asf_guest_mode');
        if (guestMode === 'true') {
            currentUser = { uid: 'guest', displayName: 'Guest', email: 'guest@local' };
            loadLocalData();
        } else {
            currentUser = null;
        }
    }
    render();
});

// Online/Offline detection for better UX
window.addEventListener('online', () => {
    const toast = document.getElementById('offlineToast');
    if (toast) toast.classList.add('hidden');
    console.log('Back online');
});

window.addEventListener('offline', () => {
    console.log('You are offline - using cached content');
    // Optional: show a small notification
    let toast = document.getElementById('offlineToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'offlineToast';
        toast.className = 'offline-toast';
        toast.textContent = '⚠️ You are offline. Previously loaded content is still available.';
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }
    toast.classList.remove('hidden');
    setTimeout(() => {
        if (toast) toast.classList.add('hidden');
    }, 4000);
});

// Service Worker update handling
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(registration => {
        registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    // Show update notification
                    let updateToast = document.getElementById('updateToast');
                    if (!updateToast) {
                        updateToast = document.createElement('div');
                        updateToast.id = 'updateToast';
                        updateToast.className = 'update-toast';
                        updateToast.innerHTML = '🔄 New version available! <button id="updateBtn">Update Now</button>';
                        document.body.appendChild(updateToast);
                        document.getElementById('updateBtn')?.addEventListener('click', () => {
                            window.location.reload();
                        });
                    }
                    updateToast.classList.remove('hidden');
                }
            });
        });
    });
}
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

// ========== GEMINI AI INITIALIZATION (FIXED) ==========
async function initGemini() {
    try {
        const API_KEY = 'AIzaSyCQuu4dcgyUmTmoGxyoHFH_IWiei9AlQdU';
        
        // Check if the library loaded properly
        if (typeof window.google === 'undefined' || !window.google.generativeai) {
            console.warn('Google Generative AI library not loaded yet, retrying in 2 seconds...');
            setTimeout(() => initGemini(), 2000);
            return;
        }
        
        // FIXED: Proper way to initialize Gemini
        const GoogleGenerativeAI = window.google.generativeai.GoogleGenerativeAI;
        genAI = new GoogleGenerativeAI(API_KEY);
        console.log('Gemini AI initialized successfully!');
        
        // Test the connection
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });
            const testResult = await model.generateContent("Hello");
            const testResponse = await testResult.response;
            console.log('Gemini test successful:', testResponse.text());
        } catch (testError) {
            console.warn('Gemini test error:', testError);
        }
        
    } catch (error) {
        console.error('Gemini init failed:', error);
    }
}

// Send message to Gemini AI - NOW SUPPORTS ANY QUESTION!
async function sendToGemini(message) {
    // Try to initialize if not already
    if (!genAI) {
        await initGemini();
        if (!genAI) {
            return "I'm having trouble connecting to the AI. Please check your internet connection and try again. In the meantime, you can browse the Bible and study materials offline!";
        }
    }
    
    try {
        // Get current chapter context
        let chapterContext = '';
        if (typeof chapters !== 'undefined' && chapters[currentChapter]) {
            chapterContext = `The user is currently on ${chapters[currentChapter].title}. `;
        }
        
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        
        const prompt = `You are a friendly, encouraging Bible study assistant for ASF FOBIS (Anglican Student Fellowship, Federal University of Technology Akure, Nigeria).

IMPORTANT RULES:
1. Be warm, friendly, and conversational like a caring mentor
2. Give detailed, helpful answers - don't be too brief unless the question is simple
3. Use the ESV Bible translation when citing verses
4. Be practical for Nigerian university students
5. If asked about non-faith topics, gently redirect to faith discussions
6. You can answer ANY question about:
   - Bible verses and their meanings
   - Christian theology and doctrine
   - Practical Christian living
   - Prayer, worship, and spiritual growth
   - The 10 study chapters (Salvation, Holy Spirit, etc.)
   - Church history and Christian figures
   - Comparisons between Christianity and other views
   - Personal advice from a biblical perspective

STUDY CONTEXT:
${chapterContext}
The 10 foundational studies cover: Salvation, Assurance of Salvation, New Birth, Burning the Bridge, Personal Walk with God, Fellowship, The Holy Spirit, Soul Winning, Kingdom Finances, and Christian Stewardship.

USER'S QUESTION: ${message}

Provide a helpful, thoughtful, and encouraging answer. Be specific and practical. Use relevant Bible verses when appropriate. If you don't know something, admit it honestly rather than making things up.`;

        console.log('Sending to Gemini AI...');
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        console.log('Gemini response received successfully!');
        return text || "I'm here to help! What would you like to know about the Bible or your Christian walk?";
        
    } catch (error) {
        console.error('Gemini error:', error);
        
        // More helpful error message
        if (error.message && error.message.includes('API key')) {
            return "⚠️ The AI service needs to be configured. Please contact the administrator to set up the Gemini API key. For now, you can still read the Bible and study materials!";
        } else if (error.message && error.message.includes('network')) {
            return "📡 Network issue detected. Please check your internet connection and try again. You can still read the Bible and your studies offline!";
        }
        
        return "🙏 I'm having trouble connecting right now. Please try again in a moment. In the meantime, you can explore the Bible tab or continue your studies!";
    }
}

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

// ========== AUTH SCREEN RENDER ==========
function renderAuthScreen() {
    return `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo">
                    <img src="asflogo.jpg" alt="ASF Logo" style="width: 80px; height: 80px; border-radius: 16px; margin-bottom: 16px; object-fit: cover;">
                    <h1>ASF FOBIS</h1>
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

function showChapterBibleReferences(chapterIndex) {
    const content = document.getElementById('chapterBibleRefs');
    if (!content) return;
    
    if (typeof getChapterReferences === 'undefined') {
        content.innerHTML = `<p>📖 Bible references will load shortly. Please refresh the page if this persists.</p>`;
        return;
    }
    
    if (typeof chapters === 'undefined') {
        content.innerHTML = `<p>📖 Loading study content... Please wait.</p>`;
        return;
    }
    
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
        
        document.querySelectorAll('.read-ref-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const ref = btn.dataset.ref;
                showBibleVerse(ref);
                currentPage = 'bible';
                render();
            });
        });
    } else {
        content.innerHTML = `<p>📖 No specific Bible references documented for this chapter. Try using the Bible search above.</p>`;
    }
}

// ========== AI CHAT FUNCTIONS ==========
function attachAIEvents() {
    const fab = document.getElementById('aiChatFab');
    const modal = document.getElementById('aiChatModal');
    const closeBtn = document.getElementById('closeAiChat');
    const sendBtn = document.getElementById('sendAiMessage');
    const input = document.getElementById('aiChatInput');
    
    if (!fab) {
        console.log('AI Fab not found yet, will retry');
        return;
    }
    
    // Remove any existing listeners to avoid duplicates
    const newFab = fab.cloneNode(true);
    fab.parentNode.replaceChild(newFab, fab);
    
    newFab.addEventListener('click', () => {
        const modalEl = document.getElementById('aiChatModal');
        if (modalEl) modalEl.classList.toggle('hidden');
    });
    
    if (closeBtn) {
        const newCloseBtn = closeBtn.cloneNode(true);
        closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);
        
        newCloseBtn.addEventListener('click', () => {
            const modalEl = document.getElementById('aiChatModal');
            if (modalEl) modalEl.classList.add('hidden');
        });
    }
    
    if (sendBtn && input) {
        const newSendBtn = sendBtn.cloneNode(true);
        const newInput = input.cloneNode(true);
        sendBtn.parentNode.replaceChild(newSendBtn, sendBtn);
        input.parentNode.replaceChild(newInput, input);
        
        newSendBtn.addEventListener('click', async () => {
            const message = newInput.value.trim();
            if (!message) return;
            
            const messagesDiv = document.getElementById('aiChatMessages');
            if (!messagesDiv) return;
            
            // Add user message
            const userMsgDiv = document.createElement('div');
            userMsgDiv.className = 'message user';
            userMsgDiv.textContent = message;
            messagesDiv.appendChild(userMsgDiv);
            
            newInput.value = '';
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
            
            // Add loading indicator
            const loadingMsg = document.createElement('div');
            loadingMsg.className = 'message bot';
            loadingMsg.textContent = '🤔 Thinking...';
            messagesDiv.appendChild(loadingMsg);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
            
            // Get response from Gemini (supports ANY question!)
            let response;
            try {
                response = await sendToGemini(message);
            } catch (error) {
                console.error('AI error:', error);
                response = "🙏 I'm having trouble connecting right now. Please check your internet connection and try again.";
            }
            
            // Remove loading message
            loadingMsg.remove();
            
            // Add bot response
            const botMsgDiv = document.createElement('div');
            botMsgDiv.className = 'message bot';
            botMsgDiv.innerHTML = response.replace(/\n/g, '<br>');
            messagesDiv.appendChild(botMsgDiv);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        });
        
        newInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                newSendBtn.click();
            }
        });
    }
}

// ========== MAIN RENDER ==========
function render() {
    if (!currentUser) {
        document.getElementById('app').innerHTML = renderAuthScreen();
        attachAuthEvents();
        return;
    }
    
    if (typeof chapters === 'undefined' || !chapters) {
        document.getElementById('app').innerHTML = '<div style="text-align: center; padding: 50px;"><h2>Loading content...</h2><p>Please wait or refresh the page.</p></div>';
        return;
    }
    
    if (typeof quizQuestions === 'undefined' || !quizQuestions) {
        document.getElementById('app').innerHTML = '<div style="text-align: center; padding: 50px;"><h2>Loading quiz data...</h2><p>Please wait or refresh the page.</p></div>';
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
        <button id="aiChatFab" class="ai-fab" title="Ask Bible Assistant">🤖</button>
        <div id="aiChatModal" class="ai-chat hidden">
            <div class="ai-chat-header">
                <span>🤖 Bible Study Assistant</span>
                <button id="closeAiChat" style="background: none; border: none; color: white; font-size: 20px; cursor: pointer;">✕</button>
            </div>
            <div class="ai-chat-messages" id="aiChatMessages">
                <div class="message bot">👋 <strong>Welcome to your AI Bible Study Assistant!</strong><br><br>
                I can answer ANY question you have about:<br><br>
                • 📖 **Bible verses** - meaning, context, application<br>
                • 🙏 **Christian theology** - salvation, Trinity, faith, grace<br>
                • ✝️ **Practical living** - prayer, relationships, work, school<br>
                • 📚 **Your 10 studies** - ask about any chapter!<br>
                • 💡 **Tough questions** - doubts, hard passages, life challenges<br>
                • 🌍 **Context for Nigerian students** - practical, relevant advice<br><br>
                <em>Ask me anything! What would you like to know today?</em></div>
            </div>
            <div class="ai-chat-input">
                <input type="text" id="aiChatInput" placeholder="Ask me anything about the Bible, faith, or your studies...">
                <button id="sendAiMessage">Send</button>
            </div>
        </div>
        
        <footer><p>© 2024 ASF FUTA | Scripture from ESV® Bible | Study offline with PWA</p></footer>
    `;
    
    attachMainEvents();
    attachAIEvents();
    
    document.getElementById('chapter-' + currentChapter)?.classList.add('active');
    
    if (currentPage === 'studies') {
        setTimeout(() => {
            showChapterBibleReferences(currentChapter);
        }, 100);
    }
}

function attachMainEvents() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            currentPage = link.dataset.page;
            if (currentUser && currentUser.uid !== 'guest') saveUserData(currentUser);
            render();
        });
    });
    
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
                recomputeUnlocked();
            } else {
                result.innerHTML = `❌ Failed! ${score}/10 (need 6/10 to pass). Please review the chapter and try again.`;
                result.className = 'result-banner fail';
            }
            recomputeUnlocked();
            if (currentUser && currentUser.uid !== 'guest') saveUserData(currentUser);
            localStorage.setItem('asf_quizPassed', JSON.stringify(quizPassed));
            localStorage.setItem('asf_unlocked', JSON.stringify(unlocked));
            setTimeout(() => render(), 500);
        });
    });
    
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
    
    document.getElementById('signOutBtn')?.addEventListener('click', signOut);
    
    document.getElementById('themeToggle')?.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
    
    document.getElementById('bibleSearchBtn')?.addEventListener('click', () => {
        const ref = document.getElementById('bibleSearch').value.trim();
        if (ref) showBibleVerse(ref);
        else alert('Enter a Bible reference (e.g., John 3:16)');
    });
    
    document.getElementById('bibleReadBtn')?.addEventListener('click', () => {
        const book = document.getElementById('bookSelect').value;
        const chapter = document.getElementById('chapterSelect').value;
        if (book && chapter) showBibleChapter(book, chapter);
    });
    
    document.getElementById('bibleSearch')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('bibleSearchBtn')?.click();
        }
    });
}

// ========== INITIALIZATION ==========

if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');

document.addEventListener('DOMContentLoaded', () => {
    const checkDataLoaded = setInterval(() => {
        if (typeof chapters !== 'undefined' && typeof quizQuestions !== 'undefined') {
            clearInterval(checkDataLoaded);
            console.log('Data loaded successfully');
            
            if (localStorage.getItem('asf_guest_mode') === 'true') {
                currentUser = { uid: 'guest', displayName: 'Guest', email: 'guest@local' };
                loadLocalData();
            }
            
            initGemini();
            render();
        }
    }, 100);
    
    setTimeout(() => {
        clearInterval(checkDataLoaded);
        if (typeof chapters === 'undefined') {
            console.error('Failed to load data files');
            document.getElementById('app').innerHTML = '<div style="text-align: center; padding: 50px;"><h2>Error Loading Content</h2><p>Please refresh the page. If the problem persists, check your internet connection.</p><button onclick="location.reload()">Refresh Page</button></div>';
        }
    }, 5000);
});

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
    if (typeof chapters !== 'undefined') {
        render();
    }
});

window.addEventListener('online', () => {
    const toast = document.getElementById('offlineToast');
    if (toast) toast.classList.add('hidden');
});

window.addEventListener('offline', () => {
    let toast = document.getElementById('offlineToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'offlineToast';
        toast.className = 'offline-toast';
        toast.textContent = '⚠️ You are offline. Previously loaded content is still available.';
        document.body.appendChild(toast);
    }
    toast.classList.remove('hidden');
    setTimeout(() => {
        if (toast) toast.classList.add('hidden');
    }, 4000);
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(registration => {
        registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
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
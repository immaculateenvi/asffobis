// Main Application Logic - COMPLETE REGENERATED VERSION with Bible Navigator & Quiz Toggle

// ========== OFFLINE STORAGE + VERSION ==========
const VERSION = '3.5.0-fobis';
const APP_CACHE_KEY = 'asf_app_data';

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

function saveState() {
    localStorage.setItem('asf_quizPassed', JSON.stringify(quizPassed));
    localStorage.setItem('asf_unlocked', JSON.stringify(unlocked));
    localStorage.setItem('asf_currentPage', currentPage);
    localStorage.setItem('asf_currentChapter', currentChapter);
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
    
    // Enhanced regex to catch more Bible reference patterns
    const bibleRegex = /\b(?:Genesis|Gen|Ge|Exodus|Ex|Exo|Leviticus|Lev|Le|Numbers|Num|Nu|Deuteronomy|Deut|De|Joshua|Josh|Jos|Judges|Judg|Jdg|Ruth|Rth|Ru|1\s*Samuel|1\s*Sam|1\s*Sa|2\s*Samuel|2\s*Sam|2\s*Sa|1\s*Kings|1\s*Kgs|1\s*Ki|2\s*Kings|2\s*Kgs|2\s*Ki|1\s*Chronicles|1\s*Chron|1\s*Chr|2\s*Chronicles|2\s*Chron|2\s*Chr|Ezra|Ezr|Nehemiah|Neh|Ne|Esther|Est|Es|Job|Jb|Psalm|Ps|Psa|Psalms|Proverbs|Prov|Pro|Pr|Ecclesiastes|Eccl|Ecc|Qoheleth|Song\s*of\s*Solomon|Song\s*of\s*Songs|Song|SOS|Isaiah|Isa|Is|Jeremiah|Jer|Je|Lamentations|Lam|La|Ezekiel|Ezek|Eze|Daniel|Dan|Da|Hosea|Hos|Ho|Joel|Joe|Jl|Amos|Am|Obadiah|Obad|Ob|Jonah|Jon|Jnh|Micah|Mic|Mi|Nahum|Nah|Na|Habakkuk|Hab|Hb|Zephaniah|Zeph|Zep|Zp|Haggai|Hag|Hg|Zechariah|Zech|Zec|Zc|Malachi|Mal|Ml|Matthew|Matt|Mt|Mark|Mk|Mr|Luke|Lk|Lu|John|Jn|Jhn|Acts|Ac|Romans|Rom|Ro|1\s*Corinthians|1\s*Cor|1\s*Co|2\s*Corinthians|2\s*Cor|2\s*Co|Galatians|Gal|Ga|Ephesians|Eph|Ep|Philippians|Phil|Php|Colossians|Col|Co|1\s*Thessalonians|1\s*Thess|1\s*Th|2\s*Thessalonians|2\s*Thess|2\s*Th|1\s*Timothy|1\s*Tim|1\s*Ti|2\s*Timothy|2\s*Tim|2\s*Ti|Titus|Tit|Philemon|Philem|Phm|Hebrews|Heb|James|Jas|Jm|1\s*Peter|1\s*Pet|1\s*Pe|2\s*Peter|2\s*Pet|2\s*Pe|1\s*John|1\s*Jn|1\s*Jo|2\s*John|2\s*Jn|2\s*Jo|3\s*John|3\s*Jn|3\s*Jo|Jude|Jud|Revelation|Rev|Re)\s*\d{1,3}(?::\d{1,3}(?:[–-]\d{1,3})?)?(?:\s*[;,]?\s*(?:\d{1,3}(?::\d{1,3}(?:[–-]\d{1,3})?)?)?)*/gi;
    
    return text.replace(bibleRegex, function(match) {
        // Clean up the reference
        let cleanRef = match.trim().replace(/\s+/g, ' ');
        return `<span class="bible-ref" data-ref="${cleanRef}">${cleanRef}</span>`;
    });
}

// ========== BIBLE POPUP ==========
function showBiblePopup(reference) {
    const popup = document.getElementById('biblePopup');
    const popupRef = document.getElementById('popupReference');
    const popupText = document.getElementById('popupText');
    
    // Show loading state
    popupRef.textContent = reference;
    popupText.innerHTML = '<div class="loading-spinner"></div> Loading...';
    popup.classList.add('active');
    
    // Get the text (with slight delay to ensure UI updates)
    setTimeout(() => {
        const bibleText = getBibleText(reference);
        popupText.innerHTML = bibleText;
    }, 10);
}

// ========== RENDER FUNCTION ==========
function render() {
    const theme = localStorage.getItem('asf_theme') || 'light';
    document.body.className = theme;

    const app = document.getElementById('app');
    
    // Calculate progress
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

    // Generate chapters content with processed Bible references and quiz toggle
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

    // Generate assessment items for progress page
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
                <span class="offline-badge" title="Works offline">📱 offline ready</span>
                <button class="icon-btn refresh-btn" id="refreshBtn" title="Refresh app">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M23 4v6h-6M1 20v-6h6" stroke="currentColor"/>
                        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" stroke="currentColor"/>
                    </svg>
                </button>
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
                <!-- Studies Page -->
                <div class="page ${currentPage === 'studies' ? 'active' : ''}" id="page-studies">
                    ${chaptersContentHtml}
                </div>
                
                <!-- Progress Page -->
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
              <span class="footer-text"> Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), copyright 2001 by Crossway. Used by permission. All rights reserved.</a></span>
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

    // Bible reference clicks (for popup)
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
    
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.onclick = () => { 
            if (confirm('Refresh app? Your progress will be saved.')) {
                localStorage.setItem('asf_version', '0'); 
                location.reload(); 
            }
        };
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

    console.log('Render complete with Bible reference popup');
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

// Bible popup controls - Global event listener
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
    `;
    document.head.appendChild(style);
}

// ========== PWA INSTALL PROMPT ==========
let deferredPrompt;
const installPrompt = document.getElementById('installPrompt');
const installButton = document.getElementById('installApp');
const closeInstallPrompt = document.getElementById('closeInstallPrompt');
const installLater = document.getElementById('installLater');

// Check if app is already installed (standalone mode)
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                     window.navigator.standalone || 
                     document.referrer.includes('android-app://');

// Don't show install prompt if already installed
if (isStandalone) {
    console.log('App is already installed');
} else {
    // Check if user has dismissed the prompt before
    const promptDismissed = localStorage.getItem('asf_install_prompt_dismissed');
    const promptDismissedTime = promptDismissed ? parseInt(promptDismissed) : 0;
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000; // 24 hours
    
    // Show prompt if not dismissed within last 24 hours
    if (!promptDismissed || (now - promptDismissedTime) > oneDay) {
        // Wait a bit before showing the prompt
        setTimeout(() => {
            if (deferredPrompt) {
                showInstallPrompt();
            }
        }, 3000);
    }
}

// Listen for the beforeinstallprompt event
window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent Chrome 67 and earlier from automatically showing the prompt
    e.preventDefault();
    // Stash the event so it can be triggered later
    deferredPrompt = e;
    
    // Check if we should show the prompt
    const promptDismissed = localStorage.getItem('asf_install_prompt_dismissed');
    const promptDismissedTime = promptDismissed ? parseInt(promptDismissed) : 0;
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    
    if (!promptDismissed || (now - promptDismissedTime) > oneDay) {
        // Don't show immediately, wait for user interaction or timeout
        setTimeout(() => {
            if (deferredPrompt && !isStandalone) {
                showInstallPrompt();
            }
        }, 5000); // Show after 5 seconds
    }
});

function showInstallPrompt() {
    if (installPrompt && !isStandalone) {
        installPrompt.style.display = 'flex';
    }
}

// Handle install button click
if (installButton) {
    installButton.addEventListener('click', async () => {
        if (!deferredPrompt) {
            installPrompt.style.display = 'none';
            return;
        }
        
        // Show the install prompt
        deferredPrompt.prompt();
        
        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);
        
        // We've used the prompt, and can't use it again
        deferredPrompt = null;
        
        // Hide the install prompt
        installPrompt.style.display = 'none';
        
        // If user accepted, we can track that
        if (outcome === 'accepted') {
            localStorage.setItem('asf_install_accepted', 'true');
        }
    });
}

// Handle close button
if (closeInstallPrompt) {
    closeInstallPrompt.addEventListener('click', () => {
        installPrompt.style.display = 'none';
        // Remember that user dismissed it
        localStorage.setItem('asf_install_prompt_dismissed', Date.now().toString());
    });
}

// Handle later button
if (installLater) {
    installLater.addEventListener('click', () => {
        installPrompt.style.display = 'none';
        // Remember that user dismissed it
        localStorage.setItem('asf_install_prompt_dismissed', Date.now().toString());
    });
}

// Listen for app installed event
window.addEventListener('appinstalled', (evt) => {
    console.log('ASF FOBIS was installed successfully');
    // Hide the install prompt
    if (installPrompt) {
        installPrompt.style.display = 'none';
    }
    // Clear the deferredPrompt
    deferredPrompt = null;
    // Mark as installed
    localStorage.setItem('asf_installed', 'true');
});

// Register service worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js').catch(err => {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}

// Add custom styles for bible references
addBibleReferenceStyles();

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    render();
    console.log('ASF Bible Study App initialized successfully');
});
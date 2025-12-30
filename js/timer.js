let timerInterval;
let timeLeft = 25 * 60; // 25 minutes in seconds
let isRunning = false;
let currentMode = 'pomodoro'; // pomodoro, short, long

const MODES = {
    pomodoro: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
};

export function renderTimer() {
    const div = document.createElement('div');
    div.className = 'timer-view fade-in';

    div.innerHTML = `
        <div style="
            display: flex; 
            flex-direction: column; 
            align-items: center; 
            justify-content: center; 
            min-height: 60vh;
        ">
            <!-- Mode Switcher -->
            <div class="timer-controls" style="
                background: rgba(255, 255, 255, 0.03); 
                padding: 6px; 
                border-radius: 50px; 
                display: flex; 
                gap: 10px; 
                margin-bottom: 3rem;
            ">
                <button class="mode-btn active" data-mode="pomodoro" style="background: var(--c-bg-card); color: white; border: 1px solid var(--c-border); padding: 8px 24px; border-radius: 30px; cursor: pointer; font-weight: 500;">Pomodoro</button>
                <button class="mode-btn" data-mode="short" style="background: transparent; color: var(--c-text-muted); border: none; padding: 8px 24px; border-radius: 30px; cursor: pointer;">Short Break</button>
                <button class="mode-btn" data-mode="long" style="background: transparent; color: var(--c-text-muted); border: none; padding: 8px 24px; border-radius: 30px; cursor: pointer;">Long Break</button>
            </div>

            <!-- Timer Circle -->
            <div id="timer-circle" style="
                width: 300px;
                height: 300px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                margin-bottom: 3rem;
                background: radial-gradient(closest-side, var(--c-bg-app) 88%, transparent 0 99.9%, transparent 0),
                            conic-gradient(var(--c-primary) 100%, var(--c-bg-card) 0);
                box-shadow: 0 0 30px rgba(99,102,241,0.1);
                transition: --progress 0.5s;
            ">
                <span id="timer-display" style="font-family: var(--font-display); font-size: 5rem; font-weight: 700; font-variant-numeric: tabular-nums; z-index: 2;">
                    ${formatTime(timeLeft)}
                </span>
            </div>

            <!-- Controls -->
            <div style="display: flex; gap: 1.5rem;">
                <button id="reset-btn" style="
                    background: var(--c-bg-card); 
                    border: 1px solid var(--c-border); 
                    width: 60px; 
                    height: 60px; 
                    border-radius: 50%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center;
                    cursor: pointer;
                    color: var(--c-text-muted);
                    transition: all 0.2s;
                ">
                    <i data-lucide="rotate-ccw"></i>
                </button>

                <button id="toggle-btn" style="
                    background: var(--c-primary); 
                    border: none; 
                    width: 80px; 
                    height: 80px; 
                    border-radius: 50%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center;
                    cursor: pointer;
                    box-shadow: var(--shadow-glow);
                    color: white;
                    font-size: 1.5rem;
                    transition: transform 0.1s;
                ">
                    <i data-lucide="${isRunning ? 'pause' : 'play'}" style="width: 32px; height: 32px; margin-left: ${isRunning ? '0' : '4px'};"></i>
                </button>
            </div>
        </div>
    `;

    // Attach Listeners
    setTimeout(() => {
        const toggleBtn = div.querySelector('#toggle-btn');
        const resetBtn = div.querySelector('#reset-btn');
        const modeBtns = div.querySelectorAll('.mode-btn');

        toggleBtn.addEventListener('click', toggleTimer);
        resetBtn.addEventListener('click', resetTimer);

        modeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                setMode(btn.dataset.mode);
                // Visual update for buttons
                modeBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'transparent';
                    b.style.color = 'var(--c-text-muted)';
                    b.style.border = 'none';
                });
                btn.classList.add('active');
                btn.style.background = 'var(--c-bg-card)';
                btn.style.color = 'white';
                btn.style.border = '1px solid var(--c-border)';
            });
        });

        if (window.lucide) window.lucide.createIcons();
    }, 0);

    return div;
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    const display = document.getElementById('timer-display');
    const circle = document.getElementById('timer-circle');
    const toggleIcon = document.querySelector('#toggle-btn i');

    if (display) display.textContent = formatTime(timeLeft);

    // Update Circle Progress
    if (circle) {
        const totalTime = MODES[currentMode];
        const progress = (timeLeft / totalTime) * 100;
        circle.style.background = `
            radial-gradient(closest-side, var(--c-bg-app) 88%, transparent 0 99.9%, transparent 0),
            conic-gradient(var(--c-primary) ${progress}%, var(--c-bg-card) 0)
        `;
    }

    if (toggleIcon && window.lucide) {
        // Re-render icon based on state (can simplify by just replacing innerHTML but lucide is handy)
        // For simplicity, we might just toggle the class or re-render renderTimer. 
        // But partial updates are better. Use generic HTML for icons here to avoid complex re-lucide calls
        // Actually, let's keep it simple: Re-render the icon specifically
        toggleIcon.parentElement.innerHTML = `<i data-lucide="${isRunning ? 'pause' : 'play'}" style="width: 32px; height: 32px; margin-left: ${isRunning ? '0' : '4px'};"></i>`;
        window.lucide.createIcons();
    }
}

function toggleTimer() {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
    updateDisplay();
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            completeTimer();
        }
    }, 1000);
}

function pauseTimer() {
    isRunning = false;
    clearInterval(timerInterval);
}

function resetTimer() {
    pauseTimer();
    timeLeft = MODES[currentMode];
    updateDisplay();
}

function setMode(mode) {
    currentMode = mode;
    resetTimer();
}

function completeTimer() {
    pauseTimer();
    alert('Timer Completed!'); // Simple notification
    // Could play a sound here
    timeLeft = MODES[currentMode];
    updateDisplay();
}

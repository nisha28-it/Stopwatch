class Stopwatch {
    constructor() {
        this.startTime = 0;
        this.elapsedTime = 0;
        this.running = false;
        this.intervalId = null;
        this.laps = [];
        
        this.timeDisplay = document.getElementById('timeDisplay');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.lapList = document.getElementById('lapList');
        this.lapCount = document.getElementById('lapCount');
        this.clearLapsBtn = document.getElementById('clearLapsBtn');
        
        this.initEventListeners();
        this.updateDisplay();
    }
    
    initEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.lapBtn.addEventListener('click', () => this.recordLap());
        this.clearLapsBtn.addEventListener('click', () => this.clearLaps());
    }
    
    start() {
        if (!this.running) {
            this.running = true;
            this.startTime = Date.now() - this.elapsedTime;
            this.intervalId = setInterval(() => this.updateDisplay(), 10);
            
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            this.lapBtn.disabled = false;
        }
    }
    
    pause() {
        if (this.running) {
            this.running = false;
            clearInterval(this.intervalId);
            this.elapsedTime = Date.now() - this.startTime;
            
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
        }
    }
    
    reset() {
        this.running = false;
        clearInterval(this.intervalId);
        this.elapsedTime = 0;
        this.startTime = 0;
        this.laps = [];
        this.updateDisplay();
        this.renderLaps();
        
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.lapBtn.disabled = true;
    }
    
    recordLap() {
        if (this.running) {
            const currentTime = this.formatTime(this.elapsedTime);
            this.laps.push(currentTime);
            this.renderLaps();
        }
    }
    
    clearLaps() {
        this.laps = [];
        this.renderLaps();
    }
    
    formatTime(ms) {
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const milliseconds = Math.floor((ms % 1000) / 10);
        
        return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}.${this.pad(milliseconds)}`;
    }
    
    pad(num) {
        return num.toString().padStart(2, '0');
    }
    
    updateDisplay() {
        if (this.running) {
            this.elapsedTime = Date.now() - this.startTime;
        }
        this.timeDisplay.textContent = this.formatTime(this.elapsedTime);
    }
    
    renderLaps() {
        if (this.laps.length === 0) {
            this.lapList.innerHTML = '<div class="empty-laps">No laps recorded yet. Click "Lap" to start tracking!</div>';
            this.lapCount.textContent = '(0)';
            return;
        }
        
        this.lapCount.textContent = `(${this.laps.length})`;
        this.lapList.innerHTML = this.laps.map((lap, index) => `
            <div class="lap-item">
                <span class="lap-number">Lap ${index + 1}</span>
                <span class="lap-time">${lap}</span>
            </div>
        `).reverse().join('');
        
        // Auto-scroll to show latest lap
        this.lapList.scrollTop = 0;
    }
}

// Initialize the stopwatch when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Stopwatch();
});
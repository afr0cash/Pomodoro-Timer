const timeDisplay = document.getElementById('timeDisplay');
const sessionType = document.getElementById('sessionType');
const sessionCount = document.getElementById('sessionCount');
const startPauseBtn = document.getElementById('startPauseBtn');
const resetBtn = document.getElementById('resetBtn');
const progressRing = document.getElementById('progressRing');
const presetButtons = document.querySelectorAll('.preset-btn');

let totalSeconds = 25 * 60; // 25 minutes default
let remainingSeconds = totalSeconds;
let isRunning = false;
let intervalId = null;
let currentSession = 1;
let isBreak = false;

const WORK_DURATION = 25 * 60;
const SHORT_BREAK = 5 * 60;
const LONG_BREAK = 15 * 60;
const CIRCUMFERENCE = 2 * Math.PI * 130; // radius is 130

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(remainingSeconds);
  const progress = (totalSeconds - remainingSeconds) / totalSeconds;
  const offset = CIRCUMFERENCE - (progress * CIRCUMFERENCE);
  progressRing.style.strokeDashoffset = offset;
}

function startTimer() {
  if (isRunning) return;
  
  isRunning = true;
  startPauseBtn.querySelector('.btn-text').textContent = 'Pause';
  startPauseBtn.classList.add('running');
  
  intervalId = setInterval(() => {
    remainingSeconds--;
    updateDisplay();
    
    if (remainingSeconds <= 0) {
      pauseTimer();
      playNotification();
      handleSessionComplete();
    }
  }, 1000);
  
  updateDisplay();
}

function pauseTimer() {
  isRunning = false;
  startPauseBtn.querySelector('.btn-text').textContent = 'Start';
  startPauseBtn.classList.remove('running');
  
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function resetTimer() {
  pauseTimer();
  remainingSeconds = totalSeconds;
  updateDisplay();
}

function handleSessionComplete() {
  if (!isBreak) {
    // Work session complete
    if (currentSession % 4 === 0) {
      // Long break after 4 sessions
      isBreak = true;
      totalSeconds = LONG_BREAK;
      remainingSeconds = LONG_BREAK;
      sessionType.textContent = 'Long Break';
      progressRing.classList.add('break');
    } else {
      // Short break
      isBreak = true;
      totalSeconds = SHORT_BREAK;
      remainingSeconds = SHORT_BREAK;
      sessionType.textContent = 'Break';
      progressRing.classList.add('break');
    }
  } else {
    // Break complete, back to work
    isBreak = false;
    currentSession++;
    totalSeconds = WORK_DURATION;
    remainingSeconds = WORK_DURATION;
    sessionType.textContent = 'Focus';
    sessionCount.textContent = currentSession;
    progressRing.classList.remove('break');
  }
  
  updateDisplay();
}

function setPreset(minutes) {
  if (isRunning) return;
  
  totalSeconds = minutes * 60;
  remainingSeconds = totalSeconds;
  isBreak = minutes === 5 || minutes === 15;
  sessionType.textContent = isBreak ? 'Break' : 'Focus';
  progressRing.classList.toggle('break', isBreak);
  updateDisplay();
  
  // Update active preset button
  presetButtons.forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.minutes) === minutes);
  });
}

function playNotification() {
  // Create a simple beep sound using Web Audio API
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (e) {
    // Fallback: just log if audio fails
    console.log('Timer complete!');
  }
}

// Event listeners
startPauseBtn.addEventListener('click', () => {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
});

resetBtn.addEventListener('click', resetTimer);

presetButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    setPreset(parseInt(btn.dataset.minutes));
  });
});

// Initialize
updateDisplay();
presetButtons[0].classList.add('active');


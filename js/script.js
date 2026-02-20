const CHOICES = [
    { name: 'rock', emoji: '✊', beats: 'scissors' },
    { name: 'paper', emoji: '✋', beats: 'rock' },
    { name: 'scissors', emoji: '✌️', beats: 'paper' }
];

// State
let scores = {
    user: 0,
    computer: 0
};

// DOM Elements
const userScoreEl = document.getElementById('user-score');
const computerScoreEl = document.getElementById('computer-score');
const gameOptions = document.getElementById('game-options');
const gameResult = document.getElementById('game-result');
const hurrayPage = document.getElementById('hurray-page');
const ruleModal = document.getElementById('rules-modal');
const nextBtn = document.getElementById('next-btn');
const userChoiceDisplay = document.getElementById('user-choice-display');
const computerChoiceDisplay = document.getElementById('computer-choice-display');
const resultMessage = document.getElementById('result-message');
const resultSubMessage = document.getElementById('result-sub-message');
const playAgainBtn = document.querySelector('.play-again-btn');

// Initialize
function init() {
    const savedScores = localStorage.getItem('rpsScores');
    if (savedScores) {
        // Simple "encryption" check or just basic storage
        try {
            scores = JSON.parse(savedScores);
        } catch (e) {
            console.error("Error reading scores", e);
        }
    }
    updateScoreBoard();
}

function updateScoreBoard() {
    userScoreEl.innerText = scores.user;
    computerScoreEl.innerText = scores.computer;
}

function saveScores() {
    localStorage.setItem('rpsScores', JSON.stringify(scores));
}

// Game Logic
window.playGame = function(userChoiceName) {
    const userChoice = CHOICES.find(c => c.name === userChoiceName);
    const computerChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];

    // UI Updates
    gameOptions.classList.add('hidden');
    gameResult.classList.remove('hidden');

    // Render Choices
    renderChoice(userChoiceDisplay, userChoice, 'user');
    renderChoice(computerChoiceDisplay, computerChoice, 'computer');

    // Determine Winner
    if (userChoice.name === computerChoice.name) {
        // Tie
        resultMessage.innerText = "TIE UP";
        resultSubMessage.innerText = "";
        playAgainBtn.innerText = "REPLAY";
        userChoiceDisplay.parentElement.classList.remove('winner');
        computerChoiceDisplay.parentElement.classList.remove('winner');
        nextBtn.classList.add('hidden');
    } else if (userChoice.beats === computerChoice.name) {
        // User Wins
        resultMessage.innerText = "YOU WIN";
        resultSubMessage.innerText = "AGAINST PC";
        playAgainBtn.innerText = "PLAY AGAIN";
        scores.user++;
        userChoiceDisplay.parentElement.classList.add('winner');
        computerChoiceDisplay.parentElement.classList.remove('winner');
        nextBtn.classList.remove('hidden');
    } else {
        // Computer Wins
        resultMessage.innerText = "YOU LOST";
        resultSubMessage.innerText = "AGAINST PC";
        playAgainBtn.innerText = "PLAY AGAIN";
        scores.computer++;
        computerChoiceDisplay.parentElement.classList.add('winner');
        userChoiceDisplay.parentElement.classList.remove('winner');
        nextBtn.classList.add('hidden');
    }

    saveScores();
    updateScoreBoard();
};

function renderChoice(container, choice, type) {
    container.innerHTML = `<div class="icon-wrapper" style="width: 100%; height: 100%; border-radius: 50%; display: flex; justify-content: center; align-items: center; background: #fff;">
        <span style="font-size: 4rem;">${choice.emoji}</span>
    </div>`;
    // Add specific class styling (colors)
    container.className = `option-display ${choice.name}`;
    // We need to keep the border colors. 
    // The CSS for .option-display needs to adapt or we inject styles.
    // Let's add the class and ensure CSS handles .option-display.rock etc.
    
    // Quick fix: copy colors from .option
    let color = '#333';
    if(choice.name === 'rock') color = '#0074B6';
    if(choice.name === 'paper') color = '#FFA943';
    if(choice.name === 'scissors') color = '#BD00FF';
    
    container.style.borderColor = color;
}

window.resetGame = function() {
    gameResult.classList.add('hidden');
    gameOptions.classList.remove('hidden');
    hurrayPage.classList.add('hidden');
    nextBtn.classList.add('hidden');
    // Stop confetti if running
    // if (window.stopConfetti) window.stopConfetti();
};

window.showHurray = function() {
    hurrayPage.classList.remove('hidden');
    nextBtn.classList.add('hidden'); // Hide next button on hurray page
    // Trigger celebration
    // We can use a simple confetti library or custom canvas implementation
    if (window.startConfetti) window.startConfetti();
};

window.goHome = function() {
    hurrayPage.classList.add('hidden');
    gameResult.classList.add('hidden'); // Also hide result
    gameOptions.classList.remove('hidden');
    if (window.stopConfetti) window.stopConfetti();
};

// Rules Modal
window.toggleRules = function() {
    ruleModal.classList.toggle('hidden');
};

// Init
init();

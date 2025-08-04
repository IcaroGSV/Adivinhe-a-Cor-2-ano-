class Game {
  constructor(optionsCount = 4) {
    this.optionsCount = optionsCount; 
    this.colors = [];                
    this.correctColor = null;        // A cor correta da rodada
    this.score = 0;                  // A pontuação do jogador
    this.round = 1;                  // O número da rodada atual
  }




  generateRandomColor() {
    const hex = Math.floor(Math.random() * 16777215).toString(16);
    return '#' + hex.padStart(6, '0').toUpperCase();
  }
 
  startNewRound() {
    this.colors = [];
    for (let i = 0; i < this.optionsCount; i++) {
      this.colors.push(this.generateRandomColor());
    }
  
    const randomIndex = Math.floor(Math.random() * this.colors.length);
    this.correctColor = this.colors[randomIndex];
  }
}


const colorCodeElement = document.getElementById('color-code');
const optionsContainer = document.getElementById('options-container');
const feedbackMessage = document.getElementById('feedback-message');
const scoreElement = document.getElementById('score');
const roundElement = document.getElementById('round');
const resetButton = document.getElementById('reset-button');
const restartGameButton = document.getElementById('restart-game-button');


const game = new Game();



function renderGame() {
  
  scoreElement.textContent = game.score;
  roundElement.textContent = game.round;
  colorCodeElement.textContent = game.correctColor;
 
  optionsContainer.innerHTML = '';
  feedbackMessage.textContent = '';
 
  game.colors.forEach(color => {
    const div = document.createElement('div');
    div.classList.add('color-option');
    div.style.backgroundColor = color;
    div.dataset.color = color; 
    optionsContainer.appendChild(div);
  });
  
  resetButton.classList.remove('visible');
}
 

optionsContainer.addEventListener('click', (event) => {
  const target = event.target;
  if (!target.classList.contains('color-option')) return;
 
  const selectedColor = target.dataset.color;
  const isCorrect = selectedColor === game.correctColor;
 
  if (isCorrect) {
    target.classList.add('correct');
    feedbackMessage.textContent = 'Acertou';
    game.score++;
  } else {
    target.classList.add('wrong');
    feedbackMessage.textContent = 'Errouuuu';
    
    const correctDiv = [...document.querySelectorAll('.color-option')].find(div => div.dataset.color === game.correctColor);
    if (correctDiv) correctDiv.classList.add('correct');
  }
 
  document.querySelectorAll('.color-option').forEach(div => {
    div.style.pointerEvents = 'none';
  });
 
  resetButton.classList.add('visible');
});


resetButton.addEventListener('click', () => {
  game.round++;
  game.startNewRound();
  renderGame();
});



window.addEventListener('DOMContentLoaded', () => {
  game.startNewRound();
  renderGame();
}); 



restartGameButton.addEventListener('click', () => {
  game.score = 0;
  game.round = 1;
  game.startNewRound();
  renderGame();
});


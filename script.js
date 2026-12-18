let score = 0;
const scoreDisplay = document.getElementById('score-val');
const actionBtn = document.getElementById('action-btn');

actionBtn.addEventListener('click', () => {
  score += 10;
  scoreDisplay.textContent = score;
});

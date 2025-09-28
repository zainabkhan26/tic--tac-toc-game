const cells = document.querySelectorAll('.cell');
const turnEl = document.getElementById('turn');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreTEl = document.getElementById('scoreT');

let board = Array(9).fill(null);
let current = 'X';
let running = true;
let scores = { X: 0, O: 0, T: 0 };

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function updateTurn() {
  turnEl.textContent = current;
}

function handleMove(e) {
  const idx = e.target.dataset.index;
  if (!running || board[idx]) return;
  board[idx] = current;
  e.target.textContent = current;
  e.target.classList.add('disabled', current.toLowerCase());

  const result = checkWinner();
  if (result) {
    endGame(result);
  } else {
    current = current === 'X' ? 'O' : 'X';
    updateTurn();
  }
}

function checkWinner() {
  for (let [a, b, c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] };
    }
  }
  if (board.every(v => v)) return { winner: null };
  return null;
}

function endGame(result) {
  running = false;
  if (result.winner) {
    statusEl.innerHTML = `<strong>${result.winner}</strong> won!`;
    scores[result.winner]++;
  } else {
    statusEl.innerHTML = `It's a <strong>tie</strong>`;
    scores.T++;
  }
  updateScores();
}

function updateScores() {
  scoreXEl.textContent = `X: ${scores.X}`;
  scoreOEl.textContent = `O: ${scores.O}`;
  scoreTEl.textContent = `Tie: ${scores.T}`;
}

function restart() {
  board = Array(9).fill(null);
  current = 'X';
  running = true;
  cells.forEach(c => {
    c.textContent = '';
    c.classList.remove('disabled', 'x', 'o');
  });
  statusEl.innerHTML = 'Turn: <strong id=\"turn\">X</strong>';
  updateTurn();
}

cells.forEach(c => c.addEventListener('click', handleMove));
restartBtn.addEventListener('click', restart);

updateTurn();
updateScores();

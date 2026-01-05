//your JS code here. If required.
const submitBtn = document.getElementById('submit');
const gameDiv = document.getElementById('game');
const formDiv = document.getElementById('player-form');
const messageDiv = document.querySelector('.message');
const cells = document.querySelectorAll('.cell');

let player1 = '';
let player2 = '';
let currentPlayer = '';
let currentSymbol = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameOver = false;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

submitBtn.addEventListener('click', () => {
  player1 = document.getElementById('player-1').value;
  player2 = document.getElementById('player-2').value;

  if (player1 === '' || player2 === '') {
    alert('Please enter both player names');
    return;
  }
formDiv.style.display = 'none';
  gameDiv.style.display = 'block';

  currentPlayer = player1;
  messageDiv.textContent = `${currentPlayer}, you're up`;
});

cells.forEach((cell, index) => {
  cell.addEventListener('click', () => {
    if (cell.textContent !== '' || gameOver) return;

    cell.textContent = currentSymbol;
    board[index] = currentSymbol;

    if (checkWinner()) {
      messageDiv.textContent = `${currentPlayer}, congratulations you won!`;
      gameOver = true;
      return;
    }

    switchPlayer();
  });
});

function switchPlayer() {
  if (currentSymbol === 'X') {
    currentSymbol = 'O';
    currentPlayer = player2;
  } else {
    currentSymbol = 'X';
    currentPlayer = player1;
  }
  messageDiv.textContent = `${currentPlayer}, you're up`;
}

function checkWinner() {
  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      cells[a].classList.add('winner');
      cells[b].classList.add('winner');
      cells[c].classList.add('winner');
      return true;
    }
    return false;
  });
}
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let isGameActive = true;



function handleCellClick(e) {
  const cell = e.target;
  const index = cell.getAttribute('data-index');
  //check if board complet or game end
  if (board[index] !== '' || !isGameActive) return;

  //set current player in selected cell
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));


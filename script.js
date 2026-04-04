const SIZE = 20; // kích thước bàn 20x20
const WIN_LENGTH = 5; // 5 quân liên tiếp là thắng

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let board = [];
let currentPlayer = "X";
let gameOver = false;

function initBoard() {
  board = [];
  boardEl.innerHTML = "";
  gameOver = false;
  currentPlayer = "X";
  statusEl.textContent = "Turn: " + currentPlayer;

  for (let row = 0; row < SIZE; row++) {
    board[row] = [];
    for (let col = 0; col < SIZE; col++) {
      board[row][col] = "";
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.addEventListener("click", onCellClick);
      boardEl.appendChild(cell);
    }
  }
}

function onCellClick(e) {
  if (gameOver) return;

  const cell = e.target;
  const row = parseInt(cell.dataset.row);
  const col = parseInt(cell.dataset.col);

  if (board[row][col] !== "") return;

  board[row][col] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add("disabled");

  if (checkWin(row, col, currentPlayer)) {
    statusEl.textContent = "Winner: " + currentPlayer;
    gameOver = true;
    if (checkWin(row, col, currentPlayer)) {
      statusEl.textContent = "Winner: " + currentPlayer;
      gameOver = true;

      // hỏi trước khi reset
      setTimeout(() => {
        const ask = confirm("Do you want to play again?");
        if (ask) {
          initBoard(); // reset toàn bộ bàn cờ
        }
      }, 100);

      return;
    }
  }

  if (isBoardFull()) {
    statusEl.textContent = "Draw!";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusEl.textContent = "Turn: " + currentPlayer;
}

function isBoardFull() {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c] === "") return false;
    }
  }
  return true;
}

function checkWin(row, col, player) {
  const directions = [
    { dr: 0, dc: 1 }, // ngang
    { dr: 1, dc: 0 }, // dọc
    { dr: 1, dc: 1 }, // chéo chính
    { dr: 1, dc: -1 }, // chéo phụ
  ];

  for (const { dr, dc } of directions) {
    let count = 1;

    let r = row + dr;
    let c = col + dc;
    while (r >= 0 && r < SIZE && c >= 0 && c < SIZE && board[r][c] === player) {
      count++;
      r += dr;
      c += dc;
    }

    r = row - dr;
    c = col - dc;
    while (r >= 0 && r < SIZE && c >= 0 && c < SIZE && board[r][c] === player) {
      count++;
      r -= dr;
      c -= dc;
    }

    if (count >= WIN_LENGTH) return true;
  }

  return false;
}

resetBtn.addEventListener("click", initBoard);

initBoard();

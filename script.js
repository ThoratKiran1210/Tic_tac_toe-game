const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const winLine = document.getElementById("win-line");
const playerXEl = document.getElementById("playerX");
const playerOEl = document.getElementById("playerO");

const scoreXEl = document.getElementById("scoreX");
const scoreOEl = document.getElementById("scoreO");
const scoreTieEl = document.getElementById("scoreTie");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];
let scoreX = 0,
  scoreO = 0,
  scoreTie = 0;

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function handleCellClick(event) {
  const cell = event.target;
  const index = cell.getAttribute("data-index");

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add("taken");

  checkResult();
}

function checkResult() {
  let roundWon = false;
  let winningCombo = null;

  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      winningCombo = condition;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `🎉 Partner ${
      currentPlayer === "X" ? "1" : "2"
    } Wins!`;
    gameActive = false;
    drawWinLine(winningCombo);
    updateScore(currentPlayer);
    highlightWinnerCell(currentPlayer);
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "🤝 It's a Tie!";
    gameActive = false;
    scoreTie++;
    scoreTieEl.textContent = scoreTie;
    highlightWinnerCell("TIE");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateActivePlayer();
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function updateActivePlayer() {
  if (currentPlayer === "X") {
    playerXEl.classList.add("active");
    playerOEl.classList.remove("active");
  } else {
    playerOEl.classList.add("active");
    playerXEl.classList.remove("active");
  }
}

function updateScore(winner) {
  if (winner === "X") {
    scoreX++;
    scoreXEl.textContent = scoreX;
  } else {
    scoreO++;
    scoreOEl.textContent = scoreO;
  }
}

function highlightWinnerCell(winner) {
  let cellToHighlight;
  if (winner === "X") cellToHighlight = scoreXEl;
  else if (winner === "O") cellToHighlight = scoreOEl;
  else cellToHighlight = scoreTieEl;

  cellToHighlight.classList.add("highlight");
  setTimeout(() => cellToHighlight.classList.remove("highlight"), 1000);
}

function drawWinLine(combo) {
  const boardRect = document.getElementById("board").getBoundingClientRect();
  const cellRects = Array.from(cells).map((cell) =>
    cell.getBoundingClientRect()
  );
  const firstCell = cellRects[combo[0]];
  const lastCell = cellRects[combo[2]];

  const x1 = firstCell.left + firstCell.width / 2;
  const y1 = firstCell.top + firstCell.height / 2;
  const x2 = lastCell.left + lastCell.width / 2;
  const y2 = lastCell.top + lastCell.height / 2;

  const angle = Math.atan2(y2 - y1, x2 - x1);
  const distance = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

  winLine.style.top = `${y1 - boardRect.top}px`;
  winLine.style.left = `${x1 - boardRect.left}px`;
  winLine.style.width = `${distance}px`;
  winLine.style.transform = `rotate(${angle}rad)`;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";
  updateActivePlayer();
  statusText.textContent = "Player X's Turn";
  winLine.style.width = "0";
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
}

function resetScores() {
  scoreX = 0;
  scoreO = 0;
  scoreTie = 0;
  scoreXEl.textContent = scoreX;
  scoreOEl.textContent = scoreO;
  scoreTieEl.textContent = scoreTie;
  resetGame();
}

updateActivePlayer();
cells.forEach((cell) => cell.addEventListener("click", handleCellClick));

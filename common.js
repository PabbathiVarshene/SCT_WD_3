let players = [];
let scores = {};
let currentPlayer = 0;
let board = [];
let gameOver = false;
let mode = "";

function startGame(selectedMode) {
  mode = selectedMode;
  const p1 = document.getElementById("p1").value || "Player 1";
  const p2 = (mode === "u2u") ? (document.getElementById("p2").value || "Player 2") : "Computer";

  players = [p1, p2];
  scores[p1] = 0;
  scores[p2] = 0;

  document.getElementById("nameInput").classList.add("hidden");
  document.getElementById("gameArea").classList.remove("hidden");

  updateScoreboard();
  drawBoard();
}

function drawBoard() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";
  board = Array(9).fill("");
  gameOver = false;
  currentPlayer = 0;
  updateTurnInfo();

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", () => handleMove(i));
    boardDiv.appendChild(cell);
  }
}

function handleMove(i) {
  if (board[i] !== "" || gameOver) return;

  board[i] = currentPlayer === 0 ? "X" : "O";
  document.querySelector(`[data-index='${i}']`).innerText = board[i];

  if (checkWin(board[i])) {
    scores[players[currentPlayer]]++;
    updateScoreboard();
    document.getElementById("turnInfo").innerText = `${players[currentPlayer]} Wins! 🎉`;
    gameOver = true;
    return;
  }

  if (board.every(cell => cell !== "")) {
    document.getElementById("turnInfo").innerText = "It's a Draw! 🤝";
    gameOver = true;
    return;
  }

  currentPlayer = 1 - currentPlayer;
  updateTurnInfo();

  if (mode === "u2c" && currentPlayer === 1 && !gameOver) {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  let emptyCells = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  let choice = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  handleMove(choice);
}

function checkWin(symbol) {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return wins.some(combo => combo.every(i => board[i] === symbol));
}

function updateScoreboard() {
  const scoreboard = document.getElementById("scoreboard");
  scoreboard.innerHTML = "";
  for (let p of players) {
    scoreboard.innerHTML += `<p>${p}: <span>${scores[p]}</span></p>`;
  }
}

function updateTurnInfo() {
  document.getElementById("turnInfo").innerText =
    `Turn: ${players[currentPlayer]} (${currentPlayer === 0 ? "X" : "O"})`;
}

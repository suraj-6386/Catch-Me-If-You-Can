const board = document.getElementById("board");
const ball = document.getElementById("ball");
const msg = document.getElementById("message");
const puzzleEl = document.getElementById("puzzle");

const roundAttemptsEl = document.getElementById("roundAttempts");
const totalAttemptsEl = document.getElementById("totalAttempts");
const totalCatchesEl = document.getElementById("totalCatches");
const bestAttemptsEl = document.getElementById("bestAttempts");
const avgAttemptsEl = document.getElementById("avgAttempts");

let roundAttempts = 0;
let history = [];
let caught = false;
let mouseDown = false;

/* PUZZLES */
const puzzles = [
"Hold the world still, and it surrenders.",
"Keep it steady, and it can’t escape.",
"What you maintain cannot run.",
"Nothing flees when pressure remains.",
"Sustain the moment, and it gives in.",
"Hold long enough, and resistance fades.",
"Let go too soon, and it’s gone.",
"Stillness must be maintained.",
"Only what is held can be claimed.",
"Time yields to steady control.",
"Release ends the capture.",
"Persistence beats motion.",
"The grip matters more than the chase.",
"Control exists only while you keep it.",
"Maintain the moment — don’t rush it.",
"Victory belongs to those who hold.",
"Stability wins when it is sustained.",
"Pressure without release changes everything.",
"Hold through the moment of doubt.",
"What stays held stays yours."


];

let puzzleIndex = 0;

/* Mouse state */
document.addEventListener("mousedown", e => {
  if (e.button === 0) mouseDown = true;
});

document.addEventListener("mouseup", () => {
  mouseDown = false;
});

/* Move ball */
function moveBall() {
  if (caught || mouseDown) return;

  const maxX = board.clientWidth - ball.clientWidth;
  const maxY = board.clientHeight - ball.clientHeight;

  ball.style.left = Math.random() * maxX + "px";
  ball.style.top = Math.random() * maxY + "px";

  roundAttempts++;
  updateStats();
  nextPuzzle();
}

/* Hover escape */
ball.addEventListener("mouseenter", () => {
  if (!mouseDown) moveBall();
});

/* CATCH RULE (FINAL FIX) */
ball.addEventListener("mouseenter", () => {
  if (mouseDown && !caught) {
    caught = true;
    msg.textContent = `🎉 Caught in ${roundAttempts} tries!`;
    history.push(roundAttempts);
    updateStats();
    sparkleBlast();
  }
});

/* Puzzle rotate */
function nextPuzzle() {
  puzzleIndex = (puzzleIndex + 1) % puzzles.length;
  puzzleEl.classList.remove("animate");
  void puzzleEl.offsetWidth;
  puzzleEl.textContent = puzzles[puzzleIndex];
  puzzleEl.classList.add("animate");
}

/* Sparkle BLAST */
function sparkleBlast() {
  const colors = [
    "#facc15", // yellow
    "#f472b6", // pink
    "#60a5fa", // blue
    "#34d399", // green
    "#fb7185", // red
    "#c084fc"  // purple
  ];

  const shapes = ["circle", "star", "shard"];

  for (let i = 0; i < 220; i++) {
    const p = document.createElement("div");
    const size = Math.random() * 10 + 10; // BIG particles (10–20px)

    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    p.className = `particle ${shape}`;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.background = color;

    // start anywhere on screen (FULL BLAST)
    p.style.left = Math.random() * window.innerWidth + "px";
    p.style.top = Math.random() * window.innerHeight + "px";

    // explosion direction
    p.style.setProperty("--x", `${Math.random() * 800 - 400}px`);
    p.style.setProperty("--y", `${Math.random() * 800 - 400}px`);
    p.style.setProperty("--r", `${Math.random() * 720}deg`);

    document.body.appendChild(p);

    setTimeout(() => p.remove(), 1200);
  }
}


/* Stats */
function updateStats() {
  roundAttemptsEl.textContent = roundAttempts;
  const totalAttempts = history.reduce((a, b) => a + b, 0);
  totalAttemptsEl.textContent = totalAttempts;
  totalCatchesEl.textContent = history.length;

  if (history.length) {
    bestAttemptsEl.textContent = Math.min(...history);
    avgAttemptsEl.textContent =
      (totalAttempts / history.length).toFixed(2);
  }
}

/* Reset */
function resetGame() {
  roundAttempts = 0;
  caught = false;
  msg.textContent = "";
  moveBall();
  updateStats();
}

/* Start */
resetGame();

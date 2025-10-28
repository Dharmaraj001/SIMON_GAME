let gameseq = [];
let userseq = [];
let h2 = document.querySelector("h2");
let h1 = document.querySelector("h1");
let musicIcon = document.getElementById("musicIcon");

let btns = ["yellow", "red", "purple", "green"];
let started = false;
let level = 0;

//  Sound setup
const clicksound = new Audio("sounds/right-answer.mp3");
const wrongsound = new Audio("sounds/game-over.wav");
const bgsound = new Audio("sounds/bg-music.mp3");
bgsound.loop = true;
bgsound.volume = 0.2;

document.addEventListener("keypress", startGame);
document.addEventListener("click", startGame);

//  Sound functions
function playclicksound() {
  clicksound.currentTime = 0;
  clicksound.play().catch(err => console.log("Click sound error:", err));
}

function playwrongsound() {
  wrongsound.currentTime = 0;
  wrongsound.play().catch(err => console.log("Wrong sound error:", err));
}

function playbgsound() {
  bgsound.currentTime = 0;
  bgsound.play().catch(err => console.log("BG music error:", err));
}

// Start game
function startGame() {
  if (!started) {
    started = true;
    playbgsound();
    musicIcon.classList.add("spin"); // start spinning when game begins
    levelup();
  }
}

//  Button flashes
function btnflash(btn) {
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 250);
}

function userflash(btn) {
  btn.addEventListener("click", playclicksound);
  btn.classList.add("userflash");
  setTimeout(() => btn.classList.remove("userflash"), 300);
}

//  Game logic
function levelup() {
  userseq = [];
  level++;
  h2.innerHTML = `Level ${level}`;

  let randidx = Math.floor(Math.random() * btns.length);
  let randcolor = btns[randidx];
  let randbtn = document.querySelector(`.${randcolor}`);

  gameseq.push(randcolor);
  setTimeout(() => btnflash(randbtn), 500);
}

function btnpress(event) {
  event.stopPropagation();
  let btn = this;
  userflash(btn);

  let usercolor = btn.classList[1];
  userseq.push(usercolor);
  checkAnswer(userseq.length - 1);
}

function checkAnswer(currentLevel) {
  if (userseq[currentLevel] === gameseq[currentLevel]) {
    if (userseq.length === gameseq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    const title = document.querySelector("h1");
    if (title) title.style.display = "none";

    playwrongsound();
    bgsound.pause();
    musicIcon.classList.remove("spin"); // stop spinning

    h2.innerHTML = `
      Game Over 😵  
      Your Score was <b style="color: chartreuse">${level}</b><br>
      <h6>Press any key to Restart</h6>
    `;

    document.body.style.transition = "background 0.8s ease";
    document.body.style.background = "linear-gradient(135deg, #1e1e1e, #111, #000)";

    setTimeout(() => {
      document.body.style.background =
        "radial-gradient(circle at center, #0f2027, #203a43, #2c5364)";
    }, 1000);

    setTimeout(() => {
      resetGame();
    }, 1500);
  }
}

function resetGame() {
  started = false;
  gameseq = [];
  userseq = [];
  level = 0;
}

// 🔊 Music toggle (fixed!)
let musicPlaying = false;
musicIcon.addEventListener("click", () => {
  if (!musicPlaying) {
    playbgsound();
    musicIcon.classList.add("spin");
    musicIcon.textContent = "🔊";
    musicPlaying = true;
  } else {
    bgsound.pause();
    musicIcon.classList.remove("spin");
    musicIcon.textContent = "🔇";
    musicPlaying = false;
  }
});

// Add event listeners to all buttons
let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
  btn.addEventListener("click", btnpress);
}

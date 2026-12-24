/* A Little Christmas World — simple, editable interactions */
"use strict";

/* PERSONALIZE THIS LETTER: change the text below whenever you like. */
const CHRISTMAS_LETTER = `Hey!

I know Christmas is usually about presents, lights, and all the festive excitement, but I just wanted to make something a little different.

I hope this Christmas brings you countless reasons to smile, little moments that make your heart happy, unexpected adventures, and memories you'll want to keep forever.

Keep being your wonderful self, keep chasing the things that make you happy, and never let the little magic in you fade.

You deserve a beautiful Christmas and an even more beautiful year ahead.

Merry Christmas! ❤️`;

/* Optional background music: no autoplay. This tiny melody is generated locally. */
let audioContext = null;
let musicOn = false;
let musicTimer = null;
let noteIndex = 0;
const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 783.99, 698.46];

const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let toastTimer;

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function sprinkle(count = 24, symbols = ["✦", "✧", "❄"]) {
  if (reducedMotion) return;
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("span");
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.cssText = `position:fixed;z-index:90;left:${Math.random()*100}vw;top:${Math.random()*75+5}vh;color:${["#e8bd6d","#fff5d8","#f1a7a2","#b9d9df"][Math.floor(Math.random()*4)]};font-size:${12+Math.random()*17}px;pointer-events:none;animation:confettiDrop ${1.2+Math.random()*1.4}s ease-out forwards`;
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 2800);
  }
}

/* Add a small local keyframe for temporary celebration particles. */
const celebrationStyle = document.createElement("style");
celebrationStyle.textContent = "@keyframes confettiDrop{to{transform:translateY(170px) rotate(240deg);opacity:0}}";
document.head.appendChild(celebrationStyle);

function enterWorld() {
  const gift = $("openGift");
  gift.classList.add("opening");
  sprinkle(34);
  setTimeout(() => {
    $("intro").classList.add("leaving");
    $("intro").style.transition = "opacity .75s ease, transform .75s ease";
    $("intro").style.opacity = "0";
    $("intro").style.transform = "scale(1.04)";
    setTimeout(() => {
      $("intro").hidden = true;
      $("siteContent").hidden = false;
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }, 760);
  }, 420);
}
$("openGift").addEventListener("click", enterWorld);
$("openSurprise").addEventListener("click", enterWorld);
$("replayIntro").addEventListener("click", () => {
  $("intro").hidden = false;
  $("intro").style.opacity = "1";
  $("intro").style.transform = "none";
  $("intro").classList.remove("leaving");
  $("openGift").classList.remove("opening");
  $("siteContent").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* A soft, synthesized instrumental loop. Sound starts only after a user tap. */
function playNote(frequency) {
  if (!audioContext || !musicOn) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.035, audioContext.currentTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.65);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.7);
}
function updateMusicButton() {
  $("musicToggle").innerHTML = musicOn ? "♫ <span class='music-label'>Music on</span>" : "♫ <span class='music-label'>Music off</span>";
  $("musicToggle").setAttribute("aria-label", musicOn ? "Turn music off" : "Turn music on");
  $("musicToggle").title = musicOn ? "Music: on" : "Music: off";
}
$("musicToggle").addEventListener("click", async () => {
  if (!musicOn) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return showToast("This browser doesn't support the music feature.");
    audioContext = audioContext || new AudioContextClass();
    if (audioContext.state === "suspended") await audioContext.resume();
    musicOn = true;
    playNote(melody[noteIndex++ % melody.length]);
    musicTimer = setInterval(() => playNote(melody[noteIndex++ % melody.length]), 620);
  } else {
    musicOn = false;
    clearInterval(musicTimer);
  }
  updateMusicButton();
});

/* Six individually written surprises; the cards reveal only when chosen. */
const gifts = [
  { icon: "🌟", text: "May your Christmas be sprinkled with tiny happy accidents, warm hugs, delicious treats, and moments that make you pause and think: this is lovely." },
  { icon: "🌷", text: "A tiny compliment for you: you have a lovely way of making ordinary moments feel a little brighter. Don't ever underestimate that." },
  { icon: "🍪", text: "Why did the gingerbread man go to therapy? He was feeling crumby. (I'm sorry. The North Pole comedy department tried.)" },
  { icon: "💛", text: "A gentle reminder: you don't have to have everything figured out. You're allowed to rest, grow slowly, change your mind, and be proud of the little steps." },
  { icon: "☕", text: "I hope you get the coziest evenings, the kindest people, the best hot chocolate, and a thousand small reasons to smile." },
  { icon: "🎆", text: "SECRET UNLOCKED: Somewhere in this big, busy world, someone took a little time to build this tiny Christmas universe and hopes it makes you smile. That's the whole secret. ♡" }
];
document.querySelectorAll("[data-gift]").forEach((card) => {
  card.addEventListener("click", () => {
    const gift = gifts[Number(card.dataset.gift)];
    $("revealIcon").textContent = gift.icon;
    $("revealText").textContent = gift.text;
    $("giftReveal").hidden = false;
    $("giftReveal").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
    card.classList.add("unwrapped");
    sprinkle(12, ["✦", "♡", "✧"]);
  });
});
$("closeGift").addEventListener("click", () => $("giftReveal").hidden = true);

/* A jar with fifteen different little notes. */
const happinessNotes = [
  "I hope something unexpectedly wonderful happens to you today.",
  "You deserve all the little things that make life beautiful.",
  "May your smile survive even the busiest days.",
  "Don't forget that you're doing better than you think.",
  "Here's a tiny reminder to be kind to yourself.",
  "The world is a little brighter with people like you in it.",
  "May you find magic in the most ordinary moments.",
  "You are allowed to take up space, take a break, and take it one day at a time.",
  "I hope your favourite song finds you at exactly the right moment.",
  "May your plans work out, and may the unexpected bits be even better.",
  "Somewhere ahead is a day you'll be really glad you didn't give up.",
  "Wishing you warm socks, good snacks, and zero unnecessary stress.",
  "Your effort counts, even when nobody else sees it.",
  "May your next laugh be the kind that makes your cheeks hurt.",
  "A little joy is on its way. Keep an eye out. ✨"
];
let lastNote = -1;
function pickHappiness() {
  let index = Math.floor(Math.random() * happinessNotes.length);
  if (happinessNotes.length > 1 && index === lastNote) index = (index + 1) % happinessNotes.length;
  lastNote = index;
  $("noteOutput").textContent = happinessNotes[index];
  $("happinessJar").animate?.([{ transform: "rotate(0)" }, { transform: "rotate(-8deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(0)" }], { duration: reducedMotion ? 1 : 420 });
}
$("pickNote").addEventListener("click", pickHappiness);
$("happinessJar").addEventListener("click", pickHappiness);

/* Tree decorating: choose an ornament, then tap anywhere on the tree. */
let selectedDecoration = "🔴";
let lightsAreOn = true;
let treeHasSnow = false;
const decorationPositions = [[38,38],[66,48],[50,61],[27,69],[74,76],[44,82],[59,30],[20,54],[82,61],[51,48],[34,88],[68,91]];
document.querySelectorAll(".decoration-choice").forEach((button) => {
  button.addEventListener("click", () => {
    selectedDecoration = button.dataset.decoration;
    document.querySelectorAll(".decoration-choice").forEach((b) => b.classList.toggle("selected", b === button));
    $("treeStatus").textContent = `Selected ${selectedDecoration} — tap the tree to place it!`;
  });
});
$("treeDecorations").parentElement.addEventListener("click", (event) => {
  const bounds = $("treeDecorations").getBoundingClientRect();
  const x = Math.max(12, Math.min(88, ((event.clientX - bounds.left) / bounds.width) * 100));
  const y = Math.max(20, Math.min(91, ((event.clientY - bounds.top) / bounds.height) * 100));
  const ornament = document.createElement("span");
  ornament.textContent = selectedDecoration;
  ornament.style.left = `${x}%`;
  ornament.style.top = `${y}%`;
  $("treeDecorations").appendChild(ornament);
  $("treeStatus").textContent = "Looking festive already! Add another little decoration.";
});
$("lightsToggle").addEventListener("click", () => {
  lightsAreOn = !lightsAreOn;
  $("treeDecorations").style.filter = lightsAreOn ? "drop-shadow(0 0 5px #eac76d)" : "grayscale(.65)";
  $("lightsToggle").textContent = lightsAreOn ? "Lights: on ✨" : "Lights: off";
  $("treeStatus").textContent = lightsAreOn ? "Twinkle, twinkle!" : "A quiet little tree moment.";
});
$("snowToggle").addEventListener("click", () => {
  treeHasSnow = !treeHasSnow;
  document.querySelector(".mini-snow").style.opacity = treeHasSnow ? ".8" : "0";
  $("snowToggle").textContent = treeHasSnow ? "Remove snow ❄" : "Add snow ❄";
});
$("clearTree").addEventListener("click", () => {
  $("treeDecorations").innerHTML = "";
  $("treeStatus").textContent = "A fresh little tree. Make it yours!";
});

/* Snowflake-catching game. Every flake is a real, tappable button. */
let score = 0;
let gameInterval = null;
let gameRunning = false;
function updateScore() { $("snowScore").textContent = score; }
function finishGame() {
  clearInterval(gameInterval);
  gameRunning = false;
  $("gameMessage").textContent = score >= 10 ? "You did it! You're a snowflake superstar! ❄️" : `Lovely catching! You collected ${score}. Fancy another go?`;
  $("gameMessage").style.display = "grid";
  $("startGame").textContent = "Play again ❄";
  if (score >= 10) sprinkle(20, ["❄", "✦", "♡"]);
}
function spawnFlake() {
  if (!gameRunning) return;
  const flake = document.createElement("button");
  flake.className = "falling-flake";
  flake.type = "button";
  flake.textContent = ["❄", "✧", "❅"][Math.floor(Math.random() * 3)];
  flake.setAttribute("aria-label", "Catch snowflake");
  flake.style.left = `${Math.random() * 88 + 2}%`;
  flake.style.animationDuration = `${1.7 + Math.random() * 1.5}s`;
  flake.addEventListener("click", () => {
    if (!gameRunning) return;
    score++;
    updateScore();
    flake.remove();
    if (score >= 10) finishGame();
  });
  $("gameField").appendChild(flake);
  setTimeout(() => flake.remove(), 3500);
}
$("startGame").addEventListener("click", () => {
  clearInterval(gameInterval);
  score = 0;
  updateScore();
  gameRunning = true;
  $("gameField").querySelectorAll(".falling-flake").forEach((flake) => flake.remove());
  $("gameMessage").style.display = "none";
  $("startGame").textContent = "Game in progress…";
  gameInterval = setInterval(spawnFlake, 650);
  spawnFlake();
  setTimeout(() => { if (gameRunning) finishGame(); }, 15000);
});

/* Fortune cookie with a rotating collection of hopeful little predictions. */
const fortunes = [
  "A beautiful little adventure is waiting somewhere in your future.",
  "This year has some unexpected happy moments waiting for you.",
  "You'll find reasons to smile in the most unexpected places.",
  "A new opportunity will arrive when you least expect it. Be curious.",
  "A small brave step will take you somewhere wonderful.",
  "Good things are growing, even when you can't see them yet.",
  "One day soon, you'll laugh about something that once felt difficult.",
  "Your next chapter has room for new friends, new places, and new joy.",
  "A wish you've quietly carried may find its way a little closer.",
  "Keep saying yes to the things that make your eyes light up."
];
let lastFortune = -1;
function revealFortune() {
  let index = Math.floor(Math.random() * fortunes.length);
  if (index === lastFortune) index = (index + 1) % fortunes.length;
  lastFortune = index;
  $("fortunePaper").textContent = fortunes[index];
  $("fortuneCookie").classList.add("cracked");
  $("fortuneCookie").animate?.([{ transform: "rotate(0) scale(1)" }, { transform: "rotate(-10deg) scale(1.12)" }, { transform: "rotate(7deg) scale(1.06)" }, { transform: "none" }], { duration: reducedMotion ? 1 : 500 });
}
$("fortuneCookie").addEventListener("click", revealFortune);
$("newFortune").addEventListener("click", revealFortune);

/* Letter modal: source text is editable at the top of this file. */
$("letterContent").textContent = CHRISTMAS_LETTER;
function openLetter() {
  $("letterModal").hidden = false;
  document.body.style.overflow = "hidden";
  $("closeLetter").focus();
}
function closeLetter() {
  $("letterModal").hidden = true;
  document.body.style.overflow = "";
  $("openLetter").focus();
}
$("openLetter").addEventListener("click", () => {
  $("openLetter").classList.add("open");
  $("letterHint").textContent = "your little note has arrived ♡";
  setTimeout(openLetter, reducedMotion ? 0 : 650);
});
$("closeLetter").addEventListener("click", closeLetter);
$("letterModal").addEventListener("click", (event) => {
  if (event.target === $("letterModal")) closeLetter();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !$("letterModal").hidden) closeLetter();
});

/* One button, six possible little surprises. */
const magicSurprises = [
  "A tiny reminder: you are allowed to have a lovely day just because. ♡",
  "BREAKING NEWS: The North Pole confirms you are on the nice list. Obviously.",
  "Sending a pocket-sized shower of stars your way! ✨",
  "Why is Santa so good at karate? Because he has a black belt. 🥋🎅",
  "Your smile called. It asked us to remind you to use it today. 🌷",
  "Today's forecast: 100% chance of something lovely. Carry an umbrella of optimism! ☂"
];
let lastMagic = -1;
$("magicButton").addEventListener("click", () => {
  let index = Math.floor(Math.random() * magicSurprises.length);
  if (index === lastMagic) index = (index + 1) % magicSurprises.length;
  lastMagic = index;
  $("magicResult").textContent = magicSurprises[index];
  $("magicSanta").classList.remove("show");
  if (index === 3) {
    $("magicSanta").classList.add("show");
    $("magicSanta").textContent = "🎅";
  } else {
    $("magicSanta").classList.remove("show");
  }
  sprinkle(index === 2 ? 38 : 18, index === 0 ? ["♡", "✦"] : ["✦", "✧", "❄"]);
});

$("backTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

/* Tiny snow particles in the intro background are decorative and non-interactive. */
if (!reducedMotion) {
  const snow = document.createElement("div");
  snow.className = "ambient-snow";
  snow.setAttribute("aria-hidden", "true");
  $("intro").appendChild(snow);
}

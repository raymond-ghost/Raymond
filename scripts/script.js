const entry = document.getElementById("entry");
const btn = document.getElementById("enterBtn");
const intro = document.getElementById("introText");
const introLine = document.getElementById("introLine");
const mainUI = document.getElementById("mainUI");
const music = document.getElementById("bgMusic");
const quoteEl = document.getElementById("quote");
const waHint = document.querySelector(".wa-hint");

/* 🎬 ENTRY CLICK */
btn.onclick = () => {
  entry.style.display = "none";
  intro.classList.remove("hidden");

  startMusic();

  typeIntro("You didn’t stop… interesting", () => {
    setTimeout(() => {
      typeIntro("Then don’t look away now", revealUI);
    }, 1500);
  });
};

/* 🎵 MUSIC FADE */
function startMusic() {
  music.volume = 0;
  music.play().catch(()=>{});
  let v = 0;
  let fade = setInterval(()=>{
    if(v < 1){
      v += 0.05;
      music.volume = v;
    } else clearInterval(fade);
  },200);
}

/* 💬 INTRO TYPE */
function typeIntro(text, cb) {
  introLine.textContent = "";
  let i = 0;
  function t() {
    if(i < text.length){
      introLine.textContent += text[i++];
      setTimeout(t,50);
    } else if(cb) cb();
  }
  t();
}

/* 🌫️ REVEAL */
function revealUI() {
  intro.classList.add("hidden");
  mainUI.classList.remove("hidden");
  setTimeout(() => mainUI.style.opacity = 1, 50);
  startQuotes();
}

/* 💬 QUOTES + ENDING */
const quotes = [
  "You’re my favorite distraction ❤️",
  "You stayed… I like that 😏",
  "Careful… I might start expecting you",
  "You’re playing a dangerous game staying here 😈",
  "You didn’t scroll away… interesting",
  "Okay… now you’re just showing off 😏",
  "At this point… you owe me a message",
  "Alright… this is getting dangerous now ",
  "😂 okay okay… you win, you’ve stayed long enough",
  "End of the line… or is it? 😏"
];

let i = 0;

function startQuotes(){
  showQuote();
}

function showQuote(){
  let text = quotes[i];
  quoteEl.textContent = "";
  let j = 0;

  function type(){
    if(j < text.length){
      quoteEl.textContent += text[j++];
      setTimeout(type,40);
    } else {
      setTimeout(()=>{
        if (i < quotes.length - 1) {
          i++;
          showQuote();
        } else {
          startEnding(); // 🔥 FIX: call ending function instead
        }
      },2500);
    }
  }

  type();
}

/* 🔥 ENDING TYPEWRITER (FIXED PART) */
function startEnding() {

  const parts = [
    "You made it to the end… not everyone does.\nNot like in this page.... I mean like in life.",

    "People don’t usually stay long enough to understand each other… to be patient when things slow down… when it starts to feel real.\nMost leave somewhere in between.",

    "But you didn’t.\nYou stayed… and that means more than you think.\nI’ll see you soon....",
  
    "Okay now...\nDon’t disappear on me.\nMessage me.\nI’ll be waiting..."
  ];

  let partIndex = 0;
  let charIndex = 0;
  
  

  function typePart() {
    if (partIndex >= parts.length) return;

    const currentText = parts[partIndex];

    quoteEl.textContent += currentText.charAt(charIndex);
    charIndex++;

    if (charIndex < currentText.length) {
      setTimeout(typePart, 35);
    } else {
      // reading delay
      const words = currentText.split(" ").length;
      const delay = (words / 200) * 60 * 1000 + 1200;

      setTimeout(() => {
        partIndex++;
        charIndex = 0;
        quoteEl.textContent = "";
        typePart();
      }, delay);
    }
  }

  quoteEl.textContent = "";
  typePart();
}

/* 💚 WhatsApp hint */
setTimeout(()=>{
  waHint.textContent = "Don’t stop here… message me";
},10000);

/* 💕 emojis */
const emojiBg = document.getElementById("emoji-bg");
const emojis = ["❤️","💕","😘","🔥"];

setInterval(()=>{
  const e = document.createElement("span");
  e.textContent = emojis[Math.floor(Math.random()*emojis.length)];
  e.style.left = Math.random()*100+"%";
  e.style.animationDuration = (4+Math.random()*4)+"s";
  emojiBg.appendChild(e);
  setTimeout(()=>e.remove(),8000);
},800);
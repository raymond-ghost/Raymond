const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const line3 = document.getElementById("line3");
const hint = document.getElementById("hint");
const heart = document.getElementById("heart");
const music = document.getElementById("bgMusic");

let ready = false;
let tapped = false;

/* 💬 TYPE FUNCTION */
function typeText(element, text, speed = 50, callback) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    } else if (callback) callback();
  }
  typing();
}

/* 🧠 INTRO FLOW */

// Step 1
typeText(line1, "You finally made it…", 60, () => {

  // Step 2 (heart + second line)
  setTimeout(() => {
    heart.classList.remove("hidden");

    typeText(
      line2,
      "It only does that when you’re here… see that? it just skipped… for you ❤️",
      40
    );

  }, 800);

  // Step 3 (third line)
  setTimeout(() => {
    typeText(line3, "Don’t just stare… come closer", 50);
  }, 3000);

  // Step 4 (READY STATE)
  setTimeout(() => {
    ready = true;
  }, 5000);

  // Step 5 (hesitation)
  setTimeout(() => {
    if (!tapped) {
      line3.textContent = "";
      typeText(line3, "Why are you hesitating… you were so close... just tap it", 50);

      heart.style.animationDuration = "1s"; // faster pulse
    }
  }, 8000);

});

/* 🚫 TAP HANDLING */
document.body.addEventListener("click", () => {

  if (!ready) {
    hint.textContent = "Easy… not yet";
    return;
  }

  if (tapped) return;

  tapped = true;

  /* 💓 Heart reaction */
  heart.style.transform = "scale(1.5)";

  /* 🎵 MUSIC START */
  music.volume = 0;
  music.play().catch(()=>{});

  let v = 0;
  let fade = setInterval(()=>{
    if(v < 1){
      v += 0.05;
      music.volume = v;
    } else clearInterval(fade);
  },200);

  /* 🎬 TRANSITION */
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "main.html";
  }, 800);

});


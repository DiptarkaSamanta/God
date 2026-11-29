const images = [
  "pictures/img1.jpg",
  "pictures/img2.jpg",
  "pictures/img3.jpg",
  "pictures/img4.jpg",
  "pictures/img5.jpg",
  "pictures/img6.jpg",
  "pictures/img7.jpg",
  "pictures/img8.jpg"
];
let index = 0;
const slide = document.getElementById("slide");

function showNext() {
  slide.style.opacity = 0; // fade out current
  setTimeout(() => {
    slide.src = images[index];
    slide.style.opacity = 1; // fade in new
    index = (index + 1) % images.length;
  }, 2000); // match CSS transition duration
}

// start slideshow
setInterval(showNext, 8000); // 8 s per image (2 s fade + 6 s display)

// --- Audio sequencing ---
// Play Om first, then bell, then flute – each overlaps a bit for a positive vibe.
const om = document.getElementById("om");
const bell = document.getElementById("bell");
const flute = document.getElementById("flute");

function startAudio() {
  if (om.src) om.play();
  // after 10 s start the bell
  setTimeout(() => { if (bell.src) bell.play(); }, 10000);
  // after 20 s start the flute
  setTimeout(() => { if (flute.src) flute.play(); }, 20000);
}

// Attach play button
const playBtn = document.getElementById('playBtn');
if (playBtn) {
  playBtn.addEventListener('click', () => {
    startAudio();
    playBtn.style.display = 'none';
  });
}

window.addEventListener("click", () => {
  startAudio();
  // remove listener so it runs only once
  window.removeEventListener("click", arguments.callee);
});

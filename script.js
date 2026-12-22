
let currentSlide = 0;

const slides = document.querySelectorAll(".slide");

function showSlide(index) {

  if (index < 0 || index >= slides.length) return;

  slides[currentSlide].classList.remove("active");

  currentSlide = index;

  slides[currentSlide].classList.add("active");

  document.getElementById("pageNumber").textContent =
    String(currentSlide + 1).padStart(2, "0") +
    " / " +
    String(slides.length).padStart(2, "0");

  document.getElementById("prevBtn").disabled =
    currentSlide === 0;

  document.getElementById("nextBtn").textContent =
    currentSlide === slides.length - 1
      ? "Start Again ↻"
      : "Next →";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function nextSlide() {
  if (currentSlide === slides.length - 1) {
    showSlide(0);
  } else {
    showSlide(currentSlide + 1);
  }
}

function previousSlide() {
  showSlide(currentSlide - 1);
}

function openEnvelope() {

  const envelope = document.getElementById("envelope");

  envelope.classList.add("open");

  setTimeout(() => {
    showSlide(1);
  }, 800);
}

let isPlaying = false;

function toggleMusic() {

  const music = document.getElementById("music");
  const button = document.getElementById("musicBtn");

  if (!isPlaying) {

    music.play().then(() => {
      isPlaying = true;
      button.textContent = "♫ Pause Music";
    }).catch(() => {
      button.textContent = "♫ Try Again";
    });

  } else {

    music.pause();
    isPlaying = false;
    button.textContent = "♫ Play Music";

  }
}

// Floating hearts

function createHeart() {

  const heart = document.createElement("div");

  heart.className = "heart";

  heart.textContent =
    ["♡", "💗", "🌸", "💕"][
      Math.floor(Math.random() * 4)
    ];

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize =
    (14 + Math.random() * 15) + "px";

  heart.style.animationDuration =
    (5 + Math.random() * 4) + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

setInterval(createHeart, 900);

// Initial state

showSlide(0);

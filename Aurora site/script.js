/* =========================
   LANDING PAGE LOGIC
   ========================= */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

const noMessages = [
  "Hmm… try again 😏",
  "Wrong answer 😤💗",
  "I don’t think so 😌",
  "Let’s rethink that 💞",
];

if (yesBtn && noBtn && response) {
  yesBtn.addEventListener("click", () => {
    response.textContent = "YAY!!! 💘";
    setTimeout(() => {
      window.location.href = "valentine.html";
    }, 800);
  });

  noBtn.addEventListener("click", () => {
    const msg = noMessages[Math.floor(Math.random() * noMessages.length)];
    response.textContent = msg;

    setTimeout(() => {
      location.reload();
    }, 1000);
  });
}

/* =========================
   MUSIC TOGGLE
   ========================= */

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
let isPlaying = false;

if (musicBtn && bgMusic) {
  musicBtn.addEventListener("click", () => {
    if (!isPlaying) {
      bgMusic.play();
      musicBtn.textContent = "🔇 Pause Music";
    } else {
      bgMusic.pause();
      musicBtn.textContent = "🎵 Play Music";
    }
    isPlaying = !isPlaying;
  });
}

/* =========================
   FADE CAROUSEL + AUTO SLIDE
   ========================= */

const images = [
  "assets/photos/aurora1.JPEG",
  "assets/photos/aurora2.JPG",
  "assets/photos/aurora3.jpeg",
  "assets/photos/aurora4.JPG",
  "assets/photos/aurora5.JPEG",
  "assets/photos/aurora6.jpeg",
  "assets/photos/aurora7.jpeg",
  "assets/photos/aurora8.JPG",
  "assets/photos/aurora9.JPEG",
  "assets/photos/aurora10.JPG",
  "assets/photos/aurora11.JPEG",
  "assets/photos/aurora12.JPG",
];

const carouselImage = document.getElementById("carouselImage");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;
let autoSlideInterval;

// Initialize first image immediately
if (carouselImage && images.length > 0) {
  carouselImage.src = images[0];
}

function showImage(index) {
  if (!carouselImage) return;

  carouselImage.classList.add("fade");

  setTimeout(() => {
    carouselImage.src = images[index];
    carouselImage.classList.remove("fade");
  }, 300);
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

function startAutoSlide() {
  if (!carouselImage) return;
  autoSlideInterval = setInterval(nextImage, 4000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

if (prevBtn && nextBtn && carouselImage) {
  prevBtn.addEventListener("click", () => {
    prevImage();
    resetAutoSlide();
  });

  nextBtn.addEventListener("click", () => {
    nextImage();
    resetAutoSlide();
  });

  startAutoSlide();
}

/* =========================
   FLOATING HEARTS
   ========================= */

const heartsContainer = document.querySelector(".hearts-container");

function createHeart() {
  if (!heartsContainer) return;

  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

if (heartsContainer) {
  setInterval(createHeart, 500);
}

const total = 27;
let current = 1;

const img = document.getElementById("slideImg");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsWrap = document.getElementById("dots");
const counter = document.getElementById("counter");

// Pre-carga ligera (opcional, mejora UX)
function preload(n) {
  const i = new Image();
  i.src = `assets/pages/${n}.png`;
}

function setSlide(n) {
  current = n;

  // actualiza imagen
  img.src = `assets/pages/${current}.png`;
  img.alt = `Portfolio slide ${current}`;

  // contador
  counter.textContent = `${current} / ${total}`;

  // dots
  document.querySelectorAll(".dot").forEach((d, idx) => {
    d.classList.toggle("active", idx + 1 === current);
  });

  // pre-carga siguiente/anterior
  if (current < total) preload(current + 1);
  if (current > 1) preload(current - 1);
}

function next() {
  setSlide(current === total ? 1 : current + 1);
}

function prev() {
  setSlide(current === 1 ? total : current - 1);
}

// Dots
for (let i = 1; i <= total; i++) {
  const b = document.createElement("button");
  b.className = "dot";
  b.type = "button";
  b.setAttribute("aria-label", `Ir al slide ${i}`);
  b.addEventListener("click", () => setSlide(i));
  dotsWrap.appendChild(b);
}

prevBtn.addEventListener("click", prev);
nextBtn.addEventListener("click", next);

// Teclado
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

// Swipe (mobile)
let startX = null;

img.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
}, { passive: true });

img.addEventListener("touchend", (e) => {
  if (startX === null) return;
  const endX = e.changedTouches[0].clientX;
  const delta = endX - startX;

  // umbral para swipe
  if (Math.abs(delta) > 40) {
    if (delta < 0) next();
    else prev();
  }
  startX = null;
}, { passive: true });

// inicial
setSlide(1);

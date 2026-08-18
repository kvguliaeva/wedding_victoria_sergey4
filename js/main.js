"use strict";

const YANDEX_FORM_URL = ""; // Вставьте ссылку на опубликованную Яндекс Форму.
const WEDDING_DATE = new Date("2026-09-12T19:00:00+03:00");
const PRELOADER_MIN_DURATION = 2200;
const preloaderStartedAt = performance.now();

function updateMobileCanvasScale() {
  const scale = window.innerWidth < 480 ? window.innerWidth / 320 : 1;
  document.querySelectorAll(".section-canvas").forEach((canvas) => {
    canvas.style.transform = scale === 1 ? "" : `scale(${scale})`;
  });
}
updateMobileCanvasScale();
window.addEventListener("resize", updateMobileCanvasScale, { passive: true });

const preloader = document.querySelector("#preloader");
const progress = document.querySelector("#preloader-progress");
let displayedProgress = 0;
const progressTimer = window.setInterval(() => {
  displayedProgress = Math.min(90, displayedProgress + Math.ceil((90 - displayedProgress) / 6));
  progress.textContent = `${displayedProgress}%`;
}, 90);

window.addEventListener("load", () => {
  const remainingDelay = Math.max(0, PRELOADER_MIN_DURATION - (performance.now() - preloaderStartedAt));
  window.setTimeout(() => {
    window.clearInterval(progressTimer);
    progress.textContent = "100%";
    window.setTimeout(() => {
      preloader.classList.add("is-hidden");
      window.setTimeout(() => preloader.remove(), 850);
    }, 220);
  }, remainingDelay);
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { rootMargin: "0px 0px -8%", threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function updateCountdown() {
  const remaining = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor(remaining / 3600000) % 24;
  const minutes = Math.floor(remaining / 60000) % 60;
  const seconds = Math.floor(remaining / 1000) % 60;
  const value = [days, hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(" : ");
  const output = document.querySelector(".countdown-copy-01 .element-content");
  if (output) output.textContent = value;
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

const yandexFormContainer = document.querySelector("#yandex-form-container");
if (YANDEX_FORM_URL && yandexFormContainer) {
  const iframe = document.createElement("iframe");
  iframe.src = YANDEX_FORM_URL;
  iframe.title = "Подтверждение присутствия";
  iframe.loading = "lazy";
  iframe.className = "yandex-form-frame";
  yandexFormContainer.replaceWith(iframe);
}

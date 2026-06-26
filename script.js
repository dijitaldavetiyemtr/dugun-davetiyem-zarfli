/* ══════════════════════════════════════════
   Düğün Davetiye — Script
   Envelope reveal + Countdown + Scroll FX
   ══════════════════════════════════════════ */

const envelope  = document.getElementById("envelope");
const experience = document.getElementById("experience");
const scrollHint = document.getElementById("scrollHint");

let opened = false;
let revealTimer = null;
let countdownInterval = null;

/* ── Wedding Date ─────────────────────── */
const WEDDING_DATE = new Date("2026-09-14T18:30:00+03:00");
const BRIDE_PICKUP_DATE = new Date("2026-09-14T17:00:00+03:00");

/* ══════════════════════════════════════════
   Envelope Open Logic
   ══════════════════════════════════════════ */

function openEnvelope() {
  if (opened) return;
  opened = true;

  experience.classList.add("opened");

  revealTimer = setTimeout(() => {
    experience.classList.add("revealed");
    document.body.classList.add("revealed-mode");

    setTimeout(() => {
      if (scrollHint) scrollHint.classList.add("visible");
    }, 600);

    const tapHint = document.getElementById("hintButton");
    if (tapHint) tapHint.style.opacity = "0";
  }, 1800);
}

/* ══════════════════════════════════════════
   Event Listeners — Envelope
   ══════════════════════════════════════════ */

if (envelope) {
  envelope.addEventListener("click", openEnvelope);

  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  let touchStartY = 0;
  envelope.addEventListener("touchstart", (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  envelope.addEventListener("touchend", (e) => {
    const diff = Math.abs(e.changedTouches[0].clientY - touchStartY);
    if (diff < 12) openEnvelope();
  }, { passive: true });
}

/* ══════════════════════════════════════════
   Countdown Timer
   ══════════════════════════════════════════ */

function updateCountdown() {
  const now  = new Date();
  const diff = WEDDING_DATE - now;

  const cdDays  = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins  = document.getElementById("cd-mins");
  const cdSecs  = document.getElementById("cd-secs");

  if (!cdDays) return;

  if (diff <= 0) {
    cdDays.textContent  = "00";
    cdHours.textContent = "00";
    cdMins.textContent  = "00";
    cdSecs.textContent  = "00";
    clearInterval(countdownInterval);
    return;
  }

  const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs  = Math.floor((diff % (1000 * 60)) / 1000);

  const fmt = (n) => String(n).padStart(2, "0");

  cdDays.textContent  = fmt(days);
  cdHours.textContent = fmt(hours);
  cdMins.textContent  = fmt(mins);
  cdSecs.textContent  = fmt(secs);
}

updateCountdown();
countdownInterval = setInterval(updateCountdown, 1000);

/* ══════════════════════════════════════════
   Scroll Fade-In Sections
   ══════════════════════════════════════════ */

function initScrollObserver() {
  const sections = document.querySelectorAll(".fade-in-section");

  if (!("IntersectionObserver" in window)) {
    sections.forEach((s) => s.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.10, rootMargin: "0px 0px -30px 0px" }
  );

  sections.forEach((s) => observer.observe(s));
}

initScrollObserver();

/* ── Scroll hint click ────────────────── */
if (scrollHint) {
  scrollHint.addEventListener("click", () => {
    const next = document.getElementById("gelin-alma-section");
    if (next) next.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");
});

"use strict";

const select = selector => document.querySelector(selector);
const asset = file => "assets/" + file;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
document.title = profil.name;
document.querySelectorAll("[data-name]").forEach(node => node.textContent = profil.name);
document.querySelectorAll("[data-email]").forEach(link => {
  link.href = "mailto:" + profil.email;
  if (link.hasAttribute("data-address")) link.textContent = profil.email;
});
select("#year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-location]").forEach(node => node.textContent = profil.ort);

const social = select(".social");
for (const { name, url, icon } of profil.socials) {
  let target;
  try { target = new URL(url); } catch { continue; }
  if (target.protocol !== "https:" || !name) continue;

  const link = document.createElement("a");
  link.href = target.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.title = name + " · " + target.pathname.split("/").filter(Boolean).join("/");
  link.setAttribute("aria-label", name);
  if (icon) {
    const image = new Image();
    image.alt = "";
    image.onerror = () => { link.textContent = name; };
    image.src = asset(icon);
    link.append(image);
  } else {
    link.textContent = name;
  }
  social.append(link);
}
social.parentElement.hidden = !social.childElementCount;

// Die Liste bestimmt Startbild und Reihenfolge. Fehlerhafte Dateien überspringen.
const gallery = select(".gallery");
const slides = profil.fotos.map(({datei, fokus = "50% 50%", anheben = 0}) => {
  const frame = document.createElement("div");
  frame.className = "frame";
  frame.style.setProperty("--focus", fokus);
  // Die Unterkante bleibt am Bildschirmrand, damit unten keine Lücke entsteht.
  if (anheben > 0) frame.style.top = -anheben + "%";
  gallery.append(frame);
  return { frame, datei, ready: false };
});
const wechselIntervall = 6500; // Zeit zwischen zwei Bildwechseln in Millisekunden
let current = -1;
let timer;

function advance(direction = 1) {
  for (let step = 1; step <= slides.length; step++) {
    const next = (current + direction * step + slides.length) % slides.length;
    if (!slides[next].ready || current === next) continue;
    if (current >= 0) slides[current].frame.classList.remove("active");
    slides[next].frame.classList.add("active");
    current = next;
    break;
  }
}
function play() {
  clearInterval(timer);
  if (!document.hidden && !reduced.matches && slides.length > 1) {
    timer = setInterval(advance, wechselIntervall);
  }
}
async function loadGallery() {
  for (const slide of slides) {
    const image = new Image();
    image.src = asset(slide.datei);
    try {
      await image.decode();
    } catch {
      console.warn("Foto konnte nicht geladen werden:", slide.datei);
      continue;
    }
    slide.frame.style.backgroundImage = "url(" + JSON.stringify(image.src) + ")";
    slide.ready = true;
    if (current === -1) {
      slide.frame.style.opacity = "1";
      advance();
      requestAnimationFrame(() => slide.frame.style.removeProperty("opacity"));
      syncCinema();
      play();
    }
  }
}
const mobileCinema = matchMedia("(hover: none) and (pointer: coarse) and (max-width: 1024px)");
const cinemaButton = select(".cinema-toggle");
const main = select("main");
const inCinema = () => document.body.classList.contains("cinema");
let hideButton;
function showButton() {
  clearTimeout(hideButton);
  cinemaButton.classList.remove("quiet");
  if (inCinema()) {
    hideButton = setTimeout(() => cinemaButton.classList.add("quiet"), 2200);
  }
}
function setCinema(on) {
  document.body.classList.toggle("cinema", on);
  main.inert = on;
  cinemaButton.setAttribute("aria-pressed", String(on));
  cinemaButton.title = on ? "Zurück zum Profil (Esc)" : "Cinematic Mode";
  showButton();
}
function syncCinema() {
  cinemaButton.hidden = !mobileCinema.matches || current < 0;
  if (cinemaButton.hidden && inCinema()) setCinema(false);
}
mobileCinema.addEventListener("change", syncCinema);
cinemaButton.addEventListener("click", () => {
  if (mobileCinema.matches) setCinema(!inCinema());
});
document.addEventListener("pointermove", () => {
  if (inCinema()) showButton();
}, { passive: true });
function changePhoto(direction) {
  advance(direction);
  play();
}
document.addEventListener("keydown", event => {
  if (!inCinema() || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "Escape") setCinema(false);
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    if (!event.repeat) changePhoto(event.key === "ArrowRight" ? 1 : -1);
  }
});

// Ein Tipp auf das Bild führt auch bei ausgeblendetem Schalter zurück.
let gesture = null;
document.addEventListener("pointerdown", event => {
  gesture = null;
  if (inCinema() && event.isPrimary && event.button === 0 && !cinemaButton.contains(event.target)) {
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }
});
document.addEventListener("pointercancel", () => { gesture = null; });
document.addEventListener("pointerup", event => {
  if (!inCinema() || !gesture || gesture.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  gesture = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) changePhoto(dx < 0 ? 1 : -1);
  else if (Math.hypot(dx, dy) < 12) setCinema(false);
});

const card = select("article");
const reflection = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
card.addEventListener("pointermove", event => {
  if (!reflection.matches) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--light-x", (event.clientX - box.left) + "px");
  card.style.setProperty("--light-y", (event.clientY - box.top) + "px");
}, { passive: true });

loadGallery();
document.addEventListener("visibilitychange",play);
reduced.addEventListener("change",play);

function setupSports() {
  // Zwei Gruppen halten das Laufband beim Verschieben in Bewegung.
  const viewport = select(".sports");
  const track = select(".ribbon");
  if (!profil.sport.length) {
    viewport.parentElement.hidden = true;
    return;
  }
  if (profil.sport.length === 1) {
    viewport.classList.add("single");
    viewport.removeAttribute("tabindex");
    viewport.setAttribute("aria-label", "Sportart");
    viewport.textContent = profil.sport[0];
    return;
  }
  const group = document.createElement("div");
  group.className = "group";
  for (let cycle = 0; cycle < 2; cycle++) {
    for (const sport of profil.sport) {
      const item = document.createElement("span");
      item.textContent = sport;
      if (cycle) item.setAttribute("aria-hidden","true");
      group.append(item);
    }
  }
  const copy = group.cloneNode(true);
  copy.setAttribute("aria-hidden","true");
  track.append(group,copy);
  const duration = 5000 * profil.sport.length * 2;
  const motion = track.animate([{transform:"translateX(0)"},{transform:"translateX(-50%)"}],
    { duration, iterations: Infinity, easing: "linear" });
  let drag = null;
  function resume() {
    if (reduced.matches || drag || viewport.matches(":focus-visible")) motion.pause();
    else motion.play();
  }
  resume();
  reduced.addEventListener("change",resume);
  viewport.addEventListener("focus",resume);
  viewport.addEventListener("blur",resume);
  viewport.addEventListener("keydown",event => {
    if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    motion.currentTime = (motion.currentTime + (event.key === "ArrowRight" ? 5000 : -5000) + duration) % duration;
  });
  viewport.addEventListener("pointerdown",event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { start:event.clientX, time:motion.currentTime, id:event.pointerId };
    viewport.setPointerCapture(event.pointerId);
    motion.pause();
  });
  viewport.addEventListener("pointermove",event => {
    if (drag?.id !== event.pointerId) return;
    const delta = (drag.start - event.clientX) / group.getBoundingClientRect().width;
    motion.currentTime = ((drag.time + delta * duration) % duration + duration) % duration;
  });
  viewport.addEventListener("lostpointercapture",() => { drag = null; resume(); });
}
setupSports();

function showInfo() {
  const dialogs = [...document.querySelectorAll("dialog")];
  const next = dialogs.find(d => "#" + d.id === location.hash);
  for (const modal of dialogs) if (modal.open && modal !== next) modal.close();
  if (next && !next.open) {
    if (inCinema()) setCinema(false);
    next.showModal();
  }
}
document.querySelectorAll("dialog").forEach(modal => {
  modal.addEventListener("close",() => {
    if (location.hash === "#" + modal.id) history.replaceState(null,"",location.href.split("#")[0]);
  });
  modal.addEventListener("click",event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
});
window.addEventListener("hashchange",showInfo);
showInfo();

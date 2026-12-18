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

document.querySelectorAll("[data-social]").forEach(link => {
  const key = link.dataset.social;
  link.href = profil[key];
  link.title = new URL(profil[key]).pathname.replaceAll("/","").replace(/^@?/,"@");
});

const gallery = select(".gallery");
const slides = profil.fotos.map(({datei, fokus}) => {
  const frame = document.createElement("div");
  frame.className = "frame";
  frame.style.backgroundImage = 'url("' + asset(datei) + '")';
  frame.style.setProperty("--focus",fokus);
  gallery.append(frame);
  return frame;
});
let current = 0;
let timer;
function advance() {
  const next = (current + 1) % slides.length;
  slides[next].classList.add("active");
  slides[current].classList.remove("active");
  current = next;
}
function play() {
  clearInterval(timer);
  if (!document.hidden && !reduced.matches && slides.length > 1) {
    timer = setInterval(advance, 13000);
  }
}
if (slides.length) {
  slides[0].style.opacity = "1";
  requestAnimationFrame(() => requestAnimationFrame(() => {
    slides[0].classList.add("active");
    slides[0].style.removeProperty("opacity");
    gallery.classList.add("ready");
    play();
  }));
}
document.addEventListener("visibilitychange",play);
reduced.addEventListener("change",play);

// Zwei Gruppen halten das Laufband beim Verschieben in Bewegung.
const viewport = select(".sports");
const track = select(".ribbon");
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

function showInfo() {
  const dialogs = [...document.querySelectorAll("dialog")];
  const next = dialogs.find(d => "#" + d.id === location.hash);
  for (const modal of dialogs) if (modal.open && modal !== next) modal.close();
  if (next && !next.open) next.showModal();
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



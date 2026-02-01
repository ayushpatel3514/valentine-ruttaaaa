// common.js
function spawnHearts(count = 22) {
  const container = document.querySelector(".hearts");
  if (!container) return;

  container.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "heart";
    const left = Math.random() * 100;
    const size = 10 + Math.random() * 18;
    const dur = 6 + Math.random() * 8;
    const delay = Math.random() * 5;
    const opacity = 0.25 + Math.random() * 0.35;

    h.style.left = `${left}vw`;
    h.style.bottom = `-10vh`;
    h.style.width = `${size}px`;
    h.style.height = `${size}px`;
    h.style.animationDuration = `${dur}s`;
    h.style.animationDelay = `${delay}s`;
    h.style.opacity = opacity;

    container.appendChild(h);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  spawnHearts(24);
});
// proposal.js
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

document.addEventListener("DOMContentLoaded", () => {
  const arena = document.getElementById("arena");
  const btnArea = document.getElementById("btnArea");
  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");

  const placeNoInitial = () => {
    // Place "No" near "Yes" on load
    const areaRect = btnArea.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const left = (yesRect.left - areaRect.left) + yesRect.width + 14;
    const top = (yesRect.top - areaRect.top);
    noBtn.style.left = `${left}px`;
    noBtn.style.top = `${top}px`;
  };

  const moveNoAway = () => {
    const arenaRect = arena.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const padding = 18;

    const maxX = arenaRect.width - btnRect.width - padding;
    const maxY = arenaRect.height - btnRect.height - padding;

    const randX = padding + Math.random() * Math.max(1, maxX - padding);
    const randY = padding + Math.random() * Math.max(1, maxY - padding);

    noBtn.style.left = `${clamp(randX, padding, maxX)}px`;
    noBtn.style.top  = `${clamp(randY, padding, maxY)}px`;
  };

  placeNoInitial();
  window.addEventListener("resize", placeNoInitial);

  // Run away on hover + touch
  ["mouseenter","mouseover"].forEach(ev => noBtn.addEventListener(ev, moveNoAway));
  noBtn.addEventListener("touchstart", (e) => { e.preventDefault(); moveNoAway(); }, { passive:false });

  yesBtn.addEventListener("click", () => location.href = "celebration.html");
});
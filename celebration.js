// celebration.js
let confettiRunning = false;

function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  resize();
  addEventListener("resize", resize);

  const pieces = Array.from({ length: 190 }, () => ({
    x: Math.random() * canvas.width,
    y: -30 - Math.random() * canvas.height,
    w: 6 + Math.random() * 8,
    h: 8 + Math.random() * 14,
    vx: -1.5 + Math.random() * 3,
    vy: 2.2 + Math.random() * 4.6,
    rot: Math.random() * Math.PI,
    vr: -0.08 + Math.random() * 0.16,
    hue: Math.floor(330 + Math.random() * 40), // pink-ish
    alpha: 0.7 + Math.random() * 0.3,
  }));

  const start = performance.now();
  const duration = 4800;
  confettiRunning = true;

  function draw(now) {
    if (!confettiRunning) return;
    const t = now - start;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;

      if (p.y > canvas.height + 40) {
        p.y = -30;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = `hsla(${p.hue}, 90%, 60%, ${p.alpha})`;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (t < duration) requestAnimationFrame(draw);
    else {
      confettiRunning = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(draw);
}

function replay() {
  confettiRunning = false;
  setTimeout(startConfetti, 60);
  if (typeof spawnHearts === "function") spawnHearts(46);
}
window.replay = replay;

document.addEventListener("DOMContentLoaded", () => {
  startConfetti();
  if (typeof spawnHearts === "function") spawnHearts(42);
});
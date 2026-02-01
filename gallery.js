// gallery.js
document.addEventListener("DOMContentLoaded", () => {

  // ---------- Video auto-detect ----------
  const v = document.getElementById("memoryVideo");
  const overlay = document.getElementById("playOverlay");
  const videoTile = document.getElementById("videoTile");

  if (v) {
    const candidates = [
      "assets/videos/RV.mp4",
      "assets/videos/RV1.mp4",
      "assets/videos/RV.MP4",
      "assets/videos/RV1.MP4"
    ];

    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) return;
      v.src = candidates[idx++];
    };

    v.addEventListener("error", tryNext);
    tryNext();

    // Overlay show/hide based on play state
    v.addEventListener("play", () => overlay?.classList.add("hidden"));
    v.addEventListener("pause", () => overlay?.classList.remove("hidden"));
    v.addEventListener("ended", () => overlay?.classList.remove("hidden"));
  }

  // Play overlay click (Instagram style)
  const playVideo = () => {
    if (!v) return;
    v.play().catch(() => {
      // If browser blocks, user can press play on controls
    });
    overlay?.classList.add("hidden");
  };

  overlay?.addEventListener("click", playVideo);
  videoTile?.addEventListener("click", (e) => {
    // If user clicks video controls directly, don't override
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (tag === "video" || tag === "source") return;
    playVideo();
  });

  // ---------- Image auto-detect (supports .jpg/.jpeg/.png, any case) ----------
  const exts = [".jpeg", ".jpg", ".png", ".JPG", ".JPEG", ".PNG"];

  function resolveImg(imgEl){
    const base = imgEl.dataset.base; // e.g., R1
    if (!base) return;

    let k = 0;
    const tryNext = () => {
      if (k >= exts.length) return;
      imgEl.src = `assets/photos/${base}${exts[k++]}`;
    };

    // if current fails, switch extension
    imgEl.addEventListener("error", tryNext);
  }

  document.querySelectorAll(".collage12 img").forEach(resolveImg);

  // ---------- Lightbox ----------
  const lb = document.getElementById("lightbox");
  const lbClose = document.getElementById("lbClose");
  const lbTitle = document.getElementById("lbTitle");
  const lbImg = document.getElementById("lbImg");
  const lbVid = document.getElementById("lbVid");

  function openImage(src, title){
    lbTitle.textContent = title || "Memory";
    lbVid.pause(); lbVid.style.display = "none";
    lbImg.style.display = "block";
    lbImg.src = src;
    lb.classList.add("open");
  }

  function openVideo(title){
    lbTitle.textContent = title || "Our Video 💖";
    lbImg.style.display = "none";
    lbVid.style.display = "block";
    lbVid.src = v?.currentSrc || v?.src || "assets/videos/RV.mp4";
    lb.classList.add("open");
  }

  function close(){
    lb.classList.remove("open");
    lbVid.pause();
  }

  lbClose?.addEventListener("click", close);
  lb?.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  document.querySelectorAll(".collage12 img").forEach(img => {
    img.addEventListener("click", () => openImage(img.currentSrc || img.src, img.dataset.title));
  });

  // Tap video tile to open in lightbox (good for mobile)
  videoTile?.addEventListener("dblclick", () => openVideo("RV 💖"));
});

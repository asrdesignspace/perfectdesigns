document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("projectsTrack");
  const prevBtn = document.getElementById("projPrevBtn");
  const nextBtn = document.getElementById("projNextBtn");
  const dotsWrap = document.getElementById("projectsDots");
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  // Build slides from CLOUDINARY_URLS.projectImages
  const urls = CLOUDINARY_URLS.projectImages || [];
  urls.forEach((url, i) => {
    const slide = document.createElement("div");
    slide.className = "project-slide";
    const img = document.createElement("img");
    img.src = url;
    img.alt = `Project ${i + 1}`;
    slide.appendChild(img);
    track.appendChild(slide);
  });

  const slides = Array.from(track.children);
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 4000;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Go to project " + (i + 1));
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function currentIndex() {
    const slideLeft = slides.map((s) => s.offsetLeft);
    let idx = 0;
    let minDiff = Infinity;
    slideLeft.forEach((left, i) => {
      const diff = Math.abs(left - track.scrollLeft);
      if (diff < minDiff) { minDiff = diff; idx = i; }
    });
    return idx;
  }

  function updateDots() {
    const idx = currentIndex();
    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    prevBtn.disabled = track.scrollLeft <= 0;
  }

  function goTo(i) {
    const clamped = Math.max(0, Math.min(i, slides.length - 1));
    track.scrollLeft = slides[clamped].offsetLeft;
  }

  function next() {
    const idx = currentIndex();
    goTo(idx >= slides.length - 1 ? 0 : idx + 1);
  }

  function prev() {
    goTo(currentIndex() - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(next, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  prevBtn.addEventListener("click", () => { prev(); startAutoplay(); });
  nextBtn.addEventListener("click", () => { next(); startAutoplay(); });
  track.addEventListener("scroll", updateDots);
  track.addEventListener("mouseenter", stopAutoplay);
  track.addEventListener("mouseleave", startAutoplay);
  track.addEventListener("touchstart", stopAutoplay, { passive: true });
  track.addEventListener("touchend", startAutoplay);
  window.addEventListener("resize", updateDots);

  updateDots();
  startAutoplay();
});

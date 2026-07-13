document.addEventListener("DOMContentLoaded", () => {
  // Populate each card's rotating image set from CLOUDINARY_URLS
  document.querySelectorAll(".card-media[data-cloud-images]").forEach((media) => {
    const key = media.dataset.cloudImages;
    const urls = CLOUDINARY_URLS[key] || [];
    if (!urls.length) return;

    urls.forEach((url, i) => {
      const img = document.createElement("img");
      img.src = url;
      img.alt = "";
      if (i === 0) img.classList.add("active");
      media.appendChild(img);
    });

    if (urls.length > 1) {
      let current = 0;
      setInterval(() => {
        const imgs = media.querySelectorAll("img");
        imgs[current].classList.remove("active");
        current = (current + 1) % imgs.length;
        imgs[current].classList.add("active");
      }, 5000);
    }
  });

  // Arrow navigation
  const track = document.getElementById("sliderTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (!track || !prevBtn || !nextBtn) return;

  function cardScrollStep() {
    const card = track.querySelector(".service-card");
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    return card ? card.offsetWidth + gap : 280;
  }

  function updateArrows() {
    const maxScroll = track.scrollWidth - track.clientWidth - 2;
    prevBtn.disabled = track.scrollLeft <= 0;
    nextBtn.disabled = track.scrollLeft >= maxScroll;
  }

  prevBtn.addEventListener("click", () => { track.scrollLeft -= cardScrollStep(); });
  nextBtn.addEventListener("click", () => { track.scrollLeft += cardScrollStep(); });
  track.addEventListener("scroll", updateArrows);
  window.addEventListener("resize", updateArrows);
  updateArrows();
});

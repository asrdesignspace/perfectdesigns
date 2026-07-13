/**
 * Reads CLOUDINARY_URLS (see cloudinary-config.js) and injects the
 * right URL into every element marked with a data-cloud-img or
 * data-cloud-bg attribute. Keeps index.html free of hardcoded URLs.
 */
document.addEventListener("DOMContentLoaded", () => {
  // <img> tags: <img data-cloud-img="navbarLogo">
  document.querySelectorAll("[data-cloud-img]").forEach((el) => {
    const key = el.dataset.cloudImg;
    if (CLOUDINARY_URLS[key]) {
      el.src = CLOUDINARY_URLS[key];
    }
  });

  // CSS background-image tags: <div data-cloud-bg="storyBackground">
  // The base gradient wash is set in CSS via the --story-bg-url variable.
  document.querySelectorAll("[data-cloud-bg]").forEach((el) => {
    const key = el.dataset.cloudBg;
    if (CLOUDINARY_URLS[key]) {
      el.style.setProperty("--cloud-bg-url", `url("${CLOUDINARY_URLS[key]}")`);
    }
  });

  // Favicons
  const favicon32 = document.getElementById("favicon-32");
  const favicon16 = document.getElementById("favicon-16");
  const faviconTouch = document.getElementById("favicon-touch");
  if (CLOUDINARY_URLS.faviconSource) {
    const src = CLOUDINARY_URLS.faviconSource;
    const base = src.replace("/upload/", "/upload/f_auto,q_auto,");
    if (favicon32) favicon32.href = base.replace(",", ",w_32,h_32,c_fit,");
    if (favicon16) favicon16.href = base.replace(",", ",w_16,h_16,c_fit,");
    if (faviconTouch) faviconTouch.href = base.replace(",", ",w_180,h_180,c_fit,b_auto,");
  }
});

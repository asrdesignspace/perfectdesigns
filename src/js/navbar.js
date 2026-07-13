document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navRight = document.getElementById("navRight");
  const overlay = document.getElementById("overlay");
  if (!hamburger || !navRight || !overlay) return;

  function toggleMenu() {
    const isOpen = navRight.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    overlay.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  }

  hamburger.addEventListener("click", toggleMenu);
  overlay.addEventListener("click", toggleMenu);

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navRight.classList.contains("open")) toggleMenu();
    });
  });
});

/**
 * Blocks the two easiest ways to lift an image off the page:
 *  - right-click → "Save image as..." / "Copy image"
 *  - drag-and-drop onto the desktop or another tab/app
 *
 * Scoped to <img> elements only, so buttons/links/sliders elsewhere
 * on the page are unaffected.
 *
 * Caveat: this is a deterrent, not real protection — screenshots,
 * browser dev tools, or viewing page source can still get the image.
 */
document.addEventListener("contextmenu", (e) => {
  if (e.target.tagName === "IMG") e.preventDefault();
});

document.addEventListener("dragstart", (e) => {
  if (e.target.tagName === "IMG") e.preventDefault();
});

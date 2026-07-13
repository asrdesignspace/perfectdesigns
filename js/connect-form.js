/**
 * The <form> in index.html is a plain, static HTML form with
 * data-netlify="true" and a matching hidden "form-name" field —
 * that's all Netlify needs to detect and process it at build time,
 * even with JavaScript disabled.
 *
 * This script just upgrades the experience: submits via fetch so the
 * page doesn't reload, and shows an inline success/error message.
 */
function encodeFormData(form) {
  return new URLSearchParams(new FormData(form)).toString();
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("connectForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("connectSubmitBtn");
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Honeypot check — if this hidden field has a value, silently drop it.
    const honeypot = form.querySelector('input[name="bot-field"]');
    if (honeypot && honeypot.value) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.textContent = "";
    statusEl.className = "form-status";

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encodeFormData(form),
    })
      .then((response) => {
        if (!response.ok) {
          // Most common cause: Netlify didn't detect this form at deploy
          // time (see README "Netlify Forms troubleshooting" section).
          throw new Error(`Form submission failed with status ${response.status}`);
        }
        statusEl.textContent = "Thanks — your message has been sent. We'll be in touch soon.";
        statusEl.classList.add("success");
        form.reset();
      })
      .catch((err) => {
        console.error("Netlify form submission error:", err);
        statusEl.textContent = "Something went wrong. Please try again or email us directly.";
        statusEl.classList.add("error");
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
      });
  });
});

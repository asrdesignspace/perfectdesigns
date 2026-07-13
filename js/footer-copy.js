// /**
//  * Footer email/phone links: clicking copies the value to the clipboard
//  * instead of (or as well as) launching a mail/dial app, and shows a
//  * small "Copied" tooltip above the link for a couple of seconds.
//  */

const copyLinks = document.querySelectorAll(".copy-link");

copyLinks.forEach(link => {
  link.addEventListener("click", async (e) => {
    e.preventDefault();

    const text = link.dataset.copy;

    try {
      await navigator.clipboard.writeText(text);

      const originalText = link.textContent;

      if (text.includes("@")) {
        link.textContent = "Email Copied!";
      } else {
        link.textContent = "Copied!";
      }

      setTimeout(() => {
        link.textContent = originalText;
      }, 2000);

    } catch (err) {
      alert("Copy failed.");
    }
  });
});

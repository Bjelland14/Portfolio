const copyButton = document.querySelector(".copy-link");
const copyStatus = document.querySelector(".copy-status");

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyStatus.textContent = "Link copied";
    } catch {
      copyStatus.textContent = "Could not copy the link. Copy it from the address bar.";
    }

    setTimeout(() => {
      copyStatus.textContent = "";
    }, 3000);
  });
}

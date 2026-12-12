// Copy buttons: "Copy link" copies this article page,
// buttons with data-copy-url copy that address instead (the live site)
const copyButtons = document.querySelectorAll(".copy-link");
const copyStatus = document.querySelector(".copy-status");

// Fallback for browsers that block the Clipboard API
function copyWithTextarea(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
}

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const url = button.dataset.copyUrl || window.location.href;
    const what = button.dataset.copyUrl ? "Live site link" : "Link to this page";
    let copied = false;

    try {
      await navigator.clipboard.writeText(url);
      copied = true;
    } catch {
      copied = copyWithTextarea(url);
    }

    if (!copyStatus) return;

    copyStatus.textContent = copied
      ? `${what} copied`
      : "Could not copy the link. Copy it from the address bar.";

    setTimeout(() => {
      copyStatus.textContent = "";
    }, 3000);
  });
});
const copyButton = document.querySelector(".copy-link");
const copyStatus = document.querySelector(".copy-status");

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

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const url = window.location.href;
    let copied = false;

    try {
      await navigator.clipboard.writeText(url);
      copied = true;
    } catch {
      copied = copyWithTextarea(url);
    }

    copyStatus.textContent = copied
      ? "Link to this page copied"
      : "Could not copy the link. Copy it from the address bar.";

    setTimeout(() => {
      copyStatus.textContent = "";
    }, 3000);
  });
}
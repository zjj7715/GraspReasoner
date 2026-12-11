"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#section-nav");
menuButton.addEventListener("click", () => {
  const opened = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!opened));
  navigation.classList.toggle("is-open", !opened);
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}));

const dialog = document.querySelector("#figure-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogCaption = document.querySelector("#figure-dialog-caption");
document.querySelectorAll("[data-zoom]").forEach(button => button.addEventListener("click", () => {
  dialogImage.src = button.dataset.zoom;
  dialogImage.alt = button.querySelector("img").alt;
  dialogCaption.textContent = button.dataset.caption;
  dialog.showModal();
}));
document.querySelector("#close-figure").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

document.querySelector("#copy-citation").addEventListener("click", async () => {
  const text = document.querySelector("#bibtex").textContent;
  const status = document.querySelector("#copy-status");
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector("#bibtex"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (!document.execCommand("copy")) throw new Error("Copy unavailable");
      selection.removeAllRanges();
    }
    status.textContent = "BibTeX copied to clipboard.";
  } catch {
    status.textContent = "Please select the BibTeX text above and copy it.";
  }
});

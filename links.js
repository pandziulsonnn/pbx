const sectionLink = document.querySelector(".section-dock a");
const sectionLabel = sectionLink.firstChild;
const sectionArrow = sectionLink.querySelector("span");
const gameplay = document.querySelector("#rozgrywka");
const faq = document.querySelector("#faq");
const header = document.querySelector(".top");

function updateSectionLink() {
  const sectionLine = header.getBoundingClientRect().bottom + 45;
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  if (faq.getBoundingClientRect().top <= sectionLine || atBottom) {
    sectionLink.hash = "#start";
    sectionLabel.textContent = "Wróć na górę ";
    sectionArrow.textContent = "↑";
  } else if (gameplay.getBoundingClientRect().top <= sectionLine) {
    sectionLink.hash = "#faq";
    sectionLabel.textContent = "FAQ ";
    sectionArrow.textContent = "↓";
  } else {
    sectionLink.hash = "#rozgrywka";
    sectionLabel.textContent = "Rozgrywka ";
    sectionArrow.textContent = "↓";
  }
}

window.addEventListener("scroll", updateSectionLink, { passive: true });
window.addEventListener("resize", updateSectionLink);
updateSectionLink();

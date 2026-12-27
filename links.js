const sectionLink = document.querySelector(".section-dock a");
const sectionLabel = sectionLink.firstChild;
const sectionArrow = sectionLink.querySelector("span");
const gameplay = document.querySelector("#rozgrywka");
const factions = document.querySelector("#frakcje");
const faq = document.querySelector("#faq");
const header = document.querySelector(".top");

function updateSectionLink() {
  const sectionLine = header.getBoundingClientRect().bottom + 45;
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  if (faq.getBoundingClientRect().top <= sectionLine || atBottom) {
    sectionLink.hash = "#start";
    sectionLabel.textContent = "Wróć na górę ";
    sectionArrow.textContent = "↑";
  } else if (factions.getBoundingClientRect().top <= sectionLine) {
    sectionLink.hash = "#faq";
    sectionLabel.textContent = "FAQ ";
    sectionArrow.textContent = "↓";
  } else if (gameplay.getBoundingClientRect().top <= sectionLine) {
    sectionLink.hash = "#frakcje";
    sectionLabel.textContent = "Frakcje ";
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

for (const details of factions.querySelectorAll("[data-faction-role]")) {
  const members = window.paletoFactionStaff?.[details.dataset.factionRole];
  if (!Array.isArray(members)) continue;

  const status = details.querySelector("p");
  if (members.length === 0) {
    status.textContent = "Ta frakcja aktualnie nie ma zarządu.";
    continue;
  }

  const list = document.createElement("ul");
  list.className = "faction-staff";
  for (const member of members) {
    const item = document.createElement("li");
    const avatar = document.createElement("img");
    avatar.src = member.avatar;
    avatar.alt = "";
    avatar.width = 40;
    avatar.height = 40;
    avatar.loading = "lazy";
    const name = document.createElement("strong");
    name.textContent = member.name;
    item.append(avatar, name);
    list.append(item);
  }
  status.replaceWith(list);
}

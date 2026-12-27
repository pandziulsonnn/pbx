const staffRoles = [
  ["1436890322343825458", "Owner", "#fa55c9", "#160b17"],
  ["1586737075946913913", "Co-Owner", "#fa55c9", "#160b17"],
  ["1436893670379880632", "Management", "#737373", "#f4f4f4"],
  ["1436893732002861207", "Administrator", "#a13c3e", "#ff5151"],
  ["1436893811589517391", "Moderator", "#339777", "#72ffa0"],
  ["1436894135901487246", "Support", "#ca823f", "#ffe29a"],
];

const staffList = document.querySelector("#staff-list");
if (Array.isArray(window.paletoStaff)) {
  const cards = document.createElement("ul");
  cards.className = "staff-cards";
  cards.tabIndex = 0;
  cards.setAttribute("aria-label", "Lista administracji, przewijana poziomo");
  for (const [roleId, label, start, end] of staffRoles) {
    const members = window.paletoStaff.filter(member => member.roleId === roleId);
    for (const member of members) {
      const card = document.createElement("li");
      card.className = "staff-card";
      card.style.setProperty("--staff-start", start);
      card.style.setProperty("--staff-end", end);
      const role = document.createElement("span");
      role.className = "staff-role";
      role.textContent = label;
      const avatar = document.createElement("img");
      avatar.src = member.avatar;
      avatar.alt = "";
      avatar.width = 112;
      avatar.height = 112;
      avatar.loading = "lazy";
      const name = document.createElement("strong");
      name.textContent = member.name;
      card.append(role, avatar, name);
      cards.append(card);
    }
  }
  if (cards.childElementCount) {
    const carousel = document.createElement("div");
    carousel.className = "staff-carousel";
    cards.id = "staff-cards";

    const arrows = [
      [-1, "←", "Przewiń o trzy osoby w lewo"],
      [1, "→", "Przewiń o trzy osoby w prawo"],
    ].map(([direction, symbol, label]) => {
      const arrow = document.createElement("button");
      arrow.type = "button";
      arrow.className = "staff-arrow";
      arrow.textContent = symbol;
      arrow.setAttribute("aria-label", label);
      arrow.setAttribute("aria-controls", cards.id);
      arrow.addEventListener("click", () => {
        const [first, second] = cards.children;
        if (second) {
          const cardStep = second.offsetLeft - first.offsetLeft;
          cards.scrollBy({ left: direction * 3 * cardStep });
        }
      });
      return arrow;
    });

    const updateArrows = () => {
      const remaining = cards.scrollWidth - cards.clientWidth;
      carousel.classList.toggle("can-scroll", remaining > 1);
      arrows[0].disabled = cards.scrollLeft <= 1;
      arrows[1].disabled = cards.scrollLeft >= remaining - 1;
    };

    carousel.append(arrows[0], cards, arrows[1]);
    staffList.replaceChildren(carousel);
    cards.addEventListener("scroll", updateArrows, { passive: true });
    new ResizeObserver(updateArrows).observe(cards);
    updateArrows();
  } else {
    staffList.querySelector("p").textContent = "Na razie nie ma osób z rolami administracji.";
  }
}

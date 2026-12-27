const staffRoles = [
  ["1436890322343825458", "Owner"],
  ["1586737075946913913", "Co-Owner"],
  ["1436893670379880632", "Management"],
  ["1436893732002861207", "Administrator"],
  ["1436893811589517391", "Moderator"],
  ["1436894135901487246", "Support"],
];

const staffList = document.querySelector("#staff-list");
if (Array.isArray(window.paletoStaff)) {
  const groups = document.createDocumentFragment();
  for (const [roleId, label] of staffRoles) {
    const members = window.paletoStaff.filter(member => member.roleId === roleId);
    if (!members.length) continue;

    const section = document.createElement("section");
    const heading = document.createElement("h2");
    heading.textContent = label;
    const cards = document.createElement("ul");
    cards.className = "grid staff-cards";
    for (const member of members) {
      const card = document.createElement("li");
      card.className = "card staff-card";
      const avatar = document.createElement("img");
      avatar.src = member.avatar;
      avatar.alt = "";
      avatar.width = 56;
      avatar.height = 56;
      avatar.loading = "lazy";
      const name = document.createElement("strong");
      name.textContent = member.name;
      card.append(avatar, name);
      cards.append(card);
    }
    section.append(heading, cards);
    groups.append(section);
  }
  if (groups.childElementCount) {
    staffList.replaceChildren(groups);
  } else {
    staffList.querySelector("p").textContent = "Na razie nie ma osób z rolami administracji.";
  }
}

const rulesSearch = document.querySelector(".rules-search");
const rulesQuery = document.querySelector("#rules-query");
const rulesResults = document.querySelector("#rules-results");
const ruleChapters = document.querySelectorAll(".rules-chapter");

function normalizeRuleText(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ł", "l");
}

rulesSearch.hidden = false;
rulesQuery.addEventListener("input", () => {
  const words = normalizeRuleText(rulesQuery.value.trim()).split(/\s+/).filter(Boolean);
  let matches = 0;

  for (const chapter of ruleChapters) {
    const heading = chapter.querySelector("h2").textContent;
    let hasMatches = false;
    for (const point of chapter.querySelectorAll(".rules-points li")) {
      const text = normalizeRuleText(`${heading} ${point.textContent}`);
      const visible = words.every(word => text.includes(word));
      point.hidden = !visible;
      if (visible) {
        hasMatches = true;
        matches++;
      }
    }

    chapter.hidden = !hasMatches;
    document.querySelector(`.rules-toc a[href="#${chapter.id}"]`).parentElement.hidden = !hasMatches;
  }

  rulesResults.textContent = !words.length ? "" : matches ? `Liczba pasujących punktów: ${matches}` : "Nie znaleziono pasujących punktów.";
});

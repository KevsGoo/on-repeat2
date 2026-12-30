/* Direction A — cover selector on the front page. */
(function () {
  const buttons = Array.from(document.querySelectorAll("[data-lead]"));
  const image = document.getElementById("lead-image");
  const counter = document.getElementById("lead-counter");
  if (!buttons.length || !image) return;

  const sources = buttons.map((button) => button.querySelector("img")?.getAttribute("src"));
  const total = sources.filter(Boolean).length;

  const select = (index) => {
    if (!sources[index]) return;
    image.src = sources[index];
    image.alt = `On Repeat en vivo — fotografía de concierto ${index + 1}`;
    if (counter) counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  };

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => select(index));
  });
})();

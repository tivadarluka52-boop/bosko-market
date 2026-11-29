(() => {
  const licenses = document.querySelectorAll(".license");
  const thumbs = document.querySelectorAll(".thumb");
  const hero = document.getElementById("hero-image");
  const tile = document.querySelector(".product-tile");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  licenses.forEach((license) => {
    const input = license.querySelector('input[type="radio"]');
    const sync = () => {
      licenses.forEach((item) => item.classList.toggle("is-selected", item === license && input.checked));
    };
    license.addEventListener("click", sync);
    input.addEventListener("change", sync);
  });

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const src = thumb.getAttribute("data-src");
      if (!src || !hero) return;
      hero.style.opacity = "0.35";
      window.setTimeout(() => {
        hero.src = src;
        hero.style.opacity = "1";
      }, 120);
      thumbs.forEach((item) => {
        const active = item === thumb;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });
    });
  });

  if (tile && !reduceMotion) {
    tile.addEventListener("pointermove", (event) => {
      const rect = tile.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tile.style.setProperty("--tilt-x", `${y * -4}deg`);
      tile.style.setProperty("--tilt-y", `${x * 5}deg`);
    });
    tile.addEventListener("pointerleave", () => {
      tile.style.setProperty("--tilt-x", "0deg");
      tile.style.setProperty("--tilt-y", "0deg");
    });
  }
})();

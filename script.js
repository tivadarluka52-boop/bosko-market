(() => {
  const licenses = document.querySelectorAll(".license");
  const thumbs = document.querySelectorAll(".thumb");
  const hero = document.getElementById("hero-image");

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
})();

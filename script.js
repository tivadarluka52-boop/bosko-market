(() => {
  const licenses = document.querySelectorAll(".license");

  licenses.forEach((license) => {
    const input = license.querySelector('input[type="radio"]');
    const sync = () => {
      licenses.forEach((item) => item.classList.toggle("is-selected", item === license && input.checked));
    };
    license.addEventListener("click", sync);
    input.addEventListener("change", sync);
  });
})();

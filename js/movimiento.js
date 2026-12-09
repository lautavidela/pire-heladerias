(() => {
  if (!("IntersectionObserver" in window)) return;
  const entradas = new IntersectionObserver(registros => {
    for (const { target, isIntersecting } of registros) {
      if (!isIntersecting) continue;
      target.classList.add("en-escena");
      entradas.unobserve(target);
    }
  }, { threshold: .1 });
  document.querySelectorAll("[data-entrada]").forEach(elemento => entradas.observe(elemento));
})();

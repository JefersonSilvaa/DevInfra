const revealTargets = document.querySelectorAll(
  ".identity, .terminal-wrap, .page-header, .section, .area, .flow, .extra, .project, .contact"
);

if (!revealTargets.length) {
  // Nenhum bloco de conteúdo foi encontrado nesta página.
} else if (!("IntersectionObserver" in window)) {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
} else {
  document.documentElement.classList.add("reveal-ready");

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-index", String(index % 3));
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.12
    }
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
}

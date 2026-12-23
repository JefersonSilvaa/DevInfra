const sections = document.querySelectorAll("[data-section]");
const links = document.querySelectorAll(".nav-link");

// Destaca no menu a seção que cruza a faixa central da tela.
function activate(id) {
  links.forEach((link) => {
    const isActive = link.hash === `#${id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

const spy = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.isIntersecting && activate(entry.target.id)),
  { rootMargin: "-45% 0px -55% 0px" }
);
sections.forEach((section) => spy.observe(section));

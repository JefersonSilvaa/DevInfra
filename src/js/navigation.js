const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (toggle && navigation) {
  const setOpen = (isOpen) => {
    navigation.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  };

  const isOpen = () => navigation.classList.contains("is-open");

  toggle.addEventListener("click", () => setOpen(!isOpen()));

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (isOpen() && !navigation.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
}

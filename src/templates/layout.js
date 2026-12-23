import { navigation } from "../data/navigation.js";
import { contacts } from "../data/profile.js";
import { each, externalLink } from "./html.js";

export function header({ home, page }) {
  const links = each(navigation, (item, index) => {
    const active = page === "" && index === 0;
    const number = String(index + 1).padStart(2, "0");
    return `<a class="nav-link${active ? " is-active" : ""}" href="${home}#${item.id}"${active ? ' aria-current="true"' : ""}>${number}.${item.label}</a>`;
  });

  return `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header class="topbar">
      <a class="prompt" href="${home}#home">
        <span class="prompt-user">root@</span><span>devinfra</span><span class="prompt-path">:~$</span><span class="cursor" aria-hidden="true"></span><span class="visually-hidden"> página inicial</span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="navegacao">
        <span></span><span></span>
      </button>
      <nav class="navigation" id="navegacao" aria-label="Navegação principal">${links}</nav>
    </header>`;
}

export function footer() {
  const github = contacts.find((contact) => contact.label === "GitHub" && contact.url);

  return `
    <footer class="bottom-bar">
      <span><b>/</b> portfolio v1.0</span>
      ${github ? externalLink(github.url, "GitHub") : ""}
      <span class="build-mark" aria-hidden="true"></span>
    </footer>`;
}

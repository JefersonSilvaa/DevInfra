import { areas, extras, flows } from "./about.js";
import { contactList } from "./contact.js";
import { head } from "./head.js";
import { backHome, introduction, name, terminal } from "./home.js";
import { footer, header } from "./layout.js";
import { projectList } from "./projects.js";

const components = {
  head,
  header,
  footer,
  name,
  introduction,
  terminal,
  "back-home": backHome,
  areas,
  flows,
  extras,
  projects: () => projectList(),
  contacts: contactList
};

export function renderPage(html, { base, path }) {
  const page = path.replace(/^\//, "").replace(/index\.html$/, "");
  // Na página principal os links só rolam a tela; na 404 eles voltam ao site.
  const context = { page, home: page === "" ? "" : base };

  return html.replace(/<!-- @([\w-]+) -->/g, (marker, name) => {
    if (!components[name]) throw new Error(`Componente desconhecido: ${marker} em ${path}`);
    return components[name](context);
  });
}

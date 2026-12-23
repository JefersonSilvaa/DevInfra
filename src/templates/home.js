import { contacts, profile, terminalLines } from "../data/profile.js";
import { mainAreas } from "../data/skills.js";
import { each, escapeHtml, externalLink, icon } from "./html.js";

export const name = () =>
  profile.name ? `<p class="intro-name">${escapeHtml(profile.name)}</p>` : "";

export function introduction({ home }) {
  return `
    ${profile.role ? `<p class="intro-role">${escapeHtml(profile.role)}</p>` : ""}
    <p class="intro-text">${escapeHtml(profile.tagline)}</p>
    <ol class="triad" aria-label="Três áreas conectadas">
      ${each(mainAreas, (area) => `
        <li class="triad-item triad-item--${area.id}">
          <a href="${home}#area-${area.id}"><strong>${area.title}</strong><span>${area.verb}</span></a>
        </li>`)}
    </ol>
    <div class="actions">
      <a class="button button--primary" href="${home}#sobre">Conhecer as áreas</a>
      <a class="button" href="${home}#projetos">Ver projetos</a>
    </div>`;
}

export const backHome = ({ home }) =>
  `<div class="actions"><a class="button button--primary" href="${home}">Voltar ao início</a></div>`;

export function terminal() {
  const lines = each(terminalLines, (line, index) => `
    <div class="terminal-line">
      <span class="line-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      <span class="line-value"><span class="line-prompt" aria-hidden="true">${escapeHtml(line.prompt)} </span>${line.label ? `<strong>${escapeHtml(line.label)}</strong> ` : ""}${escapeHtml(line.text)}</span>
    </div>`);

  const github = contacts.find((contact) => contact.label === "GitHub" && contact.url);

  return `
    <div class="terminal-window">
      <div class="terminal-titlebar">
        <div class="window-controls" aria-hidden="true"><span></span><span></span><span></span></div>
        <span class="terminal-caption">root@devinfra: ~/perfil</span>
        <span class="terminal-mark" aria-hidden="true"></span>
      </div>
      <div class="terminal-body">
        <div class="terminal-lines">${lines}</div>
        <div class="terminal-status"><span aria-hidden="true">$</span> pronto para novos desafios<span class="terminal-cursor" aria-hidden="true"></span></div>
      </div>
      <div class="terminal-footer">
        ${each(["code", "workflow", "server", "linux", "music"], (name) => `<span class="footer-icon" aria-hidden="true">${icon(name)}</span>`)}
        ${github ? externalLink(github.url, `${icon("github")}<span class="visually-hidden">GitHub</span>`, "footer-icon") : ""}
      </div>
    </div>`;
}

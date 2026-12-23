import { existsSync } from "node:fs";
import { projects, projectStatus } from "../data/projects.js";
import { chips, each, escapeHtml, externalLink } from "./html.js";

const required = ["slug", "name", "status", "description", "goal", "technologies"];
const imagePath = (project) => `/assets/images/projects/${project.slug}/${project.image.file}`;

// Interrompe o build com uma mensagem clara se um cadastro estiver incompleto.
function validate(project) {
  const id = project.name || project.slug || "sem nome";
  const missing = required.filter((field) => !project[field]?.length);

  if (missing.length) throw new Error(`Projeto "${id}": preencha ${missing.join(", ")} em src/data/projects.js`);
  if (!Object.values(projectStatus).includes(project.status)) throw new Error(`Projeto "${id}": use um valor de projectStatus em status`);
  if (project.image && !existsSync(`public${imagePath(project)}`)) throw new Error(`Projeto "${id}": imagem não encontrada em public${imagePath(project)}`);
}

function projectItem(project) {
  validate(project);
  const { repository, demo } = project.links ?? {};

  return `
    <article class="project${project.image ? " project--with-image" : ""}">
      <div class="project-content">
        <h3 class="project-title">${escapeHtml(project.name)} <span class="tag${project.status === projectStatus.pending ? "" : " tag--active"}">${escapeHtml(project.status)}</span></h3>
        <p>${escapeHtml(project.description)}</p>
        <h4 class="label">Objetivo</h4>
        <p>${escapeHtml(project.goal)}</p>
        <h4 class="label">Tecnologias</h4>
        ${chips(project.technologies)}
        ${repository || demo ? `
          <div class="actions">
            ${repository ? externalLink(repository, "Ver código", "button") : ""}
            ${demo ? externalLink(demo, "Abrir site", "button") : ""}
          </div>` : ""}
      </div>
      ${project.image ? `<img class="project-image" src="${escapeHtml(imagePath(project))}" alt="${escapeHtml(project.image.alt)}" loading="lazy" />` : ""}
    </article>`;
}

export const projectList = (items = projects) => each(items, projectItem);

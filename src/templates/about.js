import { experienceStates, extraAreas, integrationFlows, mainAreas, skills } from "../data/skills.js";
import { chips, each, escapeHtml, icon } from "./html.js";

const { confirmed, used } = experienceStates;

const namesOf = (area, kind, state) =>
  skills.filter((skill) => skill.area === area && skill.kind === kind && skill.state === state).map((skill) => skill.name);

const areaById = Object.fromEntries(mainAreas.map((area) => [area.id, area]));

export const areas = () => `
  <div class="areas">
    ${each(mainAreas, (area) => `
      <section class="box area area--${area.id}" aria-labelledby="area-${area.id}">
        <header class="area-header">
          <h3 class="area-title" id="area-${area.id}">${icon(area.icon)}${area.title}</h3>
          <p class="area-subtitle">${escapeHtml(area.subtitle)}</p>
          <p class="area-description">${escapeHtml(area.description)}</p>
        </header>
        <div class="area-block area-block--practices">
          <h4 class="label">O que faço</h4>
          <ul class="practices">${each(namesOf(area.id, "practice", confirmed), (name) => `<li>${escapeHtml(name)}</li>`)}</ul>
        </div>
        <div class="area-block">
          <h4 class="label">Ferramentas</h4>
          ${chips(namesOf(area.id, "tool", confirmed))}
        </div>
        <div class="area-block">
          <h4 class="label">Já utilizei</h4>
          ${chips(namesOf(area.id, "tool", used), "used")}
        </div>
      </section>`)}
  </div>`;

export const flows = () => each(integrationFlows, (flow) => `
  <article class="box flow">
    <h4 class="flow-title">${escapeHtml(flow.title)} <span class="tag${flow.real ? " tag--active" : ""}">${flow.real ? "Em uso neste site" : "Exemplo ilustrativo"}</span></h4>
    <ol class="flow-steps">
      ${each(flow.steps, (step) => `
        <li class="flow-step flow-step--${step.area}">
          <span class="label">${icon(areaById[step.area].icon)}${areaById[step.area].title}</span>
          <span>${escapeHtml(step.text)}</span>
        </li>`)}
    </ol>
  </article>`);

export const extras = () => each(extraAreas, (area) => {
  const practices = namesOf(area.id, "practice", confirmed);
  const usedTools = namesOf(area.id, "tool", used);

  return `
    <section class="extra">
      <h4 class="extra-title">${escapeHtml(area.title)}</h4>
      ${practices.length ? `<p class="extra-text">${practices.map(escapeHtml).join(" · ")}</p>` : ""}
      ${chips(namesOf(area.id, "tool", confirmed))}
      ${usedTools.length ? `<h5 class="label">Já utilizei</h5>${chips(usedTools, "used")}` : ""}
    </section>`;
});

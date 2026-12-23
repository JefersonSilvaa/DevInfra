const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => entities[char]);

export const each = (items, render) => items.map(render).join("");

export const icon = (name) => `<img class="icon" src="/assets/icons/${name}.svg" alt="" width="18" height="18" />`;

export const externalLink = (url, label, className = "text-link") =>
  `<a class="${className}" href="${escapeHtml(url)}"${url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`;

export const chips = (names, variant = "") =>
  `<ul class="chips${variant && ` chips--${variant}`}">${each(names, (name) => `<li>${escapeHtml(name)}</li>`)}</ul>`;

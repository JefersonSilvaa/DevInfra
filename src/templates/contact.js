import { contacts } from "../data/profile.js";
import { each, escapeHtml, externalLink } from "./html.js";

export const contactList = () => `
  <ul class="contacts">
    ${each(contacts.filter((contact) => contact.url), (contact) => `
      <li>${externalLink(contact.url, `<span class="contact-label">${escapeHtml(contact.label)}</span><span class="contact-value">${escapeHtml(contact.value)}</span><span class="contact-arrow" aria-hidden="true">→</span>`, "contact")}</li>`)}
  </ul>`;

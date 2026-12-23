import { pages, siteUrl } from "../data/site.js";
import { escapeHtml } from "./html.js";

export function head({ page }) {
  const data = pages[page];
  if (!data) throw new Error(`Página sem título e descrição em src/data/site.js: "${page}"`);

  const title = escapeHtml(data.title);
  const description = escapeHtml(data.description);

  return `<meta name="theme-color" content="#090a09" />
    <meta name="description" content="${description}" />
    <title>${title}</title>
    ${data.hidden ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${siteUrl}${page}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="DevInfra" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${siteUrl}${page}" />
    <meta property="og:image" content="${siteUrl}assets/images/og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`}
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />`;
}

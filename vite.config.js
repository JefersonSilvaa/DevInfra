import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { renderPage } from "./src/templates/index.js";

// Local: base "/". No GitHub Actions: usa automaticamente o nome do repositório.
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : "/";

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

// Troca os marcadores <!-- @nome --> das páginas pelos componentes de src/templates.
const templates = {
  name: "devinfra-templates",
  transformIndexHtml: {
    order: "pre",
    handler: (html, { path }) => renderPage(html, { base, path })
  }
};

export default defineConfig({
  base,
  appType: "mpa",
  plugins: [templates],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: page("index.html"),
        notFound: page("404.html")
      }
    }
  }
});

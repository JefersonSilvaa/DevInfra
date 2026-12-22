import { defineConfig } from "vite";

// No GitHub Actions, a base é /. No deploy de Pages, usa automaticamente o nome do repositório.
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : "/";

export default defineConfig({
  base,
  build: { outDir: "dist", emptyOutDir: true }
});

# DevInfra Portfolio

Portfólio pessoal que reúne desenvolvimento, infraestrutura e automação em uma identidade profissional integrada.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Executar localmente

```bash
npm install
npm run dev
```

Abra o endereço local informado pelo Vite no terminal.

## Validar a versão de produção

```bash
npm run build
npm run preview
```

## Estrutura

- `public/assets/`: ícones, imagens e recursos estáticos.
- `src/css/`: variáveis, layout, componentes e responsividade.
- `src/js/`: terminal, navegação e interações.
- `src/data/`: conteúdo do perfil separado da apresentação.
- `.github/workflows/`: publicação automática no GitHub Pages.

## Publicação

O workflow em `.github/workflows/deploy.yml` compila e publica o site quando há push na branch `main`. No repositório, configure **Settings → Pages → Source → GitHub Actions**.

Antes de publicar, revise o conteúdo do terminal e substitua os links genéricos pelos seus endereços reais.

## Estrutura técnica

- `src/css/variables.css`: paleta, tipografia e dimensões compartilhadas.
- `src/css/layout.css`: estrutura principal da página.
- `src/css/components.css`: terminal, navegação e componentes visuais.
- `src/css/responsive.css`: adaptações para tablets e celulares.
- `src/js/terminal.js`: renderização dos dados do terminal.
- `src/js/navigation.js`: comportamento do menu móvel.
- `src/js/interactions.js`: estados ativos da navegação.
- `src/data/profile.js`: dados confirmados apresentados no perfil.
- `src/data/skills.js`: competências separadas por área e estado.
- `src/data/projects.js`: estrutura preparada para projetos futuros.

## GitHub Pages

A configuração `base` em `vite.config.js` usa `/` no ambiente local e o nome do repositório nos builds de GitHub Actions. Isso permite publicar em um repositório de projeto sem configurar o nome manualmente.

No repositório, habilite **Settings → Pages → Source → GitHub Actions** e mantenha a branch principal configurada como `main`.

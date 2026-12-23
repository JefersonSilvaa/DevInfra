# DevInfra Portfolio

Portfólio pessoal que reúne desenvolvimento, automação e infraestrutura em uma identidade profissional integrada.

Site: https://jefersonsilvaa.github.io/DevInfra/

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Executar localmente

```bash
npm install
npm run dev
```

## Validar a versão de produção

```bash
npm run build
npm run preview
```

## Estrutura

- `index.html`: página única com as seções Home, Sobre, Projetos e Contato.
- `404.html`: exibida em endereços inexistentes.
- `src/data/`: conteúdo do site, separado da apresentação.
- `src/templates/`: componentes que geram HTML durante o build. No HTML, `<!-- @nome -->` marca onde cada um entra.
- `src/css/`: variáveis, base, layout, componentes, páginas e responsividade, carregados nessa ordem.
- `src/js/`: comportamento no navegador (menu móvel, destaque da seção visível e aparição suave).
- `public/assets/`: ícones, imagens e fonte.

## Atualizar o conteúdo

- **Nome, função, contatos e terminal:** `src/data/profile.js`. Campos vazios não aparecem no site.
- **Competências e exemplos de integração:** `src/data/skills.js`. Só os estados `confirmed` e `used` são exibidos.
- **Projetos:** copie o modelo comentado em `src/data/projects.js`. O projeto aparece sozinho na página. Imagens ficam em `public/assets/images/projects/<slug>/`, uma pasta por projeto. O build avisa se faltar um campo ou uma imagem.
- **Título, descrição e endereço público:** `src/data/site.js`.
- **Seção nova:** crie em `index.html` com um `id` e `data-section`, e registre em `src/data/navigation.js`.

## Publicação

O workflow em `.github/workflows/deploy.yml` compila e publica o site a cada push na branch `main`. No repositório, **Settings → Pages → Source** deve estar em **GitHub Actions**.

A `base` em `vite.config.js` é `/` no ambiente local e o nome do repositório no GitHub Actions.

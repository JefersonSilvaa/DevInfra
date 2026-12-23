export const projectStatus = Object.freeze({
  pending: "Pendente",
  inProgress: "Em andamento",
  completed: "Concluído",
  published: "Publicado"
});

/*
  COMO ADICIONAR UM PROJETO
  1. Copie o modelo abaixo para a lista "projects". A ordem da lista é a ordem na página.
  2. Se houver imagem, crie a pasta public/assets/images/projects/<slug>/ e coloque o arquivo nela.
     Proporção ideal: 16:10 (por exemplo, 1200 x 750).

  Obrigatórios: slug, name, status, description, goal e technologies.
  Opcionais: image e links. O que não for informado não aparece na página.

  {
    slug: "nome-do-projeto",
    name: "Nome do projeto",
    status: projectStatus.inProgress,
    description: "O que é, em uma frase.",
    goal: "Que problema resolve.",
    technologies: ["JavaScript", "n8n"],
    image: { file: "capa.png", alt: "Descrição do que a imagem mostra" },
    links: { repository: "https://...", demo: "https://..." }
  }
*/
export const projects = Object.freeze([
  {
    slug: "devinfra",
    name: "DevInfra",
    status: projectStatus.inProgress,
    description: "Portfólio profissional que reúne desenvolvimento, automação e infraestrutura.",
    goal: "Mostrar como as três áreas funcionam juntas, com publicação automática a cada atualização.",
    technologies: ["HTML", "CSS", "JavaScript", "Vite", "GitHub Actions", "GitHub Pages"],
    image: { file: "capa.png", alt: "Início do DevInfra, com o logo e um terminal listando competências" },
    links: {
      repository: "https://github.com/JefersonSilvaa/DevInfra",
      demo: "https://jefersonsilvaa.github.io/DevInfra/"
    }
  }
]);

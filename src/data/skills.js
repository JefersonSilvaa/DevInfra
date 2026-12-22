export const experienceStates = Object.freeze({
  confirmed: "sim",
  used: "ja-utilizei",
  learning: "em-aprendizado",
  no: "nao",
  pending: "pendente"
});

export const skillAreas = Object.freeze({
  development: "Development",
  infrastructure: "Infrastructure",
  automation: "Automation",
  complementary: "Competências complementares"
});

export const skills = Object.freeze([
  { name: "JavaScript", category: "Linguagens", area: skillAreas.development, state: experienceStates.pending, relation: "Desenvolvimento Web" },
  { name: "TypeScript", category: "Linguagens", area: skillAreas.development, state: experienceStates.pending, relation: "Desenvolvimento Web" },
  { name: "HTML", category: "Desenvolvimento Web", area: skillAreas.development, state: experienceStates.pending, relation: "CSS" },
  { name: "CSS", category: "Desenvolvimento Web", area: skillAreas.development, state: experienceStates.pending, relation: "HTML" },
  { name: "Git", category: "Versionamento", area: skillAreas.development, state: experienceStates.pending, relation: "GitHub" },
  { name: "GitHub", category: "Versionamento", area: skillAreas.development, state: experienceStates.pending, relation: "Git" },
  { name: "Linux", category: "Sistemas operacionais", area: skillAreas.infrastructure, state: experienceStates.pending, relation: "Servidores" },
  { name: "Windows Server", category: "Sistemas operacionais", area: skillAreas.infrastructure, state: experienceStates.pending, relation: "Servidores" },
  { name: "MikroTik", category: "Redes", area: skillAreas.infrastructure, state: experienceStates.pending, relation: "Servidores" },
  { name: "Zabbix", category: "Monitoramento", area: skillAreas.infrastructure, state: experienceStates.pending, relation: "Grafana" },
  { name: "Grafana", category: "Monitoramento", area: skillAreas.infrastructure, state: experienceStates.pending, relation: "Zabbix" },
  { name: "Docker", category: "Servidores", area: skillAreas.infrastructure, state: experienceStates.pending, relation: "Automação" },
  { name: "n8n", category: "Integrações", area: skillAreas.automation, state: experienceStates.pending, relation: "Webhooks" },
  { name: "Bash", category: "Scripts", area: skillAreas.automation, state: experienceStates.pending, relation: "Linux" },
  { name: "Webhooks", category: "Integrações", area: skillAreas.automation, state: experienceStates.pending, relation: "n8n" },
  { name: "ChatGPT", category: "Inteligência artificial", area: skillAreas.automation, state: experienceStates.pending, relation: "Automação" },
  { name: "Gemini", category: "Inteligência artificial", area: skillAreas.automation, state: experienceStates.pending, relation: "Automação" },
  { name: "Copilot", category: "Inteligência artificial", area: skillAreas.automation, state: experienceStates.pending, relation: "Desenvolvimento" }
]);

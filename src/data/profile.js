// Campos vazios não são exibidos. Preencha somente com dados confirmados.
export const profile = Object.freeze({
  name: "Jefferson Silva",
  role: "",
  tagline: "Desenvolvo aplicações, automatizo processos e cuido da infraestrutura onde tudo funciona."
});

// Canais sem url não são exibidos.
// E-mail: { label: "E-mail", value: "voce@exemplo.com", url: "mailto:voce@exemplo.com" }
export const contacts = Object.freeze([
  { label: "GitHub", value: "JefersonSilvaa", url: "https://github.com/JefersonSilvaa" },
  { label: "LinkedIn", value: "", url: "" },
  { label: "E-mail", value: "", url: "" }
]);

export const terminalLines = Object.freeze([
  { prompt: "$", text: "iniciando portfólio..." },
  { prompt: "$", text: "carregando perfil profissional..." },
  { prompt: "$", text: "verificando competências..." },
  { prompt: ">", label: "Desenvolvimento:", text: "JavaScript | TypeScript | HTML | CSS" },
  { prompt: ">", label: "Automação:", text: "n8n | Webhooks | Bash" },
  { prompt: ">", label: "Infraestrutura:", text: "Linux | MikroTik | VirtualBox" },
  { prompt: ">", label: "Ferramentas:", text: "Git | GitHub | VS Code" },
  { prompt: ">", label: "IA:", text: "ChatGPT | Gemini | Copilot" },
  { prompt: ">", label: "Já utilizei:", text: "Windows Server | Zabbix | Grafana | Docker" }
]);

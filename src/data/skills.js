// Inventário de competências: fonte de verdade da página Sobre.
// Só "confirmed" e "used" são exibidos; "pending" e "no" ficam fora do site.
export const experienceStates = Object.freeze({
  confirmed: "sim",
  used: "ja-utilizei",
  pending: "pendente",
  no: "nao"
});

const { confirmed, used, pending } = experienceStates;

const list = (area, kind, state, names) => names.map((name) => ({ name, area, kind, state }));

// kind: "practice" = o que faço; "tool" = ferramenta ou tecnologia.
export const skills = Object.freeze([
  ...list("dev", "practice", confirmed, [
    "Sites do zero",
    "Aplicações web",
    "Páginas responsivas",
    "Autenticação e login",
    "Manipulação do DOM",
    "Programação orientada a objetos"
  ]),
  ...list("dev", "tool", confirmed, [
    "JavaScript", "TypeScript", "HTML", "CSS", "Git", "GitHub", "VS Code", "Visual Studio"
  ]),
  ...list("dev", "tool", used, [
    "React", "Tailwind", "Bootstrap", "Node.js", "Docker", "APIs REST", "Figma"
  ]),

  ...list("automation", "practice", confirmed, [
    "Criação de workflows",
    "APIs no n8n",
    "Agentes de IA",
    "Scripts de automação",
    "Prompt engineering"
  ]),
  ...list("automation", "tool", confirmed, [
    "n8n", "Webhooks", "ChatGPT", "Gemini", "GitHub Copilot", "Thunderbit"
  ]),
  ...list("automation", "tool", used, ["Automação de navegador"]),
  ...list("automation", "tool", pending, ["Claude"]),

  ...list("infra", "practice", confirmed, [
    "Configuração de roteadores",
    "Monitoramento de redes",
    "Endereçamento IPv4 e IPv6",
    "Subnetting",
    "Usuários, grupos e permissões",
    "Análise de logs"
  ]),
  // Pendente: o inventário traz Windows Server como "já utilizei" e esta prática como "sim".
  ...list("infra", "practice", pending, ["Instalação e configuração de Windows Server"]),
  ...list("infra", "tool", confirmed, ["Linux", "MikroTik", "VirtualBox", "RDP"]),
  ...list("infra", "tool", used, [
    "Windows Server", "Active Directory", "DNS e DHCP", "SSH", "pfSense", "Zabbix", "Grafana"
  ]),

  ...list("support", "practice", confirmed, [
    "Montagem e manutenção de computadores",
    "Diagnóstico de hardware",
    "Instalação de RAM e SSD",
    "Instalação e formatação de Windows",
    "Gestão de chamados técnicos"
  ]),
  ...list("support", "tool", confirmed, [
    "GLPI", "PowerShell", "Bash", "CMD", "AnyDesk", "RustDesk", "TeamViewer", "cPanel", "WizTree"
  ]),

  ...list("productivity", "tool", confirmed, [
    "Microsoft 365", "Google Sheets", "Monday.com", "Canva", "Roblox Studio"
  ]),
  ...list("productivity", "tool", used, ["Excel avançado", "Edição de imagens e vídeos"])
]);

// As três colunas da página Sobre, na ordem de exibição.
export const mainAreas = Object.freeze([
  {
    id: "dev",
    title: "DEV",
    verb: "construo",
    subtitle: "Desenvolvimento",
    icon: "code",
    description: "Construo a aplicação: interface, lógica e acesso."
  },
  {
    id: "automation",
    title: "AUTOMAÇÃO",
    verb: "conecto",
    subtitle: "Integração de processos",
    icon: "workflow",
    description: "Conecto os dois lados: sistemas, APIs e tarefas que rodam sozinhas."
  },
  {
    id: "infra",
    title: "INFRA",
    verb: "sustento",
    subtitle: "Infraestrutura e redes",
    icon: "server",
    description: "Sustento o ambiente: servidores, rede e monitoramento."
  }
]);

export const extraAreas = Object.freeze([
  { id: "support", title: "Suporte e administração" },
  { id: "productivity", title: "Produtividade e criação" }
]);

// steps segue a ordem em que as coisas acontecem. Prefira textos de até cinco palavras.
// Marque real: true apenas para fluxos que existem de fato.
export const integrationFlows = Object.freeze([
  {
    title: "Publicar o site",
    real: true,
    steps: [
      { area: "dev", text: "Código enviado ao GitHub" },
      { area: "automation", text: "GitHub Actions compila" },
      { area: "infra", text: "Site no ar" }
    ]
  },
  {
    title: "Receber um formulário",
    steps: [
      { area: "dev", text: "Aplicação recebe os dados" },
      { area: "automation", text: "n8n processa e integra" },
      { area: "infra", text: "Servidor guarda o resultado" }
    ]
  },
  {
    title: "Resolver uma falha",
    steps: [
      { area: "infra", text: "Monitoramento detecta" },
      { area: "automation", text: "n8n avisa a equipe" },
      { area: "dev", text: "Código é corrigido" }
    ]
  }
]);

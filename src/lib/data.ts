import type {
  Profile,
  SkillCategory,
  Experience,
  Certification,
  Project,
  Stat,
} from "@/types";

// ─── PERSONAL INFO ────────────────────────────────────────────────────────────
// ✏️  Edit this object to update all personal info across the site
export const profile: Profile = {
  name: "Luis Felipe Teodoro Marques",
  title: "Analista de Redes, Infraestrutura e Cybersegurança",
  subtitle:
    "Projetando, protegendo e otimizando ambientes de TI com foco em performance, disponibilidade e segurança.",
  location: "Careaçu, MG – Brasil",
  email: "felipeacesso18@gmail.com",
  // ✏️  Replace with your actual URLs:
  linkedin: "https://linkedin.com/in/teodorotech",
  github: "https://github.com/felipeteodor", // ✏️  Update
  whatsapp: "https://wa.me/5535910179349", // ✏️  Update with your number
  resumeUrl: "/curriculo-luis-felipe.pdf", // ✏️  Place your CV at /public/CURRICULO.pdf
  about: `Profissional de Tecnologia da Informação com experiência em suporte técnico,
administração de redes, infraestrutura corporativa e segurança da informação.

Atuo na implantação, monitoramento e manutenção de ambientes de TI, garantindo
alta disponibilidade, desempenho e proteção dos ativos tecnológicos.

Possuo conhecimentos em redes TCP/IP, roteamento, MikroTik, Linux, Windows Server,
virtualização, firewall, monitoramento e boas práticas de Cyber Security.

Atualmente cursando Sistemas de Informação e em constante evolução técnica,
com foco em certificações de redes e segurança da informação.`,
};

// ─── SKILLS ───────────────────────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
  {
    id: "networking",
    title: "Redes",
    icon: "Network",
    color: "#00D9FF",
    skills: [
      { name: "TCP/IP", level: 85 },
      { name: "VLAN", level: 80 },
      { name: "DHCP / DNS", level: 85 },
      { name: "NAT / PAT", level: 80 },
      { name: "OSPF", level: 65 },
      { name: "BGP", level: 55 },
      { name: "VPN (IPSec / L2TP)", level: 75 },
      { name: "Wi-Fi 802.11", level: 78 },
      { name: "QoS", level: 68 },
    ],
  },
  {
    id: "infra",
    title: "Infraestrutura",
    icon: "Server",
    color: "#007BFF",
    skills: [
      { name: "Windows Server", level: 78 },
      { name: "Linux (Debian / Ubuntu)", level: 80 },
      { name: "Active Directory", level: 72 },
      { name: "Virtualização (VMware / Proxmox)", level: 70 },
      { name: "Backup & Restore", level: 75 },
      { name: "Docker", level: 65 },
      { name: "DNS / BIND9", level: 70 },
      { name: "SMTP / E-mail", level: 60 },
    ],
  },
  {
    id: "security",
    title: "Cybersegurança",
    icon: "ShieldCheck",
    color: "#00FFB3",
    skills: [
      { name: "Firewall (pfSense / MikroTik)", level: 78 },
      { name: "IDS / IPS (Snort / Suricata)", level: 60 },
      { name: "Wireshark", level: 75 },
      { name: "Nmap", level: 72 },
      { name: "Gestão de Vulnerabilidades", level: 65 },
      { name: "Hardening Linux", level: 70 },
      { name: "Análise de Logs", level: 68 },
      { name: "OWASP Top 10", level: 58 },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "Cloud",
    color: "#7C3AED",
    skills: [
      { name: "AWS (EC2, VPC, S3)", level: 60 },
      { name: "Azure (Fundamentos)", level: 55 },
      { name: "Docker / Containers", level: 65 },
      { name: "Git / GitHub", level: 72 },
      { name: "Bash Scripting", level: 68 },
      { name: "PowerShell", level: 62 },
      { name: "Python (Networking)", level: 55 },
    ],
  },
  {
    id: "tools",
    title: "Ferramentas",
    icon: "Wrench",
    color: "#F59E0B",
    skills: [
      { name: "MikroTik / RouterOS", level: 82 },
      { name: "Winbox", level: 85 },
      { name: "Zabbix", level: 72 },
      { name: "Grafana", level: 68 },
      { name: "pfSense", level: 70 },
      { name: "Cisco Packet Tracer", level: 70 },
      { name: "GNS3", level: 65 },
    ],
  },
];

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────
// ✏️  Edit / add your real experiences here
export const experiences: Experience[] = [
  {
    id: "careassunet",
    role: "Técnico de Redes",
    company: "Careassunet",
    period: "2023 – Atual",
    location: "Careaçu, MG",
    description:
      "Responsável pela implantação, suporte e manutenção da infraestrutura de rede do provedor de internet regional.",
    activities: [
      "Configuração e manutenção de equipamentos MikroTik (roteadores, switches e APs)",
      "Administração de VLANs, DHCP, DNS e NAT",
      "Monitoramento de rede com Zabbix e Grafana",
      "Suporte técnico nível 2 a clientes corporativos e residenciais",
      "Implantação e manutenção de links de internet via fibra óptica e rádio",
      "Gerenciamento de firewall e regras de segurança",
      "Diagnóstico e resolução de falhas críticas de conectividade",
    ],
    results: [
      "Redução do tempo médio de resolução de incidentes em 35%",
      "Implantação de monitoramento proativo com Zabbix, eliminando downtime reativo",
      "Padronização das configurações de roteadores, aumentando a segurança da rede",
    ],
    current: true,
  },
  // ✏️  Add more experiences below following the same format
];

// ─── CERTIFICATIONS ───────────────────────────────────────────────────────────
// ✏️  Edit / add your real certifications here
export const certifications: Certification[] = [
  {
    id: "bradesco-si",
    name: "Segurança da Informação",
    issuer: "Fundação Bradesco",
    date: "2023",
    status: "active",
    credentialUrl: "#", // ✏️  Add credential URL
  },
  {
    id: "ccna",
    name: "CCNA – Cisco Certified Network Associate",
    issuer: "Cisco",
    status: "in-progress",
  },
  {
    id: "network-plus",
    name: "CompTIA Network+",
    issuer: "CompTIA",
    status: "planned",
  },
  {
    id: "security-plus",
    name: "CompTIA Security+",
    issuer: "CompTIA",
    status: "planned",
  },
  {
    id: "fortinet-nse",
    name: "Fortinet NSE 1 / NSE 2",
    issuer: "Fortinet",
    status: "in-progress",
    credentialUrl: "#",
  },
  {
    id: "google-cyber",
    name: "Google Cybersecurity Certificate",
    issuer: "Google / Coursera",
    status: "planned",
  },
  {
    id: "aws-ccp",
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "planned",
  },
  {
    id: "azure-fundamentals",
    name: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    status: "planned",
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "zabbix-monitoring",
    title: "Monitoramento de Rede com Zabbix",
    description:
      "Implantação de solução de monitoramento proativo para toda a infraestrutura do provedor, com dashboards em tempo real e alertas automáticos.",
    longDescription:
      "Implantação completa do Zabbix Server em ambiente Linux, configuração de hosts, templates e triggers para monitorar disponibilidade, latência, tráfego e recursos de todos os equipamentos da rede. Dashboards visualizados via Grafana.",
    technologies: [
      "Zabbix",
      "Grafana",
      "Linux",
      "SNMP",
      "MikroTik API",
      "MySQL",
    ],
    result:
      "100% dos equipamentos monitorados em tempo real. Redução de 40% no MTTR (Mean Time to Repair) com alertas proativos via Telegram.",
    category: "infra",
    featured: true,
    githubUrl: "#", // ✏️  Add your repo URL
  },
  {
    id: "mikrotik-infra",
    title: "Infraestrutura MikroTik Corporativa",
    description:
      "Projeto e implantação de infraestrutura de rede corporativa utilizando RouterOS com VLANs segmentadas, QoS, firewall e VPN.",
    technologies: [
      "MikroTik",
      "RouterOS",
      "VLAN",
      "QoS",
      "IPSec VPN",
      "Winbox",
    ],
    result:
      "Rede segmentada por departamento com QoS garantindo prioridade para VoIP. VPN site-to-site conectando 3 unidades com latência < 5ms.",
    category: "network",
    featured: true,
    githubUrl: "#",
  },
  {
    id: "vpn-corporativa",
    title: "VPN Corporativa Site-to-Site",
    description:
      "Implementação de VPN IPSec entre filiais utilizando MikroTik, garantindo comunicação segura e criptografada entre unidades.",
    technologies: ["MikroTik", "IPSec", "L2TP", "IKEv2", "OpenVPN", "pfSense"],
    result:
      "Conectividade segura entre 3 sites com redundância. Criptografia AES-256, autenticação por certificado e monitoramento contínuo.",
    category: "security",
    featured: false,
    githubUrl: "#",
  },
  {
    id: "hardening-linux",
    title: "Hardening de Servidores Linux",
    description:
      "Implementação de boas práticas de segurança em servidores Ubuntu/Debian: SSH seguro, firewall UFW, auditoria e fail2ban.",
    technologies: [
      "Linux",
      "UFW",
      "Fail2ban",
      "SSH",
      "Auditd",
      "Lynis",
      "Bash",
    ],
    result:
      "Score de segurança Lynis elevado de 48 para 82. Zero acessos não autorizados após implementação. Script automatizado de hardening.",
    category: "security",
    featured: true,
    githubUrl: "#",
  },
  {
    id: "vlan-segmentation",
    title: "Segmentação de Rede com VLANs",
    description:
      "Projeto e implementação de segmentação lógica de rede com VLANs, isolando tráfego de dados, VoIP, IoT e gerência.",
    technologies: [
      "VLAN (802.1Q)",
      "MikroTik",
      "Switch Layer 2/3",
      "STP",
      "Inter-VLAN Routing",
    ],
    result:
      "Rede segmentada em 6 VLANs, reduzindo domínios de broadcast e aumentando segurança. Isolamento completo do tráfego IoT.",
    category: "network",
    featured: false,
    githubUrl: "#",
  },
  {
    id: "homelab",
    title: "Home Lab – Ambiente de Estudos",
    description:
      "Laboratório doméstico virtualizado para estudos práticos de redes, segurança e infraestrutura com Proxmox, pfSense e múltiplas VMs.",
    technologies: [
      "Proxmox VE",
      "pfSense",
      "Ubuntu Server",
      "Windows Server",
      "GNS3",
      "Docker",
    ],
    result:
      "Ambiente completo para validação de configurações antes de produção. Base para estudos de CCNA e certificações de segurança.",
    category: "infra",
    featured: true,
    githubUrl: "#",
  },
];

// ─── STATISTICS ───────────────────────────────────────────────────────────────
// ✏️  Update these numbers to reflect your real experience
export const stats: Stat[] = [
  {
    id: "exp",
    label: "Anos de Experiência",
    value: 2,
    suffix: "+",
    icon: "Calendar",
  },
  {
    id: "projects",
    label: "Projetos Concluídos",
    value: 15,
    suffix: "+",
    icon: "FolderKanban",
  },
  { id: "certs", label: "Certificações", value: 3, suffix: "", icon: "Award" },
  {
    id: "devices",
    label: "Equipamentos Gerenciados",
    value: 50,
    suffix: "+",
    icon: "Router",
  },
  {
    id: "tickets",
    label: "Chamados Resolvidos",
    value: 500,
    suffix: "+",
    icon: "TicketCheck",
  },
];

// ─── TECH STACK (for animated grid) ─────────────────────────────────────────
export const techStack = [
  { name: "MikroTik", icon: "🔴" },
  { name: "Cisco", icon: "🔵" },
  { name: "Linux", icon: "🐧" },
  { name: "Windows Server", icon: "🪟" },
  { name: "Docker", icon: "🐳" },
  { name: "GitHub", icon: "🐙" },
  { name: "AWS", icon: "☁️" },
  { name: "Azure", icon: "🔷" },
  { name: "Proxmox", icon: "🖥️" },
  { name: "VMware", icon: "⚡" },
  { name: "Python", icon: "🐍" },
  { name: "PowerShell", icon: "💻" },
  { name: "Zabbix", icon: "📊" },
  { name: "pfSense", icon: "🛡️" },
  { name: "Grafana", icon: "📈" },
  { name: "Wireshark", icon: "🦈" },
];

// ─── HOMELAB DEVICES ──────────────────────────────────────────────────────────
export const labDevices = [
  {
    name: "Proxmox VE",
    type: "Hypervisor",
    specs: "8-core / 32GB RAM / 1TB SSD",
    icon: "Server",
  },
  {
    name: "pfSense",
    type: "Firewall / Router",
    specs: "VM – 2 vCPU / 2GB RAM",
    icon: "Shield",
  },
  {
    name: "Ubuntu Server",
    type: "Servidor de Serviços",
    specs: "VM – 2 vCPU / 4GB RAM",
    icon: "Terminal",
  },
  {
    name: "Windows Server 2022",
    type: "Active Directory / DNS",
    specs: "VM – 2 vCPU / 4GB RAM",
    icon: "Monitor",
  },
  {
    name: "MikroTik CHR",
    type: "Roteador Virtual",
    specs: "VM – RouterOS",
    icon: "Router",
  },
  {
    name: "Kali Linux",
    type: "Pentesting",
    specs: "VM – 2 vCPU / 4GB RAM",
    icon: "Bug",
  },
  {
    name: "Zabbix Server",
    type: "Monitoramento",
    specs: "Docker Container",
    icon: "Activity",
  },
  {
    name: "Grafana",
    type: "Dashboards",
    specs: "Docker Container",
    icon: "BarChart2",
  },
];

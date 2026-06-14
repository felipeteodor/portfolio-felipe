# Felipe – Portfólio Profissional

Portfólio de Analista de Redes, Infraestrutura e Cybersegurança.
Construído com **Next.js 15**, **TypeScript**, **Tailwind CSS** e **Framer Motion**.

---

## 🚀 Início Rápido

### Pré-requisitos

- [Node.js 18+](https://nodejs.org/)
- npm ou yarn

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar localmente

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### 3. Build de produção

```bash
npm run build
npm start
```

---

## 🌐 Deploy no Vercel (Recomendado)

1. Crie uma conta em [vercel.com](https://vercel.com)
2. Instale a CLI: `npm i -g vercel`
3. Na pasta do projeto, execute: `vercel`
4. Siga as instruções no terminal
5. Para atualizar após mudanças: `vercel --prod`

**Ou pelo GitHub:**

1. Suba o projeto para um repositório no GitHub
2. Acesse [vercel.com](https://vercel.com) → New Project
3. Importe o repositório
4. Clique em Deploy

---

## ✏️ Como personalizar

### Atualizar informações pessoais

Edite o arquivo `src/lib/data.ts`:

```typescript
// Seção "profile" – informações básicas
export const profile: Profile = {
  name: "Seu Nome Completo",
  linkedin: "https://www.linkedin.com/in/teodorotech/",
  github: "https://github.com/felipeteodor",
  whatsapp: "https://wa.me/5535910179349",
  email: "felipeacesso18@gmail.com",
  resumeUrl: "/curriculo-luis-felipe.pdf",
  // ...
};
```

### Atualizar currículo

1. Coloque o arquivo PDF em `public/CURRICULO.pdf`
2. O botão "Baixar Currículo" já aponta para este arquivo automaticamente

### Atualizar LinkedIn / GitHub

No arquivo `src/lib/data.ts`, altere os campos `linkedin` e `github` no objeto `profile`.

### Adicionar nova experiência profissional

No arquivo `src/lib/data.ts`, adicione um objeto ao array `experiences`:

```typescript
{
  id: "empresa-xyz",
  role: "Analista de Redes",
  company: "Empresa XYZ",
  period: "Jan 2025 – Atual",
  location: "São Paulo, SP",
  description: "Descrição geral do cargo...",
  activities: [
    "Atividade 1",
    "Atividade 2",
  ],
  results: [
    "Resultado alcançado 1",
  ],
  current: true,  // true = exibe badge "Atual"
},
```

### Adicionar novo projeto

No arquivo `src/lib/data.ts`, adicione ao array `projects`:

```typescript
{
  id: "meu-projeto",
  title: "Nome do Projeto",
  description: "Descrição curta...",
  technologies: ["MikroTik", "Linux", "Docker"],
  result: "Resultado obtido...",
  category: "network",  // network | security | infra | cloud | automation
  featured: true,
  githubUrl: "https://github.com/seu-usuario/repositorio",
},
```

### Adicionar nova certificação

No arquivo `src/lib/data.ts`, adicione ao array `certifications`:

```typescript
{
  id: "cert-id",
  name: "Nome da Certificação",
  issuer: "Entidade Emissora",
  date: "2025",
  status: "active",  // active | in-progress | planned
  credentialUrl: "https://link-da-credencial.com",
},
```

### Atualizar estatísticas

No arquivo `src/lib/data.ts`, edite o array `stats`:

```typescript
{ id: "exp", label: "Anos de Experiência", value: 3, suffix: "+", icon: "Calendar" },
```

---

## 📁 Estrutura de pastas

```
portfolio/
├── public/
│   └── CURRICULO.pdf          ← Coloque seu currículo aqui
│
├── src/
│   ├── app/
│   │   ├── globals.css         ← Estilos globais
│   │   ├── layout.tsx          ← SEO, fontes, metadados
│   │   └── page.tsx            ← Página principal (monta as seções)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      ← Menu de navegação
│   │   │   └── Footer.tsx      ← Rodapé
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx        ← Seção inicial
│   │   │   ├── About.tsx       ← Sobre mim
│   │   │   ├── Skills.tsx      ← Habilidades
│   │   │   ├── Stats.tsx       ← Estatísticas animadas
│   │   │   ├── Experience.tsx  ← Experiência profissional
│   │   │   ├── Projects.tsx    ← Projetos
│   │   │   ├── Certifications.tsx ← Certificações
│   │   │   ├── HomeLab.tsx     ← Home Lab
│   │   │   ├── TechStack.tsx   ← Stack tecnológica
│   │   │   └── Contact.tsx     ← Formulário de contato
│   │   │
│   │   └── ui/
│   │       ├── SectionHeader.tsx  ← Cabeçalho de seção
│   │       ├── AnimatedCounter.tsx ← Contador animado
│   │       └── Badge.tsx          ← Componente badge
│   │
│   ├── lib/
│   │   ├── data.ts             ← ★ EDITE AQUI: todos os dados do portfólio
│   │   └── utils.ts            ← Utilitários (cn)
│   │
│   └── types/
│       └── index.ts            ← Tipagens TypeScript
│
├── tailwind.config.ts          ← Paleta de cores e tema
├── next.config.ts              ← Configuração Next.js
└── tsconfig.json               ← Configuração TypeScript
```

---

## 🎨 Alterar paleta de cores

Edite `tailwind.config.ts`:

```typescript
colors: {
  brand: {
    primary: "#00D9FF",    // Ciano – cor principal
    secondary: "#007BFF",  // Azul – cor secundária
    accent: "#00FFB3",     // Verde neon – destaque
    bg: "#050816",         // Fundo escuro
    card: "#0B1120",       // Fundo dos cards
  }
}
```

---

## 📧 Configurar formulário de contato

O formulário usa mailto por padrão (abre o cliente de e-mail do usuário).

Para envios automáticos, configure o **EmailJS**:

1. Crie conta em [emailjs.com](https://emailjs.com)
2. Crie um Service e Template
3. No arquivo `src/components/sections/Contact.tsx`, descomente o bloco "Option B"
4. Preencha `YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID` e `YOUR_PUBLIC_KEY`

---

## 📦 Dependências principais

| Pacote                        | Uso                         |
| ----------------------------- | --------------------------- |
| `next`                        | Framework React             |
| `framer-motion`               | Animações                   |
| `lucide-react`                | Ícones                      |
| `react-type-animation`        | Efeito de digitação no Hero |
| `react-intersection-observer` | Animações no scroll         |
| `tailwind-merge` + `clsx`     | Utilitários de classes CSS  |

---

## 📄 Licença

Projeto pessoal – todos os direitos reservados.

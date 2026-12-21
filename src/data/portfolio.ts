import type { PortfolioData } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  person: {
    name: "Manoela Portes Alves",
    role: "Senior Front-end Developer & Tech Lead",
    headline:
      "React, Next.js, TypeScript e IA aplicada ao desenvolvimento de produtos digitais.",
    description:
      "Desenvolvo aplicações modernas, escaláveis e performáticas, conectando arquitetura front-end, experiência do usuário e inteligência artificial. Atuo da definição de padrões técnicos à entrega em produção, com foco em código sustentável, acessibilidade e qualidade.",
    githubUrl: "https://github.com/ManoelaPortesAlves",
    focusAreas: [
      {
        title: "Front-end Architecture",
        details: "React • Next.js • TypeScript",
      },
      {
        title: "Design Systems",
        details: "Components • Standards • UX",
      },
      {
        title: "Engineering Quality",
        details: "Performance • Testing • Accessibility",
      },
      {
        title: "AI Engineering",
        details: "Agents • MCP • Automation",
      },
    ],
  },
  about: [
    "Sou desenvolvedora Front-end com mais de 5 anos de experiência na construção e evolução de aplicações web. Minha atuação combina desenvolvimento, arquitetura e liderança técnica, principalmente com React, Next.js e TypeScript.",
    "Além da implementação de interfaces, trabalho com definição de padrões, Design Systems, integração com APIs, autenticação, code review, CI/CD e publicação de aplicações em cloud.",
    "Nos últimos projetos, também venho incorporando IA ao processo de desenvolvimento, utilizando agentes, MCP e automações para melhorar produtividade, qualidade e padronização das entregas.",
  ],
  aboutIndicators: [
    { value: "5+ anos", label: "Experiência em Front-end" },
    { value: "React / Next.js", label: "Stack principal" },
    { value: "Tech Lead", label: "Arquitetura e padrões" },
    { value: "IA", label: "Agents • MCP • Automação" },
  ],
  experiences: [
    {
      company: "Stefanini Group - alocação COPEL",
      role: "Senior Front-end Developer / Tech Lead",
      period: "2026 - atual",
      description:
        "Atuação na arquitetura e evolução de aplicações front-end corporativas utilizando React, Next.js e TypeScript. Responsável também por definição de padrões técnicos, Design Systems, code review, integração com APIs e autenticação, além de iniciativas relacionadas a CI/CD, cloud e adoção de IA no fluxo de desenvolvimento.",
      highlights: [
        "Arquitetura front-end",
        "Definição de padrões técnicos",
        "Design Systems",
        "Code review",
        "Integração com APIs",
        "Autenticação",
        "CI/CD e cloud",
        "IA aplicada ao desenvolvimento",
      ],
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind",
        "GitLab CI/CD",
        "Docker",
        "GCP",
        "Cloud Run",
        "Terraform",
        "AI Agents",
        "MCP",
      ],
    },
    {
      company: "Banco Bari",
      role: "Front-end Developer",
      description:
        "Desenvolvimento e evolução de produtos digitais do setor financeiro com React, Next.js e TypeScript, trabalhando com SSR, SSG, componentes reutilizáveis, integrações REST e GraphQL, performance, segurança e acessibilidade.",
    },
    {
      company: "Aprende Brasil Educação",
      role: "Front-end Developer",
      description:
        "Desenvolvimento de produtos web utilizando React, Vue e Angular, com integração de APIs, autenticação, acessibilidade, SEO e otimizações de performance.",
    },
  ],
  projects: [
    {
      name: "Sourcewise AI",
      type: "IA aplicada e front-end",
      description:
        "Assistente de documentação com recuperação BM25, fontes inspecionáveis e interface acessível. Demo pública extrativa; integração opcional com OpenAI na aplicação completa.",
      responsibilities: [
        "Acessibilidade",
        "Contratos de API",
        "Avaliação",
        "Testes de navegador",
      ],
      stack: ["Next.js", "TypeScript", "Python", "FastAPI", "SQLite"],
      repositoryUrl: "https://github.com/ManoelaPortesAlves/sourcewise-ai",
      demoUrl: "https://manoelaportesalves.github.io/sourcewise-ai/",
      caseStudyUrl:
        "https://github.com/ManoelaPortesAlves/sourcewise-ai/blob/main/docs/case-study.md",
      status: "Documentos fictícios · sem chamadas pagas",
    },
    {
      name: "Bclouder — explorador de países",
      type: "Front-end Angular",
      description:
        "Busca por país, capital e código, filtros regionais, ordenação e detalhes acessíveis. Snapshot com 250 países, origem e licença documentadas.",
      responsibilities: [
        "Signals",
        "Estado derivado",
        "Validação dos dados",
        "Teclado e foco",
      ],
      stack: ["Angular", "TypeScript", "CSS", "Testes"],
      repositoryUrl: "https://github.com/ManoelaPortesAlves/Bclouder-technical",
      caseStudyUrl:
        "https://github.com/ManoelaPortesAlves/Bclouder-technical/blob/main/docs/case-study.md",
      status: "Código e estudo de caso",
    },
    {
      name: "SaaS Finance Dashboard",
      type: "Front-end e API autenticada",
      description:
        "Dashboard com dados fictícios, sessões verificadas no servidor, autorização por espaço, papéis leitor/editor e contratos persistidos em SQLite. Paginação e conflitos de edição são validados na API.",
      responsibilities: [
        "Estados da interface",
        "Formulários",
        "Diálogos acessíveis",
        "Autorização por espaço",
        "Concorrência e persistência",
      ],
      stack: ["React", "Next.js", "TypeScript", "CSS", "Better Auth", "SQLite"],
      repositoryUrl:
        "https://github.com/ManoelaPortesAlves/saas-finance-dashboard",
      caseStudyUrl:
        "https://github.com/ManoelaPortesAlves/saas-finance-dashboard/blob/feat/ui-dashboard-premium/docs/case-study.md",
      status: "Dados fictícios",
    },
    {
      name: "Manoela Portfolio",
      type: "Apresentação técnica",
      description:
        "Portfólio com componentes reutilizáveis, conteúdo tipado separado da interface e publicação estática automatizada. Reúne projetos, demonstrações e decisões de engenharia.",
      responsibilities: [
        "Componentização",
        "Tipagem do conteúdo",
        "CI",
        "Publicação estática",
      ],
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      repositoryUrl: "https://github.com/ManoelaPortesAlves/manoela-portfolio",
      status: "Código disponível",
    },
  ],
  ai: {
    title: "IA aplicada ao desenvolvimento",
    description:
      "Utilizo inteligência artificial como ferramenta de engenharia, não apenas para geração de código. Tenho trabalhado com agentes especializados, MCP, integração com ferramentas de design, automação de validações e criação de fluxos que auxiliam desenvolvimento, revisão e documentação.",
    practices: [
      {
        title: "AI Agents",
        description: "Agentes especializados por responsabilidade.",
      },
      {
        title: "MCP",
        description:
          "Integração entre ferramentas, contexto e desenvolvimento.",
      },
      {
        title: "Figma + IA",
        description: "Apoio na transformação de design em interfaces.",
      },
      {
        title: "Code Review",
        description: "IA auxiliando análise, padrões e qualidade.",
      },
      {
        title: "Automação",
        description:
          "Redução de tarefas repetitivas no ciclo de desenvolvimento.",
      },
    ],
  },
  techStack: [
    {
      title: "Frontend",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
      title: "Arquitetura",
      items: [
        "Server Components",
        "SSR",
        "SSG",
        "REST",
        "GraphQL",
        "Design Systems",
        "Autenticação",
      ],
    },
    {
      title: "Qualidade",
      items: [
        "ESLint",
        "Cypress",
        "Jest",
        "Vitest",
        "Acessibilidade",
        "Performance",
      ],
    },
    {
      title: "DevOps / Cloud",
      items: [
        "Git",
        "GitLab CI/CD",
        "Docker",
        "Terraform",
        "Google Cloud",
        "Cloud Run",
        "Cloudflare",
      ],
    },
    {
      title: "IA",
      items: ["AI Agents", "MCP", "LLMs", "Automação"],
    },
  ],
  contact: {
    title: "Vamos construir algo juntos?",
    text: "Estou sempre interessada em projetos desafiadores, produtos digitais e oportunidades onde tecnologia, experiência do usuário e inovação caminham juntas.",
  },
};

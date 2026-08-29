export interface Project {
  id: string;
  title: string;
  category: 'AI & ML' | 'Full Stack' | 'Algorithm & CS' | 'Data Science';
  description: string;
  longDescription?: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  metrics?: string;
  status: 'Concluído' | 'Em Desenvolvimento' | 'Pesquisa';
}

export interface TechItem {
  name: string;
  category: 'AI / Machine Learning' | 'Linguagens' | 'Frontend' | 'Backend & Tools';
  level: 'Avançado' | 'Intermediário' | 'Em Aprendizado';
  iconName: string;
}

export interface Milestone {
  year: string;
  title: string;
  institution: string;
  description: string;
  badge: string;
}

export const portfolioData = {
  personal: {
    name: 'Davi Rodrigues',
    role: 'Estudante de Ciência da Computação',
    specialty: 'Foco em Inteligência Artificial & Engenharia de Software',
    bio: 'Apaixonado por desvendar a fronteira entre modelos de Inteligência Artificial e sistemas escaláveis. Desenvolvo projetos que unem rigor algorítmico, aprendizado de máquina e interfaces modernas inspiradas em design limpo.',
    location: 'Brasil',
    availability: 'Disponível para Estágio & Projetos',
    stats: [
      { label: 'Foco Principal', value: 'IA & Deep Learning' },
      { label: 'Curso', value: 'Ciência da Computação' },
      { label: 'Projetos Criados', value: '12+' },
      { label: 'Filosofia', value: 'Clean Code & Rigor' },
    ],
    social: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      email: 'davi.rodrigues@exemplo.com',
      whatsapp: 'https://wa.me/',
    }
  },

  projects: [
    {
      id: 'ai-vision-agent',
      title: 'Neural Vision & Object Classifier',
      category: 'AI & ML' as const,
      description: 'Pipeline de visão computacional para detecção e classificação de padrões em tempo real utilizando redes neurais convolucionais (CNNs) e otimização por tensor.',
      longDescription: 'Desenvolvido com PyTorch e OpenCV, este projeto explora arquiteturas modernas como ResNet e Vision Transformers (ViT) para classificação com alta precisão e baixa latência de inferência.',
      tags: ['Python', 'PyTorch', 'Computer Vision', 'CNN', 'NumPy'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.example.com',
      featured: true,
      metrics: '97.4% Acurácia',
      status: 'Concluído' as const,
    },
    {
      id: 'rag-knowledge-assistant',
      title: 'RAG Knowledge Assistant (LLM + VectorDB)',
      category: 'AI & ML' as const,
      description: 'Assistente inteligente baseado em Recuperação Aumentada por Geração (RAG) com busca semântica em bases de conhecimento acadêmicas.',
      longDescription: 'Integração de embeddings densos com ChromaDB e orquestração via LangChain, permitindo sintetizar respostas contextuais precisas a partir de dezenas de artigos científicos em PDF.',
      tags: ['Python', 'LangChain', 'OpenAI / Gemini API', 'VectorDB', 'FastAPI'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.example.com',
      featured: true,
      metrics: '<250ms Latência',
      status: 'Concluído' as const,
    },
    {
      id: 'algo-visualizer',
      title: 'Graph & AI Search Algorithms Lab',
      category: 'Algorithm & CS' as const,
      description: 'Visualizador interativo de algoritmos fundamentais de Ciência da Computação: busca A*, Dijkstra, Minimax com poda Alfa-Beta e algoritmos genéticos.',
      longDescription: 'Ferramenta interativa construída para demonstrar o comportamento dinâmico de heurísticas de busca em grafos ponderados e tomada de decisão ótima em árvores de jogos.',
      tags: ['TypeScript', 'React', 'Data Structures', 'A* Search', 'Canvas API'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.example.com',
      featured: true,
      metrics: '60 FPS Canvas',
      status: 'Concluído' as const,
    },
    {
      id: 'smart-portfolio-engine',
      title: 'Apple-Inspired Dev Pegboard',
      category: 'Full Stack' as const,
      description: 'Portfólio ultra responsivo com painel magnético de aço perfurado interativo, física de ímãs via Framer Motion e arquitetura modular.',
      longDescription: 'Design system clean e moderno inspirado na Apple, construído com React, TypeScript, Tailwind CSS e Framer Motion com suporte a drag-and-drop e responsividade total.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      githubUrl: 'https://github.com',
      demoUrl: 'https://demo.example.com',
      featured: false,
      metrics: '100/100 Lighthouse',
      status: 'Concluído' as const,
    },
  ],

  techStack: [
    // AI & ML
    { name: 'Python', category: 'AI / Machine Learning' as const, level: 'Avançado' as const, iconName: 'Terminal' },
    { name: 'PyTorch / TensorFlow', category: 'AI / Machine Learning' as const, level: 'Intermediário' as const, iconName: 'Brain' },
    { name: 'Scikit-Learn', category: 'AI / Machine Learning' as const, level: 'Avançado' as const, iconName: 'Cpu' },
    { name: 'LangChain & RAG', category: 'AI / Machine Learning' as const, level: 'Intermediário' as const, iconName: 'Sparkles' },
    { name: 'Computer Vision (OpenCV)', category: 'AI / Machine Learning' as const, level: 'Intermediário' as const, iconName: 'Eye' },
    
    // Linguagens
    { name: 'C / C++', category: 'Linguagens' as const, level: 'Intermediário' as const, iconName: 'Code' },
    { name: 'TypeScript / JavaScript', category: 'Linguagens' as const, level: 'Avançado' as const, iconName: 'Layers' },
    { name: 'SQL', category: 'Linguagens' as const, level: 'Intermediário' as const, iconName: 'Database' },
    
    // Frontend
    { name: 'React', category: 'Frontend' as const, level: 'Avançado' as const, iconName: 'Atom' },
    { name: 'Tailwind CSS', category: 'Frontend' as const, level: 'Avançado' as const, iconName: 'Palette' },
    { name: 'Framer Motion', category: 'Frontend' as const, level: 'Avançado' as const, iconName: 'Activity' },
    
    // Backend & Tools
    { name: 'FastAPI / Flask', category: 'Backend & Tools' as const, level: 'Intermediário' as const, iconName: 'Server' },
    { name: 'Node.js', category: 'Backend & Tools' as const, level: 'Intermediário' as const, iconName: 'Boxes' },
    { name: 'Git & GitHub', category: 'Backend & Tools' as const, level: 'Avançado' as const, iconName: 'GitBranch' },
    { name: 'Docker', category: 'Backend & Tools' as const, level: 'Intermediário' as const, iconName: 'Container' },
    { name: 'Linux / Bash', category: 'Backend & Tools' as const, level: 'Intermediário' as const, iconName: 'TerminalSquare' },
  ],

  milestones: [
    {
      year: '2024 — Presente',
      title: 'Graduação em Ciência da Computação',
      institution: 'Universidade',
      description: 'Estudo aprofundado de Estruturas de Dados, Teoria da Computação, Inteligência Artificial, Análise de Algoritmos e Sistemas Operacionais.',
      badge: 'Acadêmico',
    },
    {
      year: '2024 — 2025',
      title: 'Iniciação Científica & Projetos de IA',
      institution: 'Laboratório de Pesquisa / Estudos Autônomos',
      description: 'Desenvolvimento e treino de modelos de aprendizado profundo, visão computacional e agentes inteligentes baseados em LLMs.',
      badge: 'Pesquisa',
    },
    {
      year: '2023 — 2024',
      title: 'Fundamentos de Engenharia de Software',
      institution: 'Projetos Práticos',
      description: 'Criação de aplicações web modernas, automações e APIs de alta performance com TypeScript, Python e bancos de dados relacionais.',
      badge: 'Desenvolvimento',
    },
  ],
};

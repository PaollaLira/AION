export type Locale = 'pt' | 'en';
export type DisciplineId = 'apps' | 'vendas' | 'sistemas';

export interface ModuleScenario {
  id: string;
  label: string;
  highlight: string;
  description: string;
}

export interface DisciplineItem {
  id: DisciplineId;
  number: string;
  title: string;
  tagLine: string;
  footerNote: string;
  ctaLabel: string;
  summary: string;
  modules: ModuleScenario[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export interface SiteCopy {
  nav: {
    home: string;
    solutions: string;
    process: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    brandSub: string;
    headlineLine1: string;
    headlineAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: { value: string; detail: string }[];
  };
  capabilities: {
    kicker: string;
    heading: string;
    prevLabel: string;
    nextLabel: string;
    disciplines: DisciplineItem[];
  };
  process: {
    kicker: string;
    heading: string;
    description: string;
    cta: string;
    panelTitle: string;
    steps: ProcessStep[];
  };
  contact: {
    kicker: string;
    heading: string;
    description: string;
    selectedLabel: string;
    stageLabel: string;
    timelineLabel: string;
    disciplinesQuestion: string;
    stageOptions: string[];
    timelineOptions: string[];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    privacyNote: string;
    submitLabel: string;
    sendingLabel: string;
    openEmailFallback: string;
    sendErrorNote: string;
    successBadge: string;
    successThanks: string;
    successBodyPrefix: string;
    successBodyMiddle: string;
    successBodySuffix: string;
    copySummary: string;
    copiedSummary: string;
    sendAnother: string;
    errors: {
      disciplines: string;
      name: string;
      email: string;
      phone: string;
      message: string;
    };
    briefingHeader: string;
    nextSteps: { step: string; text: string }[];
  };
  footer: {
    taglineTop: string;
    taglineBottom: string;
    rights: string;
    remote: string;
    languages: string;
    backToTop: string;
  };
}

export const SITE_COPY: Record<Locale, SiteCopy> = {
  pt: {
    nav: {
      home: 'Início',
      solutions: 'Soluções',
      process: 'Processo',
      contact: 'Contato',
      cta: 'Iniciar projeto',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
    },
    hero: {
      brandSub: 'Engenharia Criativa',
      headlineLine1: 'Softwares do futuro,',
      headlineAccent: 'agora para você.',
      description:
        'Criamos aplicativos, soluções de vendas online e sistemas sob medida para clínicas e empresas, desenhados para destravar processos, simplificar a rotina e fazer seu negócio crescer.',
      primaryCta: 'Solicitar diagnóstico',
      secondaryCta: 'Explorar soluções',
      highlights: [
        {
          value: '100% sob medida',
          detail: 'Cada projeto nasce da sua necessidade real, sem fórmulas prontas nem excessos',
        },
        {
          value: 'Entrega ágil',
          detail: 'Primeiras versões funcionais a partir de 2 semanas',
        },
        {
          value: 'Feito para durar',
          detail: 'Software leve, seguro e pronto para crescer junto com o seu negócio',
        },
      ],
    },
    capabilities: {
      kicker: 'Soluções sob medida',
      heading: 'Simples de usar no dia a dia, com tecnologia e IA na medida certa',
      prevLabel: 'Solução anterior',
      nextLabel: 'Próxima solução',
      disciplines: [
        {
          id: 'apps',
          number: '01',
          title: 'Apps Sob Medida',
          tagLine: '01 · iOS · Android · Web',
          footerNote: 'Primeira versão em 2 a 4 semanas',
          ctaLabel: 'Planejar aplicativo',
          summary:
            'Aplicativos leves no celular, desenhados para clientes ou equipe.',
          modules: [
            {
              id: 'apps-clientes',
              label: 'Para Clientes',
              highlight: 'Rápido e intuitivo',
              description:
                'Telas claras, login simples e avisos para o uso diário.',
            },
            {
              id: 'apps-equipe',
              label: 'Para sua Equipe',
              highlight: 'Operação mobile',
              description:
                'Rotina de loja, campo ou gestão direto no celular em tempo real.',
            },
            {
              id: 'apps-pix',
              label: 'Vendas e Pix',
              highlight: 'Checkout ágil',
              description:
                'Pedidos, assinaturas e pagamentos por Pix ou cartão no app.',
            },
          ],
        },
        {
          id: 'vendas',
          number: '02',
          title: 'Cardápios, Lojinhas & Vendas',
          tagLine: '02 · WhatsApp · Instagram · Web',
          footerNote: 'Integrado ao WhatsApp e Instagram',
          ctaLabel: 'Planejar vendas online',
          summary:
            'Cardápios e lojinhas conectados direto ao WhatsApp e Instagram.',
          modules: [
            {
              id: 'vendas-cardapio',
              label: 'Cardápios Digitais',
              highlight: 'Pedido no WhatsApp',
              description:
                'Fotos, adicionais e total na hora — pedido pronto no WhatsApp.',
            },
            {
              id: 'vendas-loja',
              label: 'Lojinhas Online',
              highlight: 'Pronta pro Instagram',
              description:
                'Catálogo próprio com carrinho e Pix para a bio, sem taxas abusivas.',
            },
            {
              id: 'vendas-fluxo',
              label: 'Pedidos e Estoque',
              highlight: 'Atendimento ágil',
              description:
                'Confirmação automática, pedidos organizados e estoque em dia.',
            },
          ],
        },
        {
          id: 'sistemas',
          number: '03',
          title: 'Sistemas Especializados',
          tagLine: '03 · Clínicas · Empresas · Sob medida',
          footerNote: 'Feito sob medida para otimizar sua rotina',
          ctaLabel: 'Planejar meu sistema',
          summary:
            'De sistemas para clínicas e hospitais a soluções sob medida para otimizar o que hoje atrasa sua rotina.',
          modules: [
            {
              id: 'sis-clinicas',
              label: 'Clínicas e Hospitais',
              highlight: 'Rotina integrada',
              description:
                'Apoio completo à rotina clínica: prontuário unificado, agenda online, confirmações e gestão do atendimento.',
            },
            {
              id: 'sis-recepcao',
              label: 'Recepção e Check-in',
              highlight: 'Atendimento ágil',
              description:
                'Recepção ágil com cadastro rápido, check-in antecipado, controle de fila e menos espera no atendimento.',
            },
            {
              id: 'sis-empresas',
              label: 'Sob Medida para Empresas',
              highlight: 'Mais eficiência',
              description:
                'Soluções personalizadas para as necessidades reais do seu negócio — otimizando processos e eliminando retrabalho.',
            },
          ],
        },
      ],
    },
    process: {
      kicker: 'Como trabalhamos',
      heading: 'Engenharia criativa do primeiro traço ao lançamento',
      description:
        'A AION une design de produto e desenvolvimento ágil sem burocracia: ciclos curtos, comunicação direta e soluções prontas para acompanhar o seu ritmo — do cardápio digital ao sistema da sua clínica com IA.',
      cta: 'Conversar sobre seu projeto',
      panelTitle: 'Quatro etapas previsíveis, sem caixa-preta',
      steps: [
        {
          number: '01',
          title: 'Imersão e Escopo',
          duration: 'Dias 1 a 3',
          summary:
            'Mapeamos a operação, priorizamos o que gera retorno primeiro e definimos a arquitetura enxuta para sair do papel rápido.',
          deliverables: [
            'Escopo enxuto priorizado por impacto',
            'Plano claro de entregas e investimento',
          ],
        },
        {
          number: '02',
          title: 'Design e Protótipo',
          duration: 'Semana 1',
          summary:
            'Validamos telas e fluxos em um protótipo clicável com a identidade do projeto antes de avançar para a construção completa.',
          deliverables: [
            'Protótipo navegável aprovado com você',
            'Interface alinhada ao uso em desktop e celular',
          ],
        },
        {
          number: '03',
          title: 'Construção Ágil',
          duration: 'Semanas 2 a 4',
          summary:
            'Desenvolvemos em entregas frequentes e demonstráveis para que a primeira versão entre em operação em poucas semanas.',
          deliverables: [
            'Ambiente de testes atualizado continuamente',
            'Integrações reais com WhatsApp, Instagram, IA e pagamentos',
          ],
        },
        {
          number: '04',
          title: 'Publicação e Evolução',
          duration: 'Contínuo',
          summary:
            'Colocamos a solução no ar com acompanhamento próximo, estabilidade monitorada e ciclos contínuos de melhoria.',
          deliverables: [
            'Deploy assistido e treinamento de uso',
            'Suporte técnico e novas funcionalidades sob demanda',
          ],
        },
      ],
    },
    contact: {
      kicker: 'Iniciar conversa',
      heading: 'Conte o que você precisa construir',
      description:
        'Marque as frentes desejadas e descreva o essencial — desenhamos o melhor caminho junto com você.',
      selectedLabel: 'Frentes selecionadas',
      stageLabel: 'Momento',
      timelineLabel: 'Prazo',
      disciplinesQuestion: 'O que você quer criar com a AION?',
      stageOptions: ['Nova ideia', 'Melhorar o que já tenho', 'Automatizar rotina'],
      timelineOptions: ['Até 1 mês', '1 a 3 meses', 'Parceria contínua'],
      nameLabel: 'Nome completo *',
      namePlaceholder: 'Ex.: Mariana Souza',
      emailLabel: 'E-mail *',
      emailPlaceholder: 'mariana@empresa.com.br',
      companyLabel: 'Empresa ou atividade',
      companyPlaceholder: 'Ex.: Clínica, loja ou serviço',
      phoneLabel: 'WhatsApp / Telefone',
      phonePlaceholder: '(11) 99999-0000',
      messageLabel: 'Conte um pouco sobre a sua necessidade *',
      messagePlaceholder:
        'Explique como você trabalha hoje e o que gostaria de facilitar (vendas, agendamentos, aplicativo ou atendimento).',
      privacyNote: 'Seus dados são usados apenas para responder a este contato.',
      submitLabel: 'Enviar briefing',
      sendingLabel: 'Enviando briefing...',
      openEmailFallback: 'Enviar pelo meu app de e-mail',
      sendErrorNote:
        'Não foi possível completar o envio automático agora. Você pode abrir o e-mail já preenchido abaixo ou copiar o resumo.',
      successBadge: 'Briefing recebido com sucesso',
      successThanks: 'Obrigado',
      successBodyPrefix: 'Recebemos os detalhes do seu projeto para',
      successBodyMiddle: 'Nossa equipe entrará em contato',
      successBodySuffix: 'em até 1 dia útil.',
      copySummary: 'Copiar resumo do briefing',
      copiedSummary: 'Resumo copiado',
      sendAnother: 'Enviar nova solicitação',
      errors: {
        disciplines: 'Selecione pelo menos uma opção acima.',
        name: 'Informe seu nome completo.',
        email: 'Informe um e-mail válido (ex.: nome@empresa.com.br).',
        phone: 'Informe DDD e telefone completo ou deixe em branco.',
        message: 'Descreva brevemente o objetivo do projeto (mínimo de 15 caracteres).',
      },
      briefingHeader: 'Briefing de Projeto — AION Engenharia Criativa',
      nextSteps: [
        { step: '01', text: 'Analisamos seu cenário no mesmo dia útil.' },
        { step: '02', text: 'Agendamos uma conversa objetiva de 30 minutos.' },
        { step: '03', text: 'Você recebe escopo enxuto, prazo e investimento.' },
      ],
    },
    footer: {
      taglineTop: 'Engenharia Criativa',
      taglineBottom: 'Softwares do futuro, agora para você.',
      rights: '© 2027 AION Engenharia Criativa. Todos os direitos reservados.',
      remote: 'Atendimento remoto · Brasil e exterior',
      languages: 'Português · Inglês · Francês · Espanhol',
      backToTop: 'Voltar ao topo',
    },
  },

  en: {
    nav: {
      home: 'Home',
      solutions: 'Solutions',
      process: 'Process',
      contact: 'Contact',
      cta: 'Start project',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      brandSub: 'Creative Engineering',
      headlineLine1: 'Future software,',
      headlineAccent: 'ready for you now.',
      description:
        'We build mobile apps, online sales solutions, and tailored systems for clinics and businesses — designed to unlock workflows, simplify everyday routines, and help your business grow.',
      primaryCta: 'Request assessment',
      secondaryCta: 'Explore solutions',
      highlights: [
        {
          value: '100% tailored',
          detail: 'Every project starts from your real needs, with zero templates or bloat',
        },
        {
          value: 'Fast delivery',
          detail: 'Working first versions starting in 2 weeks',
        },
        {
          value: 'Built to last',
          detail: 'Lightweight, secure software ready to grow alongside your business',
        },
      ],
    },
    capabilities: {
      kicker: 'Tailored solutions',
      heading: 'Simple for everyday use, with technology and AI only where it counts',
      prevLabel: 'Previous solution',
      nextLabel: 'Next solution',
      disciplines: [
        {
          id: 'apps',
          number: '01',
          title: 'Custom Apps',
          tagLine: '01 · iOS · Android · Web',
          footerNote: 'First release in 2 to 4 weeks',
          ctaLabel: 'Plan an app',
          summary:
            'Fast mobile apps crafted for your customers or team.',
          modules: [
            {
              id: 'apps-clientes',
              label: 'For Customers',
              highlight: 'Fast & intuitive',
              description:
                'Clean screens, easy login, and alerts for everyday use.',
            },
            {
              id: 'apps-equipe',
              label: 'For Your Team',
              highlight: 'Mobile operations',
              description:
                'Field, store, or internal workflows live from any phone.',
            },
            {
              id: 'apps-pix',
              label: 'Sales & Payments',
              highlight: 'Fast checkout',
              description:
                'Orders, subscriptions, and instant in-app checkout.',
            },
          ],
        },
        {
          id: 'vendas',
          number: '02',
          title: 'Menus, Shops & Online Sales',
          tagLine: '02 · WhatsApp · Instagram · Web',
          footerNote: 'Integrated with WhatsApp & Instagram',
          ctaLabel: 'Plan online sales',
          summary:
            'Digital menus and shops linked straight to WhatsApp & Instagram.',
          modules: [
            {
              id: 'vendas-cardapio',
              label: 'Digital Menus',
              highlight: 'WhatsApp orders',
              description:
                'Photos, add-ons, and totals sent ready to your WhatsApp.',
            },
            {
              id: 'vendas-loja',
              label: 'Online Shops',
              highlight: 'Instagram-ready',
              description:
                'Your own catalog and checkout built for Instagram bio.',
            },
            {
              id: 'vendas-fluxo',
              label: 'Orders & Stock',
              highlight: 'Smooth service',
              description:
                'Instant confirmations, organized orders, and live stock.',
            },
          ],
        },
        {
          id: 'sistemas',
          number: '03',
          title: 'Specialized Systems',
          tagLine: '03 · Clinics · Business · Custom',
          footerNote: 'Tailored to streamline your routine',
          ctaLabel: 'Plan my system',
          summary:
            'From clinic and hospital software to tailored systems that streamline what slows down your routine.',
          modules: [
            {
              id: 'sis-clinicas',
              label: 'Clinics & Hospitals',
              highlight: 'Unified routine',
              description:
                'End-to-end clinical workflow support: unified records, online booking, confirmations, and care management.',
            },
            {
              id: 'sis-recepcao',
              label: 'Front Desk & Check-in',
              highlight: 'Faster intake',
              description:
                'Agile reception with quick registration, pre-arrival check-in, queue control, and shorter wait times.',
            },
            {
              id: 'sis-empresas',
              label: 'Tailored for Business',
              highlight: 'Higher efficiency',
              description:
                'Custom solutions built around your real business needs — streamlining workflows and removing rework.',
            },
          ],
        },
      ],
    },
    process: {
      kicker: 'How we work',
      heading: 'Creative engineering from first sketch to launch',
      description:
        'AION combines product design and agile development without bureaucracy: short cycles, direct communication, and software built to match your pace — from digital menus to clinic systems powered by AI.',
      cta: 'Discuss your project',
      panelTitle: 'Four predictable stages, zero black box',
      steps: [
        {
          number: '01',
          title: 'Discovery & Scope',
          duration: 'Days 1 to 3',
          summary:
            'We map your workflow, prioritize what creates immediate value, and define a lean architecture to move fast.',
          deliverables: [
            'Impact-prioritized lean project scope',
            'Clear delivery roadmap and investment plan',
          ],
        },
        {
          number: '02',
          title: 'Design & Prototype',
          duration: 'Week 1',
          summary:
            'We validate screens and flows in a clickable prototype styled to your brand before building the full system.',
          deliverables: [
            'Interactive prototype approved with you',
            'Responsive interface crafted for desktop and mobile',
          ],
        },
        {
          number: '03',
          title: 'Agile Build',
          duration: 'Weeks 2 to 4',
          summary:
            'We ship frequent, demonstrable increments so your first version goes live in just a few weeks.',
          deliverables: [
            'Continuously updated preview environment',
            'Real integrations with WhatsApp, Instagram, AI, and payments',
          ],
        },
        {
          number: '04',
          title: 'Launch & Evolution',
          duration: 'Ongoing',
          summary:
            'We deploy with close hands-on support, monitored reliability, and continuous feature evolution on demand.',
          deliverables: [
            'Guided launch and team onboarding',
            'Technical support and new capabilities as you grow',
          ],
        },
      ],
    },
    contact: {
      kicker: 'Start a conversation',
      heading: 'Tell us what you need to build',
      description:
        'Pick the areas you need and share the essentials — we will map out the right path together.',
      selectedLabel: 'Selected pillars',
      stageLabel: 'Stage',
      timelineLabel: 'Timeline',
      disciplinesQuestion: 'What would you like to build with AION?',
      stageOptions: ['New idea', 'Improve what I have', 'Automate routine'],
      timelineOptions: ['Up to 1 month', '1 to 3 months', 'Ongoing partner'],
      nameLabel: 'Full name *',
      namePlaceholder: 'e.g., Alex Morgan',
      emailLabel: 'Email *',
      emailPlaceholder: 'alex@company.com',
      companyLabel: 'Business or profession',
      companyPlaceholder: 'e.g., Clinic, shop, or service',
      phoneLabel: 'WhatsApp / Phone',
      phonePlaceholder: '+1 (555) 000-0000',
      messageLabel: 'Tell us a bit about what you need *',
      messagePlaceholder:
        'Share how you work today and what you want to make easier (sales, booking, mobile app, or support).',
      privacyNote: 'Your details are used solely to respond to this inquiry.',
      submitLabel: 'Send brief',
      sendingLabel: 'Sending brief...',
      openEmailFallback: 'Open in my email app',
      sendErrorNote:
        'Automatic delivery could not complete right now. You can open the pre-filled email below or copy the summary.',
      successBadge: 'Brief received successfully',
      successThanks: 'Thank you',
      successBodyPrefix: 'We received your project brief for',
      successBodyMiddle: 'Our team will get in touch',
      successBodySuffix: 'within 1 business day.',
      copySummary: 'Copy brief summary',
      copiedSummary: 'Summary copied',
      sendAnother: 'Send another inquiry',
      errors: {
        disciplines: 'Select at least one option above.',
        name: 'Please enter your full name.',
        email: 'Please enter a valid email address.',
        phone: 'Enter a valid phone number or leave blank.',
        message: 'Please briefly describe your goal (at least 15 characters).',
      },
      briefingHeader: 'Project Brief — AION Creative Engineering',
      nextSteps: [
        { step: '01', text: 'We review your context within 1 business day.' },
        { step: '02', text: 'We propose a focused 30-minute discovery call.' },
        { step: '03', text: 'You get a lean scope, timeline, and clear estimate.' },
      ],
    },
    footer: {
      taglineTop: 'Creative Engineering',
      taglineBottom: 'Future software, ready for you now.',
      rights: '© 2027 AION Creative Engineering. All rights reserved.',
      remote: 'Remote studio · Brazil & abroad',
      languages: 'Portuguese · English · French · Spanish',
      backToTop: 'Back to top',
    },
  },
};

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
  shortLabel: string;
  tagLine: string;
  aiNote: string;
  footerNote: string;
  ctaLabel: string;
  summary: string;
  modules: ModuleScenario[];
  deliverables: string[];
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
    indexLabel: string;
    prevLabel: string;
    nextLabel: string;
    aiIncludedLabel: string;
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
    noneSelected: string;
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
        'Criamos aplicativos, lojinhas, cardápios digitais e sistemas sob medida — usando inteligência artificial onde realmente ajuda sua operação a ganhar tempo e vender melhor.',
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
      indexLabel: 'Frentes de atuação',
      prevLabel: 'Solução anterior',
      nextLabel: 'Próxima solução',
      aiIncludedLabel: 'IA quando fizer sentido',
      disciplines: [
        {
          id: 'apps',
          number: '01',
          title: 'Apps Sob Medida',
          shortLabel: 'Apps',
          tagLine: '01 · iOS · Android · Com IA',
          aiNote: 'IA opcional: respostas rápidas e sugestões dentro do app.',
          footerNote: 'Primeira versão em 2 a 4 semanas',
          ctaLabel: 'Planejar aplicativo',
          summary:
            'Aplicativos rápidos e fáceis de usar no celular para o seu negócio — com inteligência artificial integrada para melhorar a experiência do seu cliente.',
          modules: [
            {
              id: 'apps-uso',
              label: 'Uso no Dia a Dia',
              highlight: 'Rápido e intuitivo',
              description:
                'Telas claras e leves pensadas para seus clientes ou sua equipe usarem no celular sem complicação.',
            },
            {
              id: 'apps-ia',
              label: 'IA no App',
              highlight: 'Assistente integrado',
              description:
                'Respostas inteligentes, sugestões personalizadas e preenchimento automático dentro do próprio aplicativo.',
            },
            {
              id: 'apps-pix',
              label: 'Vendas e Pix',
              highlight: 'Checkout ágil',
              description:
                'Login seguro, notificações e pagamentos diretos por Pix ou cartão sem fricção.',
            },
          ],
          deliverables: [
            'Funciona no iPhone, Android e navegador',
            'IA integrada ao fluxo do aplicativo',
            'Publicação assistida e suporte contínuo',
          ],
        },
        {
          id: 'vendas',
          number: '02',
          title: 'Cardápios, Lojinhas & Vendas',
          shortLabel: 'Vendas Online',
          tagLine: '02 · WhatsApp · Instagram · Com IA',
          aiNote: 'IA opcional: tira dúvidas e organiza pedidos no WhatsApp.',
          footerNote: 'Integrado ao WhatsApp e Instagram',
          ctaLabel: 'Planejar vendas online',
          summary:
            'Cardápios digitais, lojinhas virtuais e sites conectados ao WhatsApp e Instagram da sua empresa — com IA ajudando a atender e fechar mais pedidos.',
          modules: [
            {
              id: 'vendas-cardapio',
              label: 'Cardápios Digitais',
              highlight: 'Pedido no WhatsApp',
              description:
                'Cardápio rápido no celular com fotos, adicionais e valor calculado na hora — o pedido chega pronto no seu WhatsApp.',
            },
            {
              id: 'vendas-loja',
              label: 'Lojinhas Online',
              highlight: 'Pronta pro Instagram',
              description:
                'Catálogo próprio com carrinho, Pix e link ideal para a bio e stories do Instagram, sem taxas abusivas.',
            },
            {
              id: 'vendas-ia',
              label: 'Atendimento com IA',
              highlight: '24h no WhatsApp',
              description:
                'Responde perguntas frequentes, sugere itens e agiliza o atendimento sem perder o toque humano.',
            },
          ],
          deliverables: [
            'Pedidos formatados direto no WhatsApp',
            'Vitrine pronta para o link da bio do Instagram',
            'IA ajudando a responder e vender mais',
          ],
        },
        {
          id: 'sistemas',
          number: '03',
          title: 'Sistemas Especializados & Atendimento',
          shortLabel: 'Sistemas & Laudos',
          tagLine: '03 · Clínicas · Laudos · Atendimento',
          aiNote: 'IA opcional: resume atendimentos e automatiza confirmações.',
          footerNote: 'Desenhado para a sua área de atuação',
          ctaLabel: 'Planejar sistema especializado',
          summary:
            'Sistemas sob medida para clínicas, consultórios e especialistas — atendimento ao cliente, prontuários, laudos e agenda em um só lugar.',
          modules: [
            {
              id: 'sis-laudos',
              label: 'Prontuários e Laudos',
              highlight: 'Sem papelada',
              description:
                'Registros, laudos e documentos do cliente organizados e gerados em PDF com a cara do seu negócio.',
            },
            {
              id: 'sis-atendimento',
              label: 'Atendimento ao Cliente',
              highlight: 'Histórico completo',
              description:
                'Ficha completa, evolução dos atendimentos, anexos e acompanhamento organizado para a sua especialidade.',
            },
            {
              id: 'sis-agenda',
              label: 'Agenda e WhatsApp',
              highlight: 'Menos faltas',
              description:
                'Marcação simples pelo celular com confirmação de horários e lembretes automáticos enviados no WhatsApp.',
            },
          ],
          deliverables: [
            'Prontuários, laudos e documentos em PDF',
            'Fluxo sob medida para a sua especialidade',
            'Agenda integrada e avisos no WhatsApp',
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
        'Respondemos em até 1 dia útil com uma proposta de conversa objetiva de 30 minutos — direto ao escopo e às possibilidades.',
      selectedLabel: 'Frentes selecionadas',
      noneSelected: 'Nenhuma selecionada',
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
      successBodyMiddle: 'Nossa equipe entrará em contato pelo e-mail',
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
        'We build mobile apps, online shops, digital menus, and tailored systems — applying AI where it genuinely saves time and helps your business sell better.',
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
      indexLabel: 'Engineering pillars',
      prevLabel: 'Previous solution',
      nextLabel: 'Next solution',
      aiIncludedLabel: 'AI where it helps',
      disciplines: [
        {
          id: 'apps',
          number: '01',
          title: 'Custom Apps',
          shortLabel: 'Apps',
          tagLine: '01 · iOS · Android · With AI',
          aiNote: 'Optional AI: smart replies and suggestions inside the app.',
          footerNote: 'First release in 2 to 4 weeks',
          ctaLabel: 'Plan an app',
          summary:
            'Fast, easy-to-use mobile apps crafted for your business — with built-in AI that makes every customer interaction smoother.',
          modules: [
            {
              id: 'apps-uso',
              label: 'Everyday Ease',
              highlight: 'Mobile-first',
              description:
                'Clean, lightweight screens built so your customers or team can use them effortlessly every day.',
            },
            {
              id: 'apps-ia',
              label: 'AI Inside',
              highlight: 'Smart assistant',
              description:
                'Helpful answers, smart suggestions, and automatic form-filling built right into the app.',
            },
            {
              id: 'apps-pix',
              label: 'Sales & Payments',
              highlight: 'Fast checkout',
              description:
                'Secure login, notifications, and smooth instant payments right from the phone.',
            },
          ],
          deliverables: [
            'Works on iPhone, Android, and web',
            'AI built naturally into the app experience',
            'Guided store launch and ongoing support',
          ],
        },
        {
          id: 'vendas',
          number: '02',
          title: 'Menus, Shops & Online Sales',
          shortLabel: 'Online Sales',
          tagLine: '02 · WhatsApp · Instagram · With AI',
          aiNote: 'Optional AI: answers questions and organizes WhatsApp orders.',
          footerNote: 'Integrated with WhatsApp & Instagram',
          ctaLabel: 'Plan online sales',
          summary:
            'Digital menus, online shops, and storefronts connected to your WhatsApp and Instagram — with AI helping reply faster and close more orders.',
          modules: [
            {
              id: 'vendas-cardapio',
              label: 'Digital Menus',
              highlight: 'WhatsApp orders',
              description:
                'Fast mobile menu with photos, add-ons, and automatic totals — formatted orders land straight in your WhatsApp.',
            },
            {
              id: 'vendas-loja',
              label: 'Online Shops',
              highlight: 'Instagram-ready',
              description:
                'Your own catalog with cart and instant checkout made for Instagram bio and stories, without heavy fees.',
            },
            {
              id: 'vendas-ia',
              label: 'AI Support',
              highlight: '24/7 on WhatsApp',
              description:
                'Answers common questions, suggests items, and speeds up customer replies while keeping a human touch.',
            },
          ],
          deliverables: [
            'Clean formatted orders sent straight to WhatsApp',
            'Storefront tailored for Instagram bio and stories',
            'AI helping reply to customers and boost sales',
          ],
        },
        {
          id: 'sistemas',
          number: '03',
          title: 'Specialized Systems & Client Care',
          shortLabel: 'Systems & Records',
          tagLine: '03 · Clinics · Records · Client Care',
          aiNote: 'Optional AI: summarizes visits and automates confirmations.',
          footerNote: 'Designed around your field of work',
          ctaLabel: 'Plan specialized system',
          summary:
            'Tailored systems for clinics, practices, and specialists — client care, records, reports, and scheduling all in one place.',
          modules: [
            {
              id: 'sis-laudos',
              label: 'Records & Reports',
              highlight: 'Paperless',
              description:
                'Client records, reports, and branded PDF documents organized and generated in just a few clicks.',
            },
            {
              id: 'sis-atendimento',
              label: 'Client Care',
              highlight: 'Full history',
              description:
                'Complete client profiles, session notes, file attachments, and organized follow-ups tailored to your specialty.',
            },
            {
              id: 'sis-agenda',
              label: 'Booking & WhatsApp',
              highlight: 'Fewer no-shows',
              description:
                'Easy mobile scheduling paired with automatic appointment confirmations and reminders on WhatsApp.',
            },
          ],
          deliverables: [
            'Client records, reports, and branded PDFs',
            'Built around the nuances of your specialty',
            'Integrated scheduling and WhatsApp reminders',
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
        'We reply within 1 business day with a focused 30-minute call proposal — straight to scope and practical options.',
      selectedLabel: 'Selected pillars',
      noneSelected: 'None selected',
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
      successBodyMiddle: 'Our team will reach out via',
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

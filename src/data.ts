export const openingData = {
  titlePrefix: "Retrospectiva 2026 & Planejamento",
  titleHighlight: "2027 (jan–jun)",
  client: "Mansão Marion × V4 Company"
};

export interface ProjectInfoItem {
  label: string;
  detail: string;
}

export interface TimelineMilestoneItem {
  month: string;
  title: string;
  description: string;
}

export const projectOverviewData = {
  eyebrow: "00 · Ficha do Projeto & Linha do Tempo",
  title: "Ficha do Projeto & Linha do Tempo 2026",
  subtitle: "Contexto da conta, decisores, squad V4 e marcos de março a novembro de 2026.",
  projectInfo: [
    {
      label: "Cliente",
      detail: "Mansão Marion — eventos sociais e corporativos de alto padrão, Vila Maria (ZN/SP) e Guarulhos"
    },
    {
      label: "Decisores",
      detail: "Gilmara Carmo e Marcelo Achterberg · Gabi e Mari (vendas) · Sabrina (videomaker)"
    },
    {
      label: "Squad V4",
      detail: "Andreas, Manu, Giovanna, Duda (CRM), Stefanato"
    },
    {
      label: "Início",
      detail: "Março/2026"
    },
    {
      label: "Escopo",
      detail: "Meta, Google (Search, Perfil da Empresa, YouTube), Kommo, vídeos, criativos, LPs B2C e B2B, check-ins quinzenais"
    }
  ] as ProjectInfoItem[],
  timeline: [
    {
      month: "Mar",
      title: "Início",
      description: "primeiras campanhas e treinamento do Kommo."
    },
    {
      month: "Abr",
      title: "LP de Aniversário",
      description: "e funil estruturado."
    },
    {
      month: "Mai",
      title: "\"Em Nome do Amor\"",
      description: "194 conversas a R$ 3,23–4,00; parcelamento em 12x."
    },
    {
      month: "Jun",
      title: "Recorde",
      description: "1.019 conversas no Meta a R$ 8,24."
    },
    {
      month: "Jul",
      title: "Oferta R$ 16.980 com 3 itens",
      description: "captação no Marion Up."
    },
    {
      month: "Ago",
      title: "10 contratos",
      description: "em degustações."
    },
    {
      month: "Set",
      title: "Automação de repescagem",
      description: "no Kommo."
    },
    {
      month: "Out",
      title: "LP Corporativa e Black 10 (R$ 22.980)",
      description: "17 contratos no mês."
    },
    {
      month: "Nov",
      title: "Black Friday campeã",
      description: "(R$ 16,75/lead); planilha R$ 435,7 mil · Kommo (156 vendas ganhas): R$ 2.975.663."
    }
  ] as TimelineMilestoneItem[]
};

export interface PerformanceBarMetric {
  label: string;
  metaValue: string;
  googleValue: string;
  metaShare: number; // 0-100 visual share for comparative bar
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
  subLabel?: string;
}

export interface TastingRow {
  month: string;
  scheduled: string;
  attended: string;
  contracts: string;
}

export const performance2026Data = {
  eyebrow: "01 · Faturamento, Contas de Mídia & Resultados de 2026",
  title: "Faturamento, Contas de Mídia & Resultados de 2026",
  subtitle: "Indicadores de 01/03 a 04/12/2026 · Meta Ads (Marion | ADS) e Google Ads (Mansão Marion | ADS).",
  featuredRevenue: {
    eyebrow: "Faturamento 2026 · Kommo (Vendas Ganhas)",
    numericValue: 2975663,
    decimals: 0,
    prefix: "R$ ",
    suffix: "",
    unitNote: "156 vendas ganhas no Kommo (cards apontados como venda ganha) · Planilha: R$ 435,7 mil (26/11). Cada contrato (R$ 16.980–22.980) paga 2–3 semanas de mídia.",
    goalPercent: 100,
    goalLabel: "Total em mídia: ~R$ 104,7 mil · 6.000+ leads"
  },
  channelComparison: {
    title: "Meta Ads (Marion | ADS) × Google Ads (Mansão Marion | ADS) · 01/03–04/12",
    subtitle: "Total: ~R$ 104,7 mil em mídia · 6.000+ leads",
    rows: [
      {
        label: "Investimento",
        metaValue: "R$ 65.268,67",
        googleValue: "R$ 39.400,18",
        metaShare: 62
      },
      {
        label: "Impressões",
        metaValue: "~3.198.000",
        googleValue: "1.333.328",
        metaShare: 71
      },
      {
        label: "Alcance",
        metaValue: "1.573.036",
        googleValue: "—",
        metaShare: 100
      },
      {
        label: "Cliques / CTR",
        metaValue: "60.467 / 1,89%",
        googleValue: "25.494 / 1,91%",
        metaShare: 70
      },
      {
        label: "CPC",
        metaValue: "R$ 1,08",
        googleValue: "R$ 1,55",
        metaShare: 41
      }
    ] as PerformanceBarMetric[],
    conversionsSummary: {
      meta: "Retargeting 1.713 · Sale 23/07 1.657 · Casamento/Aniversário 1.355 · Namorados 428 · Black 104 · Confraternização 108",
      google: "8.501 conversões (R$ 4,63)"
    }
  },
  cards: [
    {
      label: "Investimento Total",
      value: "~R$ 104,7 mil",
      detail: "Meta R$ 65.268,67 · Google R$ 39.400,18",
      fillPercent: 62,
      subLabel: "01/03–04/12"
    },
    {
      label: "Volume de Leads",
      value: "6.000+",
      detail: "Captação consolidada em mídia paga",
      fillPercent: 88,
      subLabel: "Meta + Google"
    },
    {
      label: "Impressões",
      value: "~4,53 mi",
      detail: "Meta ~3.198.000 · Google 1.333.328",
      fillPercent: 71
    },
    {
      label: "Alcance Meta",
      value: "1.573.036",
      detail: "Google: —",
      fillPercent: 100
    },
    {
      label: "Cliques / CTR",
      value: "85.961",
      detail: "Meta 60.467 (1,89%) · Google 25.494 (1,91%)",
      fillPercent: 70,
      subLabel: "CPC R$ 1,08 / R$ 1,55"
    },
    {
      label: "Conversões Google",
      value: "8.501",
      detail: "R$ 4,63 por conversão",
      fillPercent: 78,
      subLabel: "Meta: 5.365+ por evento"
    }
  ] as PerformanceCardMetric[],
  tastings: {
    title: "Degustações — Agendadas, Presentes & Contratos",
    rows: [
      { month: "Agosto", scheduled: "86", attended: "42 (48,8%)", contracts: "10" },
      { month: "Setembro", scheduled: "69", attended: "36 (52,2%)", contracts: "5" },
      { month: "Outubro", scheduled: "74", attended: "38 (51,4%)", contracts: "8 (17 na casa)" },
      { month: "Novembro (3 semanas)", scheduled: "—", attended: "—", contracts: "8" }
    ] as TastingRow[]
  },
  pendingConfirmation:
    "Faturamento mês a mês de 2026 e quanto veio do digital; conciliação Kommo × planilha; contratos por produto (casamento, 15 anos, aniversário, corporativo); ROAS por mês; dezembro."
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualStat: string;
  visualPercent: number;
  imageSrc?: string;
  imageAlt?: string;
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "02 · Criativos Campeões, Provas Visuais & Estratégias",
  title: "Criativos Campeões & Estratégias que Deram Certo",
  subtitle: "Peças, ofertas e canais com maior eficiência de qualificação e conversão em 2026.",
  creatives: [
    {
      id: "win-casamento",
      badge: "Criativo #01",
      title: "Buffet para Casamento — R$ 16.980",
      offerTested: "Estático com preço transparente (R$ 16.980 para 100 pessoas + Pista Paris Black, Letreiro Love e Projetor 5h).",
      visualStat: "234 conversões",
      visualPercent: 85,
      imageSrc: "/assets/aistudio/image_cc34b39e.png",
      imageAlt: "Criativo estático Buffet para Casamento R$ 16.980 Mansão Marion",
      metrics: [
        { label: "CTR", value: "0,93%" },
        { label: "CPL", value: "R$ 11,36" },
        { label: "Conversões", value: "234" }
      ]
    },
    {
      id: "win-debutante",
      badge: "Criativo #02",
      title: "Aniversário Debutante — R$ 16.980",
      offerTested: "Estático com preço transparente (R$ 16.980 para 100 pessoas + Pista Paris Black, Letreiro #15 ou Love e Projetor 5h).",
      visualStat: "CPL R$ 7,42",
      visualPercent: 94,
      imageSrc: "/assets/aistudio/image_ff8c8a05.png",
      imageAlt: "Criativo estático Aniversário Debutante R$ 16.980 Mansão Marion",
      metrics: [
        { label: "CTR", value: "0,69%" },
        { label: "CPL", value: "R$ 7,42" },
        { label: "Conversões", value: "378" }
      ]
    },
    {
      id: "win-videos-salao",
      badge: "Criativo #03",
      title: "Vídeo com Apresentadora no Salão",
      offerTested: "Gravação real no salão montado (\"Sua confraternização merece uma experiência inesquecível!\") — maior retenção e desejo.",
      visualStat: "CTR 1,43%",
      visualPercent: 88,
      imageSrc: "/assets/aistudio/image_92ac5039.png",
      imageAlt: "Criativo em vídeo com apresentadora no salão Mansão Marion",
      metrics: [
        { label: "CTR", value: "1,43%" },
        { label: "CPL", value: "R$ 13,86" },
        { label: "Conversões", value: "85" }
      ]
    }
  ] as CreativeWin[],
  businessContext: {
    eyebrow: "Falta Levantar / Confirmar",
    title: "Provas Visuais & Detalhamento Pendente",
    highlights: [
      {
        label: "Provas Visuais",
        value: "Prints/links dos estáticos e vídeos campeões."
      },
      {
        label: "Leitura Granular",
        value: "Métricas por peça; bairros/cidades com menor custo por contrato."
      }
    ]
  }
};

export interface LearningBulletItem {
  title: string;
  detail: string;
}

export const learningsSectionData = {
  eyebrow: "03 · Aprendizados",
  title: "O que Funcionou × O que Não Funcionou",
  subtitle: "Lições práticas consolidadas ao longo das campanhas e do funil comercial de 2026.",
  worked: [
    {
      title: "Preço aberto no anúncio",
      detail:
        "\"A partir de R$ 14.980\" e depois \"R$ 16.980 com 3 itens\" (pista Paris, letreiro e telão) foi o melhor filtro de qualificação da conta e tirou os curiosos sem orçamento."
    },
    {
      title: "Vídeos com apresentadora no salão montado",
      detail:
        "Atratividade e volume de interação bem acima das peças estáticas."
    }
  ] as LearningBulletItem[],
  didNotWork: [
    {
      title: "Pacotes econômicos (Cardápio Azaleia, R$ 11.980–13.980)",
      detail:
        "Atraíram clientes que querem buffet de luxo a preço de custo, apertaram a margem e geraram atrito no pós-venda."
    },
    {
      title: "Faltas nas degustações",
      detail:
        "Cerca de metade dos agendados não aparece; ausência de estrutura de follow-up."
    }
  ] as LearningBulletItem[],
  bottleneck: "~50% de faltas nas degustações e atendimento sem cadência (8h/24h/48h).",
  pendingConfirmation:
    "Custo dos testes com pacotes econômicos; taxa de comparecimento por dia/horário; motivos de perda após degustação."
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export const projectTimeline2026Data = {
  eyebrow: "04 · Volume de Entregas 2026",
  title: "Volume de Entregas 2026",
  subtitle: "Consolidado das entregas realizadas ao longo da parceria em 2026.",
  phases: [
    {
      label: "Reuniões & Presenciais",
      value: "22",
      detail: "16 check-ins, 5 técnicas e 1 visita ao salão"
    },
    {
      label: "Frentes de Campanha",
      value: "14",
      detail: "7 no Meta e 7 no Google, com 5 ofertas testadas"
    },
    {
      label: "Reportes de Performance",
      value: "19",
      detail: "14 atualizações semanais e 5 relatórios de tráfego"
    },
    {
      label: "Funil Reativado no CRM",
      value: "R$ 3,5 mi",
      detail: "210 leads redistribuídos e repescagem automática"
    },
    {
      label: "Páginas de Conversão",
      value: "2 LPs",
      detail: "Aniversário e Corporativo"
    },
    {
      label: "Materiais & Treinamentos",
      value: "10+",
      detail: "Roteiros, vídeos, painel de scripts, ROPRE e forecast"
    }
  ] as TimelinePhaseItem[]
};

export interface MixSegmentItem {
  label: string;
  percent: number;
}

export interface InnovationIdeaItem {
  id: string;
  marker: '↺' | '★';
  markerLabel: string;
  title: string;
  copy: string;
  problem: string;
  idea: string;
  impact: string;
  clientNeed: string;
}

export interface InnovationFrontGroup {
  id: string;
  layer: 'Dinheiro Rápido' | 'Crescimento';
  layerNote: string;
  frontTitle: string;
  ideas: InnovationIdeaItem[];
}

export const goals2027Data = {
  eyebrow: "05 · Visão 2027, Metas & Novas Ideias",
  title: "Visão 2027, Metas & Novas Ideias",
  expansion: {
    targetRangeLabel: "R$ 450–500 mil/mês",
    numericTarget: 500,
    mediaBudgetLabel: "Com mídia de R$ 12–16 mil/mês",
    longTermTarget: "Meta longa de R$ 1 milhão via tráfego",
    scaleCriterion: "+15% de verba quando o custo por contrato ficar < R$ 3.500 por 2 meses.",
    attendanceImpact: "Elevar o comparecimento de ~50% para 65% vale ~+5 contratos/mês sem mais mídia.",
    campaignAttributionNote: "Faturamento atribuído diretamente às campanhas."
  },
  proposedMix: {
    eyebrow: "Desdobramento Proposto",
    title: "Composição de Receita por Produto",
    subtitle: "Distribuição estratégica entre eventos sociais, corporativos e locação de salas.",
    segments: [
      { label: "Casamentos", percent: 45 },
      { label: "15 Anos", percent: 20 },
      { label: "Corporativo + Salas", percent: 20 },
      { label: "Aniversários", percent: 15 }
    ] as MixSegmentItem[]
  },
  newIdeasSection: {
    eyebrow: "Inovações 2027 · Dinheiro Rápido & Crescimento",
    title: "R$ 3,5 mi na mesa + 50% de cadeiras vazias = a maior oportunidade de 2027 já está dentro de casa.",
    legend: "↺ Retomada com nova roupagem  ·  ★ Nova iniciativa 2027",
    layers: [
      {
        layer: "Dinheiro Rápido",
        layerNote: "Não dependem de mais verba em mídia — capturam receita que já está dentro da operação.",
        fronts: [
          {
            id: "frente-1",
            layer: "Dinheiro Rápido",
            layerNote: "Não dependem de mais verba",
            frontTitle: "Frente 1 · Converter melhor o que já chega (sem gastar mais em mídia)",
            ideas: [
              {
                id: "protocolo-degustacao",
                marker: "↺",
                markerLabel: "Evolução 2026",
                title: "Protocolo Degustação 65%",
                copy: "“Hoje metade das degustações agendadas fica com a cadeira vazia. Se subirmos o comparecimento de 50% para 65%, são cerca de 5 contratos a mais por mês, perto de R$ 85 mil, sem investir 1 real a mais em anúncio.”",
                problem: "Metade (~50%) das degustações agendadas fica com a cadeira vazia.",
                idea: "Confirmação 24h antes, lembrete no dia, vídeo do cardápio que o casal vai provar e cadência de 8h/24h/48h depois da degustação.",
                impact: "~+5 contratos/mês (≈ R$ 85 mil/mês) sem investir R$ 1 a mais em anúncio.",
                clientNeed: "Vídeo curto do cardápio e execução da régua de confirmação + follow-up 8h/24h/48h."
              },
              {
                id: "cofre-oportunidades",
                marker: "↺",
                markerLabel: "Evolução 2026",
                title: "Cofre de Oportunidades",
                copy: "“A Mansão já tem R$ 3,5 milhões em casais que demonstraram interesse. Não precisamos achar gente nova, precisamos voltar a conversar com quem já levantou a mão.”",
                problem: "R$ 3,5 milhões em oportunidades já captadas parados no funil do Kommo.",
                idea: "Transformar a repescagem automática em campanha trimestral de reativação dos R$ 3,5 mi parados no Kommo, com gatilho por onda: data disponível, condição especial ou convite para o Marion Up.",
                impact: "Conversão direta sobre R$ 3,5 mi em pipeline já pago sem custo novo de mídia.",
                clientNeed: "Definição de datas disponíveis, condição especial da onda e agenda do Marion Up."
              }
            ]
          }
        ] as InnovationFrontGroup[]
      },
      {
        layer: "Crescimento",
        layerNote: "Novas fontes de receita, ocupação de calendário ocioso, autoridade real e indicações rastreadas.",
        fronts: [
          {
            id: "frente-2",
            layer: "Crescimento",
            layerNote: "Novas fontes de receita",
            frontTitle: "Frente 2 · Novas fontes de receita",
            ideas: [
              {
                id: "calendario-vivo",
                marker: "★",
                markerLabel: "Nova em 2027",
                title: "Calendário Vivo (datas ociosas)",
                copy: "“Uma data vazia é receita que nunca volta. Vamos vender o calendário como um hotel vende quartos: o que está livre vira oferta.”",
                problem: "Datas livres próximas (sextas, domingos e baixa temporada) expiram sem geração de caixa.",
                idea: "Campanha mensal com as datas livres dos próximos 90 dias (sextas, domingos, baixa temporada) e uma condição exclusiva para essas datas.",
                impact: "Monetização recorrente de datas ociosas antes que saiam da janela de venda.",
                clientNeed: "Mapa mensal de datas livres dos próximos 90 dias e condição exclusiva aprovada."
              },
              {
                id: "salas-hora",
                marker: "↺",
                markerLabel: "Evolução 2026",
                title: "Salas por Hora",
                copy: "“O mesmo espaço gera caixa de segunda a quinta. É receita nova com o custo fixo que vocês já têm.”",
                problem: "Estrutura subutilizada de segunda a quinta em dias sem evento social.",
                idea: "Locação para reuniões, workshops e treinamentos em dias sem evento, com Google e LP própria.",
                impact: "Nova fonte de receita B2B em dias úteis aproveitando o custo fixo já existente.",
                clientNeed: "Tabela de preço por hora das salas e fotos dos ambientes montados para empresas."
              },
              {
                id: "prevenda-confra",
                marker: "★",
                markerLabel: "Nova em 2027",
                title: "Pré-venda de Confraternização 2027",
                copy: "“Em 2026 vendemos confraternização em cima da hora. Em 2027 entramos em dezembro com a agenda cheia e o caixa adiantado.”",
                problem: "Vendas de confraternização concentradas em cima da hora no fim do ano.",
                idea: "Abrir em junho/julho a reserva das festas de fim de ano das empresas, com condição especial para quem fechar antes de agosto.",
                impact: "Agenda de dezembro preenchida com antecedência e caixa adiantado já no 2º semestre.",
                clientNeed: "Pacotes corporativos de fim de ano definidos e condição antecipada até agosto."
              }
            ]
          },
          {
            id: "frente-3",
            layer: "Crescimento",
            layerNote: "Marca, autoridade e indicação",
            frontTitle: "Frente 3 · Marca, autoridade e indicação",
            ideas: [
              {
                id: "noite-vira-anuncio",
                marker: "★",
                markerLabel: "Nova em 2027",
                title: "A Noite Vira Anúncio",
                copy: "“Cada casamento realizado gera os criativos que vendem o próximo. É prova real, não banco de imagem.”",
                problem: "Baixa recorrência de provas sociais reais captadas no auge emocional dos eventos.",
                idea: "Captação de depoimentos e vídeos curtos no próprio evento (entrada dos noivos, pista, reação dos convidados), com autorização em contrato.",
                impact: "Acervo contínuo de criativos de alta retenção que elevam desejo e reduzem CPL.",
                clientNeed: "Cláusula de autorização de imagem em contrato e captação rápida durante as festas."
              },
              {
                id: "rede-parceiros",
                marker: "★",
                markerLabel: "Nova em 2027",
                title: "Rede de Parceiros",
                copy: "“Esses profissionais já estão na frente dos noivos antes de nós. Com rastreio, sabemos quem traz contrato e premiamos quem gera resultado.”",
                problem: "Indicações de fornecedores acontecem sem rastreamento nem programa estruturado.",
                idea: "Cerimonialistas, fotógrafos e assessorias com link e código próprio, aproveitando os encontros trimestrais na Marion (↺).",
                impact: "Canal orgânico de indicações qualificadas com atribuição direta de contratos.",
                clientNeed: "Lista de parceiros prioritários e definição da premiação por contrato fechado."
              }
            ]
          }
        ] as InnovationFrontGroup[]
      }
    ]
  }
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  number: string;
  title: string;
  period: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle: string;
  campaigns: CampaignCardItem[];
}

export const campaignsSchedule2027Data = {
  eyebrow: "06 · Plano de Campanhas — Janeiro a Junho/2027",
  title: "Plano de Campanhas — Janeiro a Junho/2027",
  subtitle:
    "10 frentes de campanha de janeiro a junho/2027 com período, objetivo e oferta, canal/segmentação, criativo, verba e meta esperada.",
  pendingConfirmation:
    "Confirmar com a Gilmara a oferta de R$ 16.980 em janeiro (há tarefa de criativo de R$ 18 mil); preços de corporativo e salas; datas do Marion Up."
};

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Reabertura, Confirmação, Corporativo & Tour",
    campaigns: [
      {
        number: "#01",
        title: "Disse Sim? Comece pela Mansão",
        period: "jan–mar",
        fields: [
          { label: "Objetivo e oferta", value: "R$ 16.980 com 3 itens" },
          { label: "Canal / segmentação", value: "Meta + Google + YouTube; ZN/Guarulhos" },
          { label: "Criativo", value: "Entrada na escadaria dupla" },
          { label: "Verba", value: "R$ 6.000/mês" },
          { label: "Meta esperada", value: "80 degustações/mês", highlight: true }
        ]
      },
      {
        number: "#04",
        title: "Kickoff 2027",
        period: "15/01–31/03",
        fields: [
          { label: "Objetivo e oferta", value: "Convenções e treinamentos" },
          { label: "Canal / segmentação", value: "Meta (RH/marketing) + Google + LP Corporativa" },
          { label: "Criativo", value: "Salão em formato auditório" },
          { label: "Verba", value: "R$ 1.500/mês" },
          { label: "Meta esperada", value: "4 eventos/mês", highlight: true }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "15 Anos & Mês da Mulher",
    campaigns: [
      {
        number: "#03",
        title: "15 Anos dos Sonhos",
        period: "fev–jun",
        fields: [
          { label: "Objetivo e oferta", value: "Mães planejando o 2º semestre" },
          { label: "Canal / segmentação", value: "Meta" },
          { label: "Criativo", value: "Valsa, pista, camarim" },
          { label: "Verba", value: "R$ 2.000/mês" },
          { label: "Meta esperada", value: "5 contratos/mês", highlight: true }
        ]
      },
      {
        number: "#06",
        title: "Mês da Mulher nas Empresas",
        period: "15/02–08/03",
        fields: [
          { label: "Objetivo e oferta", value: "Brunch/palestra para colaboradoras" },
          { label: "Canal / segmentação", value: "Meta + Google B2B" },
          { label: "Criativo", value: "Evento corporativo feminino" },
          { label: "Verba", value: "R$ 800" },
          { label: "Meta esperada", value: "5 eventos", highlight: true }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março & Junho",
    quarterLabel: "Q1 · Q2 · 2027",
    focusTitle: "Marion Up",
    campaigns: [
      {
        number: "#08",
        title: "Marion Up",
        period: "mar e jun",
        fields: [
          { label: "Objetivo e oferta", value: "Noivos e fornecedores; upsell" },
          { label: "Canal / segmentação", value: "Meta + base" },
          { label: "Criativo", value: "Evento" },
          { label: "Verba", value: "R$ 800/edição" },
          { label: "Meta esperada", value: "contratos + upsell", highlight: true }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Maio & Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Dia dos Namorados",
    campaigns: [
      {
        number: "#09",
        title: "Em Nome do Amor 2027",
        period: "15/05–12/06",
        fields: [
          { label: "Objetivo e oferta", value: "Campanha de Namorados (campeã de 2026)" },
          { label: "Canal / segmentação", value: "Meta" },
          { label: "Criativo", value: "Pedido de casamento no salão" },
          { label: "Verba", value: "R$ 3.000" },
          { label: "Meta esperada", value: "400+ conversas", highlight: true }
        ]
      }
    ]
  }
];

export const premisesAndRisksData = {
  eyebrow: "07 · Premissas & Riscos",
  title: "Premissas & Riscos — Lado Marion & Lado V4",
  subtitle: "Responsabilidades e premissas operacionais para sustentar volume, comparecimento e margem.",
  clientSide: {
    title: "Lado Marion",
    points: [
      "Kommo como fonte única;",
      "cadência de follow-up;",
      "agenda de degustações com capacidade;",
      "margem preservada (sem pacotes econômicos)."
    ]
  },
  agencySide: {
    title: "Lado V4",
    points: [
      "ofertas em conjuntos isolados;",
      "controle de frequência;",
      "mídia reduzida a ~10% no recesso (21/12–04/01) para manter aprendizado."
    ]
  }
};

export interface DeliveryRowItem {
  month: string;
  delivery: string;
  who: string;
  when: string;
}

export const deliveriesTableData = {
  eyebrow: "07 · Roadmap & Dependências",
  title: "Roadmap, Entregas & Responsáveis (Jan–Jun/2027)",
  subtitle: "Cronograma de entregas e dependências entre Mansão Marion e Squad V4.",
  rows: [
    {
      month: "Janeiro",
      delivery: "Reabertura com oferta R$ 16.980; régua de confirmação de degustação",
      who: "V4 + Gabi/Mari",
      when: "05/01"
    },
    {
      month: "Janeiro",
      delivery: "Treinamento comercial (Módulo POP, 4 semanas)",
      who: "V4 + equipe",
      when: "jan"
    },
    {
      month: "Janeiro",
      delivery: "Conciliação Kommo × planilha",
      who: "Duda + Gilmara",
      when: "até 15/01"
    },
    {
      month: "Fevereiro",
      delivery: "LP Salas por Hora + tabela de preço",
      who: "V4 + Marcelo",
      when: "até 15/02"
    },
    {
      month: "Fevereiro",
      delivery: "Vídeos para YouTube",
      who: "Sabrina",
      when: "fev"
    },
    {
      month: "Março",
      delivery: "Marion Up; fechamento do Q1",
      who: "todos",
      when: "31/03"
    },
    {
      month: "Abr–Jun",
      delivery: "Namorados, Arraiá corporativo, 15 anos; fechamento do semestre",
      who: "todos",
      when: "30/06"
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  headline: "Muito obrigado!",
  subheadline: "Nos vemos em 2027 rumo à nossa meta de R$ 450–500 mil/mês na Mansão Marion.",
  subtext:
    "Mansão Marion × V4 Company · Retrospectiva 2026 & Planejamento 2027 (jan–jun) · Meta longa de R$ 1 milhão via tráfego."
};

/**
 * VB-MAPP Nível 1 (0–18 meses) — Dicionário de Dados Determinístico
 * 9 Domínios × 5 Marcos = 45 marcos operacionais
 *
 * AVISO: Os textos abaixo são descrições operacionais resumidas inspiradas
 * na literatura clínica ABA e NÃO reproduzem verbatim o manual protegido
 * por copyright (Mark Sundberg, AVB Press). Substitua pelos textos oficiais
 * se possuir licença do manual.
 */

// ──────────────────────────────────────────────────────────
//  Metadados dos 9 Domínios
// ──────────────────────────────────────────────────────────
const VB_MAPP_DOMAINS = [
  { key: "mando",   name: "Mando",                icon: "🗣️", abbr: "MAN", color: "#6366f1" },
  { key: "tato",    name: "Tato",                  icon: "🏷️", abbr: "TAT", color: "#8b5cf6" },
  { key: "ouvinte", name: "Resposta de Ouvinte",   icon: "👂", abbr: "RO",  color: "#ec4899" },
  { key: "vpmts",   name: "VP / MTS",              icon: "👁️", abbr: "VP",  color: "#f43f5e" },
  { key: "brincar", name: "Brincar Independente",   icon: "🧸", abbr: "BRI", color: "#f97316" },
  { key: "social",  name: "Social",                 icon: "👥", abbr: "SOC", color: "#eab308" },
  { key: "imitacao",name: "Imitação Motora",         icon: "🤸", abbr: "IM",  color: "#22c55e" },
  { key: "ecoico",  name: "Ecoico (EESA)",           icon: "🔊", abbr: "ECO", color: "#14b8a6" },
  { key: "vocal",   name: "Comportamento Vocal Espontâneo", icon: "💬", abbr: "CV", color: "#0ea5e9" }
];

// ──────────────────────────────────────────────────────────
//  45 Marcos do Nível 1  (1M a 5M por domínio)
// ──────────────────────────────────────────────────────────
const VB_MAPP_LEVEL1 = [

  // ═══════════════════ MANDO ═══════════════════
  {
    id: "mando_1m",
    domain: "mando",
    number: 1,
    title: "Emite 2 mandos sem dicas verbais adicionais",
    testType: "T/O",
    toTime: null,
    fullQuestion: "A criança emite pelo menos 2 mandos (pedidos) diferentes sem dicas verbais adicionais? Dica ecóica é aceitável. Os mandos podem ser vocais, por sinais, PECS ou dispositivo de comunicação.",
    criteria: {
      score_1_0: "Emite 2 ou mais mandos diferentes sem dicas verbais (dica ecóica aceitável), usando qualquer modalidade de resposta.",
      score_0_5: "Emite 1 mando de forma independente, ou emite 2 mandos mas requer dica verbal parcial para pelo menos um deles.",
      score_0_0: "Não emite mandos de forma independente ou só o faz com dica verbal/física completa."
    },
    reportText: {
      acquired: "A criança emite pelo menos 2 mandos de forma independente, utilizando modalidade funcional de comunicação.",
      emerging: "A criança demonstra habilidade emergente de mando, emitindo 1 pedido independente ou necessitando de dicas parciais.",
      unacquired: "A criança ainda não demonstra habilidade de mando independente neste nível."
    }
  },
  {
    id: "mando_2m",
    domain: "mando",
    number: 2,
    title: "Emite 4 mandos diferentes sem dicas",
    testType: "T/O",
    toTime: null,
    fullQuestion: "A criança emite pelo menos 4 mandos diferentes sem dicas verbais (exceto \"O que você quer?\")? Os mandos devem ocorrer sob condições de operação estabelecedora (OE) apropriadas.",
    criteria: {
      score_1_0: "Emite 4 ou mais mandos diferentes sem dicas verbais. Os mandos ocorrem sob OE apropriada e são direcionados a um ouvinte.",
      score_0_5: "Emite 3 mandos independentes ou emite 4 mandos mas requer dica verbal parcial para alguns.",
      score_0_0: "Emite menos de 3 mandos de forma independente."
    },
    reportText: {
      acquired: "A criança emite 4 ou mais mandos diferentes de forma espontânea sob condições motivacionais apropriadas.",
      emerging: "A criança emite 3 mandos independentes, demonstrando repertório de mando em desenvolvimento.",
      unacquired: "A criança emite menos de 3 mandos independentes neste nível."
    }
  },
  {
    id: "mando_3m",
    domain: "mando",
    number: 3,
    title: "Generaliza 6 mandos em 2+ contextos",
    testType: "T/O",
    toTime: null,
    fullQuestion: "A criança generaliza pelo menos 6 mandos em 2 ou mais contextos (pessoas e/ou ambientes diferentes)? Inicia contato visual ao emitir mandos?",
    criteria: {
      score_1_0: "Generaliza 6 ou mais mandos diferentes em pelo menos 2 contextos distintos (pessoas ou ambientes) e mantém contato visual ao mandar.",
      score_0_5: "Generaliza 4–5 mandos em 2 contextos ou generaliza 6 mandos mas com contato visual inconsistente durante o mando.",
      score_0_0: "Generaliza menos de 4 mandos ou manda apenas com uma pessoa/contexto específico."
    },
    reportText: {
      acquired: "A criança generaliza 6+ mandos em múltiplos contextos com contato visual funcional.",
      emerging: "A criança demonstra generalização parcial dos mandos (4–5 mandos) ou contato visual inconsistente.",
      unacquired: "A criança não demonstra generalização funcional dos mandos neste nível."
    }
  },
  {
    id: "mando_4m",
    domain: "mando",
    number: 4,
    title: "Emite 10 mandos espontâneos, incluindo ações",
    testType: "T/O",
    toTime: null,
    fullQuestion: "A criança emite espontaneamente 10 mandos diferentes sem dicas? Inclui mandos para ações (ex.: \"empurra\", \"abre\", \"levanta\")?",
    criteria: {
      score_1_0: "Emite 10 ou mais mandos espontâneos sem dicas, incluindo pelo menos 2 mandos por ações (verbos).",
      score_0_5: "Emite 6–9 mandos espontâneos ou emite 10+ mandos mas com repertório limitado de mandos por ações.",
      score_0_0: "Emite menos de 6 mandos espontâneos."
    },
    reportText: {
      acquired: "A criança emite 10+ mandos espontâneos diversificados, incluindo mandos por ações e objetos.",
      emerging: "A criança emite 6–9 mandos espontâneos com repertório de ações em desenvolvimento.",
      unacquired: "A criança emite menos de 6 mandos espontâneos neste nível."
    }
  },
  {
    id: "mando_5m",
    domain: "mando",
    number: 5,
    title: "Emite 15+ mandos, incluindo itens ausentes",
    testType: "T/O",
    toTime: null,
    fullQuestion: "A criança emite 15 ou mais mandos diferentes, incluindo mandos por itens ausentes em uma rotina (ex.: pede colher quando recebe sopa sem ela)?",
    criteria: {
      score_1_0: "Emite 15 ou mais mandos diferentes, incluindo pelo menos 2 mandos por itens ausentes em contextos de rotina.",
      score_0_5: "Emite 10–14 mandos diferentes ou emite 15+ mandos mas sem mandos claros por itens ausentes.",
      score_0_0: "Emite menos de 10 mandos diferentes."
    },
    reportText: {
      acquired: "A criança emite 15+ mandos diversificados, incluindo mandos por itens ausentes, demonstrando repertório sofisticado de mando.",
      emerging: "A criança emite 10–14 mandos com habilidade emergente para mandos por itens ausentes.",
      unacquired: "A criança emite menos de 10 mandos diferentes neste nível."
    }
  },

  // ═══════════════════ TATO ═══════════════════
  {
    id: "tato_1m",
    domain: "tato",
    number: 1,
    title: "Tateia 2 itens comuns",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança tateia (nomeia/rotula) pelo menos 2 itens comuns do ambiente quando apresentados visualmente? A resposta pode ser vocal, sinal ou PECS.",
    criteria: {
      score_1_0: "Tateia 2 ou mais itens comuns de forma independente quando apresentados (ex.: \"bola\", \"carro\").",
      score_0_5: "Tateia 1 item de forma independente, ou tateia 2 itens mas requer dica ecóica parcial para um deles.",
      score_0_0: "Não tateia itens de forma independente."
    },
    reportText: {
      acquired: "A criança tateia pelo menos 2 itens comuns de forma independente.",
      emerging: "A criança demonstra habilidade emergente de tato, nomeando 1 item de forma independente.",
      unacquired: "A criança ainda não demonstra habilidade de tato neste nível."
    }
  },
  {
    id: "tato_2m",
    domain: "tato",
    number: 2,
    title: "Tateia 4 itens",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança tateia pelo menos 4 itens (objetos ou figuras) quando apresentados? Os tatos devem ocorrer sem dicas verbais.",
    criteria: {
      score_1_0: "Tateia 4 ou mais itens diferentes de forma independente quando apresentados visualmente.",
      score_0_5: "Tateia 3 itens de forma independente ou tateia 4 itens mas com dica parcial para algum.",
      score_0_0: "Tateia menos de 3 itens de forma independente."
    },
    reportText: {
      acquired: "A criança tateia 4+ itens de forma independente.",
      emerging: "A criança tateia 3 itens, demonstrando repertório de tato em crescimento.",
      unacquired: "A criança tateia menos de 3 itens neste nível."
    }
  },
  {
    id: "tato_3m",
    domain: "tato",
    number: 3,
    title: "Tateia 6 itens em contexto natural",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança tateia pelo menos 6 itens diferentes? Os tatos ocorrem tanto em contexto estruturado quanto natural?",
    criteria: {
      score_1_0: "Tateia 6 ou mais itens diferentes em contextos variados (estruturado e natural).",
      score_0_5: "Tateia 4–5 itens ou tateia 6 itens apenas em contexto estruturado.",
      score_0_0: "Tateia menos de 4 itens neste nível."
    },
    reportText: {
      acquired: "A criança tateia 6+ itens em múltiplos contextos.",
      emerging: "A criança tateia 4–5 itens com generalização parcial entre contextos.",
      unacquired: "A criança tateia menos de 4 itens neste nível."
    }
  },
  {
    id: "tato_4m",
    domain: "tato",
    number: 4,
    title: "Tateia 10 itens (objetos ou figuras)",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança tateia pelo menos 10 itens, incluindo objetos tridimensionais e/ou figuras bidimensionais?",
    criteria: {
      score_1_0: "Tateia 10 ou mais itens, incluindo uma combinação de objetos 3D e figuras 2D.",
      score_0_5: "Tateia 7–9 itens ou tateia 10 itens mas apenas em uma modalidade (só objetos ou só figuras).",
      score_0_0: "Tateia menos de 7 itens neste nível."
    },
    reportText: {
      acquired: "A criança tateia 10+ itens em modalidades variadas (objetos e figuras).",
      emerging: "A criança tateia 7–9 itens com expansão em andamento.",
      unacquired: "A criança tateia menos de 7 itens neste nível."
    }
  },
  {
    id: "tato_5m",
    domain: "tato",
    number: 5,
    title: "Tateia 25 itens (objetos e/ou figuras)",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança tateia pelo menos 25 itens, incluindo objetos, figuras, pessoas e/ou partes do corpo?",
    criteria: {
      score_1_0: "Tateia 25 ou mais itens variados, incluindo pelo menos 3 categorias diferentes (objetos, figuras, pessoas, partes do corpo).",
      score_0_5: "Tateia 15–24 itens ou tateia 25 itens mas de poucas categorias.",
      score_0_0: "Tateia menos de 15 itens neste nível."
    },
    reportText: {
      acquired: "A criança tateia 25+ itens de categorias diversas.",
      emerging: "A criança tateia 15–24 itens com repertório de tato em expansão significativa.",
      unacquired: "A criança tateia menos de 15 itens neste nível."
    }
  },

  // ═══════════════════ RESPOSTA DE OUVINTE ═══════════════════
  {
    id: "ouvinte_1m",
    domain: "ouvinte",
    number: 1,
    title: "Orienta-se ao falante 5 vezes",
    testType: "T/O",
    toTime: null,
    fullQuestion: "A criança orienta-se na direção do falante (olha, vira a cabeça) pelo menos 5 vezes quando seu nome é chamado ou quando alguém fala diretamente com ela?",
    criteria: {
      score_1_0: "Orienta-se ao falante em 5 ou mais ocasiões quando chamada pelo nome ou quando alguém fala na sua direção.",
      score_0_5: "Orienta-se ao falante em 3–4 ocasiões ou orienta-se 5 vezes mas de forma inconsistente.",
      score_0_0: "Orienta-se ao falante em menos de 3 ocasiões."
    },
    reportText: {
      acquired: "A criança orienta-se ao falante de forma consistente (5+ vezes).",
      emerging: "A criança demonstra orientação parcial ao falante (3–4 vezes).",
      unacquired: "A criança não demonstra orientação consistente ao falante neste nível."
    }
  },
  {
    id: "ouvinte_2m",
    domain: "ouvinte",
    number: 2,
    title: "Segue 4 instruções com movimentos corporais",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança segue pelo menos 4 instruções que envolvem movimentos corporais (ex.: \"bate palma\", \"levanta os braços\", \"vem aqui\", \"senta\")?",
    criteria: {
      score_1_0: "Segue 4 ou mais instruções com movimentos corporais de forma independente.",
      score_0_5: "Segue 2–3 instruções com movimentos corporais de forma independente.",
      score_0_0: "Segue menos de 2 instruções com movimentos corporais."
    },
    reportText: {
      acquired: "A criança segue 4+ instruções envolvendo movimentos corporais.",
      emerging: "A criança segue 2–3 instruções com movimentos corporais.",
      unacquired: "A criança segue menos de 2 instruções com movimentos corporais neste nível."
    }
  },
  {
    id: "ouvinte_3m",
    domain: "ouvinte",
    number: 3,
    title: "Seleciona item correto em campo de 2, para 4 itens",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança seleciona (aponta, pega, toca) o item correto quando solicitada verbalmente, em um campo com 2 opções, para pelo menos 4 itens diferentes?",
    criteria: {
      score_1_0: "Seleciona o item correto em campo de 2 para 4 ou mais itens diferentes (ex.: \"me dá o carro\" entre carro e bola).",
      score_0_5: "Seleciona o item correto em campo de 2 para 2–3 itens diferentes.",
      score_0_0: "Seleciona o item correto em campo de 2 para menos de 2 itens."
    },
    reportText: {
      acquired: "A criança seleciona corretamente 4+ itens em campo de 2 estímulos.",
      emerging: "A criança seleciona 2–3 itens em campo de 2 estímulos.",
      unacquired: "A criança não demonstra discriminação de ouvinte em campo de 2 neste nível."
    }
  },
  {
    id: "ouvinte_4m",
    domain: "ouvinte",
    number: 4,
    title: "Seleciona item correto em campo de 4, para 10 itens",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança seleciona o item correto em um campo com 4 opções, para pelo menos 10 itens diferentes?",
    criteria: {
      score_1_0: "Seleciona o item correto em campo de 4 para 10 ou mais itens diferentes.",
      score_0_5: "Seleciona o item correto em campo de 4 para 6–9 itens diferentes.",
      score_0_0: "Seleciona o item correto em campo de 4 para menos de 6 itens."
    },
    reportText: {
      acquired: "A criança seleciona corretamente 10+ itens em campo de 4 estímulos.",
      emerging: "A criança seleciona 6–9 itens em campo de 4 estímulos.",
      unacquired: "A criança seleciona menos de 6 itens em campo de 4 neste nível."
    }
  },
  {
    id: "ouvinte_5m",
    domain: "ouvinte",
    number: 5,
    title: "Seleciona item correto em campo de 6, para 25 itens",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança seleciona o item correto em um campo com 6 ou mais opções, para pelo menos 25 itens diferentes, incluindo figuras?",
    criteria: {
      score_1_0: "Seleciona o item correto em campo de 6+ para 25 ou mais itens, incluindo objetos e figuras.",
      score_0_5: "Seleciona o item correto em campo de 6 para 15–24 itens ou apenas com objetos 3D.",
      score_0_0: "Seleciona o item correto em campo de 6 para menos de 15 itens."
    },
    reportText: {
      acquired: "A criança seleciona corretamente 25+ itens em campo de 6 estímulos (objetos e figuras).",
      emerging: "A criança seleciona 15–24 itens em campo de 6 estímulos.",
      unacquired: "A criança seleciona menos de 15 itens em campo de 6 neste nível."
    }
  },

  // ═══════════════════ VP / MTS ═══════════════════
  {
    id: "vpmts_1m",
    domain: "vpmts",
    number: 1,
    title: "Pareia 2 objetos idênticos",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança pareia (match-to-sample) pelo menos 2 objetos idênticos quando apresentado o modelo?",
    criteria: {
      score_1_0: "Pareia 2 ou mais objetos idênticos ao modelo de forma independente.",
      score_0_5: "Pareia 1 objeto idêntico de forma independente ou pareia 2 com dica gestual.",
      score_0_0: "Não pareia objetos idênticos de forma independente."
    },
    reportText: {
      acquired: "A criança pareia 2+ objetos idênticos de forma independente.",
      emerging: "A criança demonstra habilidade emergente de pareamento (1 objeto).",
      unacquired: "A criança não demonstra pareamento de idênticos neste nível."
    }
  },
  {
    id: "vpmts_2m",
    domain: "vpmts",
    number: 2,
    title: "Pareia 4 objetos ou figuras idênticas",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança pareia pelo menos 4 objetos ou figuras idênticas quando apresentado o modelo?",
    criteria: {
      score_1_0: "Pareia 4 ou mais objetos/figuras idênticas ao modelo.",
      score_0_5: "Pareia 2–3 objetos/figuras idênticas ao modelo.",
      score_0_0: "Pareia menos de 2 objetos/figuras idênticas."
    },
    reportText: {
      acquired: "A criança pareia 4+ objetos ou figuras idênticas.",
      emerging: "A criança pareia 2–3 objetos ou figuras idênticas.",
      unacquired: "A criança pareia menos de 2 itens neste nível."
    }
  },
  {
    id: "vpmts_3m",
    domain: "vpmts",
    number: 3,
    title: "Pareia idênticos em campo de 3, para 10 itens",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança pareia itens idênticos em um campo de 3 opções, para pelo menos 10 itens diferentes?",
    criteria: {
      score_1_0: "Pareia idênticos em campo de 3 para 10 ou mais itens.",
      score_0_5: "Pareia idênticos em campo de 3 para 5–9 itens.",
      score_0_0: "Pareia idênticos em campo de 3 para menos de 5 itens."
    },
    reportText: {
      acquired: "A criança pareia 10+ itens idênticos em campo de 3 estímulos.",
      emerging: "A criança pareia 5–9 itens idênticos em campo de 3 estímulos.",
      unacquired: "A criança pareia menos de 5 itens em campo de 3 neste nível."
    }
  },
  {
    id: "vpmts_4m",
    domain: "vpmts",
    number: 4,
    title: "Pareia idênticos em campo de 5, para 15 itens",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança pareia itens idênticos em um campo de 5 opções, para pelo menos 15 itens diferentes?",
    criteria: {
      score_1_0: "Pareia idênticos em campo de 5 para 15 ou mais itens.",
      score_0_5: "Pareia idênticos em campo de 5 para 10–14 itens.",
      score_0_0: "Pareia idênticos em campo de 5 para menos de 10 itens."
    },
    reportText: {
      acquired: "A criança pareia 15+ itens idênticos em campo de 5 estímulos.",
      emerging: "A criança pareia 10–14 itens idênticos em campo de 5 estímulos.",
      unacquired: "A criança pareia menos de 10 itens em campo de 5 neste nível."
    }
  },
  {
    id: "vpmts_5m",
    domain: "vpmts",
    number: 5,
    title: "Pareia em campo de 8, para 25 itens (incluindo não-idênticos)",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança pareia itens em campo de 8 opções, para pelo menos 25 itens, incluindo pareamentos não-idênticos (ex.: foto vs. objeto real)?",
    criteria: {
      score_1_0: "Pareia em campo de 8 para 25+ itens, incluindo pelo menos 5 pareamentos não-idênticos.",
      score_0_5: "Pareia em campo de 8 para 15–24 itens ou apenas pareamentos idênticos.",
      score_0_0: "Pareia em campo de 8 para menos de 15 itens."
    },
    reportText: {
      acquired: "A criança pareia 25+ itens em campo de 8, incluindo não-idênticos.",
      emerging: "A criança pareia 15–24 itens em campo de 8 com pareamento não-idêntico emergente.",
      unacquired: "A criança pareia menos de 15 itens em campo de 8 neste nível."
    }
  },

  // ═══════════════════ BRINCAR INDEPENDENTE ═══════════════════
  {
    id: "brincar_1m",
    domain: "brincar",
    number: 1,
    title: "Manipula/explora objetos por 1 minuto",
    testType: "TO",
    toTime: "30 min",
    fullQuestion: "A criança manipula, explora ou interage com objetos/brinquedos de forma independente por pelo menos 1 minuto contínuo, durante um período de observação de 30 minutos?",
    criteria: {
      score_1_0: "Manipula/explora objetos de forma independente e sustentada por pelo menos 1 minuto contínuo.",
      score_0_5: "Manipula objetos por 30–59 segundos contínuos ou interage por 1 min com interrupções frequentes.",
      score_0_0: "Não manipula/explora objetos de forma independente por mais de 30 segundos."
    },
    reportText: {
      acquired: "A criança manipula e explora objetos de forma independente por 1+ minuto.",
      emerging: "A criança demonstra interesse emergente em manipular objetos (30–59 segundos).",
      unacquired: "A criança não demonstra manipulação/exploração independente de objetos neste nível."
    }
  },
  {
    id: "brincar_2m",
    domain: "brincar",
    number: 2,
    title: "Demonstra interesse por brinquedos por 2 min",
    testType: "TO",
    toTime: "30 min",
    fullQuestion: "A criança demonstra interesse por brinquedos e brinca de forma independente por pelo menos 2 minutos contínuos, com ações motoras apropriadas (empilhar, encaixar, girar)?",
    criteria: {
      score_1_0: "Brinca com brinquedos de forma independente por 2+ minutos com ações motoras apropriadas.",
      score_0_5: "Brinca por 1–2 minutos contínuos ou brinca por 2 min com ações motoras limitadas/repetitivas.",
      score_0_0: "Brinca de forma independente por menos de 1 minuto."
    },
    reportText: {
      acquired: "A criança brinca independentemente por 2+ minutos com ações motoras apropriadas.",
      emerging: "A criança demonstra brincadeira independente por 1–2 minutos.",
      unacquired: "A criança não demonstra brincadeira independente por mais de 1 minuto neste nível."
    }
  },
  {
    id: "brincar_3m",
    domain: "brincar",
    number: 3,
    title: "Brinca com variedade por 3 min",
    testType: "TO",
    toTime: "30 min",
    fullQuestion: "A criança brinca com brinquedos demonstrando alguma variedade de ações (não apenas repetitivas) por pelo menos 3 minutos contínuos?",
    criteria: {
      score_1_0: "Brinca de forma independente por 3+ minutos com pelo menos 2 ações variadas sobre os brinquedos.",
      score_0_5: "Brinca por 2–3 minutos ou brinca por 3 min mas com ações limitadas/repetitivas.",
      score_0_0: "Brinca de forma independente por menos de 2 minutos."
    },
    reportText: {
      acquired: "A criança brinca independentemente por 3+ minutos com variedade de ações.",
      emerging: "A criança brinca por 2–3 minutos com variedade limitada.",
      unacquired: "A criança não demonstra brincadeira variada por 2+ minutos neste nível."
    }
  },
  {
    id: "brincar_4m",
    domain: "brincar",
    number: 4,
    title: "Engaja em brincadeira funcional por 5 min",
    testType: "TO",
    toTime: "30 min",
    fullQuestion: "A criança engaja em brincadeira funcional (usa brinquedos conforme sua função — ex.: empurra carrinho, alimenta boneca) de forma independente por pelo menos 5 minutos?",
    criteria: {
      score_1_0: "Engaja em brincadeira funcional por 5+ minutos com pelo menos 2 brinquedos diferentes.",
      score_0_5: "Engaja em brincadeira funcional por 3–5 minutos ou brinca por 5 min mas com apenas 1 brinquedo.",
      score_0_0: "Não engaja em brincadeira funcional por mais de 3 minutos."
    },
    reportText: {
      acquired: "A criança engaja em brincadeira funcional por 5+ minutos com brinquedos variados.",
      emerging: "A criança demonstra brincadeira funcional emergente (3–5 minutos).",
      unacquired: "A criança não demonstra brincadeira funcional sustentada neste nível."
    }
  },
  {
    id: "brincar_5m",
    domain: "brincar",
    number: 5,
    title: "Brinca de forma sustentada e variada por 7 min",
    testType: "TO",
    toTime: "60 min",
    fullQuestion: "A criança brinca de forma independente, sustentada e com variedade de ações por pelo menos 7 minutos contínuos, incluindo brincadeira funcional e/ou simbólica emergente?",
    criteria: {
      score_1_0: "Brinca de forma independente por 7+ minutos com variedade de ações e brinquedos, incluindo brincadeira funcional.",
      score_0_5: "Brinca por 5–7 minutos com variedade ou brinca por 7 min mas com repertório limitado.",
      score_0_0: "Brinca de forma independente por menos de 5 minutos."
    },
    reportText: {
      acquired: "A criança brinca de forma sustentada e variada por 7+ minutos.",
      emerging: "A criança brinca por 5–7 minutos com repertório em expansão.",
      unacquired: "A criança não demonstra brincadeira sustentada por 5+ minutos neste nível."
    }
  },

  // ═══════════════════ SOCIAL ═══════════════════
  {
    id: "social_1m",
    domain: "social",
    number: 1,
    title: "Contato visual como reforçador 5 vezes",
    testType: "TO",
    toTime: "30 min",
    fullQuestion: "A criança faz contato visual com adultos como parte de interações sociais reforçadoras (não apenas sob demanda) em pelo menos 5 ocasiões durante 30 minutos de observação?",
    criteria: {
      score_1_0: "Faz contato visual espontâneo em 5 ou mais interações sociais reforçadoras.",
      score_0_5: "Faz contato visual espontâneo em 3–4 interações ou faz 5+ mas apenas quando solicitada.",
      score_0_0: "Faz contato visual em menos de 3 interações sociais."
    },
    reportText: {
      acquired: "A criança faz contato visual espontâneo em 5+ interações sociais.",
      emerging: "A criança demonstra contato visual emergente em interações sociais (3–4 vezes).",
      unacquired: "A criança não demonstra contato visual social consistente neste nível."
    }
  },
  {
    id: "social_2m",
    domain: "social",
    number: 2,
    title: "Indica desejo de ser segurada por 2 pessoas",
    testType: "TO",
    toTime: "30 min",
    fullQuestion: "A criança indica desejo de ser segurada, abraçada ou interagir fisicamente com pelo menos 2 pessoas diferentes (ex.: estende os braços, se aproxima)?",
    criteria: {
      score_1_0: "Indica desejo de interação física com 2 ou mais pessoas diferentes de forma espontânea.",
      score_0_5: "Indica desejo de interação física com apenas 1 pessoa ou com 2 pessoas mas de forma inconsistente.",
      score_0_0: "Não indica desejo de interação física com pessoas."
    },
    reportText: {
      acquired: "A criança indica desejo de interação física com 2+ pessoas.",
      emerging: "A criança demonstra vínculo social emergente com 1 pessoa.",
      unacquired: "A criança não demonstra busca ativa por interação física social neste nível."
    }
  },
  {
    id: "social_3m",
    domain: "social",
    number: 3,
    title: "Contato visual espontâneo com 5 pessoas",
    testType: "TO",
    toTime: "60 min",
    fullQuestion: "A criança faz contato visual espontâneo com pelo menos 5 pessoas diferentes em uma hora de observação?",
    criteria: {
      score_1_0: "Faz contato visual espontâneo com 5 ou mais pessoas diferentes.",
      score_0_5: "Faz contato visual espontâneo com 3–4 pessoas diferentes.",
      score_0_0: "Faz contato visual espontâneo com menos de 3 pessoas."
    },
    reportText: {
      acquired: "A criança faz contato visual espontâneo com 5+ pessoas diferentes.",
      emerging: "A criança faz contato visual com 3–4 pessoas diferentes.",
      unacquired: "A criança faz contato visual com menos de 3 pessoas neste nível."
    }
  },
  {
    id: "social_4m",
    domain: "social",
    number: 4,
    title: "Brinca próximo a pares sem comportamento disruptivo por 3 min",
    testType: "TO",
    toTime: "60 min",
    fullQuestion: "A criança permanece próximo a pares (outras crianças) sem emitir comportamento disruptivo (agressão, choro, fuga) por pelo menos 3 minutos contínuos?",
    criteria: {
      score_1_0: "Permanece próximo a pares sem comportamento disruptivo por 3+ minutos contínuos.",
      score_0_5: "Permanece próximo a pares por 1–3 minutos ou permanece 3+ min mas com episódios leves de desconforto.",
      score_0_0: "Não permanece próximo a pares por mais de 1 minuto sem comportamento disruptivo."
    },
    reportText: {
      acquired: "A criança permanece próximo a pares por 3+ minutos sem comportamento disruptivo.",
      emerging: "A criança permanece próximo a pares por 1–3 minutos com tolerância parcial.",
      unacquired: "A criança não tolera proximidade com pares por mais de 1 minuto neste nível."
    }
  },
  {
    id: "social_5m",
    domain: "social",
    number: 5,
    title: "Brincadeira paralela por 5 min",
    testType: "TO",
    toTime: "60 min",
    fullQuestion: "A criança engaja em brincadeira paralela (brinca ao lado de pares com materiais semelhantes, sem interação direta obrigatória) por pelo menos 5 minutos?",
    criteria: {
      score_1_0: "Engaja em brincadeira paralela com pares por 5+ minutos.",
      score_0_5: "Engaja em brincadeira paralela por 3–5 minutos ou por 5 min mas com supervisão constante.",
      score_0_0: "Não engaja em brincadeira paralela por mais de 3 minutos."
    },
    reportText: {
      acquired: "A criança engaja em brincadeira paralela com pares por 5+ minutos.",
      emerging: "A criança demonstra brincadeira paralela emergente (3–5 minutos).",
      unacquired: "A criança não demonstra brincadeira paralela sustentada neste nível."
    }
  },

  // ═══════════════════ IMITAÇÃO MOTORA ═══════════════════
  {
    id: "imitacao_1m",
    domain: "imitacao",
    number: 1,
    title: "Imita 2 movimentos motores amplos",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança imita pelo menos 2 movimentos motores amplos (grossos) quando demonstrados pelo avaliador (ex.: bater palmas, levantar braços)?",
    criteria: {
      score_1_0: "Imita 2 ou mais movimentos motores amplos quando demonstrados (sem dica física).",
      score_0_5: "Imita 1 movimento motor amplo de forma independente ou imita 2 com dica física parcial.",
      score_0_0: "Não imita movimentos motores amplos de forma independente."
    },
    reportText: {
      acquired: "A criança imita 2+ movimentos motores amplos de forma independente.",
      emerging: "A criança demonstra imitação motora emergente (1 movimento).",
      unacquired: "A criança não demonstra imitação motora independente neste nível."
    }
  },
  {
    id: "imitacao_2m",
    domain: "imitacao",
    number: 2,
    title: "Imita 4 movimentos motores sob instrução",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança imita pelo menos 4 movimentos motores (amplos ou finos) quando solicitada (\"Faça assim\")?",
    criteria: {
      score_1_0: "Imita 4 ou mais movimentos motores sob instrução de forma independente.",
      score_0_5: "Imita 2–3 movimentos motores sob instrução.",
      score_0_0: "Imita menos de 2 movimentos motores sob instrução."
    },
    reportText: {
      acquired: "A criança imita 4+ movimentos motores sob instrução.",
      emerging: "A criança imita 2–3 movimentos motores sob instrução.",
      unacquired: "A criança imita menos de 2 movimentos motores neste nível."
    }
  },
  {
    id: "imitacao_3m",
    domain: "imitacao",
    number: 3,
    title: "Imita 8 movimentos, incluindo motor fino",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança imita pelo menos 8 movimentos motores, incluindo pelo menos 2 movimentos de motor fino (ex.: apontar, pinça, abrir/fechar mão)?",
    criteria: {
      score_1_0: "Imita 8 ou mais movimentos, incluindo pelo menos 2 de motor fino.",
      score_0_5: "Imita 5–7 movimentos ou imita 8+ mas sem motor fino.",
      score_0_0: "Imita menos de 5 movimentos motores."
    },
    reportText: {
      acquired: "A criança imita 8+ movimentos motores incluindo motor fino.",
      emerging: "A criança imita 5–7 movimentos com motor fino emergente.",
      unacquired: "A criança imita menos de 5 movimentos neste nível."
    }
  },
  {
    id: "imitacao_4m",
    domain: "imitacao",
    number: 4,
    title: "Imita 15 movimentos de qualquer tipo",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança imita pelo menos 15 movimentos motores de qualquer tipo (amplo, fino, orofacial) sob instrução?",
    criteria: {
      score_1_0: "Imita 15 ou mais movimentos motores variados.",
      score_0_5: "Imita 10–14 movimentos motores.",
      score_0_0: "Imita menos de 10 movimentos motores."
    },
    reportText: {
      acquired: "A criança imita 15+ movimentos motores variados.",
      emerging: "A criança imita 10–14 movimentos motores.",
      unacquired: "A criança imita menos de 10 movimentos neste nível."
    }
  },
  {
    id: "imitacao_5m",
    domain: "imitacao",
    number: 5,
    title: "Imita 20 movimentos, incluindo novos",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança imita pelo menos 20 movimentos motores, incluindo movimentos novos (não previamente treinados) demonstrados pela primeira vez?",
    criteria: {
      score_1_0: "Imita 20 ou mais movimentos, incluindo pelo menos 3 movimentos novos sem treino prévio.",
      score_0_5: "Imita 15–19 movimentos ou imita 20+ mas apenas movimentos previamente treinados.",
      score_0_0: "Imita menos de 15 movimentos motores."
    },
    reportText: {
      acquired: "A criança imita 20+ movimentos incluindo movimentos novos (imitação generalizada).",
      emerging: "A criança imita 15–19 movimentos com imitação de novos movimentos emergente.",
      unacquired: "A criança imita menos de 15 movimentos neste nível."
    }
  },

  // ═══════════════════ ECOICO (EESA) ═══════════════════
  {
    id: "ecoico_1m",
    domain: "ecoico",
    number: 1,
    title: "Ecoico de 2 sons sob instrução",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança repete (ecoa) pelo menos 2 sons vocálicos ou consonantais quando o avaliador modela (ex.: \"diz aaa\", \"diz mmm\")?",
    criteria: {
      score_1_0: "Repete 2 ou mais sons diferentes de forma clara quando modelados pelo avaliador.",
      score_0_5: "Repete 1 som de forma consistente ou repete 2 sons mas com baixa fidelidade.",
      score_0_0: "Não repete sons quando modelados."
    },
    reportText: {
      acquired: "A criança ecoa 2+ sons de forma clara sob instrução.",
      emerging: "A criança demonstra ecoico emergente (1 som ou baixa fidelidade).",
      unacquired: "A criança não demonstra comportamento ecoico neste nível."
    }
  },
  {
    id: "ecoico_2m",
    domain: "ecoico",
    number: 2,
    title: "Ecoico de 4 sons ou sílabas",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança repete pelo menos 4 sons, sílabas ou combinações de sons quando modelados (ex.: \"ba\", \"ma\", \"pa\", \"da\")?",
    criteria: {
      score_1_0: "Repete 4 ou mais sons/sílabas diferentes com boa fidelidade.",
      score_0_5: "Repete 2–3 sons/sílabas de forma consistente.",
      score_0_0: "Repete menos de 2 sons/sílabas de forma consistente."
    },
    reportText: {
      acquired: "A criança ecoa 4+ sons ou sílabas com boa fidelidade.",
      emerging: "A criança ecoa 2–3 sons ou sílabas.",
      unacquired: "A criança ecoa menos de 2 sons neste nível."
    }
  },
  {
    id: "ecoico_3m",
    domain: "ecoico",
    number: 3,
    title: "Ecoico de 6 palavras",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança repete pelo menos 6 palavras inteiras quando modeladas pelo avaliador (ex.: \"bola\", \"mamãe\", \"água\")?",
    criteria: {
      score_1_0: "Repete 6 ou mais palavras inteiras com inteligibilidade adequada.",
      score_0_5: "Repete 3–5 palavras inteiras ou repete 6 palavras com inteligibilidade reduzida.",
      score_0_0: "Repete menos de 3 palavras inteiras."
    },
    reportText: {
      acquired: "A criança ecoa 6+ palavras inteiras com boa inteligibilidade.",
      emerging: "A criança ecoa 3–5 palavras com inteligibilidade variável.",
      unacquired: "A criança ecoa menos de 3 palavras neste nível."
    }
  },
  {
    id: "ecoico_4m",
    domain: "ecoico",
    number: 4,
    title: "Ecoico de 10 palavras",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança repete pelo menos 10 palavras diferentes quando modeladas, com inteligibilidade funcional?",
    criteria: {
      score_1_0: "Repete 10 ou mais palavras com inteligibilidade funcional.",
      score_0_5: "Repete 7–9 palavras ou repete 10 palavras com inteligibilidade parcial.",
      score_0_0: "Repete menos de 7 palavras."
    },
    reportText: {
      acquired: "A criança ecoa 10+ palavras com inteligibilidade funcional.",
      emerging: "A criança ecoa 7–9 palavras com inteligibilidade em desenvolvimento.",
      unacquired: "A criança ecoa menos de 7 palavras neste nível."
    }
  },
  {
    id: "ecoico_5m",
    domain: "ecoico",
    number: 5,
    title: "Ecoico de 25 palavras (subteste EESA ≥ 25)",
    testType: "T",
    toTime: null,
    fullQuestion: "A criança obtém escore de pelo menos 25 pontos no subteste EESA (Early Echoic Skills Assessment), repetindo 25 ou mais palavras com fidelidade?",
    criteria: {
      score_1_0: "Obtém escore ≥ 25 no subteste EESA, repetindo 25+ palavras com fidelidade adequada.",
      score_0_5: "Obtém escore de 15–24 no EESA.",
      score_0_0: "Obtém escore inferior a 15 no EESA."
    },
    reportText: {
      acquired: "A criança obtém escore ≥ 25 no EESA, demonstrando repertório ecoico robusto.",
      emerging: "A criança obtém escore de 15–24 no EESA, com repertório ecoico em desenvolvimento.",
      unacquired: "A criança obtém escore < 15 no EESA neste nível."
    }
  },

  // ═══════════════════ COMPORTAMENTO VOCAL ESPONTÂNEO ═══════════════════
  {
    id: "vocal_1m",
    domain: "vocal",
    number: 1,
    title: "Emite 5 sons espontâneos (balbucio)",
    testType: "TO",
    toTime: "30 min",
    fullQuestion: "A criança emite pelo menos 5 sons vocálicos ou consonantais espontâneos (balbucio) durante 30 minutos de observação?",
    criteria: {
      score_1_0: "Emite 5 ou mais sons espontâneos variados durante o período de observação.",
      score_0_5: "Emite 3–4 sons espontâneos ou emite 5+ sons mas com pouca variedade.",
      score_0_0: "Emite menos de 3 sons espontâneos durante o período de observação."
    },
    reportText: {
      acquired: "A criança emite 5+ sons espontâneos variados (balbucio funcional).",
      emerging: "A criança emite 3–4 sons espontâneos com variedade limitada.",
      unacquired: "A criança emite menos de 3 sons espontâneos neste nível."
    }
  },
  {
    id: "vocal_2m",
    domain: "vocal",
    number: 2,
    title: "Emite 10 sons ou combinações diferentes",
    testType: "TO",
    toTime: "30 min",
    fullQuestion: "A criança emite pelo menos 10 sons ou combinações de sons diferentes de forma espontânea durante 30 minutos?",
    criteria: {
      score_1_0: "Emite 10 ou mais sons/combinações diferentes espontaneamente.",
      score_0_5: "Emite 6–9 sons/combinações diferentes espontaneamente.",
      score_0_0: "Emite menos de 6 sons/combinações diferentes."
    },
    reportText: {
      acquired: "A criança emite 10+ sons ou combinações vocais espontâneas.",
      emerging: "A criança emite 6–9 sons/combinações vocais espontâneas.",
      unacquired: "A criança emite menos de 6 sons vocais espontâneos neste nível."
    }
  },
  {
    id: "vocal_3m",
    domain: "vocal",
    number: 3,
    title: "Emite 15 sons/palavras espontaneamente",
    testType: "TO",
    toTime: "60 min",
    fullQuestion: "A criança emite pelo menos 15 sons, sílabas ou aproximações de palavras de forma espontânea durante 60 minutos de observação?",
    criteria: {
      score_1_0: "Emite 15 ou mais vocalizações espontâneas variadas, incluindo aproximações de palavras.",
      score_0_5: "Emite 10–14 vocalizações espontâneas ou emite 15 mas sem aproximações claras de palavras.",
      score_0_0: "Emite menos de 10 vocalizações espontâneas."
    },
    reportText: {
      acquired: "A criança emite 15+ vocalizações espontâneas incluindo aproximações de palavras.",
      emerging: "A criança emite 10–14 vocalizações espontâneas.",
      unacquired: "A criança emite menos de 10 vocalizações espontâneas neste nível."
    }
  },
  {
    id: "vocal_4m",
    domain: "vocal",
    number: 4,
    title: "Emite 25 sons/palavras com variação",
    testType: "TO",
    toTime: "60 min",
    fullQuestion: "A criança emite pelo menos 25 vocalizações espontâneas com variação de sons, sílabas e aproximações de palavras durante 60 minutos?",
    criteria: {
      score_1_0: "Emite 25 ou mais vocalizações espontâneas com variedade de sons e aproximações de palavras.",
      score_0_5: "Emite 18–24 vocalizações espontâneas ou emite 25 mas com variedade limitada.",
      score_0_0: "Emite menos de 18 vocalizações espontâneas."
    },
    reportText: {
      acquired: "A criança emite 25+ vocalizações espontâneas variadas.",
      emerging: "A criança emite 18–24 vocalizações espontâneas.",
      unacquired: "A criança emite menos de 18 vocalizações espontâneas neste nível."
    }
  },
  {
    id: "vocal_5m",
    domain: "vocal",
    number: 5,
    title: "Vocalizações que aproximam palavras, 5+ palavras funcionais",
    testType: "TO",
    toTime: "60 min",
    fullQuestion: "A criança emite vocalizações espontâneas que se aproximam de palavras reconhecíveis e possui pelo menos 5 palavras funcionais espontâneas durante 60 minutos de observação?",
    criteria: {
      score_1_0: "Emite vocalizações que se aproximam de palavras reconhecíveis e possui 5 ou mais palavras funcionais espontâneas.",
      score_0_5: "Emite aproximações de palavras reconhecíveis mas possui apenas 2–4 palavras funcionais espontâneas.",
      score_0_0: "Não emite aproximações reconhecíveis de palavras ou possui menos de 2 palavras funcionais."
    },
    reportText: {
      acquired: "A criança emite 5+ palavras funcionais espontâneas com vocalizações reconhecíveis.",
      emerging: "A criança demonstra 2–4 palavras funcionais espontâneas com aproximações em desenvolvimento.",
      unacquired: "A criança não demonstra palavras funcionais espontâneas neste nível."
    }
  }
];

// ──────────────────────────────────────────────────────────
//  Utilitários de acesso
// ──────────────────────────────────────────────────────────

/** Retorna os marcos de um domínio específico, ordenados por number */
function getMilestonesByDomain(domainKey) {
  return VB_MAPP_LEVEL1.filter(m => m.domain === domainKey)
    .sort((a, b) => a.number - b.number);
}

/** Retorna um marco específico pelo ID */
function getMilestoneById(id) {
  return VB_MAPP_LEVEL1.find(m => m.id === id) || null;
}

/** Retorna os metadados de um domínio pelo key */
function getDomainMeta(domainKey) {
  return VB_MAPP_DOMAINS.find(d => d.key === domainKey) || null;
}

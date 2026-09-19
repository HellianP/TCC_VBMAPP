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
  // ── Presentes nos 3 Níveis ──
  { key: "mando",       name: "Mando",                         icon: "🗣️", abbr: "MAN",  color: "#6366f1",  levels: [1, 2, 3] },
  { key: "tato",        name: "Tato",                          icon: "🏷️", abbr: "TAT",  color: "#8b5cf6",  levels: [1, 2, 3] },
  { key: "ouvinte",     name: "Resposta de Ouvinte",           icon: "👂", abbr: "RO",   color: "#ec4899",  levels: [1, 2, 3] },
  { key: "vpmts",       name: "VP / MTS",                      icon: "👁️", abbr: "VP",   color: "#f43f5e",  levels: [1, 2, 3] },
  { key: "brincar",     name: "Brincar Independente",           icon: "🧸", abbr: "BRI",  color: "#f97316",  levels: [1, 2, 3] },
  { key: "social",      name: "Social",                         icon: "👥", abbr: "SOC",  color: "#eab308",  levels: [1, 2, 3] },
  // ── Encerram no Nível 2 ──
  { key: "imitacao",    name: "Imitação Motora",                icon: "🤸", abbr: "IM",   color: "#22c55e",  levels: [1, 2] },
  { key: "ecoico",      name: "Ecoico (EESA)",                  icon: "🔊", abbr: "ECO",  color: "#14b8a6",  levels: [1, 2] },
  // ── Apenas Nível 1 ──
  { key: "vocal",       name: "Vocal Espontâneo",               icon: "💬", abbr: "CV",   color: "#0ea5e9",  levels: [1] },
  // ── Nível 2 em diante ──
  { key: "intraverbal", name: "Intraverbal",                    icon: "🧠", abbr: "IVB",  color: "#a855f7",  levels: [2, 3] },
  { key: "rotinas",     name: "Rotinas de Sala e Grupo",        icon: "🏫", abbr: "ROT",  color: "#d946ef",  levels: [2, 3] },
  { key: "estrutling",  name: "Estrutura Linguística",          icon: "📝", abbr: "EL",   color: "#f472b6",  levels: [2, 3] },
  { key: "rofcc",       name: "RO por FCC",                     icon: "📚", abbr: "FCC",  color: "#fb7185",  levels: [2, 3] },
  // ── Apenas Nível 3 ──
  { key: "leitura",     name: "Leitura",                        icon: "📖", abbr: "LEI",  color: "#34d399",  levels: [3] },
  { key: "escrita",     name: "Escrita",                        icon: "✍️", abbr: "ESC",  color: "#2dd4bf",  levels: [3] },
  { key: "matematica",  name: "Matemática",                     icon: "🔢", abbr: "MAT",  color: "#38bdf8",  levels: [3] }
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
//  NÍVEL 2 — 18 a 30 meses (Marcos 6M a 10M)
//  12 domínios × 5 marcos = 60 marcos
// ──────────────────────────────────────────────────────────
const VB_MAPP_LEVEL2 = [

  // ═══════════════════ MANDO — Nível 2 ═══════════════════
  {
    id: "mando_6m", level: 2, domain: "mando", number: 6,
    title: "Emite mandos com 2 componentes verbais",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança emite mandos que contêm 2 ou mais componentes verbais (ex.: 'quero suco', 'abre a porta') sem dicas verbais?",
    criteria: {
      score_1_0: "Emite 2 ou mais mandos com 2 componentes verbais de forma independente.",
      score_0_5: "Emite 1 mando com 2 componentes ou emite mandos de 2 palavras com dica parcial.",
      score_0_0: "Não emite mandos com 2 componentes verbais de forma independente."
    },
    reportText: {
      acquired: "A criança emite mandos com 2 componentes verbais de forma independente.",
      emerging: "A criança demonstra mando com 2 componentes em desenvolvimento.",
      unacquired: "A criança ainda não emite mandos com 2 componentes verbais neste nível."
    }
  },
  {
    id: "mando_7m", level: 2, domain: "mando", number: 7,
    title: "Emite 10 mandos novos por semana",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança apresenta expansão do repertório de mandos, adquirindo pelo menos 10 novos mandos por semana sob condições naturais?",
    criteria: {
      score_1_0: "Demonstra expansão consistente de mandos, com 10 ou mais novos mandos por semana.",
      score_0_5: "Demonstra expansão de 5–9 novos mandos por semana.",
      score_0_0: "Não demonstra expansão consistente do repertório de mandos."
    },
    reportText: {
      acquired: "A criança expande o repertório de mandos com 10+ novos mandos por semana.",
      emerging: "A criança expande o repertório com 5–9 novos mandos por semana.",
      unacquired: "A criança não demonstra expansão consistente de mandos neste nível."
    }
  },
  {
    id: "mando_8m", level: 2, domain: "mando", number: 8,
    title: "Emite mandos com advérbios e adjetivos",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança emite mandos que incluem adjetivos ou advérbios relevantes (ex.: 'quero o carro vermelho', 'vai devagar') sem dica verbal?",
    criteria: {
      score_1_0: "Emite 5 ou mais mandos com modificadores (adjetivos/advérbios) de forma independente.",
      score_0_5: "Emite 2–4 mandos com modificadores de forma independente.",
      score_0_0: "Não emite mandos com modificadores de forma independente."
    },
    reportText: {
      acquired: "A criança emite mandos com modificadores (adjetivos/advérbios) de forma independente.",
      emerging: "A criança demonstra uso emergente de modificadores nos mandos.",
      unacquired: "A criança não utiliza modificadores em mandos neste nível."
    }
  },
  {
    id: "mando_9m", level: 2, domain: "mando", number: 9,
    title: "Manda por informação (faz perguntas)",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança usa mandos para obter informação, fazendo perguntas funcionais como 'onde está?', 'o que é isso?' de forma espontânea?",
    criteria: {
      score_1_0: "Faz 5 ou mais perguntas funcionais de forma espontânea para obter informação.",
      score_0_5: "Faz 2–4 perguntas funcionais espontâneas.",
      score_0_0: "Não faz perguntas funcionais de forma espontânea."
    },
    reportText: {
      acquired: "A criança faz perguntas funcionais espontâneas para obter informação.",
      emerging: "A criança demonstra perguntas funcionais emergentes (2–4).",
      unacquired: "A criança não faz perguntas funcionais espontâneas neste nível."
    }
  },
  {
    id: "mando_10m", level: 2, domain: "mando", number: 10,
    title: "Manda por itens ausentes usando preposições/pronomes",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança emite mandos para itens ou ações ausentes utilizando preposições ou pronomes (ex.: 'quero o meu livro', 'coloca em cima')?",
    criteria: {
      score_1_0: "Emite 5 ou mais mandos com preposições ou pronomes possessivos de forma independente.",
      score_0_5: "Emite 2–4 mandos com preposições/pronomes.",
      score_0_0: "Não emite mandos com preposições ou pronomes."
    },
    reportText: {
      acquired: "A criança emite mandos com preposições e pronomes de forma independente.",
      emerging: "A criança demonstra uso emergente de preposições/pronomes em mandos.",
      unacquired: "A criança não usa preposições ou pronomes em mandos neste nível."
    }
  },

  // ═══════════════════ TATO — Nível 2 ═══════════════════
  {
    id: "tato_6m", level: 2, domain: "tato", number: 6,
    title: "Tateia 50 itens diferentes (objetos, figuras, pessoas, lugares)",
    testType: "T", toTime: null,
    fullQuestion: "A criança tateia pelo menos 50 itens diferentes, incluindo objetos, figuras, pessoas e/ou lugares?",
    criteria: {
      score_1_0: "Tateia 50 ou mais itens diferentes em contextos variados.",
      score_0_5: "Tateia 30–49 itens diferentes.",
      score_0_0: "Tateia menos de 30 itens diferentes."
    },
    reportText: {
      acquired: "A criança tateia 50+ itens de categorias diversas.",
      emerging: "A criança tateia 30–49 itens com repertório em expansão.",
      unacquired: "A criança tateia menos de 30 itens neste nível."
    }
  },
  {
    id: "tato_7m", level: 2, domain: "tato", number: 7,
    title: "Tateia ações (verbos) em figuras ou ao vivo",
    testType: "T", toTime: null,
    fullQuestion: "A criança tateia pelo menos 10 ações (verbos) observadas em figuras ou ao vivo (ex.: 'correndo', 'comendo', 'dormindo')?",
    criteria: {
      score_1_0: "Tateia 10 ou mais ações diferentes de forma independente.",
      score_0_5: "Tateia 5–9 ações de forma independente.",
      score_0_0: "Tateia menos de 5 ações."
    },
    reportText: {
      acquired: "A criança tateia 10+ ações de forma independente.",
      emerging: "A criança tateia 5–9 ações com repertório em desenvolvimento.",
      unacquired: "A criança tateia menos de 5 ações neste nível."
    }
  },
  {
    id: "tato_8m", level: 2, domain: "tato", number: 8,
    title: "Tateia atributos (cores, formas, tamanhos)",
    testType: "T", toTime: null,
    fullQuestion: "A criança tateia pelo menos 5 atributos de objetos — incluindo cores, formas ou tamanhos — quando apresentados visualmente?",
    criteria: {
      score_1_0: "Tateia 5 ou mais atributos diferentes de forma independente.",
      score_0_5: "Tateia 2–4 atributos de forma independente.",
      score_0_0: "Não tateia atributos de forma independente."
    },
    reportText: {
      acquired: "A criança tateia 5+ atributos (cores, formas, tamanhos) de forma independente.",
      emerging: "A criança tateia 2–4 atributos com repertório emergente.",
      unacquired: "A criança não tateia atributos de forma independente neste nível."
    }
  },
  {
    id: "tato_9m", level: 2, domain: "tato", number: 9,
    title: "Tateia com sentenças simples (sujeito + verbo + objeto)",
    testType: "T", toTime: null,
    fullQuestion: "A criança tateia utilizando sentenças de 2–3 componentes como 'o menino está correndo' ou 'menina come maçã'?",
    criteria: {
      score_1_0: "Tateia com sentenças de 2–3 componentes em 5 ou mais exemplos de forma independente.",
      score_0_5: "Tateia com sentenças em 2–4 exemplos ou com frases de 2 componentes apenas.",
      score_0_0: "Não tateia com sentenças compostas neste nível."
    },
    reportText: {
      acquired: "A criança tateia com sentenças simples de forma independente.",
      emerging: "A criança demonstra tato com sentenças em desenvolvimento.",
      unacquired: "A criança não tateia com sentenças neste nível."
    }
  },
  {
    id: "tato_10m", level: 2, domain: "tato", number: 10,
    title: "Tateia preposições, pronomes e classes de estímulos",
    testType: "T", toTime: null,
    fullQuestion: "A criança tateia preposições (ex.: 'em cima', 'embaixo'), pronomes (ex.: 'meu', 'dele') e pertencimento a classes de estímulos?",
    criteria: {
      score_1_0: "Tateia corretamente 3 ou mais preposições e 3 ou mais pronomes de forma independente.",
      score_0_5: "Tateia 1–2 preposições ou 1–2 pronomes.",
      score_0_0: "Não tateia preposições ou pronomes de forma independente."
    },
    reportText: {
      acquired: "A criança tateia preposições e pronomes de forma independente.",
      emerging: "A criança demonstra tato emergente de preposições ou pronomes.",
      unacquired: "A criança não tateia preposições ou pronomes neste nível."
    }
  },

  // ═══════════════════ RESPOSTA DE OUVINTE — Nível 2 ═══════════════════
  {
    id: "ouvinte_6m", level: 2, domain: "ouvinte", number: 6,
    title: "Seleciona item por função em campo de 6",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona objetos ou figuras pela função descrita verbalmente (ex.: 'me dá o que você usa para comer') em campo de 6 para 10 itens?",
    criteria: {
      score_1_0: "Seleciona itens por função em campo de 6 para 10 ou mais exemplos.",
      score_0_5: "Seleciona por função em campo de 6 para 5–9 exemplos.",
      score_0_0: "Seleciona por função em campo de 6 para menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança seleciona 10+ itens por função em campo de 6.",
      emerging: "A criança seleciona 5–9 itens por função em campo de 6.",
      unacquired: "A criança seleciona menos de 5 itens por função neste nível."
    }
  },
  {
    id: "ouvinte_7m", level: 2, domain: "ouvinte", number: 7,
    title: "Segue instruções de 2 partes com 2 ações diferentes",
    testType: "T", toTime: null,
    fullQuestion: "A criança segue instruções com 2 ações distintas (ex.: 'pega o lápis e coloca na caixa') para pelo menos 5 combinações?",
    criteria: {
      score_1_0: "Segue instruções de 2 ações de forma independente em 5 ou mais combinações.",
      score_0_5: "Segue instruções de 2 ações em 2–4 combinações.",
      score_0_0: "Não segue instruções de 2 ações de forma independente."
    },
    reportText: {
      acquired: "A criança segue instruções com 2 ações distintas de forma independente.",
      emerging: "A criança segue instruções de 2 ações em algumas combinações.",
      unacquired: "A criança não segue instruções de 2 ações neste nível."
    }
  },
  {
    id: "ouvinte_8m", level: 2, domain: "ouvinte", number: 8,
    title: "Seleciona itens por atributo (cor, forma, tamanho) em campo de 6",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona itens pelo atributo indicado verbalmente (ex.: 'me dá o carro vermelho') em campo de 6 para 10 exemplos?",
    criteria: {
      score_1_0: "Seleciona por atributo em campo de 6 para 10 ou mais exemplos.",
      score_0_5: "Seleciona por atributo em campo de 6 para 5–9 exemplos.",
      score_0_0: "Seleciona por atributo em campo de 6 para menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança seleciona 10+ itens por atributo em campo de 6.",
      emerging: "A criança seleciona 5–9 itens por atributo em campo de 6.",
      unacquired: "A criança seleciona menos de 5 itens por atributo neste nível."
    }
  },
  {
    id: "ouvinte_9m", level: 2, domain: "ouvinte", number: 9,
    title: "Seleciona item por categoria em campo de 6",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona itens pertencentes a categorias verbalmente nomeadas (ex.: 'me dá um animal', 'me dá uma fruta') em campo de 6?",
    criteria: {
      score_1_0: "Seleciona por categoria em campo de 6 para 10 ou mais exemplos.",
      score_0_5: "Seleciona por categoria em campo de 6 para 5–9 exemplos.",
      score_0_0: "Seleciona por categoria para menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança seleciona 10+ itens por categoria em campo de 6.",
      emerging: "A criança seleciona 5–9 itens por categoria em campo de 6.",
      unacquired: "A criança seleciona menos de 5 itens por categoria neste nível."
    }
  },
  {
    id: "ouvinte_10m", level: 2, domain: "ouvinte", number: 10,
    title: "Segue instruções de 3 partes com 3 ações sequenciais",
    testType: "T", toTime: null,
    fullQuestion: "A criança segue instruções contendo 3 ações sequenciais (ex.: 'pega o livro, coloca na mesa e senta') em 5 ou mais combinações?",
    criteria: {
      score_1_0: "Segue instruções de 3 ações sequenciais em 5 ou mais combinações.",
      score_0_5: "Segue instruções de 3 ações em 2–4 combinações.",
      score_0_0: "Não segue instruções de 3 ações de forma independente."
    },
    reportText: {
      acquired: "A criança segue instruções de 3 ações sequenciais de forma independente.",
      emerging: "A criança segue instruções de 3 ações em algumas combinações.",
      unacquired: "A criança não segue instruções de 3 ações neste nível."
    }
  },

  // ═══════════════════ VP / MTS — Nível 2 ═══════════════════
  {
    id: "vpmts_6m", level: 2, domain: "vpmts", number: 6,
    title: "Pareia figuras não-idênticas (foto vs. desenho) em campo de 6",
    testType: "T", toTime: null,
    fullQuestion: "A criança pareia estímulos visualmente relacionados mas não-idênticos (ex.: foto vs. desenho do mesmo objeto) em campo de 6 para 20 itens?",
    criteria: {
      score_1_0: "Pareia não-idênticos em campo de 6 para 20 ou mais itens.",
      score_0_5: "Pareia não-idênticos em campo de 6 para 10–19 itens.",
      score_0_0: "Pareia não-idênticos em campo de 6 para menos de 10 itens."
    },
    reportText: {
      acquired: "A criança pareia 20+ estímulos não-idênticos em campo de 6.",
      emerging: "A criança pareia 10–19 estímulos não-idênticos em campo de 6.",
      unacquired: "A criança pareia menos de 10 estímulos não-idênticos neste nível."
    }
  },
  {
    id: "vpmts_7m", level: 2, domain: "vpmts", number: 7,
    title: "Pareia itens por categorias (ex.: animais com animais)",
    testType: "T", toTime: null,
    fullQuestion: "A criança pareia itens pela categoria comum (ex.: animal com animal, veículo com veículo) em campo de 6 para 10 categorias diferentes?",
    criteria: {
      score_1_0: "Pareia por categoria em 10 ou mais categorias distintas.",
      score_0_5: "Pareia por categoria em 5–9 categorias.",
      score_0_0: "Pareia por categoria em menos de 5 categorias."
    },
    reportText: {
      acquired: "A criança pareia itens por categoria em 10+ categorias.",
      emerging: "A criança pareia por categoria em 5–9 categorias.",
      unacquired: "A criança pareia por categoria em menos de 5 categorias neste nível."
    }
  },
  {
    id: "vpmts_8m", level: 2, domain: "vpmts", number: 8,
    title: "Pareia itens por função ou atributo",
    testType: "T", toTime: null,
    fullQuestion: "A criança pareia itens com base em função compartilhada (ex.: copo com garrafa) ou atributo (ex.: itens vermelhos) em campo de 6?",
    criteria: {
      score_1_0: "Pareia por função ou atributo em 10 ou mais combinações.",
      score_0_5: "Pareia por função ou atributo em 5–9 combinações.",
      score_0_0: "Pareia por função ou atributo em menos de 5 combinações."
    },
    reportText: {
      acquired: "A criança pareia 10+ itens por função ou atributo.",
      emerging: "A criança pareia 5–9 itens por função ou atributo.",
      unacquired: "A criança pareia menos de 5 itens por função ou atributo neste nível."
    }
  },
  {
    id: "vpmts_9m", level: 2, domain: "vpmts", number: 9,
    title: "Discrimina estímulos visuais complexos em campo de 8",
    testType: "T", toTime: null,
    fullQuestion: "A criança discrimina estímulos visualmente similares em campo de 8 (ex.: letras parecidas, figuras de seres semelhantes) para 15 itens?",
    criteria: {
      score_1_0: "Discrimina estímulos complexos em campo de 8 para 15 ou mais itens.",
      score_0_5: "Discrimina em campo de 8 para 8–14 itens.",
      score_0_0: "Discrimina em campo de 8 para menos de 8 itens."
    },
    reportText: {
      acquired: "A criança discrimina 15+ estímulos complexos em campo de 8.",
      emerging: "A criança discrimina 8–14 estímulos em campo de 8.",
      unacquired: "A criança discrimina menos de 8 estímulos em campo de 8 neste nível."
    }
  },
  {
    id: "vpmts_10m", level: 2, domain: "vpmts", number: 10,
    title: "Pareia sequências e padrões visuais",
    testType: "T", toTime: null,
    fullQuestion: "A criança completa ou pareia sequências e padrões visuais (ex.: ABAB, série ordenada por tamanho) em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Completa ou pareia 5 ou mais padrões ou sequências visuais.",
      score_0_5: "Completa ou pareia 2–4 padrões visuais.",
      score_0_0: "Não completa ou pareia padrões visuais de forma independente."
    },
    reportText: {
      acquired: "A criança pareia e completa 5+ sequências ou padrões visuais.",
      emerging: "A criança pareia 2–4 padrões visuais.",
      unacquired: "A criança não completa padrões visuais neste nível."
    }
  },

  // ═══════════════════ BRINCAR INDEPENDENTE — Nível 2 ═══════════════════
  {
    id: "brincar_6m", level: 2, domain: "brincar", number: 6,
    title: "Brincadeira simbólica simples por 5 min",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança engaja em brincadeira simbólica simples (faz de conta com objetos) de forma independente por pelo menos 5 minutos?",
    criteria: {
      score_1_0: "Engaja em brincadeira simbólica simples por 5 ou mais minutos com pelo menos 2 ações.",
      score_0_5: "Engaja em brincadeira simbólica por 3–5 minutos ou com 1 ação apenas.",
      score_0_0: "Não engaja em brincadeira simbólica por mais de 3 minutos."
    },
    reportText: {
      acquired: "A criança engaja em brincadeira simbólica por 5+ minutos.",
      emerging: "A criança demonstra brincadeira simbólica emergente (3–5 minutos).",
      unacquired: "A criança não demonstra brincadeira simbólica sustentada neste nível."
    }
  },
  {
    id: "brincar_7m", level: 2, domain: "brincar", number: 7,
    title: "Brincadeira com rotinas sequenciais por 7 min",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança brinca com rotinas sequenciais (ex.: dar banho na boneca, preparar comida de mentira) por 7 ou mais minutos?",
    criteria: {
      score_1_0: "Brinca com rotinas sequenciais por 7 ou mais minutos com 3+ ações.",
      score_0_5: "Brinca com rotinas por 4–7 minutos ou com 2 ações apenas.",
      score_0_0: "Não demonstra rotinas sequenciais por mais de 4 minutos."
    },
    reportText: {
      acquired: "A criança realiza rotinas sequenciais de brincadeira por 7+ minutos.",
      emerging: "A criança demonstra rotinas de brincadeira por 4–7 minutos.",
      unacquired: "A criança não demonstra rotinas sequenciais de brincadeira neste nível."
    }
  },
  {
    id: "brincar_8m", level: 2, domain: "brincar", number: 8,
    title: "Seleciona atividades de forma independente por 5 min",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança seleciona atividades independentemente (sem indicação do adulto) e as realiza por 5 ou mais minutos de forma produtiva?",
    criteria: {
      score_1_0: "Seleciona e realiza atividades de forma independente por 5 ou mais minutos.",
      score_0_5: "Seleciona atividades por 3–5 minutos ou requer indicação ocasional do adulto.",
      score_0_0: "Não seleciona atividades independentemente por mais de 3 minutos."
    },
    reportText: {
      acquired: "A criança seleciona e realiza atividades de forma independente por 5+ minutos.",
      emerging: "A criança demonstra seleção independente emergente (3–5 minutos).",
      unacquired: "A criança não demonstra seleção independente de atividades neste nível."
    }
  },
  {
    id: "brincar_9m", level: 2, domain: "brincar", number: 9,
    title: "Brincadeira independente com variedade por 10 min",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança brinca de forma independente por 10 ou mais minutos com variedade de atividades (muda de brinquedo/atividade apropriadamente)?",
    criteria: {
      score_1_0: "Brinca de forma independente e variada por 10 ou mais minutos.",
      score_0_5: "Brinca de forma independente por 6–10 minutos ou com variedade limitada.",
      score_0_0: "Não brinca independentemente por mais de 6 minutos."
    },
    reportText: {
      acquired: "A criança brinca de forma independente e variada por 10+ minutos.",
      emerging: "A criança brinca independentemente por 6–10 minutos.",
      unacquired: "A criança não sustenta brincadeira independente por 6+ minutos neste nível."
    }
  },
  {
    id: "brincar_10m", level: 2, domain: "brincar", number: 10,
    title: "Completa tarefas independentes (quebra-cabeça, jogos, desenho) por 15 min",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança completa tarefas independentes com começo, meio e fim (ex.: quebra-cabeça completo, desenho) por 15 ou mais minutos?",
    criteria: {
      score_1_0: "Completa tarefas independentes com começo, meio e fim por 15+ minutos.",
      score_0_5: "Completa tarefas por 8–15 minutos ou requer supervisão ocasional.",
      score_0_0: "Não completa tarefas independentes por mais de 8 minutos."
    },
    reportText: {
      acquired: "A criança completa tarefas independentes por 15+ minutos.",
      emerging: "A criança completa tarefas por 8–15 minutos.",
      unacquired: "A criança não completa tarefas independentes por 8+ minutos neste nível."
    }
  },

  // ═══════════════════ SOCIAL — Nível 2 ═══════════════════
  {
    id: "social_6m", level: 2, domain: "social", number: 6,
    title: "Inicia interação social com pares (2+ vezes)",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança inicia interação social com pares de forma espontânea (aproxima-se, oferece brinquedo, faz convite) em 2 ou mais ocasiões?",
    criteria: {
      score_1_0: "Inicia interação social com pares de forma espontânea em 2 ou mais ocasiões.",
      score_0_5: "Inicia interação com pares em 1 ocasião ou apenas responde às iniciativas dos pares.",
      score_0_0: "Não inicia interação social com pares de forma espontânea."
    },
    reportText: {
      acquired: "A criança inicia interação social com pares em 2+ ocasiões.",
      emerging: "A criança demonstra iniciação social emergente com pares.",
      unacquired: "A criança não inicia interação social com pares neste nível."
    }
  },
  {
    id: "social_7m", level: 2, domain: "social", number: 7,
    title: "Brincadeira cooperativa simples com par (5 min)",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança engaja em brincadeira cooperativa simples com um par (ex.: jogar bola juntos, construir algo juntos) por 5 ou mais minutos?",
    criteria: {
      score_1_0: "Engaja em brincadeira cooperativa com par por 5 ou mais minutos.",
      score_0_5: "Engaja em brincadeira cooperativa por 2–5 minutos.",
      score_0_0: "Não engaja em brincadeira cooperativa por mais de 2 minutos."
    },
    reportText: {
      acquired: "A criança engaja em brincadeira cooperativa com par por 5+ minutos.",
      emerging: "A criança demonstra brincadeira cooperativa emergente (2–5 minutos).",
      unacquired: "A criança não demonstra brincadeira cooperativa por 2+ minutos neste nível."
    }
  },
  {
    id: "social_8m", level: 2, domain: "social", number: 8,
    title: "Compartilha materiais e aguarda sua vez",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança compartilha materiais com pares e aguarda sua vez em atividades estruturadas em 5 ou mais oportunidades?",
    criteria: {
      score_1_0: "Compartilha e aguarda a vez de forma independente em 5 ou mais oportunidades.",
      score_0_5: "Compartilha e aguarda a vez em 2–4 oportunidades ou com dica verbal.",
      score_0_0: "Não compartilha ou aguarda a vez de forma independente."
    },
    reportText: {
      acquired: "A criança compartilha materiais e aguarda sua vez em 5+ oportunidades.",
      emerging: "A criança compartilha e aguarda a vez em 2–4 oportunidades.",
      unacquired: "A criança não compartilha ou aguarda a vez de forma independente neste nível."
    }
  },
  {
    id: "social_9m", level: 2, domain: "social", number: 9,
    title: "Responde a perguntas sociais simples (nome, idade, onde mora)",
    testType: "T", toTime: null,
    fullQuestion: "A criança responde de forma independente a perguntas sociais básicas como 'qual é o seu nome?', 'quantos anos você tem?', 'onde você mora?'?",
    criteria: {
      score_1_0: "Responde corretamente a 3 ou mais perguntas sociais de forma independente.",
      score_0_5: "Responde a 1–2 perguntas sociais de forma independente.",
      score_0_0: "Não responde a perguntas sociais de forma independente."
    },
    reportText: {
      acquired: "A criança responde corretamente a 3+ perguntas sociais de forma independente.",
      emerging: "A criança responde a 1–2 perguntas sociais de forma independente.",
      unacquired: "A criança não responde a perguntas sociais de forma independente neste nível."
    }
  },
  {
    id: "social_10m", level: 2, domain: "social", number: 10,
    title: "Brincadeira temática com pares (15 min)",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança participa de brincadeira temática com pares (ex.: casinha, super-heróis, escola) por 15 ou mais minutos?",
    criteria: {
      score_1_0: "Participa de brincadeira temática com pares por 15 ou mais minutos.",
      score_0_5: "Participa de brincadeira temática por 7–15 minutos.",
      score_0_0: "Não participa de brincadeira temática por mais de 7 minutos."
    },
    reportText: {
      acquired: "A criança participa de brincadeira temática com pares por 15+ minutos.",
      emerging: "A criança participa de brincadeira temática por 7–15 minutos.",
      unacquired: "A criança não participa de brincadeira temática por 7+ minutos neste nível."
    }
  },

  // ═══════════════════ IMITAÇÃO MOTORA — Nível 2 ═══════════════════
  {
    id: "imitacao_6m", level: 2, domain: "imitacao", number: 6,
    title: "Imita sequências de 2 movimentos",
    testType: "T", toTime: null,
    fullQuestion: "A criança imita sequências de 2 movimentos motores apresentados pelo avaliador (ex.: bate na mesa e levanta o braço) para 5 ou mais combinações?",
    criteria: {
      score_1_0: "Imita sequências de 2 movimentos em 5 ou mais combinações de forma independente.",
      score_0_5: "Imita sequências de 2 movimentos em 2–4 combinações.",
      score_0_0: "Não imita sequências de 2 movimentos de forma independente."
    },
    reportText: {
      acquired: "A criança imita sequências de 2 movimentos em 5+ combinações.",
      emerging: "A criança imita sequências de 2 movimentos em 2–4 combinações.",
      unacquired: "A criança não imita sequências de 2 movimentos neste nível."
    }
  },
  {
    id: "imitacao_7m", level: 2, domain: "imitacao", number: 7,
    title: "Imita movimentos com objetos em sequência",
    testType: "T", toTime: null,
    fullQuestion: "A criança imita movimentos realizados com objetos (ex.: bate com martelo, derrama água) em sequências de 2–3 ações para 5 exemplos?",
    criteria: {
      score_1_0: "Imita movimentos com objetos em sequência para 5 ou mais exemplos.",
      score_0_5: "Imita movimentos com objetos em sequência para 2–4 exemplos.",
      score_0_0: "Não imita movimentos com objetos em sequência."
    },
    reportText: {
      acquired: "A criança imita movimentos com objetos em sequência para 5+ exemplos.",
      emerging: "A criança imita movimentos com objetos em sequência para 2–4 exemplos.",
      unacquired: "A criança não imita movimentos com objetos em sequência neste nível."
    }
  },
  {
    id: "imitacao_8m", level: 2, domain: "imitacao", number: 8,
    title: "Imita 25 movimentos diferentes (incluindo movimentos orais)",
    testType: "T", toTime: null,
    fullQuestion: "A criança imita pelo menos 25 movimentos motores diferentes, incluindo movimentos orofaciais (ex.: soprar, encher as bochechas)?",
    criteria: {
      score_1_0: "Imita 25 ou mais movimentos, incluindo pelo menos 3 movimentos orofaciais.",
      score_0_5: "Imita 20–24 movimentos ou imita 25 sem movimentos orofaciais.",
      score_0_0: "Imita menos de 20 movimentos."
    },
    reportText: {
      acquired: "A criança imita 25+ movimentos incluindo movimentos orofaciais.",
      emerging: "A criança imita 20–24 movimentos com movimentos orofaciais emergentes.",
      unacquired: "A criança imita menos de 20 movimentos neste nível."
    }
  },
  {
    id: "imitacao_9m", level: 2, domain: "imitacao", number: 9,
    title: "Imita ações sociais e brincadeiras (jogos de imitação)",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança imita ações sociais e brincadeiras de imitação com pares (ex.: Simon diz, faz de conta) em 5 ou mais ocasiões?",
    criteria: {
      score_1_0: "Imita ações sociais e participa de jogos de imitação em 5 ou mais ocasiões.",
      score_0_5: "Imita ações sociais em 2–4 ocasiões.",
      score_0_0: "Não imita ações sociais de forma independente."
    },
    reportText: {
      acquired: "A criança imita ações sociais e jogos de imitação em 5+ ocasiões.",
      emerging: "A criança imita ações sociais em 2–4 ocasiões.",
      unacquired: "A criança não imita ações sociais de forma independente neste nível."
    }
  },
  {
    id: "imitacao_10m", level: 2, domain: "imitacao", number: 10,
    title: "Imita sequências de 3+ movimentos e rotinas motoras",
    testType: "T", toTime: null,
    fullQuestion: "A criança imita sequências de 3 ou mais movimentos e rotinas motoras complexas (ex.: sequência de ginástica, dança) apresentadas pelo modelo?",
    criteria: {
      score_1_0: "Imita sequências de 3 ou mais movimentos em 5 ou mais exemplos.",
      score_0_5: "Imita sequências de 3 movimentos em 2–4 exemplos.",
      score_0_0: "Não imita sequências de 3 movimentos de forma independente."
    },
    reportText: {
      acquired: "A criança imita sequências de 3+ movimentos em 5+ exemplos.",
      emerging: "A criança imita sequências de 3 movimentos em 2–4 exemplos.",
      unacquired: "A criança não imita sequências de 3 movimentos neste nível."
    }
  },

  // ═══════════════════ ECOICO — Nível 2 ═══════════════════
  {
    id: "ecoico_6m", level: 2, domain: "ecoico", number: 6,
    title: "Ecoico de frases de 2 palavras (EESA ≥ 40)",
    testType: "T", toTime: null,
    fullQuestion: "A criança repete frases de 2 palavras quando modeladas pelo avaliador, obtendo escore ≥ 40 no EESA?",
    criteria: {
      score_1_0: "Obtém escore ≥ 40 no EESA, repetindo frases de 2 palavras com fidelidade.",
      score_0_5: "Obtém escore 30–39 no EESA.",
      score_0_0: "Obtém escore inferior a 30 no EESA."
    },
    reportText: {
      acquired: "A criança obtém escore ≥ 40 no EESA, repetindo frases de 2 palavras.",
      emerging: "A criança obtém escore 30–39 no EESA.",
      unacquired: "A criança obtém escore < 30 no EESA neste nível."
    }
  },
  {
    id: "ecoico_7m", level: 2, domain: "ecoico", number: 7,
    title: "Ecoico de frases de 3+ palavras (EESA ≥ 50)",
    testType: "T", toTime: null,
    fullQuestion: "A criança repete frases de 3 ou mais palavras quando modeladas, obtendo escore ≥ 50 no EESA?",
    criteria: {
      score_1_0: "Obtém escore ≥ 50 no EESA, repetindo frases de 3+ palavras.",
      score_0_5: "Obtém escore 40–49 no EESA.",
      score_0_0: "Obtém escore inferior a 40 no EESA."
    },
    reportText: {
      acquired: "A criança obtém escore ≥ 50 no EESA, repetindo frases de 3+ palavras.",
      emerging: "A criança obtém escore 40–49 no EESA.",
      unacquired: "A criança obtém escore < 40 no EESA neste nível."
    }
  },
  {
    id: "ecoico_8m", level: 2, domain: "ecoico", number: 8,
    title: "Ecoico de sentenças de 4–6 palavras (EESA ≥ 60)",
    testType: "T", toTime: null,
    fullQuestion: "A criança repete sentenças de 4 a 6 palavras quando modeladas, obtendo escore ≥ 60 no EESA?",
    criteria: {
      score_1_0: "Obtém escore ≥ 60 no EESA, repetindo sentenças de 4–6 palavras.",
      score_0_5: "Obtém escore 50–59 no EESA.",
      score_0_0: "Obtém escore inferior a 50 no EESA."
    },
    reportText: {
      acquired: "A criança obtém escore ≥ 60 no EESA, repetindo sentenças de 4–6 palavras.",
      emerging: "A criança obtém escore 50–59 no EESA.",
      unacquired: "A criança obtém escore < 50 no EESA neste nível."
    }
  },
  {
    id: "ecoico_9m", level: 2, domain: "ecoico", number: 9,
    title: "Ecoico de sentenças complexas com boa inteligibilidade (EESA ≥ 70)",
    testType: "T", toTime: null,
    fullQuestion: "A criança repete sentenças complexas com boa inteligibilidade, obtendo escore ≥ 70 no EESA?",
    criteria: {
      score_1_0: "Obtém escore ≥ 70 no EESA com boa inteligibilidade geral.",
      score_0_5: "Obtém escore 60–69 no EESA.",
      score_0_0: "Obtém escore inferior a 60 no EESA."
    },
    reportText: {
      acquired: "A criança obtém escore ≥ 70 no EESA com boa inteligibilidade.",
      emerging: "A criança obtém escore 60–69 no EESA.",
      unacquired: "A criança obtém escore < 60 no EESA neste nível."
    }
  },
  {
    id: "ecoico_10m", level: 2, domain: "ecoico", number: 10,
    title: "Repertório ecoico funcional para aprendizagem verbal (EESA ≥ 80)",
    testType: "T", toTime: null,
    fullQuestion: "A criança demonstra repertório ecoico suficientemente sólido para suportar aprendizagem verbal complexa, obtendo escore ≥ 80 no EESA?",
    criteria: {
      score_1_0: "Obtém escore ≥ 80 no EESA, demonstrando repertório ecoico robusto.",
      score_0_5: "Obtém escore 70–79 no EESA.",
      score_0_0: "Obtém escore inferior a 70 no EESA."
    },
    reportText: {
      acquired: "A criança obtém escore ≥ 80 no EESA com repertório ecoico robusto.",
      emerging: "A criança obtém escore 70–79 no EESA.",
      unacquired: "A criança obtém escore < 70 no EESA neste nível."
    }
  },

  // ═══════════════════ INTRAVERBAL — Nível 2 ═══════════════════
  {
    id: "intraverbal_6m", level: 2, domain: "intraverbal", number: 6,
    title: "Completa 5 frases-lacuna comuns (canções e rotinas)",
    testType: "T", toTime: null,
    fullQuestion: "A criança completa frases familiares com lacuna preenchendo a palavra faltante (ex.: 'Tô de olho no...' → 'queijo') para 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Completa 5 ou mais frases-lacuna de rotinas e canções familiares.",
      score_0_5: "Completa 2–4 frases-lacuna de rotinas familiares.",
      score_0_0: "Completa menos de 2 frases-lacuna de forma independente."
    },
    reportText: {
      acquired: "A criança completa 5+ frases-lacuna de canções e rotinas.",
      emerging: "A criança completa 2–4 frases-lacuna.",
      unacquired: "A criança não completa frases-lacuna de forma independente neste nível."
    }
  },
  {
    id: "intraverbal_7m", level: 2, domain: "intraverbal", number: 7,
    title: "Responde a perguntas funcionais simples (o que, quem)",
    testType: "T", toTime: null,
    fullQuestion: "A criança responde a perguntas intraverbais simples iniciadas com 'o que' ou 'quem' (ex.: 'O que você come no café?' → 'pão') para 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Responde a 5 ou mais perguntas funcionais simples de forma independente.",
      score_0_5: "Responde a 2–4 perguntas funcionais de forma independente.",
      score_0_0: "Responde a menos de 2 perguntas funcionais de forma independente."
    },
    reportText: {
      acquired: "A criança responde a 5+ perguntas funcionais intraverbais.",
      emerging: "A criança responde a 2–4 perguntas funcionais.",
      unacquired: "A criança não responde a perguntas funcionais intraverbais neste nível."
    }
  },
  {
    id: "intraverbal_8m", level: 2, domain: "intraverbal", number: 8,
    title: "Completa 25 frases preenchendo lacunas",
    testType: "T", toTime: null,
    fullQuestion: "A criança completa 25 ou mais frases-lacuna variadas (não apenas de canções) de forma independente, respondendo com a palavra adequada ao contexto?",
    criteria: {
      score_1_0: "Completa 25 ou mais frases-lacuna variadas de forma independente.",
      score_0_5: "Completa 10–24 frases-lacuna variadas.",
      score_0_0: "Completa menos de 10 frases-lacuna variadas."
    },
    reportText: {
      acquired: "A criança completa 25+ frases-lacuna variadas de forma independente.",
      emerging: "A criança completa 10–24 frases-lacuna variadas.",
      unacquired: "A criança completa menos de 10 frases-lacuna variadas neste nível."
    }
  },
  {
    id: "intraverbal_9m", level: 2, domain: "intraverbal", number: 9,
    title: "Responde a perguntas sobre categorias e atributos",
    testType: "T", toTime: null,
    fullQuestion: "A criança responde a perguntas intraverbais sobre categorias (ex.: 'Nomeie 3 animais') e atributos (ex.: 'O que é azul?') para 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Responde a 5 ou mais perguntas sobre categorias e atributos.",
      score_0_5: "Responde a 2–4 perguntas sobre categorias ou atributos.",
      score_0_0: "Responde a menos de 2 perguntas sobre categorias/atributos."
    },
    reportText: {
      acquired: "A criança responde a 5+ perguntas sobre categorias e atributos.",
      emerging: "A criança responde a 2–4 perguntas sobre categorias/atributos.",
      unacquired: "A criança não responde a perguntas sobre categorias/atributos neste nível."
    }
  },
  {
    id: "intraverbal_10m", level: 2, domain: "intraverbal", number: 10,
    title: "Mantém conversação de 4 turnos sobre tópico de interesse",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança mantém uma conversação de pelo menos 4 turnos sobre um tópico de seu interesse sem mudar de assunto de forma abrupta?",
    criteria: {
      score_1_0: "Mantém conversação de 4 ou mais turnos em 3 ou mais ocasiões.",
      score_0_5: "Mantém conversação de 2–3 turnos ou de 4 turnos em 1–2 ocasiões.",
      score_0_0: "Não mantém conversação de mais de 2 turnos de forma consistente."
    },
    reportText: {
      acquired: "A criança mantém conversação de 4+ turnos em 3+ ocasiões.",
      emerging: "A criança mantém conversação de 2–3 turnos ou 4 turnos ocasionalmente.",
      unacquired: "A criança não mantém conversação de 2+ turnos de forma consistente neste nível."
    }
  },

  // ═══════════════════ ROTINAS DE SALA E GRUPO — Nível 2 ═══════════════════
  {
    id: "rotinas_6m", level: 2, domain: "rotinas", number: 6,
    title: "Segue 3 regras básicas de sala de aula",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança segue pelo menos 3 regras básicas de sala de aula de forma independente (ex.: sentar quando solicitado, esperar a vez, guardar materiais)?",
    criteria: {
      score_1_0: "Segue 3 ou mais regras básicas de sala de aula de forma independente.",
      score_0_5: "Segue 1–2 regras de forma independente ou segue 3 com dica ocasional.",
      score_0_0: "Não segue regras básicas de sala de aula de forma independente."
    },
    reportText: {
      acquired: "A criança segue 3+ regras básicas de sala de aula de forma independente.",
      emerging: "A criança segue 1–2 regras de sala de forma independente.",
      unacquired: "A criança não segue regras básicas de sala de aula neste nível."
    }
  },
  {
    id: "rotinas_7m", level: 2, domain: "rotinas", number: 7,
    title: "Completa tarefas em grupo (10 min) com mínima supervisão",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança completa tarefas em grupo por 10 ou mais minutos com mínima supervisão do adulto (sem redirecionamento constante)?",
    criteria: {
      score_1_0: "Completa tarefas em grupo por 10+ minutos com mínima supervisão.",
      score_0_5: "Completa tarefas em grupo por 5–10 minutos ou requer redirecionamento ocasional.",
      score_0_0: "Não completa tarefas em grupo sem supervisão constante."
    },
    reportText: {
      acquired: "A criança completa tarefas em grupo por 10+ minutos com mínima supervisão.",
      emerging: "A criança completa tarefas em grupo por 5–10 minutos.",
      unacquired: "A criança não completa tarefas em grupo sem supervisão constante neste nível."
    }
  },
  {
    id: "rotinas_8m", level: 2, domain: "rotinas", number: 8,
    title: "Transições entre atividades sem comportamento disruptivo",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança realiza transições entre atividades curriculares sem emitir comportamento disruptivo em 5 ou mais transições observadas?",
    criteria: {
      score_1_0: "Realiza transições sem comportamento disruptivo em 5 ou mais ocasiões.",
      score_0_5: "Realiza transições sem comportamento disruptivo em 2–4 ocasiões.",
      score_0_0: "Apresenta comportamento disruptivo na maioria das transições."
    },
    reportText: {
      acquired: "A criança realiza transições sem comportamento disruptivo em 5+ ocasiões.",
      emerging: "A criança realiza transições sem comportamento disruptivo em 2–4 ocasiões.",
      unacquired: "A criança apresenta comportamento disruptivo na maioria das transições neste nível."
    }
  },
  {
    id: "rotinas_9m", level: 2, domain: "rotinas", number: 9,
    title: "Participa de atividades em grupo com 3+ pares por 10 min",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança participa de atividades em grupo com 3 ou mais pares por 10 ou mais minutos sem comportamento disruptivo?",
    criteria: {
      score_1_0: "Participa de grupo com 3+ pares por 10 ou mais minutos.",
      score_0_5: "Participa de grupo com 3+ pares por 5–10 minutos.",
      score_0_0: "Não participa de grupo com 3+ pares por mais de 5 minutos."
    },
    reportText: {
      acquired: "A criança participa de grupo com 3+ pares por 10+ minutos.",
      emerging: "A criança participa de grupo com 3+ pares por 5–10 minutos.",
      unacquired: "A criança não participa de grupo com 3+ pares por 5+ minutos neste nível."
    }
  },
  {
    id: "rotinas_10m", level: 2, domain: "rotinas", number: 10,
    title: "Segue agenda visual ou rotina de sala de forma independente",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança segue uma agenda visual ou rotina de sala de aula de forma independente, sem precisar de lembretes verbais para cada item?",
    criteria: {
      score_1_0: "Segue agenda/rotina de forma independente com 5 ou mais itens.",
      score_0_5: "Segue agenda/rotina com 2–4 itens ou requer lembretes ocasionais.",
      score_0_0: "Não segue agenda/rotina de forma independente."
    },
    reportText: {
      acquired: "A criança segue agenda ou rotina de sala de forma independente.",
      emerging: "A criança segue agenda/rotina com suporte ocasional.",
      unacquired: "A criança não segue agenda ou rotina de forma independente neste nível."
    }
  },

  // ═══════════════════ ESTRUTURA LINGUÍSTICA — Nível 2 ═══════════════════
  {
    id: "estrutling_6m", level: 2, domain: "estrutling", number: 6,
    title: "Usa sentenças de 2 palavras espontaneamente",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança usa sentenças de 2 palavras de forma espontânea (não apenas ecoada) em 10 ou mais ocasiões durante a observação?",
    criteria: {
      score_1_0: "Usa sentenças de 2 palavras espontaneamente em 10 ou mais ocasiões.",
      score_0_5: "Usa sentenças de 2 palavras espontaneamente em 5–9 ocasiões.",
      score_0_0: "Usa sentenças de 2 palavras espontaneamente em menos de 5 ocasiões."
    },
    reportText: {
      acquired: "A criança usa sentenças de 2 palavras espontaneamente em 10+ ocasiões.",
      emerging: "A criança usa sentenças de 2 palavras em 5–9 ocasiões.",
      unacquired: "A criança usa sentenças de 2 palavras em menos de 5 ocasiões neste nível."
    }
  },
  {
    id: "estrutling_7m", level: 2, domain: "estrutling", number: 7,
    title: "Usa sentenças de 3+ palavras com estrutura SVO",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança usa sentenças de 3 ou mais palavras com estrutura sujeito-verbo-objeto (ex.: 'cachorro come osso') de forma espontânea em 5 ou mais ocasiões?",
    criteria: {
      score_1_0: "Usa sentenças SVO de 3+ palavras espontaneamente em 5 ou mais ocasiões.",
      score_0_5: "Usa sentenças SVO em 2–4 ocasiões.",
      score_0_0: "Usa sentenças SVO em menos de 2 ocasiões."
    },
    reportText: {
      acquired: "A criança usa sentenças de 3+ palavras (SVO) espontaneamente em 5+ ocasiões.",
      emerging: "A criança usa sentenças SVO em 2–4 ocasiões.",
      unacquired: "A criança não usa sentenças SVO de forma espontânea neste nível."
    }
  },
  {
    id: "estrutling_8m", level: 2, domain: "estrutling", number: 8,
    title: "Usa plurais, possessivos e tempos verbais simples",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança usa formas morfológicas simples: plurais (carros), possessivos (meu, da mamãe) e verbos em pelo menos 2 tempos (presente e passado) espontaneamente?",
    criteria: {
      score_1_0: "Usa plurais, possessivos e 2 tempos verbais de forma espontânea e consistente.",
      score_0_5: "Usa 1–2 dessas formas morfológicas de forma consistente.",
      score_0_0: "Não usa formas morfológicas de forma consistente."
    },
    reportText: {
      acquired: "A criança usa plurais, possessivos e tempos verbais de forma espontânea.",
      emerging: "A criança usa 1–2 formas morfológicas de forma emergente.",
      unacquired: "A criança não usa formas morfológicas de forma consistente neste nível."
    }
  },
  {
    id: "estrutling_9m", level: 2, domain: "estrutling", number: 9,
    title: "Usa conjunções e conectivos simples (e, mas, porque)",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança usa conjunções e conectivos simples (ex.: 'e', 'mas', 'porque', 'então') para conectar sentenças de forma espontânea?",
    criteria: {
      score_1_0: "Usa 3 ou mais conjunções/conectivos de forma espontânea e consistente.",
      score_0_5: "Usa 1–2 conjunções de forma consistente.",
      score_0_0: "Não usa conjunções de forma consistente."
    },
    reportText: {
      acquired: "A criança usa 3+ conjunções/conectivos de forma espontânea.",
      emerging: "A criança usa 1–2 conjunções de forma consistente.",
      unacquired: "A criança não usa conjunções de forma consistente neste nível."
    }
  },
  {
    id: "estrutling_10m", level: 2, domain: "estrutling", number: 10,
    title: "Usa sentenças complexas com cláusulas dependentes",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança usa sentenças complexas com cláusulas dependentes (ex.: 'Eu quero ir porque estou com saudade') de forma espontânea em 3 ou mais ocasiões?",
    criteria: {
      score_1_0: "Usa sentenças com cláusulas dependentes de forma espontânea em 3 ou mais ocasiões.",
      score_0_5: "Usa sentenças com cláusulas dependentes em 1–2 ocasiões.",
      score_0_0: "Não usa sentenças com cláusulas dependentes."
    },
    reportText: {
      acquired: "A criança usa sentenças com cláusulas dependentes em 3+ ocasiões.",
      emerging: "A criança usa sentenças com cláusulas dependentes em 1–2 ocasiões.",
      unacquired: "A criança não usa sentenças com cláusulas dependentes neste nível."
    }
  },

  // ═══════════════════ ROFCC — Nível 2 ═══════════════════
  {
    id: "rofcc_6m", level: 2, domain: "rofcc", number: 6,
    title: "Seleciona item em campo de 6 por função (10 itens)",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona corretamente itens em campo de 6 quando descrita sua função, sua característica ou sua classe (FCC) para 10 exemplos?",
    criteria: {
      score_1_0: "Seleciona por FCC em campo de 6 para 10 ou mais itens.",
      score_0_5: "Seleciona por FCC em campo de 6 para 5–9 itens.",
      score_0_0: "Seleciona por FCC em campo de 6 para menos de 5 itens."
    },
    reportText: {
      acquired: "A criança seleciona 10+ itens por FCC em campo de 6.",
      emerging: "A criança seleciona 5–9 itens por FCC em campo de 6.",
      unacquired: "A criança seleciona menos de 5 itens por FCC neste nível."
    }
  },
  {
    id: "rofcc_7m", level: 2, domain: "rofcc", number: 7,
    title: "Seleciona itens por classe (categoria) em campo de 6 (10 categorias)",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona itens pertencentes a categorias verbalmente descritas em campo de 6 para 10 ou mais categorias diferentes?",
    criteria: {
      score_1_0: "Seleciona por categoria em campo de 6 para 10 ou mais categorias.",
      score_0_5: "Seleciona por categoria em campo de 6 para 5–9 categorias.",
      score_0_0: "Seleciona por categoria para menos de 5 categorias."
    },
    reportText: {
      acquired: "A criança seleciona itens por 10+ categorias em campo de 6.",
      emerging: "A criança seleciona itens por 5–9 categorias em campo de 6.",
      unacquired: "A criança seleciona itens por menos de 5 categorias neste nível."
    }
  },
  {
    id: "rofcc_8m", level: 2, domain: "rofcc", number: 8,
    title: "Seleciona por função, característica e classe juntos (FCC) — 25 itens",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona em campo de 6 quando questionada por função, característica OU classe do item para 25 ou mais itens variados?",
    criteria: {
      score_1_0: "Seleciona por qualquer combinação de FCC para 25 ou mais itens.",
      score_0_5: "Seleciona por FCC para 15–24 itens.",
      score_0_0: "Seleciona por FCC para menos de 15 itens."
    },
    reportText: {
      acquired: "A criança seleciona por FCC (função, característica, classe) para 25+ itens.",
      emerging: "A criança seleciona por FCC para 15–24 itens.",
      unacquired: "A criança seleciona por FCC para menos de 15 itens neste nível."
    }
  },
  {
    id: "rofcc_9m", level: 2, domain: "rofcc", number: 9,
    title: "Generaliza FCC para itens novos não treinados",
    testType: "T", toTime: null,
    fullQuestion: "A criança generaliza a resposta por FCC para itens novos não previamente treinados em campo de 6 para 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Generaliza FCC para 5 ou mais itens novos não treinados.",
      score_0_5: "Generaliza FCC para 2–4 itens novos.",
      score_0_0: "Não generaliza FCC para itens novos."
    },
    reportText: {
      acquired: "A criança generaliza FCC para 5+ itens novos não treinados.",
      emerging: "A criança generaliza FCC para 2–4 itens novos.",
      unacquired: "A criança não generaliza FCC para itens novos neste nível."
    }
  },
  {
    id: "rofcc_10m", level: 2, domain: "rofcc", number: 10,
    title: "Responde a descrições verbais complexas de FCC em campo de 6",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona itens em campo de 6 a partir de descrições verbais complexas combinando múltiplos aspectos FCC (ex.: 'me dá o animal que vive na água e é grande') para 10 exemplos?",
    criteria: {
      score_1_0: "Seleciona por descrição FCC complexa em 10 ou mais exemplos.",
      score_0_5: "Seleciona por descrição FCC complexa em 5–9 exemplos.",
      score_0_0: "Seleciona por descrição FCC complexa em menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança seleciona por descrição FCC complexa em 10+ exemplos.",
      emerging: "A criança seleciona por descrição FCC complexa em 5–9 exemplos.",
      unacquired: "A criança seleciona por FCC complexo em menos de 5 exemplos neste nível."
    }
  }

]; // VB_MAPP_LEVEL2

// ──────────────────────────────────────────────────────────
//  NÍVEL 3 — 30 a 48 meses (Marcos 11M a 15M)
//  13 domínios × 5 marcos = 65 marcos
// ──────────────────────────────────────────────────────────
const VB_MAPP_LEVEL3 = [

  // ═══════════════════ MANDO — Nível 3 ═══════════════════
  {
    id: "mando_11m", level: 3, domain: "mando", number: 11,
    title: "Emite mandos espontâneos para 200+ itens/ações/informações",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança possui repertório espontâneo de mandos para 200 ou mais itens, ações ou informações sem dicas verbais?",
    criteria: {
      score_1_0: "Emite mandos espontâneos para 200 ou mais itens, ações ou informações.",
      score_0_5: "Emite mandos espontâneos para 100–199 itens/ações/informações.",
      score_0_0: "Emite mandos espontâneos para menos de 100 itens."
    },
    reportText: {
      acquired: "A criança possui repertório de 200+ mandos espontâneos.",
      emerging: "A criança possui repertório de 100–199 mandos espontâneos.",
      unacquired: "A criança possui menos de 100 mandos espontâneos neste nível."
    }
  },
  {
    id: "mando_12m", level: 3, domain: "mando", number: 12,
    title: "Manda por permissão e informação em contextos sociais",
    testType: "TO", toTime: null,
    fullQuestion: "A criança emite mandos pedindo permissão (ex.: 'posso ir ao banheiro?') e informação em contextos sociais naturais em 5 ou mais ocasiões?",
    criteria: {
      score_1_0: "Emite mandos por permissão e informação em contextos sociais em 5+ ocasiões.",
      score_0_5: "Emite mandos por permissão ou informação em 2–4 ocasiões.",
      score_0_0: "Não emite mandos por permissão ou informação."
    },
    reportText: {
      acquired: "A criança emite mandos por permissão e informação em contextos sociais.",
      emerging: "A criança demonstra mandos por permissão ou informação em algumas ocasiões.",
      unacquired: "A criança não emite mandos por permissão ou informação neste nível."
    }
  },
  {
    id: "mando_13m", level: 3, domain: "mando", number: 13,
    title: "Usa mandos para protestar e recusar de forma adequada",
    testType: "TO", toTime: null,
    fullQuestion: "A criança usa mandos para protestar e recusar de forma socialmente adequada (verbalmente, sem comportamento disruptivo) em 5 ou mais ocasiões?",
    criteria: {
      score_1_0: "Usa mandos de protesto/recusa de forma adequada em 5 ou mais ocasiões.",
      score_0_5: "Usa mandos de protesto/recusa em 2–4 ocasiões.",
      score_0_0: "Não usa mandos de protesto/recusa de forma adequada."
    },
    reportText: {
      acquired: "A criança usa mandos de protesto/recusa de forma socialmente adequada.",
      emerging: "A criança demonstra protesto/recusa verbal em algumas ocasiões.",
      unacquired: "A criança não usa mandos de protesto/recusa adequados neste nível."
    }
  },
  {
    id: "mando_14m", level: 3, domain: "mando", number: 14,
    title: "Emite mandos com condicionais e causais",
    testType: "TO", toTime: null,
    fullQuestion: "A criança emite mandos contendo condicionais (ex.: 'se você me der, eu...') ou causais (ex.: 'porque eu quero...') de forma espontânea?",
    criteria: {
      score_1_0: "Emite mandos com condicionais ou causais em 3 ou mais ocasiões.",
      score_0_5: "Emite mandos com condicionais/causais em 1–2 ocasiões.",
      score_0_0: "Não emite mandos com condicionais ou causais."
    },
    reportText: {
      acquired: "A criança emite mandos com condicionais/causais em 3+ ocasiões.",
      emerging: "A criança demonstra mandos com condicionais/causais em 1–2 ocasiões.",
      unacquired: "A criança não emite mandos com condicionais/causais neste nível."
    }
  },
  {
    id: "mando_15m", level: 3, domain: "mando", number: 15,
    title: "Negocia e persuade outros verbalmente",
    testType: "TO", toTime: null,
    fullQuestion: "A criança usa linguagem para negociar, persuadir ou convencer outros (ex.: 'se você me ajudar, eu também te ajudo') em contextos naturais?",
    criteria: {
      score_1_0: "Usa linguagem para negociar/persuadir em 3 ou mais ocasiões.",
      score_0_5: "Usa linguagem para negociar/persuadir em 1–2 ocasiões.",
      score_0_0: "Não usa linguagem para negociar ou persuadir."
    },
    reportText: {
      acquired: "A criança usa linguagem para negociar e persuadir em contextos naturais.",
      emerging: "A criança demonstra negociação/persuasão verbal em algumas ocasiões.",
      unacquired: "A criança não usa linguagem para negociar ou persuadir neste nível."
    }
  },

  // ═══════════════════ TATO — Nível 3 ═══════════════════
  {
    id: "tato_11m", level: 3, domain: "tato", number: 11,
    title: "Tateia 200+ itens incluindo estímulos privados simples",
    testType: "T", toTime: null,
    fullQuestion: "A criança tateia 200 ou mais itens variados, incluindo estados privados simples (ex.: 'estou com fome', 'estou feliz') quando questionada?",
    criteria: {
      score_1_0: "Tateia 200 ou mais itens incluindo pelo menos 5 estados privados.",
      score_0_5: "Tateia 100–199 itens ou tateia 200 sem estados privados.",
      score_0_0: "Tateia menos de 100 itens neste nível."
    },
    reportText: {
      acquired: "A criança tateia 200+ itens incluindo estados privados.",
      emerging: "A criança tateia 100–199 itens com estados privados emergentes.",
      unacquired: "A criança tateia menos de 100 itens neste nível."
    }
  },
  {
    id: "tato_12m", level: 3, domain: "tato", number: 12,
    title: "Tateia relações espaciais e temporais",
    testType: "T", toTime: null,
    fullQuestion: "A criança tateia relações espaciais (ex.: 'o carro está atrás da casa') e temporais (ex.: 'depois do almoço') em 10 ou mais exemplos?",
    criteria: {
      score_1_0: "Tateia relações espaciais e temporais em 10 ou mais exemplos.",
      score_0_5: "Tateia relações espaciais ou temporais em 5–9 exemplos.",
      score_0_0: "Tateia relações espaciais/temporais em menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança tateia relações espaciais e temporais em 10+ exemplos.",
      emerging: "A criança tateia relações espaciais ou temporais em 5–9 exemplos.",
      unacquired: "A criança tateia relações espaciais/temporais em menos de 5 exemplos neste nível."
    }
  },
  {
    id: "tato_13m", level: 3, domain: "tato", number: 13,
    title: "Tateia com adjetivos comparativos e superlativos",
    testType: "T", toTime: null,
    fullQuestion: "A criança usa comparativos (ex.: 'esse é maior') e superlativos (ex.: 'é o menor de todos') de forma independente em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Usa comparativos e superlativos de forma independente em 5 ou mais exemplos.",
      score_0_5: "Usa comparativos ou superlativos em 2–4 exemplos.",
      score_0_0: "Não usa comparativos ou superlativos de forma independente."
    },
    reportText: {
      acquired: "A criança usa comparativos e superlativos de forma independente.",
      emerging: "A criança usa comparativos/superlativos em 2–4 exemplos.",
      unacquired: "A criança não usa comparativos/superlativos de forma independente neste nível."
    }
  },
  {
    id: "tato_14m", level: 3, domain: "tato", number: 14,
    title: "Tateia eventos passados e futuros",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança tateia eventos passados recentes (ex.: 'ontem eu fui ao parque') e futuros (ex.: 'amanhã vou à escola') de forma independente?",
    criteria: {
      score_1_0: "Tateia eventos passados e futuros de forma independente em 5 ou mais exemplos.",
      score_0_5: "Tateia eventos passados ou futuros em 2–4 exemplos.",
      score_0_0: "Não tateia eventos passados ou futuros de forma independente."
    },
    reportText: {
      acquired: "A criança tateia eventos passados e futuros de forma independente.",
      emerging: "A criança tateia eventos passados ou futuros em algumas ocasiões.",
      unacquired: "A criança não tateia eventos passados/futuros de forma independente neste nível."
    }
  },
  {
    id: "tato_15m", level: 3, domain: "tato", number: 15,
    title: "Tateia emoções e estados mentais de outros",
    testType: "T", toTime: null,
    fullQuestion: "A criança tateia emoções e estados mentais de outras pessoas (ex.: 'ela está triste porque...', 'ele quer...') em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Tateia emoções/estados mentais de outros em 5 ou mais exemplos.",
      score_0_5: "Tateia emoções/estados mentais de outros em 2–4 exemplos.",
      score_0_0: "Não tateia emoções/estados mentais de outros de forma independente."
    },
    reportText: {
      acquired: "A criança tateia emoções e estados mentais de outros em 5+ exemplos.",
      emerging: "A criança tateia emoções/estados mentais de outros em 2–4 exemplos.",
      unacquired: "A criança não tateia emoções/estados mentais de outros neste nível."
    }
  },

  // ═══════════════════ RESPOSTA DE OUVINTE — Nível 3 ═══════════════════
  {
    id: "ouvinte_11m", level: 3, domain: "ouvinte", number: 11,
    title: "Segue instruções complexas de 4 partes",
    testType: "T", toTime: null,
    fullQuestion: "A criança segue instruções com 4 componentes sequenciais de forma independente (ex.: 'pega o caderno, abre na página 3, lê o título e fecha') para 5 exemplos?",
    criteria: {
      score_1_0: "Segue instruções de 4 partes sequenciais em 5 ou mais exemplos.",
      score_0_5: "Segue instruções de 4 partes em 2–4 exemplos.",
      score_0_0: "Não segue instruções de 4 partes de forma independente."
    },
    reportText: {
      acquired: "A criança segue instruções de 4 partes de forma independente.",
      emerging: "A criança segue instruções de 4 partes em 2–4 exemplos.",
      unacquired: "A criança não segue instruções de 4 partes neste nível."
    }
  },
  {
    id: "ouvinte_12m", level: 3, domain: "ouvinte", number: 12,
    title: "Compreende linguagem relacionada ao tempo (ontem, hoje, amanhã)",
    testType: "T", toTime: null,
    fullQuestion: "A criança demonstra compreensão de linguagem temporal (ontem, hoje, amanhã, depois, antes) respondendo corretamente a perguntas ou instruções que usam esses termos?",
    criteria: {
      score_1_0: "Demonstra compreensão de 5 ou mais termos temporais de forma consistente.",
      score_0_5: "Demonstra compreensão de 2–4 termos temporais.",
      score_0_0: "Demonstra compreensão de menos de 2 termos temporais."
    },
    reportText: {
      acquired: "A criança compreende 5+ termos temporais de forma consistente.",
      emerging: "A criança compreende 2–4 termos temporais.",
      unacquired: "A criança compreende menos de 2 termos temporais neste nível."
    }
  },
  {
    id: "ouvinte_13m", level: 3, domain: "ouvinte", number: 13,
    title: "Segue instruções de grupo sem nome próprio (apenas instrução verbal)",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança responde a instruções dirigidas ao grupo (ex.: 'turma, peguem o lápis') sem precisar que seu nome seja chamado individualmente em 5 ou mais ocasiões?",
    criteria: {
      score_1_0: "Responde a instruções de grupo sem nome individual em 5 ou mais ocasiões.",
      score_0_5: "Responde a instruções de grupo em 2–4 ocasiões.",
      score_0_0: "Não responde a instruções de grupo sem nome individual."
    },
    reportText: {
      acquired: "A criança responde a instruções de grupo em 5+ ocasiões.",
      emerging: "A criança responde a instruções de grupo em 2–4 ocasiões.",
      unacquired: "A criança não responde a instruções de grupo sem nome individual neste nível."
    }
  },
  {
    id: "ouvinte_14m", level: 3, domain: "ouvinte", number: 14,
    title: "Compreende narrativas simples e responde a perguntas sobre elas",
    testType: "T", toTime: null,
    fullQuestion: "Após ouvir uma narrativa simples (história curta), a criança responde corretamente a 3 ou mais perguntas sobre o conteúdo ('quem?', 'o quê?', 'onde?')?",
    criteria: {
      score_1_0: "Responde corretamente a 3 ou mais perguntas sobre uma narrativa simples.",
      score_0_5: "Responde corretamente a 1–2 perguntas sobre narrativa simples.",
      score_0_0: "Não responde corretamente a perguntas sobre narrativa simples."
    },
    reportText: {
      acquired: "A criança responde corretamente a 3+ perguntas sobre narrativas simples.",
      emerging: "A criança responde a 1–2 perguntas sobre narrativas simples.",
      unacquired: "A criança não responde a perguntas sobre narrativas simples neste nível."
    }
  },
  {
    id: "ouvinte_15m", level: 3, domain: "ouvinte", number: 15,
    title: "Compreende linguagem abstrata e metafórica simples",
    testType: "T", toTime: null,
    fullQuestion: "A criança compreende expressões de linguagem abstrata ou metafórica simples (ex.: 'de coração partido', 'mão na massa') em 3 ou mais exemplos?",
    criteria: {
      score_1_0: "Compreende 3 ou mais expressões abstratas/metafóricas simples.",
      score_0_5: "Compreende 1–2 expressões abstratas/metafóricas.",
      score_0_0: "Não compreende expressões abstratas/metafóricas simples."
    },
    reportText: {
      acquired: "A criança compreende 3+ expressões abstratas/metafóricas simples.",
      emerging: "A criança compreende 1–2 expressões abstratas/metafóricas.",
      unacquired: "A criança não compreende expressões abstratas/metafóricas neste nível."
    }
  },

  // ═══════════════════ VP / MTS — Nível 3 ═══════════════════
  {
    id: "vpmts_11m", level: 3, domain: "vpmts", number: 11,
    title: "Pareia por semelhança conceitual e relacional",
    testType: "T", toTime: null,
    fullQuestion: "A criança pareia estímulos por relação conceitual (ex.: médico-hospital, peixe-água) em campo de 8 para 10 ou mais exemplos?",
    criteria: {
      score_1_0: "Pareia por relação conceitual em campo de 8 para 10 ou mais exemplos.",
      score_0_5: "Pareia por relação conceitual em campo de 8 para 5–9 exemplos.",
      score_0_0: "Pareia por relação conceitual para menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança pareia 10+ estímulos por relação conceitual em campo de 8.",
      emerging: "A criança pareia 5–9 estímulos por relação conceitual.",
      unacquired: "A criança pareia menos de 5 estímulos por relação conceitual neste nível."
    }
  },
  {
    id: "vpmts_12m", level: 3, domain: "vpmts", number: 12,
    title: "Pareia palavras escritas com figuras correspondentes",
    testType: "T", toTime: null,
    fullQuestion: "A criança pareia palavras escritas com as figuras correspondentes (pré-leitura funcional) em campo de 6 para 10 ou mais palavras?",
    criteria: {
      score_1_0: "Pareia palavras escritas com figuras em campo de 6 para 10 ou mais palavras.",
      score_0_5: "Pareia palavras escritas com figuras para 5–9 palavras.",
      score_0_0: "Pareia palavras escritas com figuras para menos de 5 palavras."
    },
    reportText: {
      acquired: "A criança pareia 10+ palavras escritas com figuras correspondentes.",
      emerging: "A criança pareia 5–9 palavras escritas com figuras.",
      unacquired: "A criança pareia menos de 5 palavras escritas neste nível."
    }
  },
  {
    id: "vpmts_13m", level: 3, domain: "vpmts", number: 13,
    title: "Completa sequências numéricas simples",
    testType: "T", toTime: null,
    fullQuestion: "A criança completa sequências numéricas simples (ex.: 1, 2, __, 4 ou __, 4, 6, 8) em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Completa sequências numéricas simples em 5 ou mais exemplos.",
      score_0_5: "Completa sequências numéricas simples em 2–4 exemplos.",
      score_0_0: "Não completa sequências numéricas simples."
    },
    reportText: {
      acquired: "A criança completa sequências numéricas simples em 5+ exemplos.",
      emerging: "A criança completa sequências numéricas em 2–4 exemplos.",
      unacquired: "A criança não completa sequências numéricas simples neste nível."
    }
  },
  {
    id: "vpmts_14m", level: 3, domain: "vpmts", number: 14,
    title: "Discrimina símbolos, letras e números semelhantes",
    testType: "T", toTime: null,
    fullQuestion: "A criança discrimina corretamente letras e números visualmente semelhantes (ex.: b/d, p/q, 6/9) em campo de 6 para 10 ou mais exemplos?",
    criteria: {
      score_1_0: "Discrimina letras/números similares em campo de 6 para 10 ou mais exemplos.",
      score_0_5: "Discrimina letras/números similares em campo de 6 para 5–9 exemplos.",
      score_0_0: "Discrimina letras/números similares para menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança discrimina 10+ letras/números semelhantes em campo de 6.",
      emerging: "A criança discrimina 5–9 letras/números semelhantes.",
      unacquired: "A criança discrimina menos de 5 letras/números semelhantes neste nível."
    }
  },
  {
    id: "vpmts_15m", level: 3, domain: "vpmts", number: 15,
    title: "Pareia e classifica por múltiplos atributos simultaneamente",
    testType: "T", toTime: null,
    fullQuestion: "A criança pareia e classifica itens considerando 2 atributos simultâneos (ex.: 'vermelho E grande') em campo de 8 para 10 ou mais exemplos?",
    criteria: {
      score_1_0: "Pareia/classifica por 2 atributos simultâneos em 10 ou mais exemplos.",
      score_0_5: "Pareia/classifica por 2 atributos simultâneos em 5–9 exemplos.",
      score_0_0: "Pareia/classifica por 2 atributos simultâneos em menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança pareia/classifica por 2 atributos simultâneos em 10+ exemplos.",
      emerging: "A criança pareia/classifica por 2 atributos em 5–9 exemplos.",
      unacquired: "A criança não pareia por 2 atributos simultâneos neste nível."
    }
  },

  // ═══════════════════ BRINCAR INDEPENDENTE — Nível 3 ═══════════════════
  {
    id: "brincar_11m", level: 3, domain: "brincar", number: 11,
    title: "Completa projetos independentes (20 min) com produto final",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança completa projetos independentes que resultam em produto final (ex.: desenho completo, construção, colagem) por 20 ou mais minutos?",
    criteria: {
      score_1_0: "Completa projetos com produto final de forma independente por 20+ minutos.",
      score_0_5: "Completa projetos por 10–20 minutos.",
      score_0_0: "Não completa projetos com produto final por mais de 10 minutos."
    },
    reportText: {
      acquired: "A criança completa projetos independentes com produto final por 20+ minutos.",
      emerging: "A criança completa projetos por 10–20 minutos.",
      unacquired: "A criança não completa projetos independentes por 10+ minutos neste nível."
    }
  },
  {
    id: "brincar_12m", level: 3, domain: "brincar", number: 12,
    title: "Escolhe, inicia e conclui atividades livre-choice por 20 min",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança escolhe, inicia e conclui atividades em períodos de livre escolha por 20 ou mais minutos sem apoio do adulto?",
    criteria: {
      score_1_0: "Escolhe, inicia e conclui atividades de livre escolha por 20+ minutos.",
      score_0_5: "Realiza livre escolha por 10–20 minutos.",
      score_0_0: "Não sustenta livre escolha por mais de 10 minutos."
    },
    reportText: {
      acquired: "A criança realiza livre escolha de forma independente por 20+ minutos.",
      emerging: "A criança realiza livre escolha por 10–20 minutos.",
      unacquired: "A criança não sustenta livre escolha por 10+ minutos neste nível."
    }
  },
  {
    id: "brincar_13m", level: 3, domain: "brincar", number: 13,
    title: "Participa de jogos com regras simples (boliche, tabuleiro básico)",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança participa de jogos com regras simples, segue as regras e aguarda sua vez de forma independente durante a partida completa?",
    criteria: {
      score_1_0: "Participa de jogos com regras simples de forma independente até o final.",
      score_0_5: "Participa de jogos com regras simples com suporte ocasional.",
      score_0_0: "Não participa de jogos com regras simples de forma independente."
    },
    reportText: {
      acquired: "A criança participa de jogos com regras simples de forma independente.",
      emerging: "A criança participa de jogos com regras com suporte ocasional.",
      unacquired: "A criança não participa de jogos com regras de forma independente neste nível."
    }
  },
  {
    id: "brincar_14m", level: 3, domain: "brincar", number: 14,
    title: "Brincadeira de faz-de-conta elaborada com personagens e enredos",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança engaja em brincadeira de faz-de-conta elaborada com personagens definidos e enredo narrativo por 20 ou mais minutos?",
    criteria: {
      score_1_0: "Engaja em faz-de-conta elaborado com personagens e enredo por 20+ minutos.",
      score_0_5: "Engaja em faz-de-conta com personagens/enredo por 10–20 minutos.",
      score_0_0: "Não engaja em faz-de-conta elaborado por mais de 10 minutos."
    },
    reportText: {
      acquired: "A criança engaja em faz-de-conta elaborado com personagens e enredo por 20+ minutos.",
      emerging: "A criança engaja em faz-de-conta por 10–20 minutos.",
      unacquired: "A criança não engaja em faz-de-conta elaborado por 10+ minutos neste nível."
    }
  },
  {
    id: "brincar_15m", level: 3, domain: "brincar", number: 15,
    title: "Brinca de forma independente sem monitoramento adulto por 30 min",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança brinca de forma completamente independente por 30 ou mais minutos sem precisar de monitoramento ou redirecionamento do adulto?",
    criteria: {
      score_1_0: "Brinca de forma independente por 30 ou mais minutos.",
      score_0_5: "Brinca de forma independente por 15–30 minutos.",
      score_0_0: "Não brinca de forma independente por mais de 15 minutos."
    },
    reportText: {
      acquired: "A criança brinca de forma completamente independente por 30+ minutos.",
      emerging: "A criança brinca de forma independente por 15–30 minutos.",
      unacquired: "A criança não brinca de forma independente por 15+ minutos neste nível."
    }
  },

  // ═══════════════════ SOCIAL — Nível 3 ═══════════════════
  {
    id: "social_11m", level: 3, domain: "social", number: 11,
    title: "Mantém amizades com 2+ pares preferidos",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança demonstra preferências sociais consistentes por 2 ou mais pares, buscando-os ativamente para interação em 5 ou mais ocasiões?",
    criteria: {
      score_1_0: "Demonstra amizade com 2+ pares, buscando-os ativamente em 5+ ocasiões.",
      score_0_5: "Demonstra preferência por 1 par ou busca pares em 2–4 ocasiões.",
      score_0_0: "Não demonstra preferências sociais por pares específicos."
    },
    reportText: {
      acquired: "A criança demonstra amizade com 2+ pares preferidos.",
      emerging: "A criança demonstra preferência social por 1 par.",
      unacquired: "A criança não demonstra preferências sociais por pares específicos neste nível."
    }
  },
  {
    id: "social_12m", level: 3, domain: "social", number: 12,
    title: "Resolve conflitos com pares verbalmente",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança resolve conflitos com pares de forma verbal e adequada (sem agressão ou choro) em 3 ou mais ocasiões?",
    criteria: {
      score_1_0: "Resolve conflitos verbalmente de forma adequada em 3 ou mais ocasiões.",
      score_0_5: "Resolve conflitos verbalmente em 1–2 ocasiões.",
      score_0_0: "Não resolve conflitos verbalmente de forma adequada."
    },
    reportText: {
      acquired: "A criança resolve conflitos com pares de forma verbal e adequada.",
      emerging: "A criança demonstra resolução verbal de conflitos em 1–2 ocasiões.",
      unacquired: "A criança não resolve conflitos verbalmente de forma adequada neste nível."
    }
  },
  {
    id: "social_13m", level: 3, domain: "social", number: 13,
    title: "Demonstra empatia e comportamentos de ajuda espontâneos",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança demonstra empatia (ex.: conforta alguém triste) e comportamentos de ajuda espontâneos (ex.: ajuda colega com dificuldade) em 3 ou mais ocasiões?",
    criteria: {
      score_1_0: "Demonstra empatia e ajuda espontânea em 3 ou mais ocasiões.",
      score_0_5: "Demonstra empatia ou ajuda espontânea em 1–2 ocasiões.",
      score_0_0: "Não demonstra empatia ou ajuda espontânea de forma independente."
    },
    reportText: {
      acquired: "A criança demonstra empatia e ajuda espontânea em 3+ ocasiões.",
      emerging: "A criança demonstra empatia/ajuda espontânea em 1–2 ocasiões.",
      unacquired: "A criança não demonstra empatia/ajuda espontânea neste nível."
    }
  },
  {
    id: "social_14m", level: 3, domain: "social", number: 14,
    title: "Participa de atividades em grupo grande (5+ pares) por 20 min",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança participa de atividades em grupo grande com 5 ou mais pares por 20 ou mais minutos sem comportamento disruptivo?",
    criteria: {
      score_1_0: "Participa de grupo com 5+ pares por 20 ou mais minutos.",
      score_0_5: "Participa de grupo com 5+ pares por 10–20 minutos.",
      score_0_0: "Não participa de grupo com 5+ pares por mais de 10 minutos."
    },
    reportText: {
      acquired: "A criança participa de grupo com 5+ pares por 20+ minutos.",
      emerging: "A criança participa de grupo com 5+ pares por 10–20 minutos.",
      unacquired: "A criança não participa de grupo com 5+ pares por 10+ minutos neste nível."
    }
  },
  {
    id: "social_15m", level: 3, domain: "social", number: 15,
    title: "Compreende e usa regras sociais contextuais (ex.: biblioteca vs. pátio)",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança ajusta seu comportamento social às regras contextuais (ex.: silêncio na biblioteca, pode correr no pátio) em 5 ou mais transições de contexto?",
    criteria: {
      score_1_0: "Ajusta comportamento social ao contexto em 5 ou mais transições.",
      score_0_5: "Ajusta comportamento social ao contexto em 2–4 transições.",
      score_0_0: "Não ajusta comportamento social ao contexto de forma independente."
    },
    reportText: {
      acquired: "A criança ajusta comportamento social ao contexto em 5+ transições.",
      emerging: "A criança ajusta comportamento social ao contexto em 2–4 transições.",
      unacquired: "A criança não ajusta comportamento social ao contexto neste nível."
    }
  },

  // ═══════════════════ INTRAVERBAL — Nível 3 ═══════════════════
  {
    id: "intraverbal_11m", level: 3, domain: "intraverbal", number: 11,
    title: "Responde a perguntas abertas sobre tópicos variados (20+)",
    testType: "T", toTime: null,
    fullQuestion: "A criança responde a perguntas abertas sobre 20 ou mais tópicos variados (família, animais, alimentos, escola, atividades) de forma independente?",
    criteria: {
      score_1_0: "Responde a perguntas abertas sobre 20 ou mais tópicos variados.",
      score_0_5: "Responde a perguntas abertas sobre 10–19 tópicos.",
      score_0_0: "Responde a perguntas abertas sobre menos de 10 tópicos."
    },
    reportText: {
      acquired: "A criança responde a perguntas abertas sobre 20+ tópicos variados.",
      emerging: "A criança responde a perguntas abertas sobre 10–19 tópicos.",
      unacquired: "A criança responde a perguntas abertas sobre menos de 10 tópicos neste nível."
    }
  },
  {
    id: "intraverbal_12m", level: 3, domain: "intraverbal", number: 12,
    title: "Narra eventos passados com sequência lógica",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança narra eventos passados com pelo menos 3 componentes em sequência lógica (ex.: primeiro... depois... por último...) em 3 ou mais ocasiões?",
    criteria: {
      score_1_0: "Narra eventos passados com 3+ componentes em sequência em 3 ou mais ocasiões.",
      score_0_5: "Narra eventos passados com 3 componentes em 1–2 ocasiões.",
      score_0_0: "Não narra eventos passados com sequência lógica."
    },
    reportText: {
      acquired: "A criança narra eventos passados com sequência lógica em 3+ ocasiões.",
      emerging: "A criança narra eventos passados com sequência em 1–2 ocasiões.",
      unacquired: "A criança não narra eventos passados com sequência lógica neste nível."
    }
  },
  {
    id: "intraverbal_13m", level: 3, domain: "intraverbal", number: 13,
    title: "Mantém conversação de 10+ turnos sobre tópicos variados",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança mantém conversação de 10 ou mais turnos sobre tópicos variados (não apenas preferidos) em 3 ou mais ocasiões?",
    criteria: {
      score_1_0: "Mantém conversação de 10+ turnos sobre tópicos variados em 3 ou mais ocasiões.",
      score_0_5: "Mantém conversação de 10 turnos em 1–2 ocasiões ou de 6–9 turnos em 3+ ocasiões.",
      score_0_0: "Não mantém conversação de mais de 6 turnos sobre tópicos variados."
    },
    reportText: {
      acquired: "A criança mantém conversação de 10+ turnos sobre tópicos variados.",
      emerging: "A criança mantém conversação de 6–9 turnos ou 10 turnos ocasionalmente.",
      unacquired: "A criança não mantém conversação de 6+ turnos sobre tópicos variados neste nível."
    }
  },
  {
    id: "intraverbal_14m", level: 3, domain: "intraverbal", number: 14,
    title: "Responde a perguntas de raciocínio (por que, como) com justificativa",
    testType: "T", toTime: null,
    fullQuestion: "A criança responde a perguntas que exigem raciocínio (ex.: 'por que usamos guarda-chuva?', 'como você faz um sanduíche?') com justificativa adequada em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Responde com justificativa adequada a 5 ou mais perguntas de raciocínio.",
      score_0_5: "Responde com justificativa a 2–4 perguntas de raciocínio.",
      score_0_0: "Não responde com justificativa a perguntas de raciocínio."
    },
    reportText: {
      acquired: "A criança responde com justificativa a 5+ perguntas de raciocínio.",
      emerging: "A criança responde com justificativa a 2–4 perguntas de raciocínio.",
      unacquired: "A criança não responde com justificativa a perguntas de raciocínio neste nível."
    }
  },
  {
    id: "intraverbal_15m", level: 3, domain: "intraverbal", number: 15,
    title: "Demonstra compreensão de perspectiva de outros (teoria da mente básica)",
    testType: "T", toTime: null,
    fullQuestion: "A criança demonstra compreensão de que outros podem ter perspectivas, conhecimentos e crenças diferentes (teoria da mente básica) em tarefas de falsa crença ou perspectiva simples?",
    criteria: {
      score_1_0: "Demonstra compreensão de perspectiva de outros em 3 ou mais tarefas.",
      score_0_5: "Demonstra compreensão emergente de perspectiva em 1–2 tarefas.",
      score_0_0: "Não demonstra compreensão de perspectiva de outros."
    },
    reportText: {
      acquired: "A criança demonstra compreensão de perspectiva de outros em 3+ tarefas.",
      emerging: "A criança demonstra compreensão emergente de perspectiva em 1–2 tarefas.",
      unacquired: "A criança não demonstra compreensão de perspectiva de outros neste nível."
    }
  },

  // ═══════════════════ ROTINAS DE SALA E GRUPO — Nível 3 ═══════════════════
  {
    id: "rotinas_11m", level: 3, domain: "rotinas", number: 11,
    title: "Completa tarefas independentes por 30 min sem suporte",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança completa tarefas independentes por 30 ou mais minutos sem qualquer suporte do adulto?",
    criteria: {
      score_1_0: "Completa tarefas independentes por 30 ou mais minutos.",
      score_0_5: "Completa tarefas independentes por 15–30 minutos.",
      score_0_0: "Não completa tarefas independentes por mais de 15 minutos."
    },
    reportText: {
      acquired: "A criança completa tarefas independentes por 30+ minutos sem suporte.",
      emerging: "A criança completa tarefas independentes por 15–30 minutos.",
      unacquired: "A criança não completa tarefas independentes por 15+ minutos neste nível."
    }
  },
  {
    id: "rotinas_12m", level: 3, domain: "rotinas", number: 12,
    title: "Segue instruções de grupo (5+ alunos) em atividades estruturadas",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança segue e responde a instruções dirigidas ao grupo com 5 ou mais alunos em atividades acadêmicas estruturadas em 5 ou mais ocasiões?",
    criteria: {
      score_1_0: "Segue instruções de grupo em atividades acadêmicas em 5 ou mais ocasiões.",
      score_0_5: "Segue instruções de grupo em 2–4 ocasiões.",
      score_0_0: "Não segue instruções de grupo em atividades acadêmicas."
    },
    reportText: {
      acquired: "A criança segue instruções de grupo em atividades acadêmicas em 5+ ocasiões.",
      emerging: "A criança segue instruções de grupo em atividades acadêmicas em 2–4 ocasiões.",
      unacquired: "A criança não segue instruções de grupo em atividades acadêmicas neste nível."
    }
  },
  {
    id: "rotinas_13m", level: 3, domain: "rotinas", number: 13,
    title: "Participa de apresentações e atividades coletivas (canto, teatro)",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança participa de apresentações e atividades coletivas (canto em grupo, peça de teatro, rodas de conversa) de forma adequada em 3 ou mais ocasiões?",
    criteria: {
      score_1_0: "Participa de atividades coletivas de forma adequada em 3 ou mais ocasiões.",
      score_0_5: "Participa de atividades coletivas em 1–2 ocasiões.",
      score_0_0: "Não participa de atividades coletivas de forma adequada."
    },
    reportText: {
      acquired: "A criança participa de atividades coletivas de forma adequada em 3+ ocasiões.",
      emerging: "A criança participa de atividades coletivas em 1–2 ocasiões.",
      unacquired: "A criança não participa de atividades coletivas de forma adequada neste nível."
    }
  },
  {
    id: "rotinas_14m", level: 3, domain: "rotinas", number: 14,
    title: "Responsabilidades de sala (distribuir materiais, ajudar colega)",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança realiza responsabilidades de sala de forma independente (ex.: distribuir materiais, ajudar colega, organizar o espaço) em 5 ou mais ocasiões?",
    criteria: {
      score_1_0: "Realiza responsabilidades de sala de forma independente em 5 ou mais ocasiões.",
      score_0_5: "Realiza responsabilidades de sala em 2–4 ocasiões.",
      score_0_0: "Não realiza responsabilidades de sala de forma independente."
    },
    reportText: {
      acquired: "A criança realiza responsabilidades de sala de forma independente em 5+ ocasiões.",
      emerging: "A criança realiza responsabilidades de sala em 2–4 ocasiões.",
      unacquired: "A criança não realiza responsabilidades de sala de forma independente neste nível."
    }
  },
  {
    id: "rotinas_15m", level: 3, domain: "rotinas", number: 15,
    title: "Adapta-se a mudanças de rotina com flexibilidade",
    testType: "TO", toTime: "60 min",
    fullQuestion: "A criança adapta-se a mudanças não previstas na rotina escolar (substituição de professor, atividade diferente) sem comportamento disruptivo em 3 ou mais ocasiões?",
    criteria: {
      score_1_0: "Adapta-se a mudanças de rotina sem comportamento disruptivo em 3 ou mais ocasiões.",
      score_0_5: "Adapta-se a mudanças de rotina em 1–2 ocasiões.",
      score_0_0: "Não se adapta a mudanças de rotina sem comportamento disruptivo."
    },
    reportText: {
      acquired: "A criança adapta-se a mudanças de rotina com flexibilidade em 3+ ocasiões.",
      emerging: "A criança adapta-se a mudanças de rotina em 1–2 ocasiões.",
      unacquired: "A criança não se adapta a mudanças de rotina de forma independente neste nível."
    }
  },

  // ═══════════════════ ESTRUTURA LINGUÍSTICA — Nível 3 ═══════════════════
  {
    id: "estrutling_11m", level: 3, domain: "estrutling", number: 11,
    title: "Usa sentenças de 5+ palavras com morfologia correta",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança usa sentenças de 5 ou mais palavras com morfologia gramaticalmente correta (concordância, tempos verbais) de forma espontânea em 10 ou mais ocasiões?",
    criteria: {
      score_1_0: "Usa sentenças de 5+ palavras com morfologia correta em 10 ou mais ocasiões.",
      score_0_5: "Usa sentenças de 5+ palavras com morfologia correta em 5–9 ocasiões.",
      score_0_0: "Usa sentenças de 5+ palavras com morfologia correta em menos de 5 ocasiões."
    },
    reportText: {
      acquired: "A criança usa sentenças de 5+ palavras com morfologia correta em 10+ ocasiões.",
      emerging: "A criança usa sentenças de 5+ palavras com morfologia correta em 5–9 ocasiões.",
      unacquired: "A criança usa sentenças de 5+ palavras com morfologia em menos de 5 ocasiões neste nível."
    }
  },
  {
    id: "estrutling_12m", level: 3, domain: "estrutling", number: 12,
    title: "Usa pronomes e artigos corretamente em contexto",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança usa pronomes (eu, ele, ela, nós) e artigos (o, a, um, uma) corretamente de forma consistente em sentenças espontâneas?",
    criteria: {
      score_1_0: "Usa pronomes e artigos corretamente de forma consistente (≥ 90% de acertos).",
      score_0_5: "Usa pronomes e artigos corretamente em 60–89% das ocorrências.",
      score_0_0: "Usa pronomes e artigos corretamente em menos de 60% das ocorrências."
    },
    reportText: {
      acquired: "A criança usa pronomes e artigos corretamente de forma consistente (≥ 90%).",
      emerging: "A criança usa pronomes e artigos corretamente em 60–89% das ocorrências.",
      unacquired: "A criança usa pronomes e artigos corretamente em menos de 60% das ocorrências neste nível."
    }
  },
  {
    id: "estrutling_13m", level: 3, domain: "estrutling", number: 13,
    title: "Usa perguntas com inversão sujeito-verbo",
    testType: "TO", toTime: "30 min",
    fullQuestion: "A criança formula perguntas com inversão sujeito-verbo de forma correta (ex.: 'Você vai?', 'Pode entrar?') em 5 ou mais exemplos espontâneos?",
    criteria: {
      score_1_0: "Formula perguntas com inversão S-V em 5 ou mais exemplos espontâneos.",
      score_0_5: "Formula perguntas com inversão S-V em 2–4 exemplos.",
      score_0_0: "Não formula perguntas com inversão S-V de forma espontânea."
    },
    reportText: {
      acquired: "A criança formula perguntas com inversão sujeito-verbo em 5+ exemplos.",
      emerging: "A criança formula perguntas com inversão S-V em 2–4 exemplos.",
      unacquired: "A criança não formula perguntas com inversão S-V de forma espontânea neste nível."
    }
  },
  {
    id: "estrutling_14m", level: 3, domain: "estrutling", number: 14,
    title: "Usa voz passiva e construções invertidas",
    testType: "T", toTime: null,
    fullQuestion: "A criança compreende e usa construções em voz passiva (ex.: 'o gato foi perseguido pelo cachorro') em 3 ou mais exemplos?",
    criteria: {
      score_1_0: "Compreende e usa voz passiva em 3 ou mais exemplos.",
      score_0_5: "Compreende voz passiva em 3+ exemplos mas não usa espontaneamente.",
      score_0_0: "Não demonstra compreensão de voz passiva."
    },
    reportText: {
      acquired: "A criança compreende e usa voz passiva em 3+ exemplos.",
      emerging: "A criança compreende voz passiva mas não usa espontaneamente.",
      unacquired: "A criança não demonstra compreensão de voz passiva neste nível."
    }
  },
  {
    id: "estrutling_15m", level: 3, domain: "estrutling", number: 15,
    title: "Narrativas estruturadas com início, meio e fim",
    testType: "T/O", toTime: null,
    fullQuestion: "A criança produz narrativas estruturadas com início (apresentação do contexto), meio (desenvolvimento) e fim (desfecho) em 3 ou mais ocasiões espontâneas?",
    criteria: {
      score_1_0: "Produz narrativas com início, meio e fim em 3 ou mais ocasiões.",
      score_0_5: "Produz narrativas com 2 dos 3 componentes em 3 ou mais ocasiões.",
      score_0_0: "Não produz narrativas com estrutura completa."
    },
    reportText: {
      acquired: "A criança produz narrativas com início, meio e fim em 3+ ocasiões.",
      emerging: "A criança produz narrativas com 2 dos 3 componentes estruturais.",
      unacquired: "A criança não produz narrativas com estrutura completa neste nível."
    }
  },

  // ═══════════════════ ROFCC — Nível 3 ═══════════════════
  {
    id: "rofcc_11m", level: 3, domain: "rofcc", number: 11,
    title: "Seleciona por FCC em campo de 10 (50 itens variados)",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona itens em campo de 10 por função, característica ou classe para 50 ou mais itens variados de forma independente?",
    criteria: {
      score_1_0: "Seleciona por FCC em campo de 10 para 50 ou mais itens.",
      score_0_5: "Seleciona por FCC em campo de 10 para 25–49 itens.",
      score_0_0: "Seleciona por FCC em campo de 10 para menos de 25 itens."
    },
    reportText: {
      acquired: "A criança seleciona 50+ itens por FCC em campo de 10.",
      emerging: "A criança seleciona 25–49 itens por FCC em campo de 10.",
      unacquired: "A criança seleciona menos de 25 itens por FCC em campo de 10 neste nível."
    }
  },
  {
    id: "rofcc_12m", level: 3, domain: "rofcc", number: 12,
    title: "Generaliza FCC para estímulos abstratos e relacionais",
    testType: "T", toTime: null,
    fullQuestion: "A criança generaliza FCC para estímulos abstratos (emoções, conceitos) e relacionais (situações) em 10 ou mais exemplos?",
    criteria: {
      score_1_0: "Generaliza FCC para estímulos abstratos/relacionais em 10 ou mais exemplos.",
      score_0_5: "Generaliza FCC para estímulos abstratos em 5–9 exemplos.",
      score_0_0: "Não generaliza FCC para estímulos abstratos ou relacionais."
    },
    reportText: {
      acquired: "A criança generaliza FCC para estímulos abstratos/relacionais em 10+ exemplos.",
      emerging: "A criança generaliza FCC para estímulos abstratos em 5–9 exemplos.",
      unacquired: "A criança não generaliza FCC para estímulos abstratos neste nível."
    }
  },
  {
    id: "rofcc_13m", level: 3, domain: "rofcc", number: 13,
    title: "Usa FCC para raciocínio verbal (explica por que itens pertencem a categorias)",
    testType: "T", toTime: null,
    fullQuestion: "A criança explica verbalmente por que um item pertence a uma categoria (ex.: 'é um animal porque respira e tem coração') em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Explica pertencimento a categorias em 5 ou mais exemplos.",
      score_0_5: "Explica pertencimento a categorias em 2–4 exemplos.",
      score_0_0: "Não explica pertencimento a categorias verbalmente."
    },
    reportText: {
      acquired: "A criança explica pertencimento de itens a categorias em 5+ exemplos.",
      emerging: "A criança explica pertencimento a categorias em 2–4 exemplos.",
      unacquired: "A criança não explica pertencimento a categorias verbalmente neste nível."
    }
  },
  {
    id: "rofcc_14m", level: 3, domain: "rofcc", number: 14,
    title: "Seleciona e classifica por hierarquias de categorias",
    testType: "T", toTime: null,
    fullQuestion: "A criança seleciona e classifica por hierarquias (ex.: poodle é um cachorro que é um mamífero que é um animal) em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Classifica por hierarquias de 3 níveis em 5 ou mais exemplos.",
      score_0_5: "Classifica por hierarquias de 2 níveis em 5 ou mais exemplos.",
      score_0_0: "Não demonstra classificação hierárquica."
    },
    reportText: {
      acquired: "A criança classifica por hierarquias de 3 níveis em 5+ exemplos.",
      emerging: "A criança classifica por hierarquias de 2 níveis.",
      unacquired: "A criança não demonstra classificação hierárquica neste nível."
    }
  },
  {
    id: "rofcc_15m", level: 3, domain: "rofcc", number: 15,
    title: "Demonstra fluência em FCC para novos itens sem treino prévio",
    testType: "T", toTime: null,
    fullQuestion: "A criança demonstra fluência total em FCC, respondendo corretamente a perguntas por função, característica e classe para itens completamente novos sem treino?",
    criteria: {
      score_1_0: "Demonstra fluência em FCC para 10 ou mais itens novos não treinados.",
      score_0_5: "Demonstra fluência em FCC para 5–9 itens novos.",
      score_0_0: "Não demonstra fluência em FCC para itens novos."
    },
    reportText: {
      acquired: "A criança demonstra fluência em FCC para 10+ itens novos não treinados.",
      emerging: "A criança demonstra fluência em FCC para 5–9 itens novos.",
      unacquired: "A criança não demonstra fluência em FCC para itens novos neste nível."
    }
  },

  // ═══════════════════ LEITURA — Nível 3 ═══════════════════
  {
    id: "leitura_11m", level: 3, domain: "leitura", number: 11,
    title: "Discrimina 10 letras do alfabeto (maiúsculas)",
    testType: "T", toTime: null,
    fullQuestion: "A criança discrimina (identifica e nomeia) 10 ou mais letras maiúsculas do alfabeto de forma independente?",
    criteria: {
      score_1_0: "Discrimina 10 ou mais letras maiúsculas de forma independente.",
      score_0_5: "Discrimina 5–9 letras maiúsculas.",
      score_0_0: "Discrimina menos de 5 letras maiúsculas."
    },
    reportText: {
      acquired: "A criança discrimina 10+ letras maiúsculas de forma independente.",
      emerging: "A criança discrimina 5–9 letras maiúsculas.",
      unacquired: "A criança discrimina menos de 5 letras maiúsculas neste nível."
    }
  },
  {
    id: "leitura_12m", level: 3, domain: "leitura", number: 12,
    title: "Lê 10 palavras de visão (sight words)",
    testType: "T", toTime: null,
    fullQuestion: "A criança reconhece e lê 10 ou mais palavras de visão (palavras de alta frequência) de forma independente?",
    criteria: {
      score_1_0: "Reconhece e lê 10 ou mais sight words de forma independente.",
      score_0_5: "Reconhece e lê 5–9 sight words.",
      score_0_0: "Reconhece e lê menos de 5 sight words."
    },
    reportText: {
      acquired: "A criança reconhece e lê 10+ sight words de forma independente.",
      emerging: "A criança reconhece e lê 5–9 sight words.",
      unacquired: "A criança reconhece e lê menos de 5 sight words neste nível."
    }
  },
  {
    id: "leitura_13m", level: 3, domain: "leitura", number: 13,
    title: "Lê palavras simples com decodificação fonética (CVC)",
    testType: "T", toTime: null,
    fullQuestion: "A criança decodifica e lê palavras simples do tipo CVC (consoante-vogal-consoante) que nunca viu antes, usando correspondência grafema-fonema?",
    criteria: {
      score_1_0: "Decodifica e lê 5 ou mais palavras CVC novas de forma independente.",
      score_0_5: "Decodifica 2–4 palavras CVC novas de forma independente.",
      score_0_0: "Não decodifica palavras CVC novas de forma independente."
    },
    reportText: {
      acquired: "A criança decodifica 5+ palavras CVC novas de forma independente.",
      emerging: "A criança decodifica 2–4 palavras CVC novas.",
      unacquired: "A criança não decodifica palavras CVC novas neste nível."
    }
  },
  {
    id: "leitura_14m", level: 3, domain: "leitura", number: 14,
    title: "Lê sentenças simples e compreende o conteúdo",
    testType: "T", toTime: null,
    fullQuestion: "A criança lê sentenças simples (3–5 palavras) e demonstra compreensão ao responder perguntas sobre o conteúdo lido em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Lê e compreende 5 ou mais sentenças simples.",
      score_0_5: "Lê e compreende 2–4 sentenças simples.",
      score_0_0: "Não demonstra leitura com compreensão de sentenças simples."
    },
    reportText: {
      acquired: "A criança lê e compreende 5+ sentenças simples.",
      emerging: "A criança lê e compreende 2–4 sentenças simples.",
      unacquired: "A criança não lê com compreensão de sentenças simples neste nível."
    }
  },
  {
    id: "leitura_15m", level: 3, domain: "leitura", number: 15,
    title: "Lê histórias curtas e responde a perguntas de compreensão",
    testType: "T", toTime: null,
    fullQuestion: "A criança lê histórias curtas (5–10 sentenças) e responde corretamente a 3 ou mais perguntas de compreensão (quem, o quê, onde, quando, por quê)?",
    criteria: {
      score_1_0: "Lê histórias curtas e responde a 3 ou mais perguntas de compreensão.",
      score_0_5: "Lê histórias curtas e responde a 1–2 perguntas de compreensão.",
      score_0_0: "Não lê histórias curtas com compreensão."
    },
    reportText: {
      acquired: "A criança lê histórias curtas e responde a 3+ perguntas de compreensão.",
      emerging: "A criança lê histórias curtas e responde a 1–2 perguntas.",
      unacquired: "A criança não lê histórias curtas com compreensão neste nível."
    }
  },

  // ═══════════════════ ESCRITA — Nível 3 ═══════════════════
  {
    id: "escrita_11m", level: 3, domain: "escrita", number: 11,
    title: "Copia letras maiúsculas e minúsculas (10 letras)",
    testType: "T", toTime: null,
    fullQuestion: "A criança copia 10 ou mais letras (maiúsculas e minúsculas) de forma legível quando apresentado o modelo?",
    criteria: {
      score_1_0: "Copia 10 ou mais letras de forma legível.",
      score_0_5: "Copia 5–9 letras de forma legível.",
      score_0_0: "Copia menos de 5 letras de forma legível."
    },
    reportText: {
      acquired: "A criança copia 10+ letras de forma legível.",
      emerging: "A criança copia 5–9 letras de forma legível.",
      unacquired: "A criança copia menos de 5 letras de forma legível neste nível."
    }
  },
  {
    id: "escrita_12m", level: 3, domain: "escrita", number: 12,
    title: "Escreve o próprio nome de forma independente",
    testType: "T", toTime: null,
    fullQuestion: "A criança escreve o próprio nome completo (ou nome e sobrenome) de forma legível e independente sem modelo?",
    criteria: {
      score_1_0: "Escreve o próprio nome de forma legível e independente.",
      score_0_5: "Escreve o próprio nome com erros menores ou requer modelo.",
      score_0_0: "Não escreve o próprio nome de forma independente."
    },
    reportText: {
      acquired: "A criança escreve o próprio nome de forma legível e independente.",
      emerging: "A criança escreve o nome com erros menores ou com suporte.",
      unacquired: "A criança não escreve o próprio nome de forma independente neste nível."
    }
  },
  {
    id: "escrita_13m", level: 3, domain: "escrita", number: 13,
    title: "Copia palavras e sentenças simples de forma legível",
    testType: "T", toTime: null,
    fullQuestion: "A criança copia palavras e sentenças simples do quadro ou de um modelo de forma legível em 10 ou mais exemplos?",
    criteria: {
      score_1_0: "Copia palavras e sentenças simples de forma legível em 10 ou mais exemplos.",
      score_0_5: "Copia palavras e sentenças em 5–9 exemplos.",
      score_0_0: "Copia palavras e sentenças em menos de 5 exemplos de forma legível."
    },
    reportText: {
      acquired: "A criança copia palavras e sentenças simples de forma legível em 10+ exemplos.",
      emerging: "A criança copia palavras e sentenças em 5–9 exemplos.",
      unacquired: "A criança copia palavras/sentenças em menos de 5 exemplos legíveis neste nível."
    }
  },
  {
    id: "escrita_14m", level: 3, domain: "escrita", number: 14,
    title: "Escreve palavras sob ditado (10 palavras simples)",
    testType: "T", toTime: null,
    fullQuestion: "A criança escreve 10 ou mais palavras simples corretamente quando ditadas oralmente pelo avaliador?",
    criteria: {
      score_1_0: "Escreve 10 ou mais palavras ditadas corretamente.",
      score_0_5: "Escreve 5–9 palavras ditadas corretamente.",
      score_0_0: "Escreve menos de 5 palavras ditadas corretamente."
    },
    reportText: {
      acquired: "A criança escreve 10+ palavras ditadas corretamente.",
      emerging: "A criança escreve 5–9 palavras ditadas corretamente.",
      unacquired: "A criança escreve menos de 5 palavras ditadas corretamente neste nível."
    }
  },
  {
    id: "escrita_15m", level: 3, domain: "escrita", number: 15,
    title: "Escreve sentenças simples de forma independente (composição)",
    testType: "T", toTime: null,
    fullQuestion: "A criança escreve sentenças simples (3–5 palavras) de forma independente (composição espontânea, não cópia) em 3 ou mais exemplos?",
    criteria: {
      score_1_0: "Escreve sentenças simples de forma independente em 3 ou mais exemplos.",
      score_0_5: "Escreve sentenças simples de forma independente em 1–2 exemplos.",
      score_0_0: "Não escreve sentenças simples de forma independente."
    },
    reportText: {
      acquired: "A criança escreve sentenças simples de forma independente em 3+ exemplos.",
      emerging: "A criança escreve sentenças simples de forma independente em 1–2 exemplos.",
      unacquired: "A criança não escreve sentenças simples de forma independente neste nível."
    }
  },

  // ═══════════════════ MATEMÁTICA — Nível 3 ═══════════════════
  {
    id: "matematica_11m", level: 3, domain: "matematica", number: 11,
    title: "Conta de 1 a 10 e corresponde número a quantidade",
    testType: "T", toTime: null,
    fullQuestion: "A criança conta de 1 a 10 com correspondência um a um (toca cada objeto ao contar) e indica corretamente quantidades de 1 a 10?",
    criteria: {
      score_1_0: "Conta de 1 a 10 com correspondência um a um para 5 ou mais conjuntos.",
      score_0_5: "Conta de 1 a 10 verbalmente mas sem correspondência ou com correspondência para 1–5 conjuntos.",
      score_0_0: "Não conta de 1 a 10 com correspondência um a um."
    },
    reportText: {
      acquired: "A criança conta de 1 a 10 com correspondência um a um para 5+ conjuntos.",
      emerging: "A criança conta de 1 a 10 verbalmente ou com correspondência parcial.",
      unacquired: "A criança não conta de 1 a 10 com correspondência um a um neste nível."
    }
  },
  {
    id: "matematica_12m", level: 3, domain: "matematica", number: 12,
    title: "Identifica numerais de 1 a 10 escritos",
    testType: "T", toTime: null,
    fullQuestion: "A criança identifica (nomeia ou seleciona) os numerais de 1 a 10 escritos de forma independente?",
    criteria: {
      score_1_0: "Identifica todos os numerais de 1 a 10 de forma independente.",
      score_0_5: "Identifica 5–9 numerais de 1 a 10.",
      score_0_0: "Identifica menos de 5 numerais de 1 a 10."
    },
    reportText: {
      acquired: "A criança identifica todos os numerais de 1 a 10 de forma independente.",
      emerging: "A criança identifica 5–9 numerais de 1 a 10.",
      unacquired: "A criança identifica menos de 5 numerais de 1 a 10 neste nível."
    }
  },
  {
    id: "matematica_13m", level: 3, domain: "matematica", number: 13,
    title: "Realiza somas simples até 5 com objetos concretos",
    testType: "T", toTime: null,
    fullQuestion: "A criança realiza somas simples com resultado até 5 usando objetos concretos (ex.: 2 blocos + 3 blocos = ?) de forma independente em 5 ou mais exemplos?",
    criteria: {
      score_1_0: "Realiza somas com resultado até 5 usando objetos em 5 ou mais exemplos.",
      score_0_5: "Realiza somas com resultado até 5 em 2–4 exemplos.",
      score_0_0: "Não realiza somas simples de forma independente."
    },
    reportText: {
      acquired: "A criança realiza somas simples até 5 com objetos em 5+ exemplos.",
      emerging: "A criança realiza somas simples até 5 em 2–4 exemplos.",
      unacquired: "A criança não realiza somas simples de forma independente neste nível."
    }
  },
  {
    id: "matematica_14m", level: 3, domain: "matematica", number: 14,
    title: "Compara quantidades (mais, menos, igual) para conjuntos até 10",
    testType: "T", toTime: null,
    fullQuestion: "A criança compara conjuntos de até 10 elementos indicando corretamente qual tem mais, menos ou se são iguais em 10 ou mais exemplos?",
    criteria: {
      score_1_0: "Compara quantidades corretamente em 10 ou mais exemplos.",
      score_0_5: "Compara quantidades corretamente em 5–9 exemplos.",
      score_0_0: "Compara quantidades corretamente em menos de 5 exemplos."
    },
    reportText: {
      acquired: "A criança compara quantidades corretamente em 10+ exemplos.",
      emerging: "A criança compara quantidades corretamente em 5–9 exemplos.",
      unacquired: "A criança compara quantidades em menos de 5 exemplos neste nível."
    }
  },
  {
    id: "matematica_15m", level: 3, domain: "matematica", number: 15,
    title: "Ordena conjuntos e sequências numéricas de 1 a 10",
    testType: "T", toTime: null,
    fullQuestion: "A criança ordena conjuntos de objetos em sequência crescente e decrescente e ordena os numerais de 1 a 10 em ordem correta de forma independente?",
    criteria: {
      score_1_0: "Ordena conjuntos e numerais 1–10 em sequência crescente e decrescente.",
      score_0_5: "Ordena em sequência crescente mas não decrescente, ou ordena parcialmente.",
      score_0_0: "Não ordena conjuntos ou numerais de forma independente."
    },
    reportText: {
      acquired: "A criança ordena conjuntos e numerais 1–10 em ordem crescente e decrescente.",
      emerging: "A criança ordena em sequência crescente ou parcialmente.",
      unacquired: "A criança não ordena conjuntos ou numerais de forma independente neste nível."
    }
  }

]; // VB_MAPP_LEVEL3

// ──────────────────────────────────────────────────────────
//  COLEÇÃO COMPLETA — Todos os 170 marcos
// ──────────────────────────────────────────────────────────
const VBMAPP_ALL_MILESTONES = [
  ...VB_MAPP_LEVEL1.map(m => ({ ...m, level: 1 })),
  ...VB_MAPP_LEVEL2.map(m => ({ ...m, level: 2 })),
  ...VB_MAPP_LEVEL3.map(m => ({ ...m, level: 3 }))
];

// ──────────────────────────────────────────────────────────
//  Utilitários de acesso
// ──────────────────────────────────────────────────────────

/** Retorna marcos de um domínio específico, ordenados por number */
function getMilestonesByDomain(domainKey) {
  return VBMAPP_ALL_MILESTONES.filter(m => m.domain === domainKey)
    .sort((a, b) => a.number - b.number);
}

/** Retorna um marco específico pelo ID */
function getMilestoneById(id) {
  return VBMAPP_ALL_MILESTONES.find(m => m.id === id) || null;
}

/** Retorna os metadados de um domínio pelo key */
function getDomainMeta(domainKey) {
  return VB_MAPP_DOMAINS.find(d => d.key === domainKey) || null;
}

/** Retorna todos os marcos de um nível específico (1, 2 ou 3) */
function getMilestonesByLevel(level) {
  return VBMAPP_ALL_MILESTONES.filter(m => m.level === level)
    .sort((a, b) => a.number - b.number);
}

/** Retorna apenas os domínios presentes em um nível (ou todos se level=0) */
function getDomainsForLevel(level) {
  if (!level || level === 0) return VB_MAPP_DOMAINS;
  return VB_MAPP_DOMAINS.filter(d => d.levels && d.levels.includes(level));
}

/** Retorna escore máximo possível por nível */
function getLevelMaxScore(level) {
  const counts = { 1: 45, 2: 60, 3: 65, 0: 170 };
  return counts[level] ?? 0;
}

const ADMIN_EMAIL = "admin@studiius.com";
const ADMIN_PASS = "StudiiusAdm@2026";

const COURSES_CATALOG = [
  {
    id: "mat",
    title: "Matemática",
    hours: 15,
    isNew: true,
    area: "Exatas",
    longSummary: {
      overview:
        "Matemática não é decorar fórmulas difíceis, e sim entender como grandezas mudam juntas. Nesta trilha, você vai dominar funções do 2º grau (que formam curvas chamadas parábolas), porcentagens do dia a dia (aumentos, descontos e proporções) e cálculo de área e perímetro nas figuras geométricas básicas.",
      stepByStep:
        "1º Passo: Identifique o que o problema pede (um valor em reais, um ponto no gráfico ou uma área). 2º Passo: Escolha a relação correta (ex.: porcentagem em cima do valor total, ou área da figura). 3º Passo: Faça a conta com calma e confira se o resultado faz sentido na situação real.",
      examples: [
        "Porcentagem: se um tênis custa R$ 200 e tem 15% de aumento, 10% é R$ 20 e 5% é R$ 10 — total de R$ 30 de aumento, indo para R$ 230.",
        "Função do 2º grau: em f(x) = x² - 4x + 3, os valores de x que zeram a função são 1 e 3 (pois 1 + 3 = 4 e 1 · 3 = 3).",
        "Geometria plana: um triângulo de base 10 cm e altura 6 cm tem área igual a (10 · 6) / 2 = 30 cm².",
      ],
    },
    activities: [
      { id: "mat-1", title: "Aula 1: Funções de 1º e 2º grau", duration: "45 min • Teoria + Exemplos" },
      { id: "mat-2", title: "Lista 1: Equações e problemas contextualizados", duration: "1h • 10 exercícios" },
      { id: "mat-3", title: "Aula 2: Porcentagem, regra de três e juros", duration: "50 min • Revisão" },
      { id: "mat-4", title: "Simulado rápido: Geometria plana e áreas", duration: "1h 15min • Avaliação" },
    ],
  },
  {
    id: "qui",
    title: "Química",
    hours: 6,
    isNew: false,
    area: "Ciências da Natureza",
    longSummary: {
      overview:
        "Química explica como os átomos se ligam para formar substâncias e como reações químicas podem gerar corrente elétrica. Aqui você vê a diferença entre ligação iônica (troca de elétrons) e covalente (compartilhamento de elétrons) e entende o funcionamento das pilhas.",
      stepByStep:
        "1º Passo: Veja se os elementos são metais ou ametais para identificar o tipo de ligação. 2º Passo: Em pilhas, lembre que no ÂNODO ocorre a OXIDAÇÃO (perda de elétrons) e no CÁTODO ocorre a REDUÇÃO (ganho de elétrons). 3º Passo: Os elétrons sempre saem do ânodo para o cátodo pelo fio externo.",
      examples: [
        "Ligação iônica: envolve transferência de elétrons entre íons de cargas opostas.",
        "Ligação covalente: átomos compartilham pares de elétrons, como na molécula de água (H₂O).",
        "Pilha espontânea: o eletrodo que sofre oxidação perde massa e envia elétrons pelo circuito externo.",
      ],
    },
    activities: [
      { id: "qui-1", title: "Aula 1: Ligações químicas e polaridade", duration: "45 min • Conceitos" },
      { id: "qui-2", title: "Atividade: Estequiometria passo a passo", duration: "1h • Resolução guiada" },
      { id: "qui-3", title: "Aula 2: Eletroquímica, pilhas e potencial padrão", duration: "55 min • Laboratório" },
    ],
  },
  {
    id: "fis",
    title: "Física",
    hours: 7,
    isNew: false,
    area: "Ciências da Natureza",
    longSummary: {
      overview:
        "Física ajuda a prever movimentos e entender a eletricidade das casas e aparelhos. Nesta etapa, você revisa velocidade média e movimento uniforme (quando a velocidade não muda) e aplica a 1ª Lei de Ohm (U = R · i) em circuitos com resistores.",
      stepByStep:
        "1º Passo: Anote os dados da questão com suas unidades (km, h, V, Ω, A). 2º Passo: Escolha a fórmula certa (Vm = ΔS / Δt para velocidade média ou U = R · i para tensão elétrica). 3º Passo: Substitua os valores e confira a unidade final.",
      examples: [
        "Velocidade média: percorrer 180 km em 2 h equivale a 180 / 2 = 90 km/h.",
        "1ª Lei de Ohm: com R = 12 Ω e i = 2 A, a tensão é U = 12 · 2 = 24 V.",
        "Resistores iguais em paralelo: dois resistores de 10 Ω em paralelo equivalem a 10 / 2 = 5 Ω.",
      ],
    },
    activities: [
      { id: "fis-1", title: "Aula 1: Cinemática e gráficos do movimento", duration: "45 min • Teoria" },
      { id: "fis-2", title: "Atividade: Leis de Newton e aplicações", duration: "50 min • 8 problemas" },
      { id: "fis-3", title: "Aula 2: Eletrodinâmica, corrente e resistores", duration: "1h • Circuitos" },
    ],
  },
  {
    id: "ing",
    title: "Inglês",
    hours: 10,
    isNew: false,
    area: "Linguagens",
    longSummary: {
      overview:
        "Para ler bem em inglês sem traduzir palavra por palavra, você usa leitura estratégica (entender a ideia geral e buscar palavras-chave), reconhece cognatos e toma cuidado com falsos cognatos, além de observar o tempo verbal da frase.",
      stepByStep:
        "1º Passo: Leia o texto buscando palavras conhecidas e o contexto da frase. 2º Passo: Desconfie de palavras parecidas com o português que podem ter outro significado. 3º Passo: Observe verbos auxiliares (como have/has) para identificar o tempo verbal.",
      examples: [
        "Falso cognato: 'library' significa biblioteca, e não livraria.",
        "Present Perfect Continuous: 'They have been studying' indica uma ação iniciada no passado que continua.",
      ],
    },
    activities: [
      { id: "ing-1", title: "Aula 1: Interpretação de textos e cognatos", duration: "40 min • Leitura" },
      { id: "ing-2", title: "Atividade: Tempos verbais no cotidiano", duration: "45 min • Prática" },
      { id: "ing-3", title: "Quiz: Vocabulário e expressões frequentes", duration: "35 min • 12 questões" },
    ],
  },
  {
    id: "his",
    title: "História",
    hours: 8,
    isNew: false,
    area: "Humanas",
    longSummary: {
      overview:
        "Estudar História é compreender por que as sociedades mudaram ao longo do tempo. Aqui conectamos a organização econômica do Brasil Colônia com as transformações políticas, urbanas e trabalhistas da Era Vargas.",
      stepByStep:
        "1º Passo: Localize o período histórico e o contexto da época. 2º Passo: Identifique quem eram os grupos sociais envolvidos e qual era a atividade econômica principal. 3º Passo: Relacione a medida histórica com seus efeitos na sociedade.",
      examples: [
        "Brasil Colônia: o ciclo do açúcar nos séculos XVI e XVII estruturou a produção voltada à exportação.",
        "Era Vargas: em 1943, a criação da CLT reuniu e formalizou direitos trabalhistas no país.",
      ],
    },
    activities: [
      { id: "his-1", title: "Aula 1: Brasil Colônia e economia", duration: "50 min • Resumo guiado" },
      { id: "his-2", title: "Atividade: Períodos históricos e transformações", duration: "45 min • Questões" },
      { id: "his-3", title: "Linha do tempo: República e cidadania", duration: "40 min • Fixação" },
    ],
  },
  {
    id: "geo",
    title: "Geografia",
    hours: 8,
    isNew: false,
    area: "Humanas",
    longSummary: {
      overview:
        "Geografia relaciona natureza e espaço urbano. Você vai reconhecer características dos biomas brasileiros (como clima e vegetação) e entender como o crescimento das cidades gera processos como a conurbação.",
      stepByStep:
        "1º Passo: Observe o clima, o relevo e a vegetação descritos no enunciado. 2º Passo: Em temas urbanos, identifique o movimento populacional ou a relação entre cidades vizinhas. 3º Passo: Conecte o processo espacial às suas consequências.",
      examples: [
        "Biomas: o Cerrado destaca-se no Brasil Central com árvores de troncos retorcidos e estação seca marcada.",
        "Urbanização: a conurbação ocorre quando áreas urbanas de municípios vizinhos se unem fisicamente.",
      ],
    },
    activities: [
      { id: "geo-1", title: "Aula 1: Climatologia e biomas", duration: "45 min • Mapas" },
      { id: "geo-2", title: "Atividade: Urbanização e dinâmica populacional", duration: "50 min • Estudo de caso" },
      { id: "geo-3", title: "Quiz: Geopolítica e blocos econômicos", duration: "35 min • 10 questões" },
    ],
  },
];

const EXERCISE_BANK = {
  mat: [
    {
      id: "mat-q1",
      topic: "Função do 2º grau",
      difficulty: "basico",
      question: "Na função f(x) = x² - 4x + 3, quais são as raízes da função?",
      options: ["1 e 3", "-1 e -3", "2 e 3", "0 e 4"],
      correctIndex: 0,
      explanation: "A soma das raízes é 4 e o produto é 3, portanto as raízes são 1 e 3.",
    },
    {
      id: "mat-q2",
      topic: "Função do 2º grau",
      difficulty: "intermediario",
      question: "O gráfico de f(x) = ax² + bx + c tem concavidade voltada para cima quando:",
      options: ["a < 0", "a > 0", "b = 0", "c < 0"],
      correctIndex: 1,
      explanation: "Quando o coeficiente 'a' é maior que zero (a > 0), a parábola tem concavidade para cima.",
    },
    {
      id: "mat-q3",
      topic: "Função do 2º grau",
      difficulty: "avancado",
      question: "Se uma função quadrática tem raízes x₁ = 2 e x₂ = 5 e coeficiente a = 1, qual é o termo independente c?",
      options: ["7", "10", "-10", "-7"],
      correctIndex: 1,
      explanation: "Na forma fatorada f(x) = 1 · (x - 2)(x - 5) = x² - 7x + 10, logo c = 10.",
    },
    {
      id: "mat-q4",
      topic: "Porcentagem",
      difficulty: "basico",
      question: "Um produto de R$ 200,00 teve aumento de 15%. Qual é o novo valor?",
      options: ["R$ 215,00", "R$ 230,00", "R$ 245,00", "R$ 250,00"],
      correctIndex: 1,
      explanation: "15% de 200 é 30. Somando ao valor original: 200 + 30 = R$ 230,00.",
    },
    {
      id: "mat-q5",
      topic: "Porcentagem",
      difficulty: "intermediario",
      question: "Em uma turma de 40 alunos, 30% faltaram. Quantos alunos compareceram?",
      options: ["12 alunos", "28 alunos", "30 alunos", "34 alunos"],
      correctIndex: 1,
      explanation: "30% de 40 = 12 faltaram; portanto 40 - 12 = 28 alunos compareceram.",
    },
    {
      id: "mat-q6",
      topic: "Geometria Plana",
      difficulty: "basico",
      question: "Qual é a área de um triângulo de base 10 cm e altura 6 cm?",
      options: ["60 cm²", "30 cm²", "16 cm²", "20 cm²"],
      correctIndex: 1,
      explanation: "Área do triângulo = (base × altura) / 2 = (10 × 6) / 2 = 30 cm².",
    },
  ],
  qui: [
    {
      id: "qui-q1",
      topic: "Eletroquímica / Pilhas",
      difficulty: "basico",
      question: "Em uma pilha eletroquímica espontânea, onde ocorre a oxidação (perda de elétrons)?",
      options: ["No cátodo", "No ânodo", "Na ponte salina", "No voltímetro"],
      correctIndex: 1,
      explanation: "Em células eletroquímicas, o ânodo é o eletrodo onde ocorre a oxidação.",
    },
    {
      id: "qui-q2",
      topic: "Eletroquímica / Pilhas",
      difficulty: "intermediario",
      question: "Qual é o sentido do fluxo de elétrons no circuito externo de uma pilha?",
      options: ["Do cátodo para o ânodo", "Do ânodo para o cátodo", "Apenas na solução", "Do polo + para o - interno"],
      correctIndex: 1,
      explanation: "Os elétrons saem do ânodo (oxidação) e migram pelo fio externo até o cátodo.",
    },
    {
      id: "qui-q3",
      topic: "Ligações Químicas",
      difficulty: "basico",
      question: "A ligação formada pela transferência de elétrons entre metal e ametal é a:",
      options: ["Ligação covalente", "Ligação iônica", "Ligação metálica", "Ligação de hidrogênio"],
      correctIndex: 1,
      explanation: "Na ligação iônica ocorre transferência de elétrons formando cátions e ânions.",
    },
    {
      id: "qui-q4",
      topic: "Ligações Químicas",
      difficulty: "intermediario",
      question: "Na molécula de água (H₂O), os átomos compartilham pares de elétrons por meio de:",
      options: ["Ligação iônica", "Ligação covalente", "Ligação metálica", "Força iônica"],
      correctIndex: 1,
      explanation: "Hidrogênio e oxigênio compartilham elétrons em ligações covalentes.",
    },
  ],
  fis: [
    {
      id: "fis-q1",
      topic: "Eletrodinâmica / Resistores",
      difficulty: "basico",
      question: "Pela 1ª Lei de Ohm (U = R · i), qual a tensão em um resistor de 12 Ω com 2 A?",
      options: ["6 V", "14 V", "24 V", "0,16 V"],
      correctIndex: 2,
      explanation: "U = R · i = 12 · 2 = 24 V.",
    },
    {
      id: "fis-q2",
      topic: "Eletrodinâmica / Resistores",
      difficulty: "intermediario",
      question: "Dois resistores iguais de 10 Ω ligados em paralelo têm resistência equivalente igual a:",
      options: ["20 Ω", "10 Ω", "5 Ω", "2 Ω"],
      correctIndex: 2,
      explanation: "Em paralelo com resistores iguais, Req = R / n = 10 / 2 = 5 Ω.",
    },
    {
      id: "fis-q3",
      topic: "Cinemática",
      difficulty: "basico",
      question: "Um carro percorre 180 km em 2 horas com velocidade constante. Qual sua velocidade média?",
      options: ["60 km/h", "90 km/h", "120 km/h", "360 km/h"],
      correctIndex: 1,
      explanation: "Vm = ΔS / Δt = 180 / 2 = 90 km/h.",
    },
    {
      id: "fis-q4",
      topic: "Cinemática",
      difficulty: "intermediario",
      question: "No Movimento Retilíneo Uniforme (MRU), a aceleração escalar do corpo é:",
      options: ["Sempre positiva", "Sempre negativa", "Igual a zero", "Variável com o tempo"],
      correctIndex: 2,
      explanation: "No MRU a velocidade é constante, portanto não há variação de velocidade (a = 0).",
    },
  ],
  ing: [
    {
      id: "ing-q1",
      topic: "Interpretação e Cognatos",
      difficulty: "basico",
      question: "Na frase 'She works at a library', o falso cognato 'library' significa:",
      options: ["Livraria", "Biblioteca", "Laboratório", "Liberdade"],
      correctIndex: 1,
      explanation: "'Library' significa biblioteca.",
    },
    {
      id: "ing-q2",
      topic: "Tempos Verbais",
      difficulty: "intermediario",
      question: "Qual alternativa completa corretamente: 'They ___ studying English since 2024'?",
      options: ["has been", "have been", "was", "is"],
      correctIndex: 1,
      explanation: "Para o sujeito plural 'They' usa-se 'have been'.",
    },
  ],
  his: [
    {
      id: "his-q1",
      topic: "Brasil Colônia",
      difficulty: "basico",
      question: "Qual foi a principal atividade econômica do Nordeste brasileiro nos séculos XVI e XVII?",
      options: ["Mineração de ouro", "Produção açucareira", "Cafeicultura", "Extração da borracha"],
      correctIndex: 1,
      explanation: "A lavoura canavieira voltada à exportação foi o eixo econômico inicial.",
    },
    {
      id: "his-q2",
      topic: "Era Vargas",
      difficulty: "intermediario",
      question: "A Consolidação das Leis do Trabalho (CLT) foi criada em 1943 durante o governo de:",
      options: ["Juscelino Kubitschek", "Getúlio Vargas", "Washington Luís", "Eurico Gaspar Dutra"],
      correctIndex: 1,
      explanation: "Getúlio Vargas promulgou a CLT em 1943.",
    },
  ],
  geo: [
    {
      id: "geo-q1",
      topic: "Climatologia e Biomas",
      difficulty: "basico",
      question: "Qual bioma brasileiro tem árvores de troncos retorcidos no Planalto Central?",
      options: ["Caatinga", "Cerrado", "Pampa", "Pantanal"],
      correctIndex: 1,
      explanation: "O Cerrado predomina no Brasil Central com vegetação adaptada à sazonalidade.",
    },
    {
      id: "geo-q2",
      topic: "Urbanização",
      difficulty: "intermediario",
      question: "A união física de manchas urbanas de cidades vizinhas em crescimento chama-se:",
      options: ["Gentrificação", "Conurbação", "Êxodo rural", "Assoreamento"],
      correctIndex: 1,
      explanation: "Conurbação é a integração física entre áreas urbanas de municípios próximos.",
    },
  ],
};

const VIDEOS_BY_TOPIC = {
  "Função do 2º grau": [
    {
      title: "FUNÇÃO DO 2º GRAU | FÁCIL E RÁPIDO",
      channel: "Dicasdemat Sandro Curió",
      url: "https://www.youtube.com/watch?v=ZpW9Xb5iyt4",
    },
    {
      title: "FUNÇÃO DO 2° GRAU | AULA COMPLETA | GRÁFICO, RAÍZES, MÁXIMO, MÍNIMO E QUESTÕES",
      channel: "MARCEMÁTICA",
      url: "https://www.youtube.com/watch?v=LCGj3EojgAg",
    },
  ],
  Porcentagem: [
    {
      title: "PORCENTAGEM | FÁCIL E RÁPIDO",
      channel: "Dicasdemat Sandro Curió",
      url: "https://www.youtube.com/results?search_query=porcentagem+sandro+curio+aula+completa",
    },
  ],
  "Geometria Plana": [
    {
      title: "GEOMETRIA PLANA: ÁREAS DAS PRINCIPAIS FIGURAS",
      channel: "Equaciona Com Paulo Pereira",
      url: "https://www.youtube.com/results?search_query=geometria+plana+areas+paulo+pereira",
    },
  ],
  "Eletroquímica / Pilhas": [
    {
      title: "COMO FUNCIONAM AS PILHAS E AS BATERIAS (ELETROQUÍMICA) | Prof Felipe Sobis",
      channel: "Curso Enem Gratuito",
      url: "https://www.youtube.com/watch?v=Dm03CZ5mpNs",
    },
    {
      title: "ELETROQUÍMICA: PILHAS e BATERIAS | Prof. Paulo Valim",
      channel: "Química com Prof. Paulo Valim",
      url: "https://www.youtube.com/watch?v=z5GziuQoUxk",
    },
  ],
  "Ligações Químicas": [
    {
      title: "LIGAÇÕES QUÍMICAS: IÔNICA, COVALENTE E METÁLICA | Prof. Michel",
      channel: "Café com química - Prof Michel",
      url: "https://www.youtube.com/results?search_query=ligacoes+quimicas+cafe+com+quimica",
    },
  ],
  "Eletrodinâmica / Resistores": [
    {
      title: "CORRENTE ELÉTRICA | ELETRODINÂMICA | AULA 2 - Professor Boaro",
      channel: "Professor Boaro",
      url: "https://www.youtube.com/watch?v=Zd4eECbE3OE",
    },
    {
      title: "ASSOCIAÇÃO DE RESISTORES 3 - Exercícios!",
      channel: "Felipe Sampaio - Física",
      url: "https://www.youtube.com/watch?v=eCIpCH9GOnM",
    },
  ],
  Cinemática: [
    {
      title: "CINEMÁTICA: VELOCIDADE MÉDIA E MRU | Professor Boaro",
      channel: "Professor Boaro",
      url: "https://www.youtube.com/results?search_query=cinematica+velocidade+media+professor+boaro",
    },
  ],
  "Interpretação e Cognatos": [
    {
      title: "COMO INTERPRETAR TEXTOS EM INGLÊS NO ENEM",
      channel: "Curso Enem Gratuito",
      url: "https://www.youtube.com/results?search_query=interpretacao+de+textos+ingles+enem+cognatos",
    },
  ],
  "Tempos Verbais": [
    {
      title: "TEMPOS VERBAIS EM INGLÊS: RESUMO COMPLETO",
      channel: "Teacher Elza",
      url: "https://www.youtube.com/results?search_query=tempos+verbais+ingles+present+perfect+aula",
    },
  ],
  "Brasil Colônia": [
    {
      title: "BRASIL COLÔNIA: ECONOMIA AÇUCAREIRA | Parabólica",
      channel: "Parabólica",
      url: "https://www.youtube.com/results?search_query=brasil+colonia+economia+acucareira+parabolica",
    },
  ],
  "Era Vargas": [
    {
      title: "ERA VARGAS E ESTADO NOVO | Débora Aladim",
      channel: "Débora Aladim",
      url: "https://www.youtube.com/results?search_query=era+vargas+debora+aladim",
    },
  ],
  "Climatologia e Biomas": [
    {
      title: "BIOMAS BRASILEIROS: CERRADO, CAATINGA E AMAZÔNIA",
      channel: "Geografia Irada",
      url: "https://www.youtube.com/results?search_query=biomas+brasileiros+cerrado+geografia",
    },
  ],
  Urbanização: [
    {
      title: "URBANIZAÇÃO BRASILEIRA E CONURBAÇÃO",
      channel: "Ricardo Marcílio",
      url: "https://www.youtube.com/results?search_query=urbanizacao+conurbacao+geografia+enem",
    },
  ],
};

const STORAGE_KEY = "studiius_desktop_state_v6";

const state = {
  user: {
    name: "Estudante",
    email: "",
    handle: "@estudante",
    language: "pt-BR",
    notifications: true,
    isAdmin: false,
  },
  savedIds: [],
  progressIds: [],
  completedActivities: {},
  courseNotes: {},
  activeCourseId: null,
  search: "",
  sort: "default",
  filter: "all",
};

const quizState = {
  courseId: "mat",
  difficulty: "intermediario",
  questions: [],
  currentIndex: 0,
  selectedOptionIndex: null,
  answeredCurrent: false,
  answers: [],
};

function getSupabaseClient() {
  return window.studiiusSupabase || null;
}

function setAuthMessage(msg, isSuccess = false) {
  const el = document.getElementById("authMessage");
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle("success", isSuccess);
}

function showAppView(isAuthenticated) {
  document.getElementById("authView")?.classList.toggle("hidden", isAuthenticated);
  document.getElementById("app")?.classList.toggle("hidden", !isAuthenticated);
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.savedIds)) state.savedIds = parsed.savedIds;
    if (Array.isArray(parsed.progressIds)) state.progressIds = parsed.progressIds;
    if (parsed.completedActivities && typeof parsed.completedActivities === "object") {
      state.completedActivities = parsed.completedActivities;
    }
    if (parsed.courseNotes && typeof parsed.courseNotes === "object") {
      state.courseNotes = parsed.courseNotes;
    }
    if (parsed.customQuestions && typeof parsed.customQuestions === "object") {
      Object.entries(parsed.customQuestions).forEach(([cId, list]) => {
        if (Array.isArray(list) && EXERCISE_BANK[cId]) {
          list.forEach((q) => {
            if (!EXERCISE_BANK[cId].some((item) => item.id === q.id)) {
              EXERCISE_BANK[cId].push(q);
            }
          });
        }
      });
    }
    if (parsed.preferences) {
      if (parsed.preferences.name) state.user.name = parsed.preferences.name;
      if (parsed.preferences.handle) state.user.handle = parsed.preferences.handle;
      if (parsed.preferences.language) state.user.language = parsed.preferences.language;
      if (typeof parsed.preferences.notifications === "boolean") {
        state.user.notifications = parsed.preferences.notifications;
      }
    }
  } catch (err) {
    console.warn("[Studiius] Erro ao ler dados locais:", err);
  }
}

function saveLocalState() {
  try {
    const customQuestions = {};
    Object.keys(EXERCISE_BANK).forEach((cId) => {
      customQuestions[cId] = EXERCISE_BANK[cId].filter((q) => String(q.id).startsWith("adm-"));
    });

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        savedIds: state.savedIds,
        progressIds: state.progressIds,
        completedActivities: state.completedActivities,
        courseNotes: state.courseNotes,
        customQuestions,
        preferences: {
          name: state.user.name,
          handle: state.user.handle,
          language: state.user.language,
          notifications: state.user.notifications,
        },
      })
    );
  } catch (err) {
    console.warn("[Studiius] Erro ao salvar dados locais:", err);
  }
}

function getInitials(name) {
  const parts = String(name || "E")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "E";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function normalizeHandle(raw, fallbackEmail) {
  const clean = String(raw || "").trim().replace(/^@+/, "");
  if (clean) return `@${clean.toLowerCase()}`;
  if (fallbackEmail && fallbackEmail.includes("@")) {
    return `@${fallbackEmail.split("@")[0].toLowerCase()}`;
  }
  return "@estudante";
}

function applyAuthUser(authUser) {
  const email = String(authUser.email || "").toLowerCase();
  const isAdmin = email === ADMIN_EMAIL.toLowerCase();

  state.user.isAdmin = isAdmin;
  state.user.name = isAdmin
    ? "Administrador"
    : authUser.user_metadata?.full_name ||
      authUser.user_metadata?.name ||
      email.split("@")[0] ||
      "Estudante";
  state.user.email = authUser.email || "";
  state.user.handle = isAdmin
    ? "@admin"
    : normalizeHandle(authUser.user_metadata?.username || state.user.handle, authUser.email);

  document.getElementById("adminNavBtn")?.classList.toggle("hidden", !isAdmin);
  const roleBadge = document.getElementById("roleBadge");
  if (roleBadge) {
    roleBadge.textContent = isAdmin ? "Painel ADM" : "Área do Aluno";
  }
}

async function checkInitialSession() {
  const client = getSupabaseClient();
  if (!client) {
    setAuthMessage("Configure as chaves do Supabase em js/config.js antes de usar.");
    showAppView(false);
    return;
  }

  try {
    const { data, error } = await client.auth.getSession();
    if (error) {
      setAuthMessage(error.message);
      showAppView(false);
      return;
    }

    if (data?.session?.user) {
      applyAuthUser(data.session.user);
      showAppView(true);
      renderAll();
    } else {
      showAppView(false);
    }
  } catch (err) {
    setAuthMessage("Erro ao verificar sessão com o Supabase.");
    showAppView(false);
  }
}

function switchTab(tabName) {
  if (tabName === "admin" && !state.user.isAdmin) {
    tabName = "inicio";
  }

  document.querySelectorAll(".nav-item").forEach((btn) => {
    const activeTab =
      tabName === "atividades" || tabName === "pratica-assunto" ? "cursos" : tabName;
    btn.classList.toggle("active", btn.dataset.tab === activeTab);
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
}

function openTopicPracticeScreen(courseId) {
  const course = COURSES_CATALOG.find((c) => c.id === courseId) || COURSES_CATALOG[0];
  if (!course) return;

  state.activeCourseId = course.id;
  quizState.courseId = course.id;

  const badge = document.getElementById("practiceCourseBadge");
  const title = document.getElementById("practiceSummaryTitle");
  const longSummaryEl = document.getElementById("practiceLongSummary");

  if (badge) badge.textContent = `${course.title} • ${course.area}`;
  if (title) title.textContent = `Resumo completo de ${course.title}`;

  if (longSummaryEl && course.longSummary) {
    const examplesHtml = course.longSummary.examples.map((ex) => `<li>${ex}</li>`).join("");
    longSummaryEl.innerHTML = `
      <div class="summary-section-box">
        <h3>O que é e por que importa</h3>
        <p>${course.longSummary.overview}</p>
      </div>
      <div class="summary-section-box">
        <h3>Como resolver passo a passo</h3>
        <p>${course.longSummary.stepByStep}</p>
      </div>
      <div class="summary-section-box">
        <h3>Exemplos simples para fixar</h3>
        <ul>${examplesHtml}</ul>
      </div>
    `;
  }

  document.getElementById("practiceIntroCard")?.classList.remove("hidden");
  document.getElementById("quizActiveArea")?.classList.add("hidden");
  document.getElementById("quizResultArea")?.classList.add("hidden");

  switchTab("pratica-assunto");
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuestionListForQuiz(courseId, difficulty, desiredCount) {
  const allCourseQuestions = EXERCISE_BANK[courseId] || EXERCISE_BANK.mat;
  const matchingDiff = allCourseQuestions.filter((q) => q.difficulty === difficulty);
  const pool = matchingDiff.length > 0 ? matchingDiff : allCourseQuestions;

  const result = [];
  while (result.length < desiredCount) {
    const batch = shuffleArray(pool);
    for (const q of batch) {
      if (result.length < desiredCount) {
        result.push(q);
      }
    }
  }
  return result;
}

function formatDifficultyLabel(diff) {
  if (diff === "basico") return "Básico";
  if (diff === "avancado") return "Avançado";
  return "Intermediário";
}

function startCustomQuiz() {
  const courseId = state.activeCourseId || quizState.courseId || "mat";
  const diffSelect = document.getElementById("quizDifficultySelect");
  const countSelect = document.getElementById("quizCountSelect");

  const difficulty = diffSelect?.value || "intermediario";
  const desiredCount = Math.max(1, Number(countSelect?.value || 3));

  quizState.courseId = courseId;
  quizState.difficulty = difficulty;
  quizState.questions = buildQuestionListForQuiz(courseId, difficulty, desiredCount);
  quizState.currentIndex = 0;
  quizState.selectedOptionIndex = null;
  quizState.answeredCurrent = false;
  quizState.answers = [];

  document.getElementById("practiceIntroCard")?.classList.add("hidden");
  document.getElementById("quizResultArea")?.classList.add("hidden");
  document.getElementById("quizActiveArea")?.classList.remove("hidden");

  renderCurrentQuizQuestion();
}

function renderCurrentQuizQuestion() {
  const q = quizState.questions[quizState.currentIndex];
  if (!q) return;

  quizState.selectedOptionIndex = null;
  quizState.answeredCurrent = false;

  const total = quizState.questions.length;
  const currentNum = quizState.currentIndex + 1;

  document.getElementById("quizStepLabel").textContent = `PERGUNTA ${currentNum} DE ${total}`;
  document.getElementById("quizTopicBadge").textContent =
    `${q.topic} • ${formatDifficultyLabel(quizState.difficulty)}`;
  document.getElementById("quizQuestionText").textContent = q.question;

  const feedbackEl = document.getElementById("quizImmediateFeedback");
  const confirmBtn = document.getElementById("quizConfirmBtn");
  const nextBtn = document.getElementById("quizNextBtn");

  feedbackEl?.classList.add("hidden");
  confirmBtn?.classList.remove("hidden");
  nextBtn?.classList.add("hidden");
  if (nextBtn) {
    nextBtn.textContent =
      currentNum === total ? "Ver resultado e recomendações →" : "Próxima pergunta →";
  }

  const optionsGrid = document.getElementById("quizOptionsGrid");
  if (!optionsGrid) return;
  optionsGrid.innerHTML = "";

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => {
      if (quizState.answeredCurrent) return;
      quizState.selectedOptionIndex = idx;
      optionsGrid.querySelectorAll(".option-btn").forEach((el, i) => {
        el.classList.toggle("selected", i === idx);
      });
    });
    optionsGrid.appendChild(btn);
  });
}

async function saveAttemptToSupabase(courseId, topic, selectedIndex, isCorrect) {
  const client = getSupabaseClient();
  if (!client?.auth || state.user.isAdmin) return;

  try {
    const { data: userData } = await client.auth.getUser();
    const user = userData?.user;
    if (!user) return;

    await client.from("tentativas_alunos").insert({
      user_id: user.id,
      course_id: courseId,
      topic,
      selected_index: selectedIndex,
      acertou: isCorrect,
    });
  } catch (err) {
    console.warn("[Studiius] Não foi possível salvar tentativa no Supabase:", err);
  }
}

async function handleConfirmQuizAnswer() {
  const feedbackEl = document.getElementById("quizImmediateFeedback");
  if (!feedbackEl || quizState.answeredCurrent) return;

  if (quizState.selectedOptionIndex === null) {
    feedbackEl.textContent = "Selecione uma alternativa antes de confirmar.";
    feedbackEl.classList.remove("hidden");
    return;
  }

  const q = quizState.questions[quizState.currentIndex];
  const isCorrect = quizState.selectedOptionIndex === q.correctIndex;
  quizState.answeredCurrent = true;

  quizState.answers.push({
    topic: q.topic,
    isCorrect,
    questionId: q.id,
    selectedIndex: quizState.selectedOptionIndex,
  });

  const optionsGrid = document.getElementById("quizOptionsGrid");
  optionsGrid?.querySelectorAll(".option-btn").forEach((btn, idx) => {
    if (idx === q.correctIndex) btn.classList.add("correct");
    if (idx === quizState.selectedOptionIndex && !isCorrect) btn.classList.add("wrong");
  });

  feedbackEl.textContent = isCorrect
    ? `Correto! ${q.explanation}`
    : `Resposta certa: "${q.options[q.correctIndex]}". ${q.explanation}`;
  feedbackEl.classList.remove("hidden");

  document.getElementById("quizConfirmBtn")?.classList.add("hidden");
  document.getElementById("quizNextBtn")?.classList.remove("hidden");

  await saveAttemptToSupabase(quizState.courseId, q.topic, quizState.selectedOptionIndex, isCorrect);
}

async function handleNextQuizStep() {
  if (quizState.currentIndex + 1 < quizState.questions.length) {
    quizState.currentIndex += 1;
    renderCurrentQuizQuestion();
    return;
  }

  await renderQuizFinalResults();
}

async function fetchVideosForTopic(courseId, topic) {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data } = await client
        .from("videoaulas_recomendadas")
        .select("title, channel, url")
        .eq("course_id", courseId)
        .eq("topic", topic)
        .limit(3);

      if (data?.length) return data;
    } catch (err) {
      console.warn("[Studiius] Erro ao buscar vídeos no Supabase:", err);
    }
  }

  if (VIDEOS_BY_TOPIC[topic]?.length) {
    return VIDEOS_BY_TOPIC[topic];
  }

  return [
    {
      title: `Aula completa: ${topic}`,
      channel: "YouTube Educação",
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${topic} aula completa exercicios`)}`,
    },
  ];
}

async function renderQuizFinalResults() {
  document.getElementById("quizActiveArea")?.classList.add("hidden");
  const resultArea = document.getElementById("quizResultArea");
  resultArea?.classList.remove("hidden");

  const total = quizState.answers.length;
  const correctTotal = quizState.answers.filter((a) => a.isCorrect).length;
  const overallPercent = total > 0 ? Math.round((correctTotal / total) * 100) : 0;

  document.getElementById("resultHeadline").textContent =
    `Você acertou ${correctTotal} de ${total} perguntas (${overallPercent}%) • Nível ${formatDifficultyLabel(quizState.difficulty)}`;

  const subtext = document.getElementById("resultSubtext");
  if (subtext) {
    if (overallPercent < 50) {
      subtext.textContent =
        "Aproveitamento abaixo de 50%. Veja a porcentagem por tema e assista às videoaulas recomendadas para reforçar a base.";
    } else if (overallPercent < 70) {
      subtext.textContent =
        "Bom progresso! Revise os temas que ficaram abaixo de 70% com as videoaulas indicadas.";
    } else {
      subtext.textContent =
        "Ótimo resultado! Veja seu desempenho detalhado por tema abaixo.";
    }
  }

  const topicMap = new Map();
  quizState.answers.forEach((item) => {
    const entry = topicMap.get(item.topic) || { total: 0, correct: 0 };
    entry.total += 1;
    if (item.isCorrect) entry.correct += 1;
    topicMap.set(item.topic, entry);
  });

  const breakdownList = document.getElementById("topicBreakdownList");
  if (breakdownList) breakdownList.innerHTML = "";

  const topicsNeedingVideos = [];

  topicMap.forEach((stats, topic) => {
    const pct = Math.round((stats.correct / stats.total) * 100);
    let badgeClass = "topic-badge-high";
    let statusLabel = "Domínio";

    if (pct < 50) {
      badgeClass = "topic-badge-low";
      statusLabel = "Revisar base";
      topicsNeedingVideos.push({ topic, pct });
    } else if (pct < 70) {
      badgeClass = "topic-badge-mid";
      statusLabel = "Reforço";
      topicsNeedingVideos.push({ topic, pct });
    }

    if (breakdownList) {
      const card = document.createElement("div");
      card.className = "topic-stat-card";
      card.innerHTML = `
        <div class="topic-stat-top">
          <strong>${topic}</strong>
          <span class="${badgeClass}">${pct}% • ${statusLabel}</span>
        </div>
        <span class="muted">${stats.correct} de ${stats.total} acertos neste tema</span>
      `;
      breakdownList.appendChild(card);
    }
  });

  const videosSection = document.getElementById("topicVideosSection");
  const summaryEl = document.getElementById("recommendationSummary");
  const videosListEl = document.getElementById("recommendedVideosList");

  if (!videosSection || !summaryEl || !videosListEl) return;

  if (topicsNeedingVideos.length === 0) {
    videosSection.classList.add("hidden");
    return;
  }

  summaryEl.textContent =
    "Videoaulas selecionadas de acordo com a porcentagem de cada tema:";
  videosListEl.innerHTML = "";

  for (const item of topicsNeedingVideos) {
    const videos = await fetchVideosForTopic(quizState.courseId, item.topic);
    const groupDiv = document.createElement("div");
    groupDiv.className = "topic-video-group";

    const header = document.createElement("div");
    header.className = "topic-video-group-header";
    header.innerHTML = `
      <strong>Tema: ${item.topic}</strong>
      <span class="${item.pct < 50 ? "topic-badge-low" : "topic-badge-mid"}">
        Aproveitamento: ${item.pct}%
      </span>
    `;

    const grid = document.createElement("div");
    grid.className = "video-rec-list";

    videos.forEach((vid) => {
      const vCard = document.createElement("div");
      vCard.className = "video-rec-card";
      vCard.innerHTML = `
        <div>
          <strong>${vid.title}</strong>
          <span>Canal: ${vid.channel}</span>
        </div>
        <a class="video-rec-link" href="${vid.url}" target="_blank" rel="noopener noreferrer">
          Assistir aula no YouTube →
        </a>
      `;
      grid.appendChild(vCard);
    });

    groupDiv.append(header, grid);
    videosListEl.appendChild(groupDiv);
  }

  videosSection.classList.remove("hidden");
}

function getCourseProgressPercent(course) {
  const doneList = state.completedActivities[course.id] || [];
  if (!course.activities.length) return 0;
  return Math.round((doneList.length / course.activities.length) * 100);
}

function openCourseActivities(courseId) {
  const course = COURSES_CATALOG.find((c) => c.id === courseId);
  if (!course) return;

  if (!state.progressIds.includes(courseId)) {
    state.progressIds.push(courseId);
    saveLocalState();
  }

  state.activeCourseId = courseId;
  renderAll();
  renderActivityView();
  switchTab("atividades");
}

function toggleSaved(courseId) {
  if (state.savedIds.includes(courseId)) {
    state.savedIds = state.savedIds.filter((id) => id !== courseId);
  } else {
    state.savedIds.push(courseId);
  }
  saveLocalState();
  renderAll();
  if (state.activeCourseId === courseId) {
    renderActivityView();
  }
}

function removeCourseFromProgress(courseId) {
  state.progressIds = state.progressIds.filter((id) => id !== courseId);
  saveLocalState();
  renderAll();
}

function toggleActivityDone(courseId, activityId) {
  const current = state.completedActivities[courseId] || [];
  if (current.includes(activityId)) {
    state.completedActivities[courseId] = current.filter((id) => id !== activityId);
  } else {
    state.completedActivities[courseId] = [...current, activityId];
  }
  saveLocalState();
  renderAll();
  renderActivityView();
}

function renderActivityView() {
  const course = COURSES_CATALOG.find((c) => c.id === state.activeCourseId);
  if (!course) return;

  const isSaved = state.savedIds.includes(course.id);
  const doneList = state.completedActivities[course.id] || [];
  const percent = getCourseProgressPercent(course);

  const areaEl = document.getElementById("activityCourseArea");
  const titleEl = document.getElementById("activityCourseTitle");
  const metaEl = document.getElementById("activityCourseMeta");
  const progTextEl = document.getElementById("activityProgressText");
  const progFillEl = document.getElementById("activityProgressFill");
  const saveToggleBtn = document.getElementById("activitySaveToggleBtn");
  const listContainer = document.getElementById("activityItemsList");
  const notesInput = document.getElementById("activityNotesInput");

  if (areaEl) areaEl.textContent = `${course.area} • ÁREA DE ATIVIDADES`;
  if (titleEl) titleEl.textContent = course.title;
  if (metaEl) {
    metaEl.textContent = `${course.hours} Horas • ${doneList.length} de ${course.activities.length} atividades concluídas`;
  }
  if (progTextEl) progTextEl.textContent = `${percent}%`;
  if (progFillEl) progFillEl.style.width = `${percent}%`;

  if (saveToggleBtn) {
    saveToggleBtn.textContent = isSaved ? "Remover dos salvos" : "Salvar curso";
    saveToggleBtn.className = `btn ${isSaved ? "btn-danger-outline" : "btn-outline"}`;
  }

  if (listContainer) {
    listContainer.innerHTML = "";
    course.activities.forEach((act) => {
      const isDone = doneList.includes(act.id);

      const label = document.createElement("label");
      label.className = `activity-item ${isDone ? "done" : ""}`;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = isDone;
      checkbox.addEventListener("change", () => toggleActivityDone(course.id, act.id));

      const info = document.createElement("div");
      info.className = "activity-item-info";

      const title = document.createElement("strong");
      title.textContent = act.title;

      const duration = document.createElement("span");
      duration.textContent = act.duration;

      info.append(title, duration);
      label.append(checkbox, info);
      listContainer.appendChild(label);
    });
  }

  if (notesInput) {
    notesInput.value = state.courseNotes[course.id] || "";
  }
}

function getFilteredCourses() {
  const query = state.search.trim().toLowerCase();

  let list = COURSES_CATALOG.filter((course) => {
    const matchesSearch =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.area.toLowerCase().includes(query);
    if (!matchesSearch) return false;

    if (state.filter === "novo") return course.isNew;
    if (state.filter === "saved") return state.savedIds.includes(course.id);
    if (state.filter === "progress") return state.progressIds.includes(course.id);
    return true;
  });

  if (state.sort === "time-asc") {
    list = [...list].sort((a, b) => a.hours - b.hours);
  } else if (state.sort === "time-desc") {
    list = [...list].sort((a, b) => b.hours - a.hours);
  }

  return list;
}

function createCourseCard(course) {
  const isSaved = state.savedIds.includes(course.id);
  const inProgress = state.progressIds.includes(course.id);
  const percent = getCourseProgressPercent(course);

  const card = document.createElement("article");
  card.className = "course-card";

  const banner = document.createElement("div");
  banner.className = "course-banner";

  if (isSaved) {
    const savedBadge = document.createElement("span");
    savedBadge.className = "badge-saved";
    savedBadge.textContent = "SALVO";
    banner.appendChild(savedBadge);
  }

  if (course.isNew) {
    const newBadge = document.createElement("span");
    newBadge.className = "badge-new";
    newBadge.textContent = "NOVO";
    banner.appendChild(newBadge);
  }

  const body = document.createElement("div");
  body.className = "course-body";

  const title = document.createElement("h3");
  title.className = "course-title";
  title.textContent = course.title;

  const meta = document.createElement("p");
  meta.className = "course-meta";
  meta.textContent = `${course.hours} Horas • ${course.area}`;

  const status = document.createElement("div");
  status.className = "course-progress";
  status.textContent = inProgress
    ? `Em andamento (${percent}% concluído)`
    : "Pronto para iniciar";

  body.append(title, meta, status);

  const actions = document.createElement("div");
  actions.className = "course-actions";

  const startBtn = document.createElement("button");
  startBtn.type = "button";
  startBtn.className = "btn btn-sm btn-primary";
  startBtn.textContent = inProgress ? "Continuar" : "Iniciar";
  startBtn.addEventListener("click", () => openCourseActivities(course.id));

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = `btn btn-sm ${isSaved ? "btn-danger-outline" : "btn-outline"}`;
  saveBtn.textContent = isSaved ? "Remover" : "Salvar";
  saveBtn.addEventListener("click", () => toggleSaved(course.id));

  actions.append(startBtn, saveBtn);
  card.append(banner, body, actions);
  return card;
}

function renderCourses() {
  const grid = document.getElementById("coursesGrid");
  if (!grid) return;

  const filtered = getFilteredCourses();
  grid.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Nenhum curso encontrado com esse filtro ou busca.";
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((course) => grid.appendChild(createCourseCard(course)));
}

function renderSavedAndProgress() {
  const grid = document.getElementById("savedCoursesGrid");
  if (!grid) return;

  const relevantIds = new Set([...state.savedIds, ...state.progressIds]);
  const list = COURSES_CATALOG.filter((course) => relevantIds.has(course.id));
  grid.innerHTML = "";

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Você ainda não salvou nem iniciou nenhum curso.";
    grid.appendChild(empty);
    return;
  }

  list.forEach((course) => grid.appendChild(createCourseCard(course)));
}

function renderUserAndStats() {
  const greetingEl = document.getElementById("userGreeting");
  const welcomeEl = document.getElementById("welcomeTitle");
  const totalEl = document.getElementById("statTotalCourses");
  const savedEl = document.getElementById("statSavedCourses");
  const progressEl = document.getElementById("statInProgressCourses");

  const avatarEl = document.getElementById("profileAvatar");
  const nameEl = document.getElementById("profileName");
  const handleEl = document.getElementById("profileHandle");
  const emailEl = document.getElementById("profileEmail");
  const nameInput = document.getElementById("profileNameInput");
  const handleInput = document.getElementById("profileHandleInput");
  const langSelect = document.getElementById("languageSelect");
  const notifCheckbox = document.getElementById("notificationsCheckbox");

  if (greetingEl) greetingEl.textContent = `Olá, ${state.user.name}`;
  if (welcomeEl) welcomeEl.textContent = `Bem-vindo(a), ${state.user.name}!`;
  if (totalEl) totalEl.textContent = String(COURSES_CATALOG.length);
  if (savedEl) savedEl.textContent = String(state.savedIds.length);
  if (progressEl) progressEl.textContent = String(state.progressIds.length);

  if (avatarEl) avatarEl.textContent = getInitials(state.user.name);
  if (nameEl) nameEl.textContent = state.user.name;
  if (handleEl) handleEl.textContent = state.user.handle;
  if (emailEl) emailEl.textContent = state.user.email;

  if (nameInput && document.activeElement !== nameInput) nameInput.value = state.user.name;
  if (handleInput && document.activeElement !== handleInput) {
    handleInput.value = state.user.handle.replace(/^@+/, "");
  }
  if (langSelect && document.activeElement !== langSelect) langSelect.value = state.user.language;
  if (notifCheckbox && document.activeElement !== notifCheckbox) {
    notifCheckbox.checked = state.user.notifications;
  }
}

function renderAll() {
  renderUserAndStats();
  renderCourses();
  renderSavedAndProgress();
}

async function handleLogin() {
  const client = getSupabaseClient();
  if (!client) {
    setAuthMessage("Configure as chaves do Supabase em js/config.js antes de usar.");
    return;
  }

  const email = document.getElementById("loginEmail")?.value.trim() || "";
  const password = document.getElementById("loginPassword")?.value || "";
  if (!email || !password) {
    setAuthMessage("Preencha seu e-mail e sua senha.");
    return;
  }

  setAuthMessage("Entrando...", true);

  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (!error && data?.user) {
    setAuthMessage("");
    applyAuthUser(data.user);
    showAppView(true);
    renderAll();
    return;
  }

  // Fallback local caso a conta ADM ainda não tenha sido criada no Supabase Auth
  if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASS) {
    setAuthMessage("");
    applyAuthUser({ email: ADMIN_EMAIL, user_metadata: { full_name: "Administrador" } });
    showAppView(true);
    renderAll();
    return;
  }

  setAuthMessage(error?.message || "E-mail ou senha inválidos.");
}

async function handleSignup() {
  const client = getSupabaseClient();
  if (!client) {
    setAuthMessage("Configure as chaves do Supabase em js/config.js antes de usar.");
    return;
  }

  const fullName = document.getElementById("signupName")?.value.trim() || "";
  const email = document.getElementById("signupEmail")?.value.trim() || "";
  const password = document.getElementById("signupPassword")?.value || "";
  const confirmPassword = document.getElementById("signupConfirmPassword")?.value || "";

  if (!fullName || !email || !password) {
    setAuthMessage("Preencha todos os campos do cadastro.");
    return;
  }

  if (password !== confirmPassword) {
    setAuthMessage("As senhas não coincidem.");
    return;
  }

  setAuthMessage("Criando conta...", true);
  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        username: normalizeHandle("", email).replace(/^@+/, ""),
      },
    },
  });

  if (error) {
    setAuthMessage(error.message);
    return;
  }

  if (data?.session?.user) {
    setAuthMessage("");
    applyAuthUser(data.session.user);
    showAppView(true);
    renderAll();
  } else {
    setAuthMessage("Conta criada! Verifique seu e-mail para confirmar o cadastro.", true);
  }
}

async function handleSaveAdminQuestion() {
  if (!state.user.isAdmin) return;

  const courseId = document.getElementById("adminCourseSelect")?.value || "mat";
  const difficulty = document.getElementById("adminDifficultySelect")?.value || "intermediario";
  const topic = document.getElementById("adminTopicInput")?.value.trim() || "";
  const question = document.getElementById("adminQuestionInput")?.value.trim() || "";
  const opts = [
    document.getElementById("adminOpt0")?.value.trim() || "",
    document.getElementById("adminOpt1")?.value.trim() || "",
    document.getElementById("adminOpt2")?.value.trim() || "",
    document.getElementById("adminOpt3")?.value.trim() || "",
  ];
  const correctIndex = Number(document.getElementById("adminCorrectSelect")?.value || 0);
  const explanation = document.getElementById("adminExplanationInput")?.value.trim() || "";
  const feedback = document.getElementById("adminFeedback");

  if (!topic || !question || opts.some((o) => !o) || !explanation) {
    if (feedback) feedback.textContent = "Preencha todos os campos da questão.";
    return;
  }

  const newQ = {
    id: `adm-${Date.now()}`,
    topic,
    difficulty,
    question,
    options: opts,
    correctIndex,
    explanation,
  };

  if (!EXERCISE_BANK[courseId]) EXERCISE_BANK[courseId] = [];
  EXERCISE_BANK[courseId].push(newQ);
  saveLocalState();

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from("questoes").insert({
        course_id: courseId,
        topic,
        difficulty,
        question,
        options: opts,
        correct_index: correctIndex,
        explanation,
      });
    } catch (err) {
      console.warn("[Studiius] Questão salva localmente; erro ao enviar para Supabase:", err);
    }
  }

  document.getElementById("adminTopicInput").value = "";
  document.getElementById("adminQuestionInput").value = "";
  document.getElementById("adminOpt0").value = "";
  document.getElementById("adminOpt1").value = "";
  document.getElementById("adminOpt2").value = "";
  document.getElementById("adminOpt3").value = "";
  document.getElementById("adminExplanationInput").value = "";

  if (feedback) {
    feedback.textContent = "Questão cadastrada com sucesso!";
    setTimeout(() => {
      feedback.textContent = "";
    }, 2500);
  }
}

async function handleSaveProfile() {
  const feedback = document.getElementById("settingsFeedback");
  const newName = document.getElementById("profileNameInput")?.value.trim() || "Estudante";
  const rawHandle = document.getElementById("profileHandleInput")?.value || "";

  state.user.name = newName;
  state.user.handle = normalizeHandle(rawHandle, state.user.email);
  state.user.language = document.getElementById("languageSelect")?.value || "pt-BR";
  state.user.notifications = Boolean(document.getElementById("notificationsCheckbox")?.checked);

  saveLocalState();
  renderAll();

  const client = getSupabaseClient();
  if (client?.auth) {
    try {
      await client.auth.updateUser({
        data: {
          full_name: state.user.name,
          username: state.user.handle.replace(/^@+/, ""),
        },
      });
    } catch (err) {
      console.warn("[Studiius] Não foi possível atualizar metadados no Auth:", err);
    }
  }

  if (feedback) {
    feedback.textContent = "Configurações salvas!";
    setTimeout(() => {
      feedback.textContent = "";
    }, 2500);
  }
}

function bindEvents() {
  document.getElementById("showSignupBtn")?.addEventListener("click", () => {
    setAuthMessage("");
    document.getElementById("loginBox")?.classList.add("hidden");
    document.getElementById("signupBox")?.classList.remove("hidden");
  });

  document.getElementById("showLoginBtn")?.addEventListener("click", () => {
    setAuthMessage("");
    document.getElementById("signupBox")?.classList.add("hidden");
    document.getElementById("loginBox")?.classList.remove("hidden");
  });

  document.querySelectorAll(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      btn.textContent = isHidden ? "Ocultar" : "Mostrar";
    });
  });

  document.getElementById("forgotPasswordBtn")?.addEventListener("click", async () => {
    const client = getSupabaseClient();
    if (!client) {
      setAuthMessage("Configure as chaves do Supabase em js/config.js antes de usar.");
      return;
    }
    const email = document.getElementById("loginEmail")?.value.trim();
    if (!email) {
      setAuthMessage("Digite seu e-mail no campo E-mail para redefinir a senha.");
      return;
    }
    const { error } = await client.auth.resetPasswordForEmail(email);
    if (error) {
      setAuthMessage(error.message);
    } else {
      setAuthMessage("Enviamos um link de redefinição para o seu e-mail.", true);
    }
  });

  document.getElementById("loginSubmitBtn")?.addEventListener("click", handleLogin);
  document.getElementById("signupSubmitBtn")?.addEventListener("click", handleSignup);

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("goToCoursesBtn")?.addEventListener("click", () => switchTab("cursos"));
  document.getElementById("goToSavedBtn")?.addEventListener("click", () => switchTab("salvos"));

  document.getElementById("backToCoursesBtn")?.addEventListener("click", () => switchTab("cursos"));
  document.getElementById("openTopicPracticeBtn")?.addEventListener("click", () => {
    if (state.activeCourseId) openTopicPracticeScreen(state.activeCourseId);
  });
  document.getElementById("backToActivityBtn")?.addEventListener("click", () => {
    switchTab("atividades");
  });

  document.getElementById("activitySaveToggleBtn")?.addEventListener("click", () => {
    if (state.activeCourseId) toggleSaved(state.activeCourseId);
  });

  document.getElementById("activityPauseBtn")?.addEventListener("click", () => {
    if (!state.activeCourseId) return;
    removeCourseFromProgress(state.activeCourseId);
    state.activeCourseId = null;
    switchTab("cursos");
  });

  document.getElementById("saveNotesBtn")?.addEventListener("click", () => {
    if (!state.activeCourseId) return;
    const notesInput = document.getElementById("activityNotesInput");
    const feedback = document.getElementById("notesFeedback");
    state.courseNotes[state.activeCourseId] = notesInput?.value || "";
    saveLocalState();

    if (feedback) {
      feedback.textContent = "Anotações salvas!";
      setTimeout(() => {
        feedback.textContent = "";
      }, 2500);
    }
  });

  document.getElementById("startQuizBtn")?.addEventListener("click", startCustomQuiz);
  document.getElementById("quizConfirmBtn")?.addEventListener("click", handleConfirmQuizAnswer);
  document.getElementById("quizNextBtn")?.addEventListener("click", handleNextQuizStep);
  document.getElementById("restartQuizBtn")?.addEventListener("click", () => {
    if (state.activeCourseId) openTopicPracticeScreen(state.activeCourseId);
  });

  document.getElementById("saveAdminQuestionBtn")?.addEventListener("click", handleSaveAdminQuestion);

  document.getElementById("clearAllSavedBtn")?.addEventListener("click", () => {
    state.savedIds = [];
    saveLocalState();
    renderAll();
    if (state.activeCourseId) renderActivityView();
  });

  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCourses();
  });

  document.getElementById("sortSelect")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCourses();
  });

  document.getElementById("filterSelect")?.addEventListener("change", (e) => {
    state.filter = e.target.value;
    renderCourses();
  });

  document.getElementById("saveProfileBtn")?.addEventListener("click", handleSaveProfile);

  document.getElementById("logoutBtn")?.addEventListener("click", async () => {
    state.user.isAdmin = false;
    document.getElementById("adminNavBtn")?.classList.add("hidden");
    const client = getSupabaseClient();
    if (client?.auth) {
      try {
        await client.auth.signOut();
      } catch (err) {
        console.warn("[Studiius] Erro ao sair:", err);
      }
    }
    showAppView(false);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  loadLocalState();
  bindEvents();
  await checkInitialSession();
});
export interface Question {
  id: number;
  module: number;
  moduleName: string;
  question: string;
  alternatives: {
    a: string;
    b: string;
    c: string;
    d: string;
    e: string;
  };
  correctAnswer: 'a' | 'b' | 'c' | 'd' | 'e';
}

export const QUESTIONS: Question[] = [
  // MÓDULO 1 – FUNDAMENTOS DO DESIGN
  {
    id: 1,
    module: 1,
    moduleName: "Fundamentos do Design",
    question: "Qual dos seguintes princípios NÃO é fundamental para o design gráfico, garantindo organização visual e clareza na comunicação?",
    alternatives: {
      a: "Equilíbrio",
      b: "Contraste",
      c: "Aleatoriedade",
      d: "Repetição",
      e: "Proximidade"
    },
    correctAnswer: "c"
  },
  {
    id: 2,
    module: 1,
    moduleName: "Fundamentos do Design",
    question: "A comunicação visual utiliza elementos gráficos para transmitir mensagens. Qual característica é essencial para essa transmissão?",
    alternatives: {
      a: "Subjetividade",
      b: "Ambiguidade",
      c: "Clareza",
      d: "Complexidade",
      e: "Irrelevância"
    },
    correctAnswer: "c"
  },
  {
    id: 3,
    module: 1,
    moduleName: "Fundamentos do Design",
    question: "A psicologia das cores estuda como as cores influenciam emoções e percepções. Qual o principal benefício do uso adequado das cores no design gráfico?",
    alternatives: {
      a: "Aumento do custo de produção",
      b: "Fortalecimento da identidade visual",
      c: "Diminuição da legibilidade",
      d: "Redução do impacto visual",
      e: "Criação de confusão"
    },
    correctAnswer: "b"
  },
  {
    id: 4,
    module: 1,
    moduleName: "Fundamentos do Design",
    question: "O que a comunicação visual busca transmitir de forma estratégica?",
    alternatives: {
      a: "Apenas informações textuais",
      b: "Mensagens através de elementos gráficos",
      c: "Sons e áudios",
      d: "Texturas táteis",
      e: "Cheiros e aromas"
    },
    correctAnswer: "b"
  },
  {
    id: 5,
    module: 1,
    moduleName: "Fundamentos do Design",
    question: "Qual a importância do alinhamento, repetição e proximidade nos princípios do design?",
    alternatives: {
      a: "Criar desordem visual",
      b: "Garantir organização visual e clareza",
      c: "Aumentar a complexidade da mensagem",
      d: "Dificultar a leitura",
      e: "Tornar o design imprevisível"
    },
    correctAnswer: "b"
  },

  // MÓDULO 2 – TIPOGRAFIA E LAYOUT
  {
    id: 6,
    module: 2,
    moduleName: "Tipografia e Layout",
    question: "Ao escolher tipos de fontes, quais aspectos devem ser considerados para sua aplicação?",
    alternatives: {
      a: "Apenas o tamanho da fonte",
      b: "Legibilidade e estilo",
      c: "Somente a cor da fonte",
      d: "O número de caracteres",
      e: "A velocidade de digitação"
    },
    correctAnswer: "b"
  },
  {
    id: 7,
    module: 2,
    moduleName: "Tipografia e Layout",
    question: "A hierarquia visual tem como objetivo principal:",
    alternatives: {
      a: "Esconder informações importantes",
      b: "Guiar o olhar do leitor e destacar informações",
      c: "Criar um layout caótico",
      d: "Utilizar apenas um tipo de fonte",
      e: "Ignorar a organização dos elementos"
    },
    correctAnswer: "b"
  },
  {
    id: 8,
    module: 2,
    moduleName: "Tipografia e Layout",
    question: "O uso de grades (grid) e estruturas na composição visual serve para:",
    alternatives: {
      a: "Gerar assimetria",
      b: "Garantir alinhamento, consistência e harmonia",
      c: "Aumentar a desorganização",
      d: "Limitar a criatividade",
      e: "Tornar o design monótono"
    },
    correctAnswer: "b"
  },
  {
    id: 9,
    module: 2,
    moduleName: "Tipografia e Layout",
    question: "Qual o principal fator a ser considerado na escolha de uma família tipográfica?",
    alternatives: {
      a: "A popularidade da fonte",
      b: "A facilidade de instalação",
      c: "A legibilidade e adequação ao contexto",
      d: "O preço da licença",
      e: "A quantidade de estilos disponíveis"
    },
    correctAnswer: "c"
  },
  {
    id: 10,
    module: 2,
    moduleName: "Tipografia e Layout",
    question: "Como a hierarquia visual contribui para a eficácia da comunicação?",
    alternatives: {
      a: "Ao sobrecarregar o leitor com informações",
      b: "Ao direcionar a atenção para os pontos mais relevantes",
      c: "Ao eliminar a necessidade de texto",
      d: "Ao criar um visual desordenado",
      e: "Ao usar cores vibrantes em excesso"
    },
    correctAnswer: "b"
  },

  // MÓDULO 3 – SOFTWARES GRÁFICOS
  {
    id: 11,
    module: 3,
    moduleName: "Softwares Gráficos",
    question: "Qual dos softwares listados é uma ferramenta profissional para edição de imagens e manipulação de pixels?",
    alternatives: {
      a: "Illustrator",
      b: "Canva",
      c: "Photoshop",
      d: "CorelDRAW",
      e: "InDesign"
    },
    correctAnswer: "c"
  },
  {
    id: 12,
    module: 3,
    moduleName: "Softwares Gráficos",
    question: "O que o conhecimento das interfaces e ferramentas básicas dos softwares gráficos permite ao designer?",
    alternatives: {
      a: "Apenas a visualização de arquivos",
      b: "A criação gráfica e o fluxo de trabalho eficiente",
      c: "A instalação de novos programas",
      d: "A impressão de documentos",
      e: "A navegação na internet"
    },
    correctAnswer: "b"
  },
  {
    id: 13,
    module: 3,
    moduleName: "Softwares Gráficos",
    question: "Boas práticas para organização de projetos e arquivos gráficos são importantes para:",
    alternatives: {
      a: "Aumentar o tempo de busca",
      b: "Garantir a eficiência e a colaboração",
      c: "Dificultar o acesso a arquivos antigos",
      d: "Consumir mais espaço em disco",
      e: "Tornar o projeto mais complexo"
    },
    correctAnswer: "b"
  },
  {
    id: 14,
    module: 3,
    moduleName: "Softwares Gráficos",
    question: "Qual software é mais indicado para a criação de ilustrações vetoriais e logotipos, conforme a ementa?",
    alternatives: {
      a: "Photoshop",
      b: "Canva",
      c: "Illustrator",
      d: "Paint",
      e: "GIMP"
    },
    correctAnswer: "c"
  },
  {
    id: 15,
    module: 3,
    moduleName: "Softwares Gráficos",
    question: "O Canva, quando utilizado profissionalmente, é uma ferramenta que auxilia na:",
    alternatives: {
      a: "Programação de websites",
      b: "Criação rápida de designs e peças gráficas",
      c: "Edição de vídeos complexos",
      d: "Modelagem 3D",
      e: "Edição de áudio"
    },
    correctAnswer: "b"
  },

  // MÓDULO 4 – CRIAÇÃO DE PEÇAS GRÁFICAS
  {
    id: 16,
    module: 4,
    moduleName: "Criação de Peças Gráficas",
    question: "Ao criar peças para redes sociais, o que deve ser considerado para alinhar o post visual?",
    alternatives: {
      a: "Apenas a preferência pessoal do designer",
      b: "Formatos, identidade e objetivos de comunicação",
      c: "O uso de muitas cores vibrantes",
      d: "A quantidade de texto na imagem",
      e: "A complexidade da animação"
    },
    correctAnswer: "b"
  },
  {
    id: 17,
    module: 4,
    moduleName: "Criação de Peças Gráficas",
    question: "Flyers, banners e cartazes são exemplos de quais materiais?",
    alternatives: {
      a: "Materiais de escritório",
      b: "Materiais promocionais",
      c: "Materiais de construção",
      d: "Materiais escolares",
      e: "Materiais de limpeza"
    },
    correctAnswer: "b"
  },
  {
    id: 18,
    module: 4,
    moduleName: "Criação de Peças Gráficas",
    question: "A criação de identidade visual básica envolve o desenvolvimento de elementos que representam marcas, como:",
    alternatives: {
      a: "Apenas o nome da empresa",
      b: "Cores, tipografia e estilo gráfico",
      c: "O endereço físico da empresa",
      d: "O número de funcionários",
      e: "O histórico de vendas"
    },
    correctAnswer: "b"
  },
  {
    id: 19,
    module: 4,
    moduleName: "Criação de Peças Gráficas",
    question: "Qual o propósito principal dos materiais promocionais?",
    alternatives: {
      a: "Armazenar informações confidenciais",
      b: "Divulgar produtos, serviços ou eventos",
      c: "Servir como documento legal",
      d: "Apenas para uso interno da empresa",
      e: "Registrar dados financeiros"
    },
    correctAnswer: "b"
  },
  {
    id: 20,
    module: 4,
    moduleName: "Criação de Peças Gráficas",
    question: "A identidade visual de uma marca é crucial para:",
    alternatives: {
      a: "Diminuir o reconhecimento da marca",
      b: "Fortalecer a comunicação e o reconhecimento",
      c: "Aumentar a confusão do público",
      d: "Tornar a marca genérica",
      e: "Reduzir a percepção de valor"
    },
    correctAnswer: "b"
  },

  // MÓDULO 5 – DESIGN PARA IMPRESSÃO E WEB
  {
    id: 21,
    module: 5,
    moduleName: "Design para Impressão e Web",
    question: "Qual a principal diferença a ser considerada entre arquivos para impressão e uso digital?",
    alternatives: {
      a: "Apenas o nome do arquivo",
      b: "Qualidade e compatibilidade (resolução e formatos)",
      c: "O tamanho físico do monitor",
      d: "A marca do computador",
      e: "O sistema operacional utilizado"
    },
    correctAnswer: "b"
  },
  {
    id: 22,
    module: 5,
    moduleName: "Design para Impressão e Web",
    question: "Os sistemas de cores CMYK e RGB são utilizados em diferentes contextos. O CMYK é geralmente empregado para:",
    alternatives: {
      a: "Telas digitais",
      b: "Impressão",
      c: "Iluminação de ambientes",
      d: "Fotografia digital",
      e: "Edição de vídeo"
    },
    correctAnswer: "b"
  },
  {
    id: 23,
    module: 5,
    moduleName: "Design para Impressão e Web",
    question: "A preparação e exportação de arquivos finais são etapas cruciais para:",
    alternatives: {
      a: "Apenas arquivar o projeto",
      b: "Garantir a qualidade na impressão e publicação digital",
      c: "Aumentar o tamanho do arquivo",
      d: "Dificultar a abertura em outros programas",
      e: "Reduzir a resolução da imagem"
    },
    correctAnswer: "b"
  },
  {
    id: 24,
    module: 5,
    moduleName: "Design para Impressão e Web",
    question: "Qual sistema de cores é aditivo e mais adequado para monitores e dispositivos digitais?",
    alternatives: {
      a: "CMYK",
      b: "Pantone",
      c: "RGB",
      d: "Escala de cinza",
      e: "HSL"
    },
    correctAnswer: "c"
  },
  {
    id: 25,
    module: 5,
    moduleName: "Design para Impressão e Web",
    question: "O que acontece se um arquivo destinado à impressão for exportado com configurações de cor RGB?",
    alternatives: {
      a: "As cores ficarão mais vibrantes na impressão",
      b: "Pode haver uma alteração significativa nas cores impressas",
      c: "A impressão será mais rápida",
      d: "O arquivo ficará menor",
      e: "A qualidade da imagem será melhor"
    },
    correctAnswer: "b"
  },

  // MÓDULO 6 – MERCADO CRIATIVO
  {
    id: 26,
    module: 6,
    moduleName: "Mercado Criativo",
    question: "A organização e apresentação de trabalhos gráficos em um portfólio são essenciais para:",
    alternatives: {
      a: "Esconder as habilidades do designer",
      b: "Atrair oportunidades profissionais",
      c: "Apenas para uso pessoal",
      d: "Dificultar a avaliação do trabalho",
      e: "Evitar o contato com clientes"
    },
    correctAnswer: "b"
  },
  {
    id: 27,
    module: 6,
    moduleName: "Mercado Criativo",
    question: "Noções básicas sobre atuação como profissional autônomo (freelancer) no mercado criativo incluem:",
    alternatives: {
      a: "Depender exclusivamente de um empregador",
      b: "Gerenciar projetos, clientes e finanças de forma independente",
      c: "Não se preocupar com prazos",
      d: "Trabalhar sem contrato",
      e: "Ignorar a prospecção de clientes"
    },
    correctAnswer: "b"
  },
  {
    id: 28,
    module: 6,
    moduleName: "Mercado Criativo",
    question: "Os direitos autorais são fundamentais para:",
    alternatives: {
      a: "Permitir o uso irrestrito de qualquer obra gráfica",
      b: "Proteger a criação e o uso de obras gráficas",
      c: "Dificultar a divulgação de trabalhos",
      d: "Aumentar a pirataria",
      e: "Ignorar a originalidade"
    },
    correctAnswer: "b"
  },
  {
    id: 29,
    module: 6,
    moduleName: "Mercado Criativo",
    question: "Qual a importância de um portfólio bem elaborado para um designer gráfico?",
    alternatives: {
      a: "É irrelevante para a carreira",
      b: "Demonstra suas habilidades e estilo a potenciais clientes e empregadores",
      c: "Serve apenas como um registro pessoal",
      d: "É uma forma de esconder trabalhos antigos",
      e: "Não influencia na obtenção de novos projetos"
    },
    correctAnswer: "b"
  },
  {
    id: 30,
    module: 6,
    moduleName: "Mercado Criativo",
    question: "O que significa atuar como freelancer no mercado criativo?",
    alternatives: {
      a: "Ser um funcionário em tempo integral de uma empresa",
      b: "Trabalhar de forma autônoma, oferecendo serviços a diversos clientes",
      c: "Apenas realizar trabalhos voluntários",
      d: "Ter um salário fixo garantido",
      e: "Não ter responsabilidades com prazos"
    },
    correctAnswer: "b"
  }
];

export const MODULES = [
  { id: 1, name: "Fundamentos do Design", questionCount: 5 },
  { id: 2, name: "Tipografia e Layout", questionCount: 5 },
  { id: 3, name: "Softwares Gráficos", questionCount: 5 },
  { id: 4, name: "Criação de Peças Gráficas", questionCount: 5 },
  { id: 5, name: "Design para Impressão e Web", questionCount: 5 },
  { id: 6, name: "Mercado Criativo", questionCount: 5 }
];

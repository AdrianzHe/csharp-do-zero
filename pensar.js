/* C# do Zero — "Qual ferramenta?" e Mapa de ferramentas.
   Treina a parte que quase ninguém ensina: olhar um problema, quebrar em passos
   e decidir QUAL código usar, QUANDO e ONDE.
   PENSAR  = banco de exercícios (mesmos tipos de practice.js, mais o tipo "casar").
   MAPA    = a página de consulta "situação → ferramenta".
   IMPORTANTE: só acrescente exercícios NO FIM de PENSAR (o progresso de repetição usa a posição). */

const FER = {
  VAR: "Variável", IF: "if / else", SW: "switch", LACO: "Laço (semana 4)", MET: "Método (semana 5)",
  MOSTRAR: "Mostrar na tela", LER: "Ler do teclado", CONTA: "Conta matemática"
};

const PENSAR = [
  /* ---------- 0–13: qual ferramenta resolve este passo? ---------- */
  { t: "quiz", p: `Passo: “guardar quantas moedas o jogador tem”. Qual ferramenta resolve?`,
    op: [FER.VAR, FER.IF, FER.MOSTRAR, FER.CONTA], certa: 0,
    exp: "Guardar uma informação que pode mudar é trabalho de variável: int moedas = 0;" },
  { t: "quiz", p: `Passo: “mostrar Game Over para a pessoa”. Qual ferramenta resolve?`,
    op: [FER.MOSTRAR, FER.VAR, FER.LER, FER.SW], certa: 0,
    exp: `Mostrar algo para a pessoa = Console.WriteLine("Game Over");` },
  { t: "quiz", p: `Passo: “esperar a pessoa digitar o nome dela”. Qual ferramenta resolve?`,
    op: [FER.LER, FER.MOSTRAR, FER.IF, FER.CONTA], certa: 0,
    exp: "Receber algo da pessoa = Console.ReadLine(). O resultado normalmente vai para uma variável: string nome = Console.ReadLine();" },
  { t: "quiz", p: `Passo: “se o jogador tiver 0 vidas, mostrar Game Over; senão, continuar”. Qual ferramenta resolve?`,
    op: [FER.IF, FER.VAR, FER.LACO, FER.LER], certa: 0,
    exp: "Tem um “se... senão...”: é uma decisão. Decisão = if / else." },
  { t: "quiz", p: `Passo: “o jogador escolhe 1 para Jogar, 2 para Regras ou 3 para Sair”. Qual ferramenta resolve?`,
    op: [FER.SW, FER.CONTA, FER.VAR, FER.MOSTRAR], certa: 0,
    exp: "Um mesmo valor (a opção) com vários caminhos fixos: switch. Um monte de if/else também funcionaria, mas o switch fica bem mais limpo." },
  { t: "quiz", p: `Passo: “calcular o preço total (preço vezes quantidade)”. Qual ferramenta resolve?`,
    op: [FER.CONTA, FER.SW, FER.LER, FER.IF], certa: 0,
    exp: "Calcular é conta: preco * quantidade. O resultado costuma ser guardado em uma variável." },
  { t: "quiz", p: `Passo: “descobrir o resto da divisão de um número por 2”. Qual ferramenta resolve?`,
    op: [FER.CONTA, FER.SW, FER.MOSTRAR, FER.LER], certa: 0,
    exp: "O resto da divisão é uma conta: numero % 2. (Se o resto for 0, o número é par.)" },
  { t: "quiz", p: `Passo: “mostrar a mesma mensagem 10 vezes”. Qual ferramenta resolve?`,
    op: [FER.LACO, FER.IF, FER.VAR, FER.SW], certa: 0,
    exp: "Repetir = laço (for ou while). Você aprende a escrever na semana 4. Por enquanto, o importante é reconhecer: se o passo diz “repetir”, a ferramenta é um laço." },
  { t: "quiz", p: `Passo: “usar o mesmo cálculo de dano em vários lugares do jogo, sem reescrever”. Qual ferramenta resolve?`,
    op: [FER.MET, FER.VAR, FER.LACO, FER.SW], certa: 0,
    exp: "Dar um nome a um bloco de passos e reaproveitar = método (função). Você aprende na semana 5." },
  { t: "quiz", p: `Passo: “só deixa entrar quem tem 18 anos ou mais”. Qual ferramenta resolve?`,
    op: [FER.IF, FER.SW, FER.LACO, FER.MOSTRAR], certa: 0,
    exp: "Uma regra com condição (idade >= 18) é uma decisão: if / else." },
  { t: "quiz", p: `Passo: “guardar se o jogador já pegou a chave (sim ou não)”. Qual ferramenta resolve?`,
    op: [FER.VAR, FER.IF, FER.LACO, FER.SW], certa: 0,
    exp: "Guardar uma informação de sim ou não = variável do tipo bool: bool pegouChave = false;" },
  { t: "quiz", p: `Passo: “dar a nota Excelente (9 ou mais), Aprovado (6 ou mais) ou Reprovado”. Qual ferramenta resolve?`,
    op: [FER.IF, FER.SW, FER.VAR, FER.MOSTRAR], certa: 0,
    exp: "Aqui são faixas de valores (maior ou igual a...), então é if / else if. O switch é melhor para valores exatos, como 1, 2 ou 3." },
  { t: "quiz", p: `Passo: “transformar o número do dia da semana (1 a 7) no nome do dia”. Qual ferramenta resolve?`,
    op: [FER.SW, FER.CONTA, FER.VAR, FER.LACO], certa: 0,
    exp: "Cada valor exato (1, 2, 3...) leva a um resultado diferente: é o caso perfeito para switch." },
  { t: "quiz", p: `Passo: “contar de 1 até 100”. Qual ferramenta resolve?`,
    op: [FER.LACO, FER.IF, FER.SW, FER.VAR], certa: 0,
    exp: "Contar repetindo um passo muitas vezes = laço (for). Semana 4." },

  /* ---------- 14–18: ligue cada passo à ferramenta ---------- */
  { t: "casar", p: "Pedido: “pedir a idade e dizer se a pessoa pode entrar”. Ligue cada passo à ferramenta certa.",
    op: [FER.VAR, FER.IF, FER.LER, FER.MOSTRAR],
    passos: [
      { txt: "Esperar a pessoa digitar a idade", certa: 2 },
      { txt: "Guardar a idade em um número", certa: 0 },
      { txt: "Decidir se pode entrar (18 ou mais)", certa: 1 },
      { txt: "Escrever o resultado para a pessoa", certa: 3 }
    ],
    exp: "Ler → guardar → decidir → mostrar. Esse é o desenho de muitos programas pequenos." },
  { t: "casar", p: "Pedido: “calculadora de total da compra”. Ligue cada passo à ferramenta certa.",
    op: [FER.VAR, FER.CONTA, FER.LER, FER.MOSTRAR],
    passos: [
      { txt: "Esperar a pessoa digitar o preço e a quantidade", certa: 2 },
      { txt: "Guardar os dois números", certa: 0 },
      { txt: "Multiplicar um pelo outro", certa: 1 },
      { txt: "Escrever o total na tela", certa: 3 }
    ],
    exp: "Entrada (ler), memória (variável), processamento (conta) e saída (mostrar)." },
  { t: "casar", p: "Pedido: “menu do jogo”. Ligue cada passo à ferramenta certa.",
    op: [FER.VAR, FER.SW, FER.LER, FER.MOSTRAR],
    passos: [
      { txt: "Esperar a pessoa digitar 1, 2 ou 3", certa: 2 },
      { txt: "Guardar a opção escolhida", certa: 0 },
      { txt: "Fazer uma coisa diferente para cada opção", certa: 1 },
      { txt: "Escrever “Opção inválida” quando não for 1, 2 ou 3", certa: 3 }
    ],
    exp: "A mensagem de opção inválida é só mostrar na tela, que fica dentro do default do switch." },
  { t: "casar", p: "Pedido: “o jogador perde uma vida ao tocar no inimigo”. Ligue cada passo à ferramenta certa.",
    op: [FER.VAR, FER.CONTA, FER.IF, FER.MOSTRAR],
    passos: [
      { txt: "Guardar quantas vidas o jogador tem", certa: 0 },
      { txt: "Tirar uma vida: vidas menos 1", certa: 1 },
      { txt: "Ver se as vidas acabaram", certa: 2 },
      { txt: "Avisar “Game Over”", certa: 3 }
    ],
    exp: "É o exemplo clássico: variável, conta, decisão e saída. Quase todo jogo tem algo assim." },
  { t: "casar", p: "Pedido: “ficha de personagem”. Ligue cada passo à ferramenta certa.",
    op: [FER.VAR, FER.CONTA, FER.IF, FER.MOSTRAR],
    passos: [
      { txt: "Guardar nome, força e vida", certa: 0 },
      { txt: "Somar a força com um bônus", certa: 1 },
      { txt: "Se a vida for 0, o personagem morre", certa: 2 },
      { txt: "Escrever a ficha na tela", certa: 3 }
    ],
    exp: "Repare que o mesmo conjunto de ferramentas aparece em pedidos bem diferentes. É por isso que vale decorar as ferramentas e não os programas." },

  /* ---------- 19–22: coloque o raciocínio na ordem ---------- */
  { t: "ordenar", p: "Pedido: “dizer se a pessoa pode entrar na festa (18 anos ou mais)”. Ordene os passos em português, antes de qualquer código.",
    linhas: ["Perguntar a idade", "Esperar a pessoa digitar", "Guardar a idade", "Comparar a idade com 18", "Mostrar se pode entrar ou não"],
    exp: "Escrever os passos em português primeiro é o que deixa o código fácil. Cada passo vira uma ou duas linhas." },
  { t: "ordenar", p: "Pedido: “calcular o total da compra”. Ordene os passos.",
    linhas: ["Perguntar o preço", "Ler o preço", "Perguntar a quantidade", "Ler a quantidade", "Multiplicar preço por quantidade", "Mostrar o total"],
    exp: "Primeiro os dados entram (perguntar e ler), depois a conta, e só no fim o resultado sai." },
  { t: "ordenar", p: "Pedido: “o jogador perde vida ao tocar no inimigo”. Ordene os passos.",
    linhas: ["Começar com 3 vidas", "O jogador toca no inimigo", "Tirar 1 vida", "Se as vidas chegarem a 0, mostrar Game Over"],
    exp: "Primeiro o estado inicial, depois o evento, depois a consequência, e por último a verificação." },
  { t: "ordenar", p: "Qual é o jeito certo de atacar qualquer problema de programação? Ordene.",
    linhas: ["Entender o que o programa deve fazer", "Escrever os passos em português", "Escolher a ferramenta de cada passo", "Escrever uma linha de código e testar", "Repetir com o próximo passo"],
    exp: "O código é só a penúltima etapa. Quem pula direto para ele costuma travar." },

  /* ---------- 23–28: traduza o passo em código ---------- */
  { t: "digitar", p: `Passo: “guardar a quantidade de vidas, que começa em 3”. Escreva o código.`,
    aceita: [`int vidas = 3;`], dica: "É uma variável de número inteiro.",
    exp: "Guardar um número inteiro: variável int." },
  { t: "digitar", p: `Passo: “mostrar na tela: Fim de jogo”. Escreva o código.`,
    aceita: [`Console.WriteLine("Fim de jogo");`], saida: `Fim de jogo`, dica: "Mostrar na tela é com Console.WriteLine.",
    exp: "Mostrar algo = Console.WriteLine com o texto entre aspas." },
  { t: "digitar", p: `Passo: “se pontos for maior que 100, mostrar Venceu”. Escreva o código (use chaves).`,
    aceita: [`if (pontos > 100) { Console.WriteLine("Venceu"); }`], dica: "Tem “se”, então é uma decisão: if.",
    exp: "Condição entre parênteses e o que acontece entre chaves." },
  { t: "digitar", p: `Passo: “tirar uma vida da variável vidas”. Escreva o código.`,
    aceita: [`vidas = vidas - 1;`, `vidas = vidas -1;`, `vidas = vidas-1;`, `vidas -= 1;`, `vidas-=1;`, `vidas--;`], dica: "Pegue o valor de vidas, subtraia 1 e guarde de volta em vidas.",
    exp: "vidas = vidas - 1; (também aceitamos as formas curtas vidas -= 1; e vidas--;)." },
  { t: "digitar", p: `Passo: “esperar a pessoa digitar o nome e guardar em uma variável de texto chamada nome”. Escreva o código.`,
    aceita: [`string nome = Console.ReadLine();`], dica: "Texto é string, e ler do teclado é Console.ReadLine().",
    exp: "Ler do teclado + guardar em variável: as duas ferramentas na mesma linha." },
  { t: "digitar", p: `Passo: “guardar em dano o valor da força vezes 2” (a variável int forca já existe). Escreva o código.`,
    aceita: [`int dano = forca * 2;`, `int dano = 2 * forca;`], dica: "Conta de multiplicar, guardada em uma variável inteira.",
    exp: "Calcular e guardar: int dano = forca * 2;" },

  /* ---------- 29–32: uma vez ou o tempo todo? (prévia da Unity) ---------- */
  { t: "quiz", p: `No jogo: “dar 3 vidas ao jogador quando a partida começa”. Isso acontece...`,
    op: ["Uma vez, no começo (na Unity: Start)", "O tempo todo, a cada quadro (na Unity: Update)"], certa: 0, fixo: true,
    exp: "Preparar o jogo é feito uma vez. Na Unity, o método Start() roda uma vez quando o objeto aparece." },
  { t: "quiz", p: `No jogo: “ver se o jogador está apertando a tecla de pular”. Isso precisa ser verificado...`,
    op: ["Uma vez, no começo (na Unity: Start)", "O tempo todo, a cada quadro (na Unity: Update)"], certa: 1, fixo: true,
    exp: "Você não sabe quando a pessoa vai apertar, então precisa olhar o tempo todo. Na Unity, o método Update() roda a cada quadro (cerca de 60 vezes por segundo)." },
  { t: "quiz", p: `No jogo: “mostrar o menu inicial com o nome do jogo”. Isso acontece...`,
    op: ["Uma vez, no começo (na Unity: Start)", "O tempo todo, a cada quadro (na Unity: Update)"], certa: 0, fixo: true,
    exp: "O menu inicial aparece uma vez, quando o jogo abre." },
  { t: "quiz", p: `No jogo: “mover o inimigo um pouquinho na direção do jogador”. Isso acontece...`,
    op: ["Uma vez, no começo (na Unity: Start)", "O tempo todo, a cada quadro (na Unity: Update)"], certa: 1, fixo: true,
    exp: "Movimento contínuo é um pouquinho a cada quadro, por isso vai no Update(). Se fosse no Start(), o inimigo daria um passo só e ficaria parado." },

  /* ---------- 33–35: qual passo está faltando? ---------- */
  { t: "quiz", p: `Faltou um passo nesta lista: 1) Perguntar a idade. 2) Esperar a pessoa digitar. 3) ??? 4) Mostrar se pode entrar. Qual passo está faltando?`,
    op: ["Guardar a idade e comparar com 18", "Mostrar a idade duas vezes", "Apagar a tela", "Repetir 10 vezes"], certa: 0,
    exp: "Entre ler a idade e mostrar o resultado, falta decidir: guardar e comparar com 18." },
  { t: "quiz", p: `Faltou um passo nesta lista: 1) Começar com 3 vidas. 2) O jogador toca no inimigo. 3) ??? 4) Se vidas for 0, mostrar Game Over. Qual passo está faltando?`,
    op: ["Tirar 1 vida", "Mostrar o nome do jogador", "Ler o teclado", "Contar até 100"], certa: 0,
    exp: "Sem tirar a vida, a verificação do passo 4 nunca daria certo." },
  { t: "quiz", p: `Faltou um passo nesta lista: 1) Pedir o preço e a quantidade. 2) ??? 3) Mostrar o total. Qual passo está faltando?`,
    op: ["Multiplicar preço por quantidade", "Apagar o preço", "Perguntar o nome", "Repetir o menu"], certa: 0,
    exp: "O total precisa ser calculado antes de ser mostrado." }
];

const MAPA = {
  metodo: {
    titulo: "O método das 3 perguntas",
    passos: [
      "O que eu quero que aconteça? Escreva em português, com as suas palavras.",
      "Quais são os passos? Quebre em pedaços pequenos, na ordem em que acontecem.",
      "Qual ferramenta resolve cada passo? Use a tabela abaixo."
    ],
    exemplo: {
      pedido: "O jogador perde uma vida ao tocar no inimigo; se as vidas zerarem, é Game Over.",
      passos: [
        "Guardar quantas vidas o jogador tem → variável",
        "Tirar uma vida → conta (vidas = vidas - 1;)",
        "Ver se as vidas chegaram a 0 → if",
        "Avisar Game Over → mostrar na tela"
      ],
      codigo: `int vidas = 3;\n\nvidas = vidas - 1;\n\nif (vidas == 0)\n{\n    Console.WriteLine("Game Over");\n}`,
      obs: "Quatro passos, quatro ferramentas. O que muda de um programa para outro é só a combinação."
    }
  },
  ferramentas: [
    { nome: "Variável", semana: "Semana 2", pergunta: "Preciso guardar uma informação?",
      quando: "Sempre que o programa precisar lembrar de algo: vidas, nome, pontos, se pegou a chave. Escolha o tipo pelo que vai guardar: int (inteiro), float (com vírgula), string (texto), bool (sim ou não).",
      codigo: `int vidas = 3;\nstring nome = "Ana";\nbool pegouChave = false;`,
      cuidado: "Texto vai entre aspas. float termina com f (2.5f). O = guarda um valor; == compara." },
    { nome: "Mostrar na tela", semana: "Semana 1", pergunta: "Preciso falar alguma coisa para a pessoa?",
      quando: "Para qualquer resultado, aviso ou pergunta que a pessoa precisa ver.",
      codigo: `Console.WriteLine("Olá!");\nConsole.WriteLine($"Você tem {vidas} vidas.");`,
      cuidado: "WriteLine pula a linha; Write não pula. O $ antes das aspas deixa você colocar variáveis entre chaves." },
    { nome: "Ler do teclado", semana: "Semana 2", pergunta: "Preciso receber algo da pessoa?",
      quando: "Quando o programa depende de uma resposta digitada. Sempre chega como texto; para virar número, use int.Parse.",
      codigo: `string nome = Console.ReadLine();\nint idade = int.Parse(Console.ReadLine());`,
      cuidado: "Pergunte antes (WriteLine) e só depois leia (ReadLine)." },
    { nome: "Conta matemática", semana: "Semana 2", pergunta: "Preciso calcular alguma coisa?",
      quando: "Somar, subtrair, multiplicar, dividir ou pegar o resto da divisão. Guarde o resultado em uma variável.",
      codigo: `int total = preco * quantidade;\nint resto = numero % 2;`,
      cuidado: "Divisão de dois inteiros corta a parte decimal: 7 / 2 dá 3." },
    { nome: "if / else", semana: "Semana 3", pergunta: "Tem um “se... senão...”?",
      quando: "Sempre que o programa precisa decidir entre caminhos com base em uma condição. Para vários caminhos por faixas de valores, use else if.",
      codigo: `if (idade >= 18)\n{\n    Console.WriteLine("Pode entrar");\n}\nelse\n{\n    Console.WriteLine("Ainda não");\n}`,
      cuidado: "Use == para comparar. && é E, || é OU. Na cadeia de else if, a ordem importa." },
    { nome: "switch", semana: "Semana 3", pergunta: "Um mesmo valor leva a vários caminhos exatos (1, 2, 3...)?",
      quando: "Menus e opções fixas. Para faixas (maior ou igual a...), use if / else if.",
      codigo: `switch (opcao)\n{\n    case 1:\n        Console.WriteLine("Jogar");\n        break;\n    default:\n        Console.WriteLine("Inválido");\n        break;\n}`,
      cuidado: "Não esqueça o break em cada case." },
    { nome: "Laço (for / while)", semana: "Semana 4", pergunta: "Preciso repetir alguma coisa?",
      quando: "Contar, repetir um passo várias vezes ou continuar até uma condição mudar.",
      codigo: `for (int i = 0; i < 10; i++)\n{\n    Console.WriteLine("Oi");\n}`,
      cuidado: "Você vai aprender na semana 4. Por enquanto, só reconheça: se o passo diz “repetir”, é laço." },
    { nome: "Método (função)", semana: "Semana 5", pergunta: "Estou escrevendo o mesmo bloco de passos em vários lugares?",
      quando: "Para dar um nome a um conjunto de passos e reaproveitar. Deixa o programa curto e fácil de mudar.",
      codigo: `void PerderVida()\n{\n    vidas = vidas - 1;\n}`,
      cuidado: "Você vai aprender na semana 5." },
    { nome: "Classe e objeto", semana: "Semana 7", pergunta: "Preciso representar uma “coisa” com informações e ações (jogador, inimigo)?",
      quando: "Em jogos, quase tudo é um objeto: o jogador tem vidas (informação) e pode pular (ação). A classe é o molde; na Unity, seus scripts são classes.",
      codigo: `class Jogador\n{\n    public int vidas = 3;\n\n    public void PerderVida()\n    {\n        vidas = vidas - 1;\n    }\n}`,
      cuidado: "Você vai aprender na semana 7. É o assunto mais importante para fazer jogos." }
  ],
  onde: {
    titulo: "Quando e onde o código roda?",
    texto: [
      "Em um programa de console, o código roda de cima para baixo, uma linha por vez. Por isso a ordem importa: primeiro guarda a variável, depois usa.",
      "Na Unity, o código fica dentro de um script que você coloca em um objeto do jogo (o jogador, o inimigo, a porta). A Unity chama dois métodos por você: Start() roda uma vez, quando o objeto aparece (serve para preparar); Update() roda a cada quadro, cerca de 60 vezes por segundo (serve para o que acontece o tempo todo).",
      "Na hora de decidir onde colocar um código, pergunte: isso acontece uma vez ou o tempo todo? E em qual objeto do jogo isso fica?"
    ],
    codigo: `int vidas;\n\nvoid Start()\n{\n    vidas = 3;   // roda UMA vez, quando o objeto aparece\n}\n\nvoid Update()\n{\n    // roda A CADA quadro: o objeto anda sozinho\n    transform.Translate(0, 0, 2 * Time.deltaTime);\n}`,
    obs: "É uma prévia da Unity, que você vai usar no final do curso. Por agora, guarde só a ideia: preparar uma vez é diferente de repetir o tempo todo."
  }
};

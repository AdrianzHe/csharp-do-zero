/* C# do Zero — dados do curso.
   Semanas 1, 2 e 3 completas. Semanas 4 a 12: estrutura (título + objetivo).
   Todo o texto em português do Brasil, linguagem simples.
   Regra pedagógica: o enunciado do exercício NUNCA traz o código pronto.
   A solução só aparece no botão "Ver solução" do app. */
const CURSO = {
  titulo: "C# do Zero até o seu primeiro jogo",
  subtitulo: "Do zero absoluto até criar jogos com Unity — 45 a 60 minutos por dia, 6 dias por semana.",
  ritmo: "5 dias de lição + 1 dia de revisão, prova e mini projeto por semana. 1 dia de descanso.",
  semanas: [
  {
    n: 1, titulo: "Seu primeiro programa",
    subtitulo: "Instalar tudo e fazer o computador dizer olá",
    objetivo: "No fim desta semana você instala o .NET e o VS Code, cria seu primeiro projeto e faz um programa que escreve mensagens na tela — e entende cada linha dele.",
    erros: [
      "Esquecer o ponto e vírgula (;) no fim da linha. Quase toda linha de comando em C# termina com ;",
      "Escrever writeline com letra minúscula. Em C# as maiúsculas importam: é WriteLine, com W e L maiúsculos.",
      "Fechar aspas errado: toda frase entre aspas precisa abrir e fechar com o mesmo tipo de aspa.",
      "Rodar o programa na pasta errada no terminal. O comando dotnet run precisa ser dado dentro da pasta do projeto.",
      "Achar que errou tudo quando aparece uma mensagem de erro em inglês. A mensagem quase sempre diz a linha do problema — leia o número da linha primeiro."
    ],
    quiz: [
      { p: "O que é programar, em palavras simples?", op: ["Dar instruções passo a passo para o computador seguir", "Montar o computador com peças novas", "Decorar códigos prontos da internet", "Falar com o computador em voz alta"], certa: 0, exp: "Programar é escrever instruções claras, numa ordem, para o computador executar. Como uma receita." },
      { p: "O que é o .NET SDK?", op: ["Um jogo pronto", "O kit de ferramentas que permite criar e rodar programas em C#", "Um tipo de vírus", "O editor de texto VS Code"], certa: 1, exp: "SDK é o kit de desenvolvimento: ele traduz e executa o seu código C#." },
      { p: "O que o comando Console.WriteLine(\"Olá\") faz?", op: ["Apaga a tela", "Escreve Olá na tela e pula para a linha de baixo", "Salva um arquivo", "Fecha o programa"], certa: 1, exp: "WriteLine escreve o texto e depois pula uma linha. Write escreve sem pular." },
      { p: "O que significa a linha // Isto é um comentário?", op: ["É um comando que o computador executa", "É só uma anotação para quem lê o código — o computador ignora", "É um erro", "É o nome do programa"], certa: 1, exp: "Tudo depois de // na mesma linha é comentário: ajuda você a lembrar o que o código faz." },
      { p: "Você escreveu Console.WriteLine(\"Oi\") e esqueceu o ; no fim. O que acontece?", op: ["O computador adivinha e funciona", "Dá erro e o programa não roda até você corrigir", "O programa roda, mas apaga tudo", "Nada, o ; é só enfeite"], certa: 1, exp: "Sem o ; o C# não entende onde o comando termina. É o erro mais comum no começo — e o mais fácil de corrigir." }
    ],
    mini: {
      titulo: "Mini projeto da Semana 1 — Programa de apresentação",
      descricao: "Um programa que se apresenta por você: escreve seu nome, sua idade, o que você gosta e o que quer criar com jogos. É o seu primeiro programa 'de verdade', feito só com o que você aprendeu nesta semana.",
      passos: [
        "Crie um projeto novo chamado Apresentacao (dotnet new console -o Apresentacao).",
        "O programa deve escrever pelo menos 4 linhas na tela: seu nome, sua idade, uma coisa que você gosta e o que você sonha criar com jogos.",
        "Use um comentário (//) no começo explicando o que o programa faz.",
        "Rode com dotnet run, leia o resultado e corrija qualquer erro que aparecer.",
        "Desafio extra: faça o programa escrever uma linha em branco entre as frases. Dica: existe um WriteLine sem nada dentro."
      ],
      pc: true,
      desafio: "Depois de pronto, mude só uma linha e rode de novo. Perceba como cada mudança no código muda o que aparece na tela — essa é a sensação de programar."
    },
    licoes: [
      {
        id: "1.1", dia: 1, titulo: "O que é programar (e o que é C#)?", minutos: 45,
        objetivo: "Entender o que é programar, o que é uma linguagem de programação e por que o C# é uma boa primeira linguagem para quem quer criar jogos.",
        aprendi: "Você sabe explicar com suas palavras o que é programar e o que é C#, e consegue dar um exemplo de instrução passo a passo.",
        blocos: [
          { h: "Programar é dar instruções", t: "Programar é escrever instruções passo a passo para o computador seguir. É parecido com escrever uma receita de bolo: primeiro faça isto, depois aquilo, e no fim você tem um resultado. A diferença é que quem segue a receita é o computador — e ele segue exatamente o que você escreveu, sem adivinhar nada." },
          { h: "O computador não adivinha", t: "Se você escrever 'faça um bolo gostoso', o computador não sabe o que é 'gostoso'. Você precisa dizer os passos: pegue 2 ovos, misture, leve ao forno por 30 minutos. Programar é aprender a ser essa pessoa clara e detalhada. No começo parece estranho. Depois vira um hábito." },
          { h: "O que é uma linguagem de programação?", t: "É a língua que usamos para escrever essas instruções. O computador, por dentro, só entende números. A linguagem de programação é uma ponte: você escreve de um jeito mais próximo do nosso, e uma ferramenta traduz para o computador. C# (lê-se 'C sharp', ou 'C sustenido') é uma dessas línguas." },
          { h: "Por que C# para jogos?", t: "Porque o C# é a linguagem da Unity, uma das ferramentas mais usadas para criar jogos no mundo. Ou seja: o que você aprender aqui serve direto para jogos — e no fim do curso você vai criar o seu primeiro jogo na Unity. E o C# é organizado e legível — ele foi feito para ser aprendido por pessoas, não só por especialistas." },
          { h: "Como este curso funciona", t: "Cada lição tem um objetivo claro, uma explicação simples, um exemplo comentado, um exercício para você resolver sozinha e a solução escondida. Você só vê a solução depois de tentar. É assim que se aprende de verdade: tentando, errando e corrigindo. Errar faz parte do plano — existe até um caderno de erros para anotar o que você aprendeu com cada erro." }
        ],
        codigo: { titulo: "Exemplo: uma receita como programa (só para ler)", texto: "// Uma receita é como um programa: passos em ordem.\n// 1. Pegar 2 ovos\n// 2. Misturar com farinha\n// 3. Levar ao forno por 30 minutos\n// 4. Servir\n// Um programa em C# também é uma lista de passos em ordem.\n// A diferença é que os passos são comandos que o computador entende.", obs: "Não precisa rodar este exemplo. Ele é só para você ver que programa é uma lista de passos." },
        exercicio: { titulo: "Exercício — escreva uma receita de 5 passos", texto: "Escolha uma tarefa simples do dia a dia (fazer um sanduíche, escovar os dentes, se arrumar para sair) e escreva os passos dela como se estivesse explicando para alguém que não sabe nada e segue tudo ao pé da letra.", passos: ["Escreva pelo menos 5 passos, um por linha.", "Seja bem detalhada: em vez de 'faça o sanduíche', escreva 'pegue duas fatias de pão', 'passe manteiga' e assim por diante.", "Depois, releia e procure um passo que ficou vago demais. Reescreva esse passo com mais detalhe."], pc: false },
        dica: "Se um passo usa uma palavra que outra pessoa poderia entender de dois jeitos diferentes, ele precisa de mais detalhe. O computador é assim: ele sempre entende do jeito mais literal.",
        solucao: { titulo: "Exemplo de resposta", texto: "// Exemplo: fazer um sanduíche\n// 1. Pegar duas fatias de pão de forma\n// 2. Passar manteiga em um lado de cada fatia\n// 3. Colocar uma fatia de queijo sobre uma das fatias\n// 4. Colocar a outra fatia por cima, com a manteiga para dentro\n// 5. Cortar o sanduíche ao meio e servir no prato", nota: "Não existe uma resposta única. O importante é que cada passo seja claro o bastante para alguém que não sabe nada conseguir seguir." },
        flashcards: [
          { p: "O que é programar?", r: "Escrever instruções passo a passo para o computador seguir, numa ordem." },
          { p: "O que é uma linguagem de programação?", r: "Uma língua que usamos para escrever instruções que o computador consegue entender (com ajuda de uma ferramenta que traduz)." },
          { p: "O que é C#?", r: "Uma linguagem de programação usada na Unity para criar jogos e programas." }
        ]
      },
      {
        id: "1.2", dia: 2, titulo: "Instalando o .NET SDK e o VS Code", minutos: 50,
        objetivo: "Instalar o .NET SDK e o VS Code com a extensão C# Dev Kit, e confirmar que tudo funciona com o comando dotnet --version.",
        aprendi: "Você consegue abrir o terminal, digitar dotnet --version e ver um número de versão na tela — e sabe o que cada ferramenta instalada faz.",
        blocos: [
          { h: "As duas ferramentas que você precisa", t: "Você precisa de duas coisas: o .NET SDK e o VS Code. O .NET SDK é o kit que cria e executa programas em C#. O VS Code é o editor onde você vai escrever o código — pense nele como um caderno inteligente, que pinta o código com cores e avisa quando algo está errado." },
          { h: "O que é SDK?", t: "SDK é uma sigla em inglês para 'kit de desenvolvimento'. É um pacote com as ferramentas que transformam o seu texto em um programa que roda. Você não precisa entender o que tem dentro dele agora. Só precisa saber: sem o SDK, o computador não sabe rodar C#." },
          { h: "Passo 1 — instalar o .NET SDK", t: "Abra o navegador e vá para dotnet.microsoft.com. Baixe o .NET SDK (versão 8, que é a versão estável recomendada para este curso). No Windows, é um instalador comum: clique em avançar até terminar. No Mac, baixe o instalador .pkg e siga os passos. Não mude nenhuma opção avançada — o padrão já está certo." },
          { h: "Passo 2 — confirmar a instalação", t: "Abra o terminal. No Windows, aperte a tecla Windows, digite 'terminal' e abra o Terminal. No Mac, abra o aplicativo Terminal. Digite dotnet --version e aperte Enter. Se aparecer um número como 8.0.100, deu certo. Se aparecer 'comando não encontrado', feche o terminal, abra de novo e tente outra vez — às vezes o computador precisa de uma segunda chance para enxergar a instalação." },
          { h: "Passo 3 — instalar o VS Code e a extensão", t: "Baixe o VS Code em code.visualstudio.com e instale. Abra o VS Code, clique no ícone de extensões na lateral esquerda (parece quatro quadradinhos), pesquise 'C# Dev Kit' e clique em Instalar. Essa extensão é o que faz o VS Code entender C# de verdade: ela completa o código para você e aponta erros enquanto você digita." }
        ],
        codigo: { titulo: "No terminal — para confirmar a instalação", texto: "dotnet --version\n// Se aparecer algo como 8.0.100, está tudo certo.\n// Se aparecer erro, feche o terminal e abra de novo.", obs: "O terminal é aquela tela preta onde você digita comandos. Não se assuste com ele: nesta semana você só vai usar 3 comandos." },
        exercicio: { titulo: "Exercício — instale tudo e anote a versão", texto: "Instale o .NET SDK e o VS Code com a extensão C# Dev Kit, seguindo os passos da lição. No fim, descubra qual versão do .NET foi instalada no seu computador.", passos: ["Instale o .NET SDK 8.", "No terminal, rode dotnet --version e anote o número que apareceu.", "Instale o VS Code e a extensão C# Dev Kit.", "Abra o VS Code e confirme que a extensão aparece como instalada."], pc: true },
        dica: "Se o terminal disser que não encontrou o comando dotnet, a causa mais comum é que o terminal foi aberto antes da instalação terminar. Feche o terminal e abra um novo.",
        solucao: { titulo: "Como confirmar", texto: "dotnet --version\n// Resposta esperada: um número começando com 8.\n// Exemplo: 8.0.100\n// Se aparecer 8.0.xxx (qualquer número depois do 8.0), está certo.", nota: "O número exato pode ser diferente no seu computador. O importante é começar com 8." },
        flashcards: [
          { p: "Para que serve o .NET SDK?", r: "É o kit que permite criar e rodar programas em C#." },
          { p: "Para que serve o VS Code?", r: "É o editor onde você escreve o código, com cores e ajuda automática." },
          { p: "Para que serve a extensão C# Dev Kit?", r: "Faz o VS Code entender C#: completa o código e aponta erros enquanto você digita." },
          { p: "Como confirmo que o .NET foi instalado?", r: "No terminal, digito dotnet --version. Se aparecer um número de versão, deu certo." }
        ]
      },
      {
        id: "1.3", dia: 3, titulo: "Hello World — seu primeiro programa", minutos: 50,
        objetivo: "Criar seu primeiro projeto em C#, entender cada linha do arquivo Program.cs e rodar o programa.",
        aprendi: "Você cria um projeto novo, roda com dotnet run, vê 'Olá, mundo!' na tela e consegue explicar o que cada linha do Program.cs faz.",
        blocos: [
          { h: "Criando o projeto", t: "No terminal, vá para uma pasta onde você quer guardar seus projetos (por exemplo, a pasta Documentos). Digite: dotnet new console -o OlaMundo. Esse comando cria uma pasta chamada OlaMundo com um projeto novo dentro. Depois entre na pasta com cd OlaMundo. Pronto: você tem um projeto." },
          { h: "O arquivo Program.cs", t: "Dentro da pasta há um arquivo chamado Program.cs. Abra essa pasta no VS Code. O arquivo já vem com um programa pronto, de poucas linhas. Ele é o seu 'Olá, mundo!' — o primeiro programa que quase toda pessoa programadora já fez na vida. Vamos ler cada linha dele." },
          { h: "Lendo o código linha por linha", t: "Console.WriteLine é o comando que escreve algo na tela. O que vai entre aspas é o texto que aparece. O ponto e vírgula (;) no fim diz ao C#: 'este comando terminou'. As chaves { } marcam onde o programa começa e termina. Não precisa decorar isso agora — o importante é reconhecer cada parte quando você a vir de novo." },
          { h: "Rodando o programa", t: "No terminal, dentro da pasta OlaMundo, digite dotnet run e aperte Enter. O computador vai montar o programa e executá-lo. Na tela deve aparecer 'Olá, mundo!' (ou 'Hello, World!'). Se apareceu, parabéns: você acabou de rodar seu primeiro programa." },
          { h: "Por que começar com 'Olá, mundo'?", t: "Porque ele prova que tudo funciona: a instalação, o projeto, o editor e o comando de rodar. A partir daqui, todo programa novo é uma variação deste: você muda o que está entre as aspas, acrescenta linhas e, aos poucos, o programa faz coisas novas. Todo jogo grande começou com um 'Olá, mundo'." }
        ],
        codigo: { titulo: "Program.cs — o primeiro programa", texto: "// Program.cs — seu primeiro programa\nConsole.WriteLine(\"Olá, mundo!\");\n// Console = a tela do terminal\n// WriteLine = escreva uma linha\n// \"Olá, mundo!\" = o texto que aparece na tela\n// ; = fim do comando", obs: "No seu computador o texto pode estar em inglês (Hello, World!). Tanto faz — o importante é entender cada parte." },
        exercicio: { titulo: "Exercício — faça o programa dizer outra coisa", texto: "Abra o Program.cs do projeto OlaMundo e mude a mensagem. Depois rode o programa de novo e veja a sua frase na tela.", passos: ["Mude o texto entre aspas para uma frase sua, por exemplo seu nome.", "Rode com dotnet run e confira se a sua frase apareceu.", "Agora faça o programa escrever 3 linhas diferentes, uma embaixo da outra. Dica: você vai precisar de mais de uma linha de código."], pc: true },
        dica: "Cada linha de WriteLine escreve uma frase. Se você quer 3 frases, escreva 3 linhas de código — uma para cada frase.",
        solucao: { titulo: "Uma forma de resolver", texto: "// Program.cs\nConsole.WriteLine(\"Olá! Eu sou a Ana.\");\nConsole.WriteLine(\"Estou aprendendo C#.\");\nConsole.WriteLine(\"Um dia vou criar meu próprio jogo.\");", nota: "A sua frase pode ser diferente — o importante é ter 3 linhas de WriteLine, cada uma com seu texto entre aspas e ; no fim." },
        flashcards: [
          { p: "O que faz o comando dotnet new console -o OlaMundo?", r: "Cria um projeto novo de console chamado OlaMundo." },
          { p: "O que faz o comando dotnet run?", r: "Monta e executa o programa que está na pasta atual." },
          { p: "O que faz Console.WriteLine(\"Oi\")?", r: "Escreve Oi na tela e pula para a linha de baixo." },
          { p: "Para que serve o ; no fim da linha?", r: "Ele diz ao C# que aquele comando terminou." }
        ]
      },
      {
        id: "1.4", dia: 4, titulo: "O console e os erros de digitação", minutos: 45,
        objetivo: "Entender a diferença entre Write e WriteLine, usar comentários e aprender a ler mensagens de erro sem pânico.",
        aprendi: "Você sabe quando usar Write e quando usar WriteLine, escreve comentários no código e consegue encontrar a linha do erro numa mensagem de erro.",
        blocos: [
          { h: "Write ou WriteLine?", t: "WriteLine escreve e pula para a linha de baixo. Write escreve e fica na mesma linha — o próximo texto continua grudado no anterior. Os dois escrevem na tela; a diferença é só a quebra de linha. No começo, use WriteLine quase sempre. Use Write quando quiser montar uma frase em pedaços." },
          { h: "Comentários: anotações para você mesma", t: "Tudo que vem depois de // numa linha é um comentário: o computador ignora, mas quem lê o código entende melhor. Use comentários para explicar o que cada parte faz — a 'você do futuro' vai agradecer. Com o tempo, bons comentários valem tanto quanto bom código." },
          { h: "Erros de digitação são normais", t: "Todo mundo que programa erra digitação: esquece um ;, troca uma letra maiúscula, fecha uma aspa a menos. O computador não fica bravo — ele só avisa. Quando você rodar e aparecer uma mensagem de erro, não apague tudo. Leia a mensagem com calma." },
          { h: "Como ler uma mensagem de erro", t: "A mensagem de erro quase sempre traz duas informações: o que está errado e em qual linha. Por exemplo, 'error CS1002: ; expected' significa 'esperava um ponto e vírgula'. E ao lado vem algo como (3,25) — linha 3, coluna 25. Vá até essa linha e olhe com calma. Na maioria das vezes o problema está ali, bem na sua frente." },
          { h: "Maiúsculas importam", t: "Em C#, WriteLine é diferente de writeline. O computador é exigente com maiúsculas e minúsculas: uma letra trocada e ele não reconhece o comando. Se o VS Code não pintar o comando com a cor certa, desconfie: pode ser uma letra errada." }
        ],
        codigo: { titulo: "Write, WriteLine e comentários", texto: "// Este programa mostra a diferença entre Write e WriteLine\nConsole.Write(\"Olá, \");\nConsole.Write(\"mundo! \");\nConsole.WriteLine(\"Tudo na mesma linha.\");\nConsole.WriteLine(\"Esta frase já pula para a linha de baixo.\");\n// Resultado na tela:\n// Olá, mundo! Tudo na mesma linha.\n// Esta frase já pula para a linha de baixo.", obs: "Repare: os dois primeiros Write grudam o texto. O WriteLine do meio pula a linha no fim." },
        exercicio: { titulo: "Exercício — encontre e corrija os 3 erros", texto: "O programa abaixo tem 3 erros de digitação. Copie para o seu projeto, tente rodar, leia as mensagens de erro e corrija um erro de cada vez, rodando de novo a cada correção.", passos: ["Copie o código do enunciado para o Program.cs. Ele está com erros de propósito — não copie a solução.", "Rode com dotnet run e anote a primeira mensagem de erro: qual linha ela aponta?", "Corrija só esse erro e rode de novo. Repita até o programa funcionar.", "No fim, o programa deve escrever 'Eu sei corrigir erros!' na tela."], pc: true },
        dica: "Corrija um erro de cada vez e rode de novo. Se você corrigir três coisas ao mesmo tempo e algo continuar errado, não vai saber qual correção resolveu e qual não resolveu.",
        solucao: { titulo: "O código corrigido", texto: "// O código do exercício tinha 3 erros. O correto é:\nConsole.WriteLine(\"Eu sei corrigir erros!\");\n// Erro 1: faltava o ; no fim da linha\n// Erro 2: writeline estava com letra minúscula (o certo é WriteLine)\n// Erro 3: faltava fechar as aspas no fim da frase", nota: "Os 3 erros do exercício eram: falta do ;, WriteLine com minúscula e aspa sem fechar. Se você encontrou os três lendo as mensagens de erro, aprendeu a lição mais importante desta semana." },
        flashcards: [
          { p: "Qual a diferença entre Write e WriteLine?", r: "Write escreve sem pular linha. WriteLine escreve e pula para a linha de baixo." },
          { p: "O que é um comentário em C#?", r: "Um texto depois de // que o computador ignora e serve para explicar o código para quem lê." },
          { p: "Onde eu procuro primeiro quando aparece um erro?", r: "No número da linha que a mensagem de erro aponta." }
        ]
      },
      {
        id: "1.5", dia: 5, titulo: "Seu primeiro programa sozinha", minutos: 50,
        objetivo: "Juntar tudo o que você aprendeu nesta semana num programa feito por você, do começo ao fim.",
        aprendi: "Você cria um projeto novo, escreve um programa com várias linhas, comenta o código e roda sem ajuda — e sabe corrigir sozinha se aparecer um erro.",
        blocos: [
          { h: "Você já sabe o bastante", t: "Você já sabe criar um projeto, escrever na tela, pular linhas, comentar o código e ler mensagens de erro. Isso é o bastante para fazer um programa seu. Ele não precisa ser complicado — precisa ser seu. Programas grandes são só muitos programas pequenos juntos." },
          { h: "Pense antes de escrever", t: "Antes de tocar no teclado, escreva no papel o que o programa deve mostrar na tela. Por exemplo: linha 1, seu nome. Linha 2, sua idade. Linha 3, o que você gosta. Linha 4, o que você quer criar. Quando você sabe o resultado antes, escrever o código fica muito mais fácil." },
          { h: "Escreva uma linha de cada vez", t: "Não tente escrever o programa inteiro de uma vez. Escreva uma linha, rode, veja se funcionou. Depois a próxima. Se algo der errado, você sabe que o problema está na última linha que escreveu. Esse é o segredo de quem programa há anos — não é talento, é paciência." },
          { h: "O que fazer quando travar", t: "Travar faz parte. Quando travar, faça nesta ordem: 1) leia a mensagem de erro e o número da linha; 2) compare sua linha com o exemplo da lição 1.3; 3) confira ;, aspas e maiúsculas; 4) apague a linha e escreva de novo, devagar. Se ainda travar, anote no caderno de erros o que aconteceu — e siga para a próxima lição. Você volta depois com a cabeça fresca." }
        ],
        codigo: { titulo: "Exemplo: como planejar antes de escrever", texto: "// Meu programa vai mostrar:\n// Linha 1: Meu nome\n// Linha 2: Minha idade\n// Linha 3: Uma coisa que eu gosto\n// Linha 4: O que eu quero criar com jogos\n// Cada linha na tela = uma linha de WriteLine no código.", obs: "Escreva o seu plano como comentários no começo do arquivo. Depois transforme cada linha do plano em uma linha de código." },
        exercicio: { titulo: "Exercício — programa de apresentação", texto: "Crie um projeto novo chamado Apresentacao e faça um programa que apresente você em pelo menos 4 linhas na tela.", passos: ["Crie o projeto com dotnet new console -o Apresentacao.", "Antes de escrever código, anote no papel as 4 frases que vão aparecer.", "Escreva o programa com um comentário no começo explicando o que ele faz.", "Rode, confira o resultado e corrija os erros se aparecerem."], pc: true },
        dica: "Se o programa escrever tudo grudado numa linha só, você usou Write onde deveria usar WriteLine. Troque e rode de novo.",
        solucao: { titulo: "Uma forma de resolver", texto: "// Programa de apresentação\nConsole.WriteLine(\"Olá! Meu nome é Ana.\");\nConsole.WriteLine(\"Eu tenho 28 anos.\");\nConsole.WriteLine(\"Eu gosto de desenhar e de jogos.\");\nConsole.WriteLine(\"Quero criar meu próprio jogo 2D.\");", nota: "Use seus próprios dados e frases. O formato é o que importa: um comentário no começo e uma linha de WriteLine para cada frase." },
        flashcards: [
          { p: "Qual é o primeiro passo antes de escrever o código?", r: "Saber o que o programa deve mostrar ou fazer — escrever o resultado esperado no papel." },
          { p: "Por que escrever uma linha de cada vez e testar?", r: "Porque se der erro, você sabe que o problema está na última linha que escreveu." },
          { p: "O que fazer primeiro quando travar num erro?", r: "Ler a mensagem de erro e o número da linha que ela aponta." }
        ]
      }
    ]
  },
  {
    n: 2, titulo: "Variáveis: guardando informações",
    subtitulo: "Caixas com etiqueta: números, textos e verdadeiro ou falso",
    objetivo: "No fim desta semana você guarda informações em variáveis, escolhe o tipo certo para cada dado, lê o que a pessoa digita e faz contas com esses valores.",
    erros: [
      "Usar uma variável sem ter criado ela antes. Primeiro você cria (declara), depois usa.",
      "Colocar texto entre aspas numa variável de número, ou número sem aspas numa variável de texto. O tipo tem que combinar com o valor.",
      "Esquecer o f no fim de um número float: float altura = 1.65f; — sem o f, o C# acha que é outro tipo e reclama.",
      "Esquecer que Console.ReadLine sempre devolve texto. Para fazer conta com o que a pessoa digitou, você precisa converter para número primeiro.",
      "Usar = quando queria comparar com ==. Um sinal de = guarda um valor; dois sinais == perguntam se dois valores são iguais (você vai usar muito isso na semana 3)."
    ],
    quiz: [
      { p: "O que é uma variável?", op: ["Um erro no programa", "Um espaço com nome onde guardamos uma informação que pode mudar", "Um tipo de jogo", "A tela do computador"], certa: 1, exp: "Variável é como uma caixa com etiqueta: você guarda um valor nela e pode trocar o valor depois." },
      { p: "Qual tipo uso para guardar a idade de uma pessoa?", op: ["string", "bool", "int", "float"], certa: 2, exp: "Idade é um número inteiro (sem vírgula), então int é o tipo certo." },
      { p: "Qual tipo uso para guardar 'verdadeiro' ou 'falso'?", op: ["int", "string", "float", "bool"], certa: 3, exp: "bool guarda só dois valores: true (verdadeiro) ou false (falso)." },
      { p: "O que Console.ReadLine() devolve?", op: ["Um número", "Um texto (string), mesmo que a pessoa digite números", "Um valor verdadeiro ou falso", "Nada"], certa: 1, exp: "ReadLine sempre devolve texto. Se você precisa de número, tem que converter depois." },
      { p: "O que o código string nome = \"Ana\"; faz?", op: ["Escreve Ana na tela", "Cria uma variável de texto chamada nome com o valor Ana", "Apaga a variável nome", "Compara nome com Ana"], certa: 1, exp: "Ele cria (declara) uma variável string chamada nome e guarda Ana dentro dela." }
    ],
    mini: {
      titulo: "Mini projeto da Semana 2 — Sobre mim (interativo)",
      descricao: "Um programa que pergunta o nome, a idade e a cidade da pessoa, e depois responde com uma frase montada com essas informações. É o primeiro programa que conversa de verdade.",
      passos: [
        "Pergunte o nome da pessoa e guarde a resposta numa variável string.",
        "Pergunte a idade, leia com ReadLine e converta para int.",
        "Pergunte a cidade e guarde numa variável string.",
        "Mostre uma frase juntando tudo, por exemplo: 'Olá, Ana! Você tem 28 anos e mora em São Paulo.'",
        "Desafio extra: calcule e mostre o ano de nascimento (ano atual menos a idade) e pergunte também o jogo favorito da pessoa."
      ],
      pc: true,
      desafio: "Se a pessoa digitar uma idade com letras, o que acontece? Anote no caderno de erros. Na semana 9 você vai aprender a tratar esse erro sem que o programa quebre."
    },
    licoes: [
      {
        id: "2.1", dia: 1, titulo: "O que é uma variável?", minutos: 45,
        objetivo: "Entender o que é uma variável e criar suas primeiras variáveis em C#.",
        aprendi: "Você explica o que é uma variável com suas palavras, cria variáveis de texto e de número e muda o valor delas no programa.",
        blocos: [
          { h: "Uma caixa com etiqueta", t: "Imagine uma caixa com uma etiqueta escrita 'nome'. Dentro dela você guarda um papel com um nome. Se quiser, pode trocar o papel por outro nome — a caixa continua sendo a caixa 'nome'. Uma variável é isso: um lugar com nome onde você guarda uma informação." },
          { h: "Por que precisamos guardar informações?", t: "Um programa que só escreve frases fixas é limitado. Quando você guarda informações, o programa passa a lembrar coisas: o nome da pessoa, a pontuação do jogo, a vida do personagem. Quase tudo num jogo é uma variável: vida, moedas, posição, nível." },
          { h: "Criando uma variável", t: "Para criar uma variável, você diz três coisas: o tipo (que tipo de informação vai dentro), o nome (a etiqueta) e o valor (o que vai dentro agora). Por exemplo: string nome = \"Ana\"; — tipo string (texto), nome nome, valor Ana. O sinal = aqui significa 'guarde', não 'é igual a'." },
          { h: "O nome da variável importa", t: "Use nomes que explicam o que está guardado: nome, idade, pontuacao. Evite nomes como x, coisa ou a1 — daqui a uma semana você não vai lembrar o que eles guardavam. Em C#, nomes de variável começam com letra minúscula e, se tiverem duas palavras, a segunda começa com maiúscula: nomeCompleto, pontosDeVida." },
          { h: "Mudando o valor", t: "Depois de criar a variável, você pode trocar o valor dela quando quiser: nome = \"Beatriz\"; — agora a caixa 'nome' guarda Beatriz. O valor antigo some. É por isso que se chama variável: o valor varia." }
        ],
        codigo: { titulo: "Criando e mudando variáveis", texto: "// Criando variáveis (tipo + nome + valor)\nstring nome = \"Ana\";\nint idade = 28;\n\n// Mostrando o que está guardado\nConsole.WriteLine(nome);\nConsole.WriteLine(idade);\n\n// Mudando o valor guardado\nnome = \"Beatriz\";\nidade = 29;\nConsole.WriteLine(nome);\nConsole.WriteLine(idade);", obs: "string guarda texto (sempre entre aspas). int guarda número inteiro (sem aspas)." },
        exercicio: { titulo: "Exercício — suas primeiras variáveis", texto: "Crie um programa que guarda três informações suas em variáveis e mostra cada uma na tela.", passos: ["Crie uma variável string com o seu nome.", "Crie uma variável int com a sua idade.", "Crie uma variável string com a sua cidade.", "Mostre as três na tela, cada uma numa linha.", "Depois, mude o valor de uma delas e mostre de novo. Veja o valor mudar."], pc: true },
        dica: "Se o VS Code sublinhar sua variável de vermelho, confira: o tipo combina com o valor? Texto precisa de aspas, número não precisa.",
        solucao: { titulo: "Uma forma de resolver", texto: "string nome = \"Ana\";\nint idade = 28;\nstring cidade = \"São Paulo\";\n\nConsole.WriteLine(nome);\nConsole.WriteLine(idade);\nConsole.WriteLine(cidade);\n\n// Mudando um valor\ncidade = \"Rio de Janeiro\";\nConsole.WriteLine(cidade);", nota: "Seus valores vão ser diferentes — o formato é o que importa: tipo, nome, =, valor e ;." },
        flashcards: [
          { p: "O que é uma variável?", r: "Um espaço com nome onde guardamos uma informação que pode mudar." },
          { p: "O que significa o = numa variável?", r: "Significa 'guarde': string nome = \"Ana\" guarda Ana dentro de nome." },
          { p: "O que é string?", r: "Um tipo que guarda texto, sempre entre aspas." },
          { p: "O que é int?", r: "Um tipo que guarda números inteiros, sem vírgula." }
        ]
      },
      {
        id: "2.2", dia: 2, titulo: "Os tipos: int, float, string e bool", minutos: 50,
        objetivo: "Conhecer os quatro tipos básicos, saber quando usar cada um e entender o que acontece quando o tipo não combina com o valor.",
        aprendi: "Você escolhe o tipo certo para idade, altura, nome e 'está chovendo?' — e explica por que cada um é o certo.",
        blocos: [
          { h: "Por que existem tipos?", t: "Porque o computador guarda números e textos de jeitos diferentes. Se você disser que uma caixa guarda números, o computador prepara espaço para números — e sabe que pode fazer contas com o que está lá dentro. Se disser que guarda texto, ele sabe que pode juntar letras. O tipo é uma promessa: 'nesta caixa só vai entrar este tipo de coisa'." },
          { h: "int — números inteiros", t: "int guarda números sem vírgula: 0, 7, 28, -3, 1000. Use para idade, quantidade de moedas, nível, número de vidas. Se o número nunca vai ter vírgula, int é o tipo certo." },
          { h: "float — números com vírgula", t: "float guarda números com vírgula: 1.65, 9.5, 0.25. Atenção a dois detalhes: em C# usamos ponto, não vírgula (1.65 e não 1,65), e no fim do número vai a letra f: float altura = 1.65f; — esse f avisa o C# que o número é float." },
          { h: "string — texto", t: "string guarda texto: nomes, frases, cidades. Sempre entre aspas duplas. Pode ser uma letra só, uma palavra ou um texto inteiro. É o tipo que você mais vai usar para conversar com a pessoa que usa o programa." },
          { h: "bool — verdadeiro ou falso", t: "bool guarda só dois valores: true (verdadeiro) ou false (falso). Serve para perguntas de sim ou não: o jogo começou? A porta está aberta? O jogador tem a chave? Parece simples, mas é o tipo que faz as decisões do programa funcionarem — você vai ver muito ele na semana 3." }
        ],
        codigo: { titulo: "Os quatro tipos juntos", texto: "int idade = 28;          // número inteiro, sem vírgula\nfloat altura = 1.65f;    // número com vírgula (repare no f)\nstring nome = \"Ana\";     // texto, sempre entre aspas\nbool temChave = false;   // verdadeiro ou falso\n\nConsole.WriteLine(idade);\nConsole.WriteLine(altura);\nConsole.WriteLine(nome);\nConsole.WriteLine(temChave);", obs: "Repare no ponto em 1.65 (não vírgula) e no f no fim. Sem o f, o C# reclama." },
        exercicio: { titulo: "Exercício — ficha com os quatro tipos", texto: "Crie uma ficha de um personagem de jogo usando os quatro tipos: um int, um float, uma string e um bool.", passos: ["Crie uma string com o nome do personagem.", "Crie um int com o nível dele (por exemplo, 1).", "Crie um float com a altura dele.", "Crie um bool dizendo se ele tem uma espada (true ou false).", "Mostre os quatro valores na tela, um por linha."], pc: true },
        dica: "Se der erro no float, confira duas coisas: usou ponto em vez de vírgula? Colocou o f no fim do número?",
        solucao: { titulo: "Uma forma de resolver", texto: "string nomePersonagem = \"Lia\";\nint nivel = 1;\nfloat altura = 1.70f;\nbool temEspada = true;\n\nConsole.WriteLine(nomePersonagem);\nConsole.WriteLine(nivel);\nConsole.WriteLine(altura);\nConsole.WriteLine(temEspada);", nota: "Os valores são seus — o importante é ter um de cada tipo, com o tipo certo para cada dado." },
        flashcards: [
          { p: "Quando uso int?", r: "Para números inteiros, sem vírgula: idade, nível, moedas, vidas." },
          { p: "Quando uso float?", r: "Para números com vírgula: altura, peso, velocidade. Com ponto e f no fim: 1.65f." },
          { p: "Quando uso string?", r: "Para texto: nomes, frases, cidades. Sempre entre aspas duplas." },
          { p: "Quando uso bool?", r: "Para sim ou não: true ou false. Ex.: temChave, jogoComecou." }
        ]
      },
      {
        id: "2.3", dia: 3, titulo: "Lendo o que a pessoa digita", minutos: 50,
        objetivo: "Ler texto digitado com Console.ReadLine e converter texto em número quando precisar fazer contas.",
        aprendi: "Você faz um programa que pergunta o nome da pessoa, lê a resposta e responde usando o nome dela — e converte idade digitada em número.",
        blocos: [
          { h: "O programa pergunta, a pessoa responde", t: "Até agora o programa só falava. Agora ele vai escutar. Console.ReadLine() faz o programa parar e esperar a pessoa digitar algo e apertar Enter. O que ela digitou volta para o programa — e você guarda numa variável." },
          { h: "ReadLine sempre devolve texto", t: "Não importa o que a pessoa digite — 'Ana', '28', '1.65' — o ReadLine sempre devolve um texto (string). Isso é importante: se a pessoa digitar 28 e você quiser somar, precisa primeiro transformar esse texto em número." },
          { h: "Convertendo texto em número", t: "Para transformar texto em número inteiro, usamos int.Parse: int idade = int.Parse(Console.ReadLine()); — leia assim: 'leia o que foi digitado e transforme em número inteiro'. Existe também Convert.ToInt32, que faz a mesma coisa. Use int.Parse por enquanto." },
          { h: "E se a pessoa digitar letras no lugar de número?", t: "O programa quebra e mostra um erro. Isso é normal no começo e você não precisa resolver agora — na semana 9 você vai aprender a tratar esse erro com elegância. Por enquanto, só saiba que existe esse risco e que todo programa de verdade precisa se proteger dele." },
          { h: "A ordem importa", t: "Primeiro você pergunta (WriteLine), depois você lê (ReadLine). Se inverter, o programa vai ficar esperando a pessoa digitar sem ela saber o que deve digitar. Sempre mostre a pergunta antes de ler a resposta." }
        ],
        codigo: { titulo: "Perguntando o nome e a idade", texto: "Console.WriteLine(\"Qual é o seu nome?\");\nstring nome = Console.ReadLine();\n\nConsole.WriteLine(\"Qual é a sua idade?\");\nint idade = int.Parse(Console.ReadLine());\n\nConsole.WriteLine(\"Olá, \" + nome + \"!\");\nConsole.WriteLine(idade);", obs: "O + entre textos junta (concatena) os pedaços numa frase só. Você vai ver uma forma mais bonita de fazer isso na próxima lição." },
        exercicio: { titulo: "Exercício — pergunte e responda", texto: "Faça um programa que pergunta o nome e a cidade da pessoa, lê as respostas e responde com uma frase usando as duas informações.", passos: ["Pergunte o nome e leia com ReadLine, guardando numa string.", "Pergunte a cidade e leia, guardando noutra string.", "Mostre uma frase que use o nome e a cidade.", "Agora pergunte a idade, converta para int com int.Parse e mostre a idade na tela."], pc: true },
        dica: "Se o programa fechar de repente ou mostrar erro quando você digita a idade, confira: você digitou só números? Letras no lugar de número quebram o int.Parse.",
        solucao: { titulo: "Uma forma de resolver", texto: "Console.WriteLine(\"Qual é o seu nome?\");\nstring nome = Console.ReadLine();\n\nConsole.WriteLine(\"De qual cidade você é?\");\nstring cidade = Console.ReadLine();\n\nConsole.WriteLine(\"Qual é a sua idade?\");\nint idade = int.Parse(Console.ReadLine());\n\nConsole.WriteLine(\"Olá, \" + nome + \"! Você mora em \" + cidade + \" e tem \" + idade + \" anos.\");", nota: "Os textos entre aspas e o + juntam tudo numa frase só. Na próxima lição você vai ver a interpolação, que deixa isso bem mais legível." },
        flashcards: [
          { p: "O que faz Console.ReadLine()?", r: "Espera a pessoa digitar algo e apertar Enter, e devolve o que foi digitado como texto." },
          { p: "O que ReadLine devolve se a pessoa digitar 28?", r: "O texto \"28\" (string), não o número 28." },
          { p: "Como transformo o texto digitado em número inteiro?", r: "Com int.Parse: int idade = int.Parse(Console.ReadLine());" }
        ]
      },
      {
        id: "2.4", dia: 4, titulo: "Contas e frases com variáveis dentro", minutos: 50,
        objetivo: "Fazer contas com variáveis (+, -, *, /) e montar frases com interpolação ($\"...\").",
        aprendi: "Você calcula soma, idade futura e ano de nascimento com variáveis, e monta frases com $\"Olá, {nome}\" sem precisar de vários +.",
        blocos: [
          { h: "O computador faz contas", t: "Com números guardados em variáveis, você pode somar (+), subtrair (-), multiplicar (*) e dividir (/). O resultado pode ir para uma variável nova ou direto para a tela. É assim que jogos calculam dano, pontuação e vida: tudo são contas com variáveis." },
          { h: "Cuidado com a divisão de inteiros", t: "Se você dividir dois int, o C# devolve um int — e corta a parte depois da vírgula. 7 / 2 dá 3, não 3.5. Isso pega muita gente de surpresa no começo. Se quiser o resultado com vírgula, pelo menos um dos números precisa ser float." },
          { h: "Frases com variáveis dentro: interpolação", t: "Em vez de juntar pedaços com +, você pode escrever a frase com um $ na frente das aspas e colocar a variável entre chaves: $\"Olá, {nome}! Você tem {idade} anos.\" — o C# troca {nome} pelo valor guardado na variável. Fica muito mais fácil de ler. Use interpolação sempre que puder." },
          { h: "O resto da divisão (%)", t: "O símbolo % dá o resto de uma divisão: 7 % 2 dá 1, porque 7 dividido por 2 dá 3 e sobra 1. Parece estranho, mas é muito útil em jogos: saber se um número é par ou ímpar, por exemplo, é só ver se numero % 2 é 0." }
        ],
        codigo: { titulo: "Contas e interpolação", texto: "int idade = 28;\nint idadeFutura = idade + 10;\nint anoNascimento = 2026 - idade;\n\n// Interpolação: $ antes das aspas, variável entre { }\nConsole.WriteLine($\"Você tem {idade} anos.\");\nConsole.WriteLine($\"Daqui a 10 anos, terá {idadeFutura}.\");\nConsole.WriteLine($\"Você nasceu em {anoNascimento}.\");\n\nint resto = 7 % 2;\nConsole.WriteLine($\"O resto de 7 dividido por 2 é {resto}.\");", obs: "Repare: $\"...\" com as variáveis entre chaves. Sem o $, as chaves apareceriam literalmente na tela." },
        exercicio: { titulo: "Exercício — calculadora de idade futura", texto: "Faça um programa que lê a idade da pessoa e mostra quantos anos ela terá daqui a 5 anos e em que ano ela nasceu.", passos: ["Leia a idade com int.Parse(Console.ReadLine()).", "Calcule a idade daqui a 5 anos (idade + 5).", "Calcule o ano de nascimento (2026 - idade).", "Mostre os dois resultados com interpolação, em frases completas."], pc: true },
        dica: "Monte a frase primeiro em português, depois troque os números por {variavel} e coloque o $ antes das aspas.",
        solucao: { titulo: "Uma forma de resolver", texto: "Console.WriteLine(\"Qual é a sua idade?\");\nint idade = int.Parse(Console.ReadLine());\n\nint idadeFutura = idade + 5;\nint anoNascimento = 2026 - idade;\n\nConsole.WriteLine($\"Daqui a 5 anos, você terá {idadeFutura} anos.\");\nConsole.WriteLine($\"Você nasceu em {anoNascimento}.\");", nota: "Se você usou o ano atual certo e a interpolação, está perfeito — mesmo que as frases sejam diferentes das minhas." },
        flashcards: [
          { p: "Quanto é 7 / 2 com dois números int?", r: "3 — a divisão de inteiros corta a parte depois da vírgula." },
          { p: "O que é interpolação?", r: "Montar frases com $\"...\" e variáveis entre chaves: $\"Olá, {nome}\"." },
          { p: "O que faz o operador %?", r: "Dá o resto da divisão. 7 % 2 é 1." }
        ]
      },
      {
        id: "2.5", dia: 5, titulo: "Juntando tudo: seu programa conversa", minutos: 50,
        objetivo: "Combinar variáveis, leitura, contas e interpolação num programa completo que conversa com a pessoa.",
        aprendi: "Você escreve sozinha um programa que pergunta, lê, calcula e responde — e consegue explicar cada linha dele.",
        blocos: [
          { h: "O que você já sabe fazer", t: "Você sabe criar variáveis, escolher tipos, ler o que a pessoa digita, converter texto em número, fazer contas e montar frases. Juntando tudo isso, você já consegue fazer programas que conversam de verdade — e é exatamente isso que vamos fazer hoje." },
          { h: "Planeje antes de escrever", t: "Antes de escrever código, responda no papel: o que o programa pergunta? O que ele guarda? O que ele calcula? O que ele mostra no fim? Um programa bem planejado é um programa fácil de escrever — e fácil de corrigir quando dá erro." },
          { h: "Teste com valores diferentes", t: "Depois de pronto, rode o programa duas vezes com valores diferentes. Se funcionar com nome e idade diferentes, é porque o programa funciona de verdade — e não só com um exemplo. Testar com valores diferentes é um hábito de quem programa bem." }
        ],
        codigo: { titulo: "Exemplo de plano (não é o exercício)", texto: "// Plano de um programa que calcula a idade do cachorro em anos humanos:\n// 1. Perguntar a idade do cachorro\n// 2. Ler e converter para int\n// 3. Calcular idade humana = idade do cachorro * 7\n// 4. Mostrar o resultado com interpolação", obs: "Este é só um exemplo de plano. O seu exercício é outro — leia o enunciado." },
        exercicio: { titulo: "Exercício — conversor de moedas do jogo", texto: "Num jogo, 1 moeda de ouro vale 10 moedas de prata. Faça um programa que pergunta quantas moedas de ouro a pessoa tem e mostra quantas moedas de prata isso vale — e quantas moedas de ouro ela teria se tivesse o dobro.", passos: ["Pergunte quantas moedas de ouro a pessoa tem e leia o valor como int.", "Calcule quantas moedas de prata isso vale (ouro * 10).", "Calcule o dobro de ouro (ouro * 2).", "Mostre os dois resultados em frases completas, com interpolação."], pc: true },
        dica: "Guarde o valor digitado numa variável e use essa variável nas duas contas. Não leia o valor duas vezes.",
        solucao: { titulo: "Uma forma de resolver", texto: "Console.WriteLine(\"Quantas moedas de ouro você tem?\");\nint ouro = int.Parse(Console.ReadLine());\n\nint prata = ouro * 10;\nint dobroOuro = ouro * 2;\n\nConsole.WriteLine($\"Você tem {prata} moedas de prata.\");\nConsole.WriteLine($\"Se tivesse o dobro, teria {dobroOuro} moedas de ouro.\");", nota: "Se você guardou o valor numa variável e usou interpolação, acertou — mesmo que as frases sejam diferentes." },
        flashcards: [
          { p: "Qual é a ordem certa num programa que conversa?", r: "Perguntar, ler a resposta, guardar, calcular (se precisar) e mostrar o resultado." },
          { p: "Por que testar com valores diferentes?", r: "Para garantir que o programa funciona de verdade, e não só com um exemplo." }
        ]
      }
    ]
  },
  {
    n: 3, titulo: "Decisões: if, else e switch",
    subtitulo: "O programa aprende a escolher caminhos",
    objetivo: "No fim desta semana você faz o programa tomar decisões: comparar valores, escolher entre dois caminhos com if/else, encadear condições e usar switch para menus.",
    erros: [
      "Usar = (guardar) no lugar de == (comparar). if (idade = 18) guarda 18 em idade — o certo é if (idade == 18).",
      "Esquecer as chaves { } e achar que duas linhas estão dentro do if, quando só a primeira está.",
      "Escrever else if como elseif junto. Em C# são duas palavras: else if.",
      "No switch, esquecer o break no fim de cada case. Sem ele, o programa continua executando o próximo case.",
      "Comparar texto com == achando que maiúsculas não importam. \"Ana\" é diferente de \"ana\" para o computador."
    ],
    quiz: [
      { p: "O que o código if (idade >= 18) faz?", op: ["Guarda 18 em idade", "Executa um bloco só se a idade for 18 ou mais", "Sempre executa o bloco", "Apaga a variável idade"], certa: 1, exp: "O if testa a condição entre parênteses. Só executa o bloco se a condição for verdadeira." },
      { p: "Qual é a diferença entre = e ==?", op: ["Nenhuma, são a mesma coisa", "= guarda um valor; == compara dois valores", "== guarda um valor; = compara", "= é para texto e == é para números"], certa: 1, exp: "= guarda (atribui). == pergunta se dois valores são iguais e devolve true ou false." },
      { p: "Quando uso else?", op: ["Quando quero repetir algo", "Para dizer o que fazer quando a condição do if for falsa", "Para criar uma variável", "Para terminar o programa"], certa: 1, exp: "else é o 'senão': o que fazer quando a condição do if não for verdadeira." },
      { p: "O que o operador && significa?", op: ["Ou", "E — as duas condições precisam ser verdadeiras", "Não", "Igual"], certa: 1, exp: "&& é o 'e': idade >= 18 && temCarteira só é verdade se as duas partes forem verdadeiras." },
      { p: "Quando o switch é uma boa escolha?", op: ["Quando há muitas opções fixas para um mesmo valor, como um menu de 1 a 4", "Quando preciso repetir algo muitas vezes", "Quando preciso guardar texto", "Nunca — o switch não serve para nada"], certa: 0, exp: "Switch organiza bem escolhas entre valores fixos, como opções de menu. Com muitos if/else encadeados, o código vira uma bagunça." }
    ],
    mini: {
      titulo: "Mini projeto da Semana 3 — Calculadora com menu",
      descricao: "Uma calculadora que mostra um menu (1 somar, 2 subtrair, 3 multiplicar, 4 dividir), lê a opção da pessoa e faz a conta escolhida com dois números digitados. É o primeiro programa com menu de verdade.",
      passos: [
        "Mostre o menu com as 4 operações e leia a opção como int.",
        "Leia dois números (pode ser float para a divisão funcionar com vírgula).",
        "Use switch para escolher a operação conforme a opção digitada.",
        "Mostre o resultado com interpolação.",
        "Se a opção não existir, mostre 'Opção inválida'.",
        "Desafio extra: se a operação for divisão e o segundo número for 0, mostre 'Não dá para dividir por zero' em vez de quebrar."
      ],
      pc: true,
      desafio: "Depois de pronta, teste todas as opções, inclusive uma opção inválida (por exemplo, 9). Um bom programa não quebra quando a pessoa escolhe algo inesperado."
    },
    licoes: [
      {
        id: "3.1", dia: 1, titulo: "Decisões e comparações", minutos: 45,
        objetivo: "Entender o que é uma condição e usar os operadores de comparação (==, !=, >, <, >=, <=).",
        aprendi: "Você explica o que é uma condição, escreve comparações e prevê se cada uma dá true ou false.",
        blocos: [
          { h: "O programa precisa decidir", t: "Até agora o programa sempre fazia a mesma coisa, do começo ao fim. Mas um jogo precisa decidir: se a vida chegou a zero, o jogo acaba. Se o jogador tem a chave, a porta abre. Se não tem, a porta continua fechada. Decidir é o que faz um programa parecer inteligente." },
          { h: "O que é uma condição?", t: "Uma condição é uma pergunta que só tem duas respostas: verdadeira ou falsa. 'A idade é maior que 18?' — ou é verdade, ou é mentira. Em C#, o resultado de uma condição é um bool: true ou false. É o mesmo tipo que você conheceu na semana 2." },
          { h: "Comparando valores", t: "Para comparar, usamos símbolos: == (é igual a), != (é diferente de), > (maior que), < (menor que), >= (maior ou igual a) e <= (menor ou igual a). Repare: para perguntar se é igual, são dois sinais de = (==). Um sinal só (=) guarda um valor — é o erro mais comum desta semana." },
          { h: "A condição devolve true ou false", t: "Quando você escreve 10 > 5, o C# responde true. Quando escreve 10 < 5, responde false. Você pode guardar essa resposta numa variável bool: bool maiorDeIdade = idade >= 18; — agora maiorDeIdade guarda true ou false, e você pode usar essa variável depois para decidir." }
        ],
        codigo: { titulo: "Comparações e o resultado true/false", texto: "int idade = 20;\n\nbool maiorDeIdade = idade >= 18;\nConsole.WriteLine(maiorDeIdade); // Mostra True\n\nConsole.WriteLine(idade == 20); // True — é igual a 20?\nConsole.WriteLine(idade < 18);  // False — é menor que 18?\nConsole.WriteLine(idade != 20); // False — é diferente de 20?", obs: "Na tela, o C# mostra True e False com letra maiúscula. No código, você escreve true e false com minúscula." },
        exercicio: { titulo: "Exercício — verdadeiro ou falso?", texto: "Sem rodar nada ainda, preveja o resultado de cada comparação. Depois crie um programa para conferir suas respostas.", passos: ["No papel, escreva se cada comparação dá true ou false: 5 > 3, 5 < 3, 10 == 10, 10 != 10, 7 >= 7.", "Crie um programa que mostra o resultado de cada uma com Console.WriteLine.", "Rode e compare com o que você previu. Se errou alguma, anote no caderno de erros por que errou."], pc: true },
        dica: "Leia a comparação em voz alta: '5 é maior que 3?' — se a resposta for sim, é true. Se for não, é false.",
        solucao: { titulo: "Respostas", texto: "Console.WriteLine(5 > 3);   // True — 5 é maior que 3\nConsole.WriteLine(5 < 3);   // False — 5 não é menor que 3\nConsole.WriteLine(10 == 10); // True — 10 é igual a 10\nConsole.WriteLine(10 != 10); // False — 10 não é diferente de 10\nConsole.WriteLine(7 >= 7);   // True — 7 é maior OU igual a 7", nota: "O truque está no >=: 'maior ou igual' é verdade quando o número é igual, porque basta uma das duas partes ser verdade." },
        flashcards: [
          { p: "O que é uma condição?", r: "Uma pergunta que só tem duas respostas: verdadeira (true) ou falsa (false)." },
          { p: "Qual a diferença entre = e ==?", r: "= guarda um valor. == compara dois valores e devolve true ou false." },
          { p: "O que significa !=?", r: "É diferente de. 10 != 5 é true, porque 10 é diferente de 5." },
          { p: "O que significa >=?", r: "Maior ou igual a. 7 >= 7 é true." }
        ]
      },
      {
        id: "3.2", dia: 2, titulo: "if e else: dois caminhos", minutos: 50,
        objetivo: "Usar if para executar um bloco só quando a condição for verdadeira, e else para o caminho contrário.",
        aprendi: "Você escreve um programa que mostra uma mensagem diferente conforme a idade digitada — e explica por que só um dos caminhos executa.",
        blocos: [
          { h: "Se isto for verdade, faça aquilo", t: "O if é a forma de dizer 'se': se a condição for verdadeira, execute este bloco. Se for falsa, pule o bloco e continue. É assim que o programa escolhe caminhos. Sem o if, todo programa faria sempre a mesma coisa." },
          { h: "O bloco entre chaves", t: "O que está entre as chaves { } depois do if só executa quando a condição é verdadeira. Tudo que está dentro das chaves pertence ao if. Tudo que está fora executa sempre. Se você esquecer as chaves, só a primeira linha abaixo do if pertence a ele — e isso causa erros difíceis de achar." },
          { h: "else: o caminho contrário", t: "O else é o 'senão': se a condição for falsa, execute este outro bloco. Com if e else, o programa sempre escolhe um dos dois caminhos — nunca os dois, nunca nenhum. É como uma bifurcação na estrada." },
          { h: "Por que isso importa para jogos?", t: "Quase tudo num jogo é um if: se a vida for zero, mostre 'fim de jogo'. Se o jogador apertar o botão, pule. Se tiver moedas suficientes, compre o item. Quando você entende o if, entende a lógica de quase todo jogo." }
        ],
        codigo: { titulo: "if e else — maior de idade ou não", texto: "Console.WriteLine(\"Qual é a sua idade?\");\nint idade = int.Parse(Console.ReadLine());\n\nif (idade >= 18)\n{\n    Console.WriteLine(\"Você é maior de idade.\");\n}\nelse\n{\n    Console.WriteLine(\"Você é menor de idade.\");\n}\n// Só um dos dois textos aparece na tela.", obs: "Repare: a condição fica entre parênteses, e cada caminho fica entre chaves." },
        exercicio: { titulo: "Exercício — passou ou não passou?", texto: "Faça um programa que lê a nota de uma prova (de 0 a 10) e diz se a pessoa passou ou não. A nota para passar é 6.", passos: ["Leia a nota como float (lembre do f? Não — na leitura, use float.Parse).", "Use if e else: se a nota for maior ou igual a 6, mostre 'Você passou!'. Senão, mostre 'Você não passou. Tente de novo!'.", "Teste com nota 8 e depois com nota 4. Confira se a mensagem muda."], pc: true },
        dica: "A condição é nota >= 6. O bloco do if é a mensagem de passou; o bloco do else é a mensagem de não passou.",
        solucao: { titulo: "Uma forma de resolver", texto: "Console.WriteLine(\"Qual foi a sua nota?\");\nfloat nota = float.Parse(Console.ReadLine());\n\nif (nota >= 6)\n{\n    Console.WriteLine(\"Você passou!\");\n}\nelse\n{\n    Console.WriteLine(\"Você não passou. Tente de novo!\");\n}", nota: "Use float.Parse porque a nota pode ter vírgula (como 7.5). E lembre: no terminal, digite a nota com ponto (7.5), não com vírgula." },
        flashcards: [
          { p: "O que faz o if?", r: "Executa um bloco de código só quando a condição entre parênteses for verdadeira." },
          { p: "O que faz o else?", r: "Executa um bloco quando a condição do if for falsa. É o caminho contrário." },
          { p: "Quantas linhas pertencem ao if sem chaves?", r: "Só a primeira linha abaixo dele. Por isso, use sempre as chaves { }." }
        ]
      },
      {
        id: "3.3", dia: 3, titulo: "else if, && e ||: condições combinadas", minutos: 50,
        objetivo: "Encadear condições com else if e combinar condições com && (e) e || (ou).",
        aprendi: "Você classifica uma nota em A, B, C ou reprovado com else if, e escreve uma condição com && que só é verdade quando as duas partes são verdadeiras.",
        blocos: [
          { h: "Mais de dois caminhos: else if", t: "Às vezes dois caminhos não bastam. Uma nota pode ser ótima, boa, regular ou insuficiente. Para isso usamos else if: 'senão, se...'. O programa testa as condições em ordem e executa o primeiro bloco cuja condição for verdadeira — e ignora o resto." },
          { h: "A ordem importa", t: "No encadeamento, a ordem das condições muda o resultado. Se você testar 'nota >= 6' antes de 'nota >= 9', uma nota 10 vai cair no primeiro teste e nunca chegar no segundo. Coloque sempre a condição mais exigente primeiro." },
          { h: "Combinando condições com && (e)", t: "Às vezes uma decisão depende de duas coisas ao mesmo tempo: 'a pessoa é maior de idade E tem carteira'. O símbolo && significa 'e': a condição toda só é verdadeira se as duas partes forem verdadeiras. Se uma for falsa, o resultado é falso." },
          { h: "Combinando com || (ou)", t: "O símbolo || significa 'ou': basta uma das partes ser verdadeira para o resultado ser verdadeiro. 'É sábado OU é domingo' é verdade no sábado, no domingo, e falso na segunda. Use || quando qualquer uma das condições já basta." }
        ],
        codigo: { titulo: "else if, && e ||", texto: "int nota = 8;\n\nif (nota >= 9)\n{\n    Console.WriteLine(\"Excelente!\");\n}\nelse if (nota >= 6)\n{\n    Console.WriteLine(\"Aprovado.\");\n}\nelse\n{\n    Console.WriteLine(\"Reprovado.\");\n}\n\n// Combinando condições\nint idade = 20;\nbool temCarteira = true;\n\nif (idade >= 18 && temCarteira)\n{\n    Console.WriteLine(\"Pode dirigir.\");\n}", obs: "Repare na ordem: >= 9 vem antes de >= 6. Se inverter, uma nota 10 cairia no 'Aprovado' e nunca chegaria no 'Excelente'." },
        exercicio: { titulo: "Exercício — classificador de temperatura", texto: "Faça um programa que lê a temperatura e diz se está frio, agradável ou quente: abaixo de 15 é frio, de 15 a 25 é agradável, acima de 25 é quente.", passos: ["Leia a temperatura como float.", "Use if, else if e else com as faixas certas, na ordem certa.", "Teste com 10, 20 e 30 e confira se cada um cai na faixa certa."], pc: true },
        dica: "Comece testando a faixa mais alta ou a mais baixa — mas seja consistente. Uma forma: if (temperatura < 15) frio, else if (temperatura <= 25) agradável, else quente.",
        solucao: { titulo: "Uma forma de resolver", texto: "Console.WriteLine(\"Qual é a temperatura?\");\nfloat temperatura = float.Parse(Console.ReadLine());\n\nif (temperatura < 15)\n{\n    Console.WriteLine(\"Está frio.\");\n}\nelse if (temperatura <= 25)\n{\n    Console.WriteLine(\"Está agradável.\");\n}\nelse\n{\n    Console.WriteLine(\"Está quente.\");\n}", nota: "A ordem funciona porque cada teste só é avaliado se o anterior foi falso. Se a temperatura é 10, o primeiro teste já é verdade e o resto é ignorado." },
        flashcards: [
          { p: "O que faz o else if?", r: "Testa uma nova condição quando o if anterior foi falso. É o 'senão, se...'." },
          { p: "O que significa &&?", r: "E — as duas condições precisam ser verdadeiras para o resultado ser verdadeiro." },
          { p: "O que significa ||?", r: "Ou — basta uma das condições ser verdadeira para o resultado ser verdadeiro." },
          { p: "Por que a ordem dos else if importa?", r: "Porque o programa executa o primeiro bloco cuja condição for verdadeira e ignora o resto." }
        ]
      },
      {
        id: "3.4", dia: 4, titulo: "switch: escolhendo entre opções fixas", minutos: 50,
        objetivo: "Usar switch/case para escolher entre opções fixas, como um menu, e entender o papel do break e do default.",
        aprendi: "Você faz um menu com 3 opções usando switch, e explica o que acontece se esquecer o break.",
        blocos: [
          { h: "Quando o switch é melhor que o if", t: "Quando você tem muitas opções fixas para um mesmo valor — como um menu com opções 1, 2, 3 e 4 — uma corrente de if/else if fica longa e confusa. O switch organiza isso: 'olhe este valor e vá direto para o caso correspondente'. É uma questão de legibilidade: o código fica mais fácil de ler." },
          { h: "Como o switch funciona", t: "Você escreve switch (opcao) e, dentro das chaves, um case para cada valor possível: case 1: ... break; — 'caso a opção seja 1, faça isto e pare'. O break é essencial: ele diz 'pare por aqui'. Sem ele, o programa continua executando o próximo case, mesmo que não seja o escolhido." },
          { h: "default: quando nada combina", t: "O default é o caso 'nenhum dos anteriores': se a opção digitada não for nenhuma das previstas, o default executa. É aqui que você mostra 'Opção inválida'. Sempre inclua um default em menus — a pessoa sempre pode digitar algo inesperado." },
          { h: "switch não serve para tudo", t: "O switch só compara igualdade com valores fixos (1, 2, 3, 'segunda', 'terça'). Ele não serve para faixas ('maior que 18') — para isso, continue usando if. Saber escolher entre if e switch é parte de aprender a programar bem." }
        ],
        codigo: { titulo: "Menu com switch", texto: "Console.WriteLine(\"Escolha: 1 - Jogar, 2 - Regras, 3 - Sair\");\nint opcao = int.Parse(Console.ReadLine());\n\nswitch (opcao)\n{\n    case 1:\n        Console.WriteLine(\"Começando o jogo...\");\n        break;\n    case 2:\n        Console.WriteLine(\"Regras: divirta-se!\");\n        break;\n    case 3:\n        Console.WriteLine(\"Até logo!\");\n        break;\n    default:\n        Console.WriteLine(\"Opção inválida.\");\n        break;\n}", obs: "Cada case termina com break. O default pega qualquer valor que não seja 1, 2 ou 3." },
        exercicio: { titulo: "Exercício — dia da semana", texto: "Faça um programa que lê um número de 1 a 7 e mostra o dia da semana correspondente (1 = segunda, 2 = terça, e assim por diante).", passos: ["Leia o número como int.", "Use switch com um case para cada número de 1 a 7.", "Inclua um default para números fora de 1 a 7, mostrando 'Dia inválido'.", "Teste com 1, 5 e 9."], pc: true },
        dica: "São 7 cases, cada um com seu Console.WriteLine e seu break. Não esqueça o default no fim.",
        solucao: { titulo: "Uma forma de resolver", texto: "Console.WriteLine(\"Digite um número de 1 a 7:\");\nint dia = int.Parse(Console.ReadLine());\n\nswitch (dia)\n{\n    case 1:\n        Console.WriteLine(\"Segunda-feira\");\n        break;\n    case 2:\n        Console.WriteLine(\"Terça-feira\");\n        break;\n    case 3:\n        Console.WriteLine(\"Quarta-feira\");\n        break;\n    case 4:\n        Console.WriteLine(\"Quinta-feira\");\n        break;\n    case 5:\n        Console.WriteLine(\"Sexta-feira\");\n        break;\n    case 6:\n        Console.WriteLine(\"Sábado\");\n        break;\n    case 7:\n        Console.WriteLine(\"Domingo\");\n        break;\n    default:\n        Console.WriteLine(\"Dia inválido.\");\n        break;\n}", nota: "Se algum dia saiu errado, confira se o número do case combina com o dia certo — é fácil trocar 4 e 5 na pressa." },
        flashcards: [
          { p: "Quando o switch é melhor que vários if?", r: "Quando há muitas opções fixas para um mesmo valor, como um menu de 1 a 4." },
          { p: "O que faz o break no switch?", r: "Ele para a execução depois do case escolhido. Sem ele, o próximo case também executa." },
          { p: "O que faz o default?", r: "Executa quando nenhum case combina com o valor — é onde colocamos 'Opção inválida'." }
        ]
      },
      {
        id: "3.5", dia: 5, titulo: "Juntando tudo: decisões no seu programa", minutos: 50,
        objetivo: "Combinar leitura, condições e switch num programa completo que decide conforme o que a pessoa digita.",
        aprendi: "Você escreve sozinha um programa com pelo menos um if e um switch, testa com valores diferentes e explica cada decisão do programa.",
        blocos: [
          { h: "Decisões em camadas", t: "Programas de verdade combinam decisões: primeiro o menu (switch), depois, dentro de cada opção, um if para validar alguma coisa. É como uma árvore: cada escolha abre novos caminhos. Comece simples — um nível de decisão por vez — e só acrescente camadas quando o primeiro nível já funcionar." },
          { h: "Valide antes de calcular", t: "Antes de fazer uma conta, confira se os valores fazem sentido. Dividir por zero quebra o programa; uma idade negativa não faz sentido. Um if antes da conta protege o programa — e mostra que você pensou em quem vai usar." },
          { h: "Teste os caminhos que ninguém testa", t: "Todo mundo testa o caminho feliz (a opção certa, o número certo). Quem programa bem testa também o caminho estranho: opção 9 no menu, nota -2, divisão por zero. É nesses caminhos que os erros se escondem." }
        ],
        codigo: { titulo: "Exemplo de decisão em camadas (só para ler)", texto: "// Exemplo: só entra na festa se for maior de idade E tiver convite\n// if (idade >= 18 && temConvite)\n// {\n//     Console.WriteLine(\"Pode entrar!\");\n// }\n// else\n// {\n//     Console.WriteLine(\"Não pode entrar.\");\n// }\n// Uma condição com &&, um if e um else — tudo que você aprendeu.", obs: "Este é só um exemplo de leitura. O seu exercício está no enunciado abaixo." },
        exercicio: { titulo: "Exercício — pode entrar na montanha-russa?", texto: "Num parque, para entrar na montanha-russa a pessoa precisa ter 12 anos ou mais E medir 1,40 m ou mais. Faça um programa que lê a idade e a altura e diz se a pessoa pode entrar ou não — e, se não puder, diga o motivo.", passos: ["Leia a idade como int e a altura como float.", "Use uma condição com && para testar as duas regras ao mesmo tempo.", "Se puder entrar, mostre 'Pode entrar! Divirta-se!'.", "Se não puder, mostre o motivo: se a idade for menor que 12, diga que é pela idade; se a altura for menor que 1.40, diga que é pela altura."], pc: true },
        dica: "Para dizer o motivo certo, você vai precisar de mais de um if: primeiro teste se pode entrar. Se não puder, use outro if dentro do else para descobrir qual regra falhou.",
        solucao: { titulo: "Uma forma de resolver", texto: "Console.WriteLine(\"Qual é a sua idade?\");\nint idade = int.Parse(Console.ReadLine());\n\nConsole.WriteLine(\"Qual é a sua altura? (ex.: 1.65)\");\nfloat altura = float.Parse(Console.ReadLine());\n\nif (idade >= 12 && altura >= 1.40f)\n{\n    Console.WriteLine(\"Pode entrar! Divirta-se!\");\n}\nelse if (idade < 12)\n{\n    Console.WriteLine(\"Não pode entrar: precisa ter 12 anos ou mais.\");\n}\nelse\n{\n    Console.WriteLine(\"Não pode entrar: precisa medir 1,40 m ou mais.\");\n}", nota: "Se a idade for menor que 12, o segundo teste pega. Se a idade estiver certa mas a altura não, cai no else. Teste com idade 10 e altura 1.60, e depois com idade 15 e altura 1.30." },
        flashcards: [
          { p: "Como testo duas regras ao mesmo tempo?", r: "Com &&: if (idade >= 12 && altura >= 1.40f) — as duas precisam ser verdadeiras." },
          { p: "Por que validar antes de calcular?", r: "Para o programa não quebrar com valores que não fazem sentido, como dividir por zero." }
        ]
      }
    ]
  },
  {
    n: 4, titulo: "Repetição: for, while e foreach",
    subtitulo: "Fazendo o computador repetir sem você copiar e colar",
    objetivo: "No fim desta semana você repete tarefas com for, while e foreach, evita repetições infinitas e usa laços para contar, somar e desenhar padrões.",
    erros: ["Esquecer de mudar a variável dentro do while e criar um laço infinito.", "Começar o for em 1 quando deveria começar em 0 (ou o contrário) e errar a contagem por um.", "Usar < no lugar de <= e deixar o último valor de fora.", "Tentar mudar a lista enquanto percorre ela com foreach."],
    quiz: [], mini: { titulo: "Mini projeto da Semana 4 — Adivinhe o número", descricao: "O computador sorteia um número de 1 a 100 e você tenta adivinhar. A cada tentativa ele diz se o número é maior ou menor, até você acertar. Usa Random, while e if — tudo que você aprendeu até aqui.", passos: ["Sorteie um número com Random.", "Repita com while até a pessoa acertar.", "A cada tentativa, diga se o número sorteado é maior ou menor que o palpite.", "Conte as tentativas e mostre no fim.", "Desafio: limite a 7 tentativas e diga 'você perdeu' se acabarem."], pc: true, desafio: "Jogue de verdade com alguém: essa pessoa consegue adivinhar em menos de 7 tentativas?" },
    licoes: [
      { id: "4.1", dia: 1, titulo: "Por que repetir? O que é um laço", objetivo: "Entender o que é um laço e quando repetir vale mais a pena do que copiar código.", pronto: false },
      { id: "4.2", dia: 2, titulo: "for: repetindo um número certo de vezes", objetivo: "Usar o for para repetir uma quantidade conhecida de vezes, contando de 0 a 9, de 1 a 10 e de trás para frente.", pronto: false },
      { id: "4.3", dia: 3, titulo: "while: repetindo enquanto for verdade", objetivo: "Usar o while para repetir enquanto uma condição for verdadeira, e reconhecer (e evitar) o laço infinito.", pronto: false },
      { id: "4.4", dia: 4, titulo: "foreach: passando por cada item", objetivo: "Percorrer cada item de uma coleção com foreach, sem precisar controlar o contador.", pronto: false },
      { id: "4.5", dia: 5, titulo: "Juntando laços: contagens, somas e padrões", objetivo: "Combinar laços com if para somar valores, contar ocorrências e desenhar padrões na tela.", pronto: false }
    ]
  },
  {
    n: 5, titulo: "Métodos: organizando o código",
    subtitulo: "Funções que fazem uma coisa bem feita — e podem ser reutilizadas",
    objetivo: "No fim desta semana você divide o programa em métodos com nome claro, passa informações por parâmetros e devolve resultados com return.",
    erros: ["Esquecer o return num método que promete devolver um valor.", "Criar um método e nunca chamar ele — o código dentro nunca executa.", "Confundir o nome do parâmetro com a variável de fora.", "Fazer um método gigante que faz 5 coisas em vez de 5 métodos pequenos."],
    quiz: [], mini: null,
    licoes: [
      { id: "5.1", dia: 1, titulo: "O que é um método e por que usar", objetivo: "Entender o que é um método, por que dividir o programa em pedaços e como um método é como uma receita com nome.", pronto: false },
      { id: "5.2", dia: 2, titulo: "Métodos sem retorno (void)", objetivo: "Criar métodos void que executam uma tarefa, como mostrar um menu ou uma mensagem.", pronto: false },
      { id: "5.3", dia: 3, titulo: "Métodos com retorno", objetivo: "Criar métodos que devolvem um valor com return e usar esse valor no resto do programa.", pronto: false },
      { id: "5.4", dia: 4, titulo: "Parâmetros: passando informações", objetivo: "Passar informações para dentro do método por parâmetros e entender a diferença entre parâmetro e argumento.", pronto: false },
      { id: "5.5", dia: 5, titulo: "Escopo e organização", objetivo: "Entender onde cada variável existe (escopo) e organizar um programa em métodos com nomes claros.", pronto: false }
    ]
  },
  {
    n: 6, titulo: "Arrays e List<T>",
    subtitulo: "Guardando muitos valores numa só variável",
    objetivo: "No fim desta semana você guarda vários valores num array ou numa lista, percorre todos eles e usa os métodos de lista para adicionar e remover itens.",
    erros: ["Acessar uma posição que não existe (índice fora do intervalo) — lembre: o primeiro índice é 0.", "Confundir o tamanho do array com o último índice (tamanho 5 vai de 0 a 4).", "Tentar aumentar um array depois de criado — array tem tamanho fixo; para crescer, use List."],
    quiz: [], mini: { titulo: "Mini projeto da Semana 6 — Jogo da velha", descricao: "Um jogo da velha para 2 pessoas no console: um tabuleiro 3x3 num array, turnos alternados entre X e O, e verificação de vitória por linha, coluna ou diagonal.", passos: ["Guarde o tabuleiro num array 3x3.", "Mostre o tabuleiro a cada turno.", "Alterne entre X e O.", "Verifique se alguém venceu ou se deu empate.", "Desafio: não deixe a pessoa jogar numa casa já ocupada."], pc: true, desafio: "MARCO DO CURSO: depois desta semana, tente criar um jogo de texto simples sem consultar nenhuma solução — só com o que você lembra. Vale pedir ajuda para lembrar um comando, mas não copie um jogo pronto. Anote no caderno de erros onde você travou." },
    licoes: [
      { id: "6.1", dia: 1, titulo: "Arrays: várias caixas em fila", objetivo: "Criar um array, guardar valores em cada posição e entender que o primeiro índice é 0.", pronto: false },
      { id: "6.2", dia: 2, titulo: "Percorrendo arrays com for e foreach", objetivo: "Passar por todos os itens de um array para mostrar, somar e procurar valores.", pronto: false },
      { id: "6.3", dia: 3, titulo: "List<T>: a lista que cresce", objetivo: "Usar List<T> quando a quantidade de itens muda, e entender a diferença para o array.", pronto: false },
      { id: "6.4", dia: 4, titulo: "Métodos de lista: Add, Remove, Contains", objetivo: "Adicionar, remover, procurar e contar itens numa lista com os métodos prontos do C#.", pronto: false },
      { id: "6.5", dia: 5, titulo: "Juntando tudo: inventário simples", objetivo: "Combinar lista, laço e if num inventário de itens que a pessoa pode ver e adicionar.", pronto: false }
    ]
  },
  {
    n: 7, titulo: "Classes e objetos",
    subtitulo: "Criando seus próprios tipos: personagens, itens e inimigos",
    objetivo: "No fim desta semana você cria classes com propriedades e construtores, transforma ideias (personagem, item) em objetos e organiza o código como um jogo organiza.",
    erros: ["Esquecer de criar o objeto com new antes de usar.", "Deixar tudo public sem pensar, ou tudo private e não conseguir usar de fora.", "Colocar a lógica do jogo inteiro dentro de uma classe só."],
    quiz: [], mini: { titulo: "Mini projeto da Semana 7 — Ficha de personagem", descricao: "Uma classe Personagem com nome, classe (guerreiro, maga, arqueira), nível, vida e força — com construtor, método de apresentação e método de ataque. Depois, crie 3 personagens e mostre as fichas.", passos: ["Crie a classe Personagem com propriedades.", "Crie um construtor que recebe nome e classe.", "Crie um método Apresentar e um método Atacar.", "Crie 3 personagens no programa principal e mostre as fichas.", "Desafio: o ataque tira vida do outro personagem."], pc: true, desafio: "Invente uma classe nova sozinha (por exemplo, Item ou Inimigo) e use ela no mesmo programa." },
    licoes: [
      { id: "7.1", dia: 1, titulo: "O que é uma classe e o que é um objeto", objetivo: "Entender a diferença entre classe (o molde) e objeto (a coisa criada a partir do molde).", pronto: false },
      { id: "7.2", dia: 2, titulo: "Propriedades: as características do objeto", objetivo: "Criar propriedades numa classe para guardar as características de cada objeto.", pronto: false },
      { id: "7.3", dia: 3, titulo: "Construtores: nascendo com valores", objetivo: "Criar construtores para que todo objeto já nasça com os valores certos.", pronto: false },
      { id: "7.4", dia: 4, titulo: "Métodos dentro da classe: o que o objeto faz", objetivo: "Dar comportamento aos objetos com métodos que usam as propriedades deles.", pronto: false },
      { id: "7.5", dia: 5, titulo: "Juntando: ficha de personagem", objetivo: "Combinar propriedades, construtor e métodos numa classe Personagem completa.", pronto: false }
    ]
  },
  {
    n: 8, titulo: "Herança, interfaces e polimorfismo",
    subtitulo: "Reaproveitando código sem copiar e colar",
    objetivo: "No fim desta semana você reaproveita código com herança, troca comportamentos com polimorfismo e define contratos com interfaces.",
    erros: ["Usar herança para tudo, até quando as coisas só são parecidas por acaso.", "Esquecer o override e achar que o método novo substituiu o antigo.", "Criar uma interface gigante com 10 métodos que ninguém precisa."],
    quiz: [], mini: { titulo: "Mini projeto da Semana 8 — Batalha por turnos", descricao: "Uma batalha por turnos: herói contra inimigo, com classes diferentes (Guerreiro e Maga) herdando de Personagem, cada uma com seu ataque especial. O jogador escolhe atacar ou se curar a cada turno.", passos: ["Crie a classe base Personagem.", "Crie Guerreiro e Maga herdando dela, com ataques diferentes.", "Monte o laço da batalha: turnos alternados até alguém zerar a vida.", "Mostre a vida dos dois a cada turno.", "Desafio: adicione um inimigo com ataque especial e uma poção de cura limitada."], pc: true, desafio: "Adicione um terceiro tipo de personagem sem mudar o código da batalha — só criando a classe nova. Isso é polimorfismo funcionando." },
    licoes: [
      { id: "8.1", dia: 1, titulo: "Herança: reaproveitando código", objetivo: "Criar uma classe filha que herda propriedades e métodos de uma classe base.", pronto: false },
      { id: "8.2", dia: 2, titulo: "override e virtual: mudando o comportamento", objetivo: "Marcar métodos como virtual na base e trocar o comportamento com override na filha.", pronto: false },
      { id: "8.3", dia: 3, titulo: "Polimorfismo na prática", objetivo: "Tratar objetos diferentes como se fossem do mesmo tipo e deixar cada um se comportar do seu jeito.", pronto: false },
      { id: "8.4", dia: 4, titulo: "Interfaces: contratos", objetivo: "Definir uma interface como um contrato ('todo objeto que ataca precisa ter o método Atacar') e implementar ela.", pronto: false },
      { id: "8.5", dia: 5, titulo: "Quando usar herança e quando usar interface", objetivo: "Decidir entre herança e interface com exemplos de jogos, sem decorar regra — entendendo o porquê.", pronto: false }
    ]
  },
  {
    n: 9, titulo: "Tratamento de erros e depuração",
    subtitulo: "Quando o programa quebra, você não entra em pânico",
    objetivo: "No fim desta semana você protege o programa com try/catch, entende as exceções mais comuns e depura com breakpoints no VS Code.",
    erros: ["Engolir o erro com um catch vazio e nunca descobrir o que aconteceu.", "Colocar try/catch em volta do programa inteiro em vez de proteger só o trecho arriscado.", "Achar que depurar é só para quem já sabe muito — depurar é justamente como se aprende."],
    quiz: [], mini: null,
    licoes: [
      { id: "9.1", dia: 1, titulo: "O que é um erro e quais são os tipos", objetivo: "Distinguir erro de digitação, erro de lógica e exceção — e saber qual deles o computador consegue avisar.", pronto: false },
      { id: "9.2", dia: 2, titulo: "try, catch e finally", objetivo: "Proteger trechos arriscados com try/catch e garantir limpeza com finally.", pronto: false },
      { id: "9.3", dia: 3, titulo: "Exceções comuns (e o que cada uma quer dizer)", objetivo: "Reconhecer FormatException, DivideByZeroException, IndexOutOfRangeException e NullReferenceException.", pronto: false },
      { id: "9.4", dia: 4, titulo: "Depuração: breakpoints e passo a passo", objetivo: "Colocar breakpoints no VS Code, andar linha por linha e ver o valor das variáveis enquanto o programa roda.", pronto: false },
      { id: "9.5", dia: 5, titulo: "Lendo mensagens de erro sem pânico", objetivo: "Ler uma mensagem de erro em inglês, achar a linha do problema e transformar o erro num passo de correção.", pronto: false }
    ]
  },
  {
    n: 10, titulo: "Dictionary e LINQ básico",
    subtitulo: "Buscando e filtrando dados como um jogo faz",
    objetivo: "No fim desta semana você guarda valores por chave com Dictionary e filtra, ordena e busca listas com LINQ — sem escrever laço para tudo.",
    erros: ["Procurar uma chave que não existe no Dictionary sem verificar antes (use TryGetValue ou ContainsKey).", "Achar que o LINQ muda a lista original — ele devolve uma lista nova.", "Esquecer o using System.Linq; e achar que o LINQ não existe."],
    quiz: [], mini: { titulo: "Mini projeto da Semana 10 — Jogo de texto com inventário e salas", descricao: "Um jogo de texto: você anda por salas (norte, sul, leste, oeste), pega itens, guarda no inventário (Dictionary/List) e precisa encontrar a chave para abrir a porta final. O jogo que você tentou criar sem consultar na semana 6, agora completo.", passos: ["Modele as salas com Dictionary (direção -> sala).", "Crie o inventário com List e os comandos pegar, ver e usar.", "Monte o laço principal: ler comando, executar, mostrar a sala.", "Coloque a chave numa sala e a porta trancada noutra.", "Desafio: adicione um monstro simples e um item de cura."], pc: true, desafio: "Compare este jogo com o que você tentou fazer na semana 6 sem consultar nada. O que ficou mais fácil agora? Anote no caderno de erros." },
    licoes: [
      { id: "10.1", dia: 1, titulo: "Dictionary: guardando por chave", objetivo: "Guardar e buscar valores por chave (como 'espada' -> dano 10) em vez de por posição.", pronto: false },
      { id: "10.2", dia: 2, titulo: "Percorrendo um Dictionary", objetivo: "Passar por todas as chaves e valores de um Dictionary e procurar com segurança.", pronto: false },
      { id: "10.3", dia: 3, titulo: "LINQ: filtrando listas", objetivo: "Filtrar listas com Where e encontrar itens com FirstOrDefault, sem laço manual.", pronto: false },
      { id: "10.4", dia: 4, titulo: "LINQ: ordenando e buscando", objetivo: "Ordenar com OrderBy, contar com Count e somar com Sum em listas de objetos.", pronto: false },
      { id: "10.5", dia: 5, titulo: "Juntando: inventário com Dictionary e LINQ", objetivo: "Combinar Dictionary e LINQ num inventário que busca, filtra e ordena itens.", pronto: false }
    ]
  },
  {
    n: 11, titulo: "Conceitos para jogos",
    subtitulo: "Vetores, game loop, estado, eventos e colisão",
    objetivo: "No fim desta semana você entende as 5 ideias que quase todo jogo usa — e consegue explicar cada uma com um exemplo, antes de abrir a Unity.",
    erros: ["Mover o personagem por uma quantidade fixa por frame (em vez de usar o tempo decorrido) e o jogo ficar mais rápido em PC bom.", "Misturar a lógica do jogo com o desenho na tela no mesmo lugar.", "Verificar colisão só no centro do objeto e deixar as bordas atravessarem."],
    quiz: [], mini: { titulo: "Mini projeto da Semana 11 — Protótipo de movimento (no papel + console)", descricao: "Um protótipo de movimento no console: um @ que se move num mapa com as teclas WASD, paredes que bloqueiam e uma moeda para coletar. É o seu jogo antes do jogo — a lógica pronta para levar para a Unity.", passos: ["Desenhe um mapa pequeno com # (parede), . (chão) e C (moeda).", "Mova o @ com WASD, sem atravessar paredes.", "Colete a moeda e mostre a pontuação.", "Desafio: adicione um inimigo que anda sozinho."], pc: true, desafio: "Desenhe o game loop deste protótipo num papel: entrada -> atualizar -> desenhar -> repetir. Guarde esse desenho para a semana 12." },
    licoes: [
      { id: "11.1", dia: 1, titulo: "Vetores: posição e movimento", objetivo: "Entender o que é um vetor (x, y), como ele guarda posição e direção, e por que jogos usam vetores para tudo.", pronto: false },
      { id: "11.2", dia: 2, titulo: "Game loop: Update e Draw", objetivo: "Entender o laço do jogo — ler entrada, atualizar o mundo, desenhar — repetido muitas vezes por segundo.", pronto: false },
      { id: "11.3", dia: 3, titulo: "Estado do jogo", objetivo: "Modelar estados (menu, jogando, pausa, fim de jogo) e trocar entre eles sem bagunçar o código.", pronto: false },
      { id: "11.4", dia: 4, titulo: "Eventos: quando algo acontece", objetivo: "Entender eventos (quando X acontece, faça Y) e por que eles desacoplam as partes do jogo.", pronto: false },
      { id: "11.5", dia: 5, titulo: "Colisão simples", objetivo: "Detectar quando dois retângulos se encostam e reagir (coletar, bater, bloquear).", pronto: false }
    ]
  },
  {
    n: 12, titulo: "Unity com C# e seu primeiro jogo 2D",
    subtitulo: "Da tela preta para a tela do jogo",
    objetivo: "No fim desta semana você cria um projeto Unity 2D com C#, move um personagem com o teclado, coleta moedas com colisão e tem um jogo 2D jogável — feito por você.",
    erros: ["Criar o projeto como 3D em vez de 2D e estranhar a câmera e os objetos.", "Esquecer de ligar o script C# ao GameObject na cena.", "Esquecer o Rigidbody2D ou o Collider2D e a colisão nunca acontecer.", "Esquecer de marcar o Collider da moeda como Is Trigger e o personagem empurrar a moeda em vez de coletar.", "Mover sem multiplicar por Time.deltaTime e o movimento ficar diferente em cada computador."],
    quiz: [], mini: { titulo: "Mini projeto da Semana 12 — Jogo 2D simples na Unity", descricao: "Seu primeiro jogo 2D na Unity: um personagem que anda com as setas/WASD, moedas que aparecem pelo mapa, colisão que coleta, placar e tela de fim quando todas as moedas são coletadas. O jogo final do curso.", passos: ["Crie o projeto Unity 2D e a cena principal.", "Crie o personagem com script C# e movimento por teclado.", "Adicione moedas com Collider2D em modo Trigger e placar.", "Mostre a tela de fim quando todas as moedas forem coletadas.", "Desafio: adicione um inimigo, um som e faça a build do jogo para mostrar para alguém."], pc: true, desafio: "Mostre o jogo para alguém e peça para essa pessoa jogar sem você explicar nada. Anote onde ela travou — isso é teste de jogo de verdade." },
    licoes: [
      { id: "12.1", dia: 1, titulo: "Instalando o Unity Hub e a Unity (2D) e criando o projeto", objetivo: "Baixar o Unity Hub, instalar a Unity 2022 LTS com o módulo 2D, criar o primeiro projeto 2D e entender a tela do editor (Hierarchy, Scene, Inspector e Project).", pronto: false },
      { id: "12.2", dia: 2, titulo: "GameObjects, cenas e scripts C#", objetivo: "Entender o que é um GameObject, o que é um componente e o que é uma cena, criar um script C# e ligar ele a um GameObject — e entender Start e Update.", pronto: false },
      { id: "12.3", dia: 3, titulo: "Movendo um personagem com o teclado", objetivo: "Ler as teclas com Input, mover o personagem com velocidade e Time.deltaTime, e limitar o movimento à tela.", pronto: false },
      { id: "12.4", dia: 4, titulo: "Colisão e coleta de moedas", objetivo: "Usar Collider2D e Rigidbody2D com Trigger para detectar a coleta, somar pontos e remover a moeda coletada.", pronto: false },
      { id: "12.5", dia: 5, titulo: "Finalizando e publicando seu jogo", objetivo: "Adicionar placar e tela de fim, fazer a build do jogo para PC e compartilhar com alguém.", pronto: false }
    ]
  }
  ]
};

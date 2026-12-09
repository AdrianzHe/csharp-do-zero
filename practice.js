/* C# do Zero — treino interativo (Semanas 1 a 3).
   Cada lição tem um "resumo" de 30 segundos e uma lista de exercícios que rodam dentro do app.
   Tipos de exercício:
     quiz     — escolha uma opção (pode ter código acima; "cod")
     lacuna   — complete os espaços "___" do código escolhendo a opção certa
     erro     — toque nas linhas do código que têm erro ("erradas": números de linha, começando em 1)
     ordenar  — toque nas linhas para colocá-las na ordem certa ("linhas" já vem na ordem certa)
     digitar  — escreva o código você mesma; o app confere ("aceita": respostas válidas)
   Tudo em português do Brasil. */
const PRATICA = {

  /* ================= SEMANA 1 ================= */
  "1.1": {
    resumo: `Programar é escrever passos claros, em ordem, para o computador seguir. Ele não adivinha: faz exatamente o que você escreveu. C# é a linguagem que a Unity usa para criar jogos.`,
    ex: [
      { t: "quiz", p: "Qual destas instruções um computador consegue seguir?",
        op: ["Faça um bolo gostoso", "Pegue 2 ovos", "Faça do jeito de sempre", "Misture até ficar bom"], certa: 1,
        exp: "Só “Pegue 2 ovos” é concreta. O computador não sabe o que é “gostoso” ou “bom”: você precisa dizer exatamente o que fazer." },
      { t: "ordenar", p: "Monte o “programa” de fazer café: coloque os passos na ordem certa.",
        linhas: ["Encher a chaleira com água", "Ligar a chaleira", "Esperar a água ferver", "Despejar a água no filtro", "Servir o café na xícara"],
        exp: "Programa é isso: uma lista de passos em ordem. Se trocar a ordem, o resultado muda (ou nem funciona)." },
      { t: "quiz", p: "Por que existe uma linguagem de programação?",
        op: ["Porque o computador só entende números e a linguagem é a ponte entre nós e ele", "Porque o computador entende português perfeitamente", "Para deixar o computador mais rápido", "Para desenhar as telas dos jogos"], certa: 0,
        exp: "Por dentro o computador só entende números. A linguagem é escrita de um jeito mais próximo do nosso e uma ferramenta traduz." },
      { t: "quiz", fixo: true, p: "Verdadeiro ou falso: se a instrução estiver incompleta, o computador adivinha o que você queria.",
        op: ["Verdadeiro", "Falso"], certa: 1,
        exp: "Falso. O computador faz exatamente o que está escrito, nada além. Por isso o passo a passo precisa ser claro." },
      { t: "quiz", p: "Qual ferramenta você vai usar no fim do curso para criar jogos com C#?",
        op: ["Unity", "Excel", "Word", "Paint"], certa: 0,
        exp: "A Unity usa C# como linguagem. O que você aprende aqui serve direto para criar jogos." }
    ]
  },

  "1.2": {
    resumo: `Você precisa de duas ferramentas: o .NET SDK (que roda programas C#) e o VS Code (o editor onde você escreve). Para confirmar que deu certo, digite no terminal: dotnet --version.`,
    ex: [
      { t: "quiz", p: "Para que serve o .NET SDK?",
        op: ["É o kit que cria e executa programas em C#", "É o editor onde escrevo o código", "É um jogo pronto", "É um antivírus"], certa: 0,
        exp: "SDK = kit de desenvolvimento. Sem ele, o computador não sabe rodar C#. O editor (VS Code) é outra ferramenta." },
      { t: "ordenar", p: "Coloque a instalação na ordem da lição.",
        linhas: ["Baixar o .NET SDK em dotnet.microsoft.com", "Instalar o .NET SDK", "Abrir o terminal e digitar dotnet --version", "Instalar o VS Code", "Instalar a extensão C# Dev Kit"],
        exp: "Primeiro o SDK e a conferência (dotnet --version). Depois o editor e a extensão que ajuda você a escrever C#." },
      { t: "digitar", p: "Escreva o comando que mostra a versão do .NET instalada.",
        aceita: [`dotnet --version`], saida: `8.0.100`, dica: "Começa com dotnet, depois um espaço e dois traços seguidos da palavra version.",
        exp: "Se aparecer um número como 8.0.100, o SDK está funcionando." },
      { t: "lacuna", p: "Complete o comando.", cod: `dotnet --___`,
        brancos: [{ op: ["version", "versao", "check", "help-me"], certa: 0 }],
        exp: "O comando é dotnet --version (em inglês)." },
      { t: "quiz", p: "Você instalou o SDK, digitou dotnet --version e apareceu “comando não encontrado”. O que fazer primeiro?",
        op: ["Fechar o terminal e abrir um novo", "Formatar o computador", "Instalar outra linguagem", "Desistir"], certa: 0,
        exp: "Quase sempre o terminal foi aberto antes do fim da instalação. Um terminal novo enxerga o SDK." }
    ]
  },

  "1.3": {
    resumo: `Console.WriteLine("texto"); escreve na tela. dotnet new console -o Nome cria o projeto, dotnet run executa. Todo comando termina com ponto e vírgula (;).`,
    ex: [
      { t: "digitar", p: "Escreva o comando que mostra Oi na tela.",
        aceita: [`Console.WriteLine("Oi");`], saida: `Oi`, dica: "Console, ponto, WriteLine, parênteses, o texto entre aspas duplas e o ; no fim.",
        exp: "Console = a tela do terminal; WriteLine = escreva uma linha; o texto vai entre aspas; ; fecha o comando." },
      { t: "lacuna", p: "Complete o comando.", cod: `Console.___("Oi");`,
        brancos: [{ op: ["WriteLine", "Writeline", "writeline", "Print"], certa: 0 }],
        exp: "O nome é WriteLine, com W e L maiúsculos. Em C# as maiúsculas importam." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `Console.WriteLine("Bom dia")\nConsole.WriteLine("Tudo bem?");`, erradas: [1],
        exp: "Faltou o ; no fim da linha 1. Quase todo comando em C# termina com ;." },
      { t: "ordenar", p: "Coloque os comandos na ordem para criar e rodar um programa.",
        linhas: ["dotnet new console -o OlaMundo", "cd OlaMundo", "dotnet run"],
        exp: "Cria o projeto, entra na pasta dele e só então roda. O dotnet run precisa ser dado dentro da pasta do projeto." },
      { t: "quiz", p: "O que faz o comando dotnet run?",
        op: ["Monta e executa o programa da pasta atual", "Cria um projeto novo", "Apaga o projeto", "Instala o VS Code"], certa: 0,
        exp: "dotnet run transforma o seu código em programa e já o executa." },
      { t: "digitar", p: "Escreva o comando que cria um projeto de console chamado Jogo.",
        aceita: [`dotnet new console -o Jogo`], saida: `The template "Console App" was created successfully.`, dica: "dotnet new console, depois -o e o nome do projeto.",
        exp: "-o vem de “output”: é o nome da pasta onde o projeto será criado." }
    ]
  },

  "1.4": {
    resumo: `Write escreve sem pular linha; WriteLine escreve e pula. // cria um comentário (o computador ignora). Maiúsculas importam. Quando der erro, leia o número da linha que a mensagem aponta.`,
    ex: [
      { t: "quiz", p: "O que aparece na tela?",
        cod: `Console.Write("A");\nConsole.Write("B");\nConsole.WriteLine("C");\nConsole.WriteLine("D");`,
        op: ["ABC e depois D na linha de baixo", "A, B, C e D, cada um numa linha", "ABCD tudo na mesma linha", "Dá erro"], certa: 0,
        exp: "Write não pula linha: A, B e C ficam juntos. O WriteLine de C pula, então D aparece embaixo." },
      { t: "erro", p: "Este programa tem 3 erros de digitação. Toque em todas as linhas com erro.",
        cod: `console.WriteLine("Oi");\nConsole.Writeline("Tudo?");\nConsole.WriteLine("Fim")`, erradas: [1, 2, 3],
        exp: "Linha 1: console deve ser Console. Linha 2: Writeline deve ser WriteLine. Linha 3: faltou o ;. Maiúsculas e ; importam." },
      { t: "digitar", p: "Escreva um comentário com o texto: feito por mim",
        aceita: [`// feito por mim`], dica: "Comentário começa com duas barras.",
        exp: "Tudo depois de // é só uma anotação para quem lê. O computador ignora." },
      { t: "quiz", p: "O que o computador faz com a linha // isto é um comentário ?",
        op: ["Ignora", "Executa", "Mostra na tela", "Dá erro"], certa: 0,
        exp: "Comentários servem para explicar o código para você mesma. O computador pula essa linha." },
      { t: "lacuna", p: "Complete para a frase aparecer toda na mesma linha: Olá, mundo!",
        cod: `Console.___("Olá, ");\nConsole.WriteLine("mundo!");`,
        brancos: [{ op: ["Write", "WriteLine", "Print", "Show"], certa: 0 }],
        exp: "Write não pula linha, então “mundo!” continua logo depois de “Olá, ”." }
    ]
  },

  "1.5": {
    resumo: `Antes de programar, escreva no papel o que o programa deve mostrar. Depois escreva uma linha de cada vez e rode sempre: se der erro, o problema está na última linha que você escreveu.`,
    ex: [
      { t: "ordenar", p: "Qual é o jeito certo de construir um programa? Coloque na ordem.",
        linhas: ["Escrever no papel o que o programa deve mostrar", "Escrever uma linha de código", "Rodar com dotnet run", "Corrigir o erro, se aparecer", "Escrever a próxima linha"],
        exp: "Passinho por passinho, testando a cada linha. Assim você sempre sabe onde está o problema." },
      { t: "quiz", p: "Deu erro ao rodar. Qual é o primeiro passo?",
        op: ["Ler a mensagem de erro e o número da linha", "Apagar tudo e recomeçar", "Reinstalar o .NET", "Pedir a resposta pronta"], certa: 0,
        exp: "A mensagem quase sempre diz a linha do problema. Comece por ela." },
      { t: "digitar", p: "Escreva as duas linhas que mostram Ana e depois Jogos, uma embaixo da outra.",
        aceita: [`Console.WriteLine("Ana");\nConsole.WriteLine("Jogos");`], saida: `Ana\nJogos`,
        dica: "São dois comandos WriteLine, um em cada linha.",
        exp: "Cada linha na tela = uma linha de WriteLine no código." },
      { t: "erro", p: "Este programa tem 2 erros. Toque nas linhas com erro.",
        cod: `Console.WriteLine("Nome: Ana");\nConsole.WriteLine("Idade: 28")\nConsole.WriteLine("Gosto de jogos);\nConsole.WriteLine("Quero criar um jogo");`, erradas: [2, 3],
        exp: "Linha 2: faltou o ;. Linha 3: faltou fechar as aspas depois de jogos." },
      { t: "quiz", p: "Por que escrever uma linha de cada vez e testar?",
        op: ["Se der erro, o problema está na última linha que escrevi", "Porque o computador só aceita uma linha por vez", "Para gastar mais tempo", "Não existe motivo"], certa: 0,
        exp: "Testar sempre faz o erro aparecer pequeno e fácil de achar, em vez de 50 linhas para investigar." }
    ]
  },

  /* ================= SEMANA 2 ================= */
  "2.1": {
    resumo: `Variável é uma caixa com nome que guarda uma informação. Escrevemos tipo + nome = valor; (por exemplo: int vidas = 3;). O = significa “guarde”. Depois dá para mudar o valor guardado.`,
    ex: [
      { t: "quiz", p: "O que é uma variável?",
        op: ["Um espaço com nome onde guardamos uma informação que pode mudar", "Um tipo de erro", "Um comando que apaga a tela", "Um programa pronto"], certa: 0,
        exp: "Pense numa caixa com etiqueta: o nome é a etiqueta e o valor é o que está dentro." },
      { t: "lacuna", p: "Complete para guardar o texto Ana.", cod: `string nome = ___;`,
        brancos: [{ op: [`"Ana"`, `Ana`, `'Ana'`, `(Ana)`], certa: 0 }],
        exp: `Texto (string) vai sempre entre aspas duplas: "Ana".` },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int vidas = 3;\nvidas = 5;\nConsole.WriteLine(vidas);`,
        op: ["3", "5", "8", "vidas"], certa: 1,
        exp: "A segunda linha troca o valor guardado: agora vidas vale 5." },
      { t: "digitar", p: "Escreva o comando que cria uma variável inteira chamada moedas com valor 10.",
        aceita: [`int moedas = 10;`], dica: "tipo, nome, =, valor e ;",
        exp: "int = número inteiro, moedas = nome, = guarda, 10 = valor." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `int idade = 28;\nstring nome = Ana;\nConsole.WriteLine(nome);`, erradas: [2],
        exp: `Faltaram as aspas: texto precisa ser "Ana". Sem aspas o C# acha que Ana é o nome de uma variável.` },
      { t: "quiz", p: "Qual é um bom nome de variável em C#?",
        op: ["nomeDoHeroi", "1heroi", "meu heroi", "heroi!"], certa: 0,
        exp: "Nome não pode começar com número, ter espaço nem símbolos como !. Use letras, e junte as palavras: nomeDoHeroi." }
    ]
  },

  "2.2": {
    resumo: `int guarda número inteiro (vidas, moedas). float guarda número com vírgula e termina com f (1.65f). string guarda texto entre aspas. bool guarda true ou false.`,
    ex: [
      { t: "lacuna", p: "Escolha o tipo certo para cada variável.",
        cod: `___ vidas = 3;\n___ velocidade = 2.5f;\n___ nome = "Ana";\n___ temChave = true;`,
        brancos: [
          { op: ["int", "float", "string", "bool"], certa: 0 },
          { op: ["int", "float", "string", "bool"], certa: 1 },
          { op: ["int", "float", "string", "bool"], certa: 2 },
          { op: ["int", "float", "string", "bool"], certa: 3 }
        ],
        exp: "int = inteiro, float = com vírgula (e f no fim), string = texto, bool = verdadeiro/falso." },
      { t: "quiz", p: "Qual tipo é o melhor para guardar a quantidade de moedas de um jogador?",
        op: ["int", "float", "string", "bool"], certa: 0,
        exp: "Moedas são contadas de um em um: número inteiro (int)." },
      { t: "erro", p: "Este código tem 2 erros. Toque nas linhas com erro.",
        cod: `int idade = 28;\nfloat altura = 1.65;\nbool temChave = "true";\nstring nome = "Ana";`, erradas: [2, 3],
        exp: `Linha 2: float precisa do f no fim (1.65f). Linha 3: bool usa true sem aspas; com aspas vira texto.` },
      { t: "digitar", p: "Escreva o comando que cria uma variável float chamada velocidade com valor 2.5.",
        aceita: [`float velocidade = 2.5f;`], dica: "Não esqueça o f depois do número.",
        exp: "O f diz ao C# que o número é float." },
      { t: "quiz", p: "Quais valores um bool pode ter?",
        op: ["true ou false", "qualquer número", "qualquer texto", "só 0"], certa: 0,
        exp: "bool só tem dois valores: true (verdadeiro) e false (falso). Ótimo para perguntas de sim ou não." },
      { t: "digitar", p: "Escreva o comando que cria uma variável bool chamada jogoComecou com valor false.",
        aceita: [`bool jogoComecou = false;`],
        exp: "Tudo minúsculo: true e false. Sem aspas." }
    ]
  },

  "2.3": {
    resumo: `Console.ReadLine() espera a pessoa digitar e devolve o que ela escreveu — sempre como texto. Para virar número, use int.Parse(...). Primeiro pergunte, depois leia.`,
    ex: [
      { t: "ordenar", p: "Monte o programa que pergunta o nome e cumprimenta.",
        linhas: [`Console.WriteLine("Qual é o seu nome?");`, `string nome = Console.ReadLine();`, `Console.WriteLine("Olá, " + nome);`],
        exp: "Pergunta, lê a resposta e guarda, depois usa. A ordem importa." },
      { t: "quiz", p: "Se a pessoa digita 28, o que o ReadLine devolve?",
        op: [`O texto "28"`, "O número 28", "Nada", "Um erro"], certa: 0,
        exp: "ReadLine sempre devolve texto, mesmo que pareça número. Para fazer contas, converta com int.Parse." },
      { t: "lacuna", p: "Complete para converter o texto digitado em número inteiro.",
        cod: `int idade = ___.Parse(Console.ReadLine());`,
        brancos: [{ op: ["int", "Int", "number", "parse"], certa: 0 }],
        exp: "int.Parse transforma o texto em número inteiro." },
      { t: "digitar", p: "Escreva o comando que lê o que a pessoa digita e guarda na variável string nome.",
        aceita: [`string nome = Console.ReadLine();`], dica: "string nome = e depois Console.ReadLine();",
        exp: "Lê o texto digitado e guarda em nome." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `Console.WriteLine("Idade?");\nint idade = Console.ReadLine();\nConsole.WriteLine(idade);`, erradas: [2],
        exp: "ReadLine devolve texto, e int guarda número. Falta o int.Parse: int idade = int.Parse(Console.ReadLine());" },
      { t: "quiz", p: "O programa pede um número, mas a pessoa digita abc e o código usa int.Parse. O que acontece?",
        op: ["O programa para com um erro", "Vira o número 0 sozinho", "O programa adivinha o número", "Nada, segue normal"], certa: 0,
        exp: "O C# não consegue transformar letras em número e o programa quebra. Mais adiante você vai aprender a evitar isso." }
    ]
  },

  "2.4": {
    resumo: `Contas: + - * / e % (resto). Com dois int, a divisão corta o que vem depois da vírgula (7 / 2 = 3). Para frases com variáveis dentro: $"Olá, {nome}".`,
    ex: [
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int a = 7;\nint b = 2;\nConsole.WriteLine(a / b);`,
        op: ["3", "3.5", "4", "2"], certa: 0,
        exp: "Divisão de dois inteiros corta a parte decimal: 7 / 2 dá 3." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `Console.WriteLine(7 % 2);`,
        op: ["1", "3", "3.5", "0"], certa: 0,
        exp: "% dá o resto da divisão. 7 dividido por 2 dá 3 e sobra 1." },
      { t: "digitar", p: `Existe a variável nome. Escreva o comando que mostra: Olá, (nome)! usando interpolação.`,
        aceita: [`Console.WriteLine($"Olá, {nome}!");`], saida: `Olá, Ana!`, dica: "Coloque $ antes das aspas e a variável entre chaves.",
        exp: "O $ antes das aspas liga a interpolação: o que está entre { } vira o valor da variável." },
      { t: "lacuna", p: "Complete para a variável aparecer dentro da frase.",
        cod: `Console.WriteLine(___"Você tem {idade} anos.");`,
        brancos: [{ op: [`$`, `@`, `#`, `%`], certa: 0 }],
        exp: "O $ antes das aspas faz o C# trocar {idade} pelo valor da variável." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `int idade = 20;\nint futura = idade + 10;\nConsole.WriteLine("Daqui a 10 anos: {futura}");`, erradas: [3],
        exp: "Faltou o $ antes das aspas. Sem ele, a tela mostra literalmente {futura}." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int x = 10;\nx = x + 5;\nConsole.WriteLine(x);`,
        op: ["15", "10", "5", "x"], certa: 0,
        exp: "x + 5 vale 15, e esse valor é guardado de volta em x." }
    ]
  },

  "2.5": {
    resumo: `Um programa que conversa segue sempre a mesma receita: perguntar, ler a resposta, guardar, calcular (se precisar) e mostrar o resultado. Teste com valores diferentes.`,
    ex: [
      { t: "ordenar", p: "Monte o programa que calcula a idade do cachorro em anos humanos (×7).",
        linhas: [`Console.WriteLine("Idade do cachorro?");`, `int idade = int.Parse(Console.ReadLine());`, `int humana = idade * 7;`, `Console.WriteLine($"Em anos humanos: {humana}");`],
        exp: "Perguntar, ler e converter, calcular e mostrar." },
      { t: "digitar", p: "Existem as variáveis int preco e quantidade. Guarde a multiplicação delas em uma nova variável int chamada total.",
        aceita: [`int total = preco * quantidade;`, `int total = quantidade * preco;`], dica: "O símbolo de multiplicar é *.",
        exp: "int total = preco * quantidade; guarda o resultado da conta." },
      { t: "quiz", p: "Por que testar o programa com valores diferentes?",
        op: ["Para ter certeza de que funciona de verdade, e não só com um exemplo", "Porque o computador muda de ideia", "Não precisa testar", "Para o programa ficar mais rápido"], certa: 0,
        exp: "Um valor só pode funcionar por coincidência. Vários valores mostram erros escondidos." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `Console.WriteLine("Moedas?");\nint moedas = int.Parse(Console.ReadLine());\nint gemas = moedas / 10\nConsole.WriteLine($"Gemas: {gemas}");`, erradas: [3],
        exp: "Faltou o ; no fim da linha 3." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int moedas = 25;\nint gemas = moedas / 10;\nConsole.WriteLine(gemas);`,
        op: ["2", "2.5", "3", "10"], certa: 0,
        exp: "25 / 10 com inteiros dá 2: a parte decimal é cortada." }
    ]
  },

  /* ================= SEMANA 3 ================= */
  "3.1": {
    resumo: `Condição é uma pergunta com resposta true ou false. == compara (igual?), enquanto = guarda um valor. Também existem !=, <, >, <= e >=.`,
    ex: [
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int idade = 20;\nConsole.WriteLine(idade >= 18);`,
        op: ["True", "False", "18", "Erro"], certa: 0,
        exp: "20 é maior ou igual a 18, então a condição é verdadeira: True." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `Console.WriteLine(5 != 5);`,
        op: ["False", "True", "5", "Erro"], certa: 0,
        exp: "!= significa “é diferente de”. 5 não é diferente de 5, então False." },
      { t: "lacuna", p: "Complete para comparar se os dois números são iguais.",
        cod: `bool igual = 10 ___ 10;`,
        brancos: [{ op: ["==", "=", "!=", ">"], certa: 0 }],
        exp: "== compara. Um único = guarda um valor." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `int vidas = 3;\nbool morto = vidas = 0;\nConsole.WriteLine(morto);`, erradas: [2],
        exp: "Para comparar, use ==. O = sozinho tenta guardar o valor em vez de perguntar se é igual." },
      { t: "digitar", p: "Existe a variável int idade. Escreva o comando que guarda em uma variável bool chamada podeEntrar se idade é maior ou igual a 18.",
        aceita: [`bool podeEntrar = idade >= 18;`], dica: "bool podeEntrar = e depois a comparação.",
        exp: "A comparação devolve true ou false, e o bool guarda esse resultado." },
      { t: "quiz", p: "Qual a diferença entre = e == ?",
        op: ["= guarda um valor; == compara dois valores", "São iguais", "= compara; == guarda", "== só serve para texto"], certa: 0,
        exp: "Este é um dos erros mais comuns de iniciantes. = guarda, == pergunta “é igual?”." }
    ]
  },

  "3.2": {
    resumo: `if (condição) { ... } roda o bloco só quando a condição é verdadeira. else { ... } é o caminho contrário. Só um dos dois blocos roda. Use sempre as chaves { }.`,
    ex: [
      { t: "ordenar", p: "Monte o if/else: aprovado se a nota for 6 ou mais.",
        linhas: ["if (nota >= 6)", "{", `Console.WriteLine("Aprovado");`, "}", "else", "{", `Console.WriteLine("Reprovado");`, "}"],
        exp: "if com a condição, o bloco entre chaves, depois else com o outro bloco." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int pontos = 5;\nif (pontos > 10)\n{\n    Console.WriteLine("A");\n}\nelse\n{\n    Console.WriteLine("B");\n}`,
        op: ["B", "A", "A e B", "Nada"], certa: 0,
        exp: "5 não é maior que 10, então a condição é falsa e roda o else." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `int vidas = 0;\nif vidas == 0\n{\n    Console.WriteLine("Game over");\n}`, erradas: [2],
        exp: "A condição do if precisa ficar entre parênteses: if (vidas == 0)." },
      { t: "digitar", p: `Escreva: se vidas for igual a 0, mostrar Fim. (Use as chaves { }.)`,
        aceita: [`if (vidas == 0) { Console.WriteLine("Fim"); }`], dica: `if (condição) { comando; }`,
        exp: "if (vidas == 0) abre a decisão; o comando fica entre chaves." },
      { t: "lacuna", p: "Complete para valer “maior ou igual a 18”.",
        cod: `if (idade ___ 18)`,
        brancos: [{ op: [">=", "=>", "=", "==="], certa: 0 }],
        exp: ">= é “maior ou igual”. => não existe como comparação em C#." },
      { t: "quiz", p: "Quando o bloco do else executa?",
        op: ["Quando a condição do if é falsa", "Sempre", "Quando a condição do if é verdadeira", "Nunca"], certa: 0,
        exp: "else é o caminho contrário: roda quando o if não deu certo." }
    ]
  },

  "3.3": {
    resumo: `else if testa mais uma condição quando a anterior foi falsa — o primeiro bloco verdadeiro roda e o resto é ignorado, então a ordem importa. && significa E (as duas precisam ser verdadeiras) e || significa OU (basta uma).`,
    ex: [
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int nota = 7;\nif (nota >= 9)\n{\n    Console.WriteLine("Excelente");\n}\nelse if (nota >= 6)\n{\n    Console.WriteLine("Aprovado");\n}\nelse\n{\n    Console.WriteLine("Reprovado");\n}`,
        op: ["Aprovado", "Excelente", "Reprovado", "Aprovado e Excelente"], certa: 0,
        exp: "7 não é >= 9, mas é >= 6: o segundo bloco roda e o resto é ignorado." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `Console.WriteLine(true && false);`,
        op: ["False", "True", "Erro", "Nada"], certa: 0,
        exp: "&& exige que as DUAS sejam verdadeiras. Uma é false, então o resultado é False." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `Console.WriteLine(true || false);`,
        op: ["True", "False", "Erro", "Nada"], certa: 0,
        exp: "|| basta que UMA seja verdadeira. Uma é true, então o resultado é True." },
      { t: "lacuna", p: "Complete: pode dirigir se for maior de idade E tiver carteira.",
        cod: `if (idade >= 18 ___ temCarteira)`,
        brancos: [{ op: ["&&", "||", "and", "e"], certa: 0 }],
        exp: "&& é o “E” do C#." },
      { t: "quiz", p: "Qual texto aparece quando a nota é 10?",
        cod: `int nota = 10;\nif (nota >= 6)\n{\n    Console.WriteLine("Aprovado");\n}\nelse if (nota >= 9)\n{\n    Console.WriteLine("Excelente");\n}`,
        op: ["Aprovado", "Excelente", "Os dois", "Nenhum"], certa: 0,
        exp: "A ordem importa! 10 já passa no primeiro if (>= 6), então o else if nem é testado. O teste mais exigente (>= 9) deveria vir primeiro." },
      { t: "digitar", p: "Escreva só a linha do if: idade maior ou igual a 12 E altura maior ou igual a 1.40f.",
        aceita: [`if (idade >= 12 && altura >= 1.40f)`, `if (idade >= 12 && altura >= 1.4f)`], dica: "if ( condição1 && condição2 )",
        exp: "As duas condições ficam dentro do mesmo parêntese, ligadas por &&." }
    ]
  },

  "3.4": {
    resumo: `switch escolhe entre opções fixas: case 1: ... break; para cada opção, e default: para quando nenhuma combina. Sem o break, o programa continua no próximo case.`,
    ex: [
      { t: "ordenar", p: "Monte o switch de um menu.",
        linhas: ["switch (opcao)", "{", "case 1:", `Console.WriteLine("Jogar");`, "break;", "default:", `Console.WriteLine("Inválido");`, "break;", "}"],
        exp: "switch abre, cada case termina com break, o default fica no fim e a chave fecha." },
      { t: "lacuna", p: "Complete o comando que encerra o case.",
        cod: `case 1:\n    Console.WriteLine("Jogar");\n    ___;`,
        brancos: [{ op: ["break", "stop", "end", "exit"], certa: 0 }],
        exp: "break encerra o case. Sem ele, o próximo case também executaria." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int opcao = 2;\nswitch (opcao)\n{\n    case 1:\n        Console.WriteLine("Jogar");\n        break;\n    case 2:\n        Console.WriteLine("Regras");\n        break;\n    default:\n        Console.WriteLine("Inválido");\n        break;\n}`,
        op: ["Regras", "Jogar", "Inválido", "Nada"], certa: 0,
        exp: "opcao vale 2, então roda o case 2." },
      { t: "quiz", p: "Para que serve o default?",
        op: ["Roda quando nenhum case combina com o valor", "Roda sempre primeiro", "Apaga o programa", "Repete o switch"], certa: 0,
        exp: "É o “senão” do switch. Ótimo para a mensagem “Opção inválida”." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `switch (opcao)\n{\n    case 1:\n        Console.WriteLine("Jogar");\n        break;\n    Case 2:\n        Console.WriteLine("Sair");\n        break;\n}`, erradas: [6],
        exp: "case é tudo minúsculo. Case com C maiúsculo não é entendido." },
      { t: "digitar", p: "Escreva a linha que começa o caso do número 3 dentro de um switch.",
        aceita: [`case 3:`], dica: "case, um espaço, o número e dois pontos.",
        exp: "case 3: significa “se o valor for 3”." }
    ]
  },

  "3.5": {
    resumo: `Para juntar tudo: valide antes de calcular, combine regras com &&, use if e else, e teste os casos de limite (por exemplo, exatamente 18) além dos casos óbvios.`,
    ex: [
      { t: "digitar", p: `Escreva: se idade >= 18 E temConvite, mostrar "Pode entrar!", senão mostrar "Nao pode entrar.". (Use chaves.)`,
        aceita: [`if (idade >= 18 && temConvite) { Console.WriteLine("Pode entrar!"); } else { Console.WriteLine("Nao pode entrar."); }`],
        dica: `if (A && B) { comando; } else { comando; }`,
        exp: "Uma condição com &&, um if e um else: tudo que você aprendeu nesta semana junto." },
      { t: "ordenar", p: "Monte o programa que decide se a pessoa pode entrar na montanha-russa (idade de 12 ou mais).",
        linhas: [`Console.WriteLine("Idade?");`, `int idade = int.Parse(Console.ReadLine());`, "if (idade >= 12)", "{", `Console.WriteLine("Pode entrar");`, "}", "else", "{", `Console.WriteLine("Ainda não");`, "}"],
        exp: "Pergunta, lê, converte, e só depois decide com if/else." },
      { t: "quiz", p: "Por que validar antes de calcular?",
        op: ["Para o programa não quebrar com valores que não fazem sentido", "Para o programa ficar mais lento", "Porque o C# obriga", "Não existe motivo"], certa: 0,
        exp: "Por exemplo, dividir por zero ou aceitar idade negativa. Verificar antes evita erros." },
      { t: "quiz", p: "O que aparece na tela?",
        cod: `int idade = 15;\nbool temConvite = true;\nif (idade >= 18 && temConvite)\n{\n    Console.WriteLine("Pode entrar!");\n}\nelse\n{\n    Console.WriteLine("Não pode entrar.");\n}`,
        op: ["Não pode entrar.", "Pode entrar!", "Nada", "Erro"], certa: 0,
        exp: "idade >= 18 é falso. Com &&, basta uma falsa para o if falhar: roda o else." },
      { t: "quiz", p: "Qual valor é importante testar numa regra “pode entrar se tiver 18 anos ou mais”?",
        op: ["Exatamente 18", "Só 100", "Só 5", "Nenhum, tanto faz"], certa: 0,
        exp: "O limite exato (18) é onde os erros se escondem: >= ou > faz toda a diferença." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `int idade = 12;\nif (idade >= 12 && idade <= 17)\n{\n    Console.WriteLine("Adolescente")\n}`, erradas: [4],
        exp: "Faltou o ; no fim do WriteLine." }
    ]
  }
};

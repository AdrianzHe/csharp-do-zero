# C# do Zero — até o seu primeiro jogo

Aprenda C# do zero absoluto, em português, no PC e no iPhone — até criar jogos com Unity.

## Novidade: aprender fazendo (versão com treino interativo)

Cada lição agora é **resumo de 30 segundos + treino de 5 a 6 exercícios** que o próprio app corrige na hora. A explicação longa continua lá, mas fechada (abra só se travar).

- **Tipos de exercício:** quiz com código, completar o código, achar a linha com erro, ordenar as linhas e **digitar o código você mesma** (o app confere, ignora espaços extras e aceita as aspas “curvas” do teclado do iPhone).
- **85 exercícios** nas Semanas 1 a 3. Errou? Dá para tentar de novo; depois de 2 erros aparece "Ver a resposta".
- **Aquecimento de hoje (5 min):** 6 exercícios sorteados do que você já viu. Os que você errou voltam primeiro, e os que você acertou voltam depois de 1, 2, 4, 8 e 15 dias. É a repetição espaçada.
- **Desafio relâmpago:** 60 segundos de perguntas rápidas, com recorde.
- **Pontos (XP), nível e sequência de dias seguidos.**
- Os exercícios de escrever programa completo no VS Code continuam, no bloco "Desafio no PC (opcional)".

> Importante: o app **confere as respostas**, mas não executa C# de verdade. Os mini projetos de cada semana você ainda roda no VS Code com `dotnet run`.


- **12 semanas**, 45 a 60 minutos por dia, 6 dias por semana: 5 dias de lição + 1 dia de revisão, prova e mini projeto.
- **Semanas 1 a 3 completas:** primeiro programa, variáveis e decisões (if, else, switch).
- **Semanas 4 a 12 no menu:** título e objetivo de cada lição — peça a próxima semana quando terminar a anterior.
- **Modo escuro em tudo**, progresso salvo no aparelho, revisão espaçada (1, 3 e 7 dias), flashcards, caderno de erros, provas de 5 questões e exportar/importar progresso.
- **PWA instalável e offline:** depois do primeiro carregamento, funciona sem internet.

## O que tem nesta pasta

| Arquivo | Para que serve |
|---|---|
| `index.html` | A página principal — abra este arquivo |
| `styles.css` | O visual (só modo escuro) |
| `app.js` | O funcionamento: progresso, quiz, flashcards, revisão, exportar/importar |
| `data.js` | O conteúdo do curso (lições, provas, mini projetos) |
| `practice.js` | Os exercícios interativos de cada lição |
| `manifest.json` | Deixa o site virar um app instalável |
| `service-worker.js` | Faz o site funcionar offline |
| `icon.svg`, `icon-192.png`, `icon-512.png` | Ícones do app |

Não precisa instalar nada nem ter servidor. É só abrir o `index.html`.

## Como usar no computador

1. Baixe esta pasta.
2. Dê dois cliques em `index.html` — o curso abre no navegador.
3. Para publicar depois, siga o passo a passo abaixo.

> Dica: se abrir direto do arquivo e o navegador bloquear alguma coisa, rode um servidor local simples na pasta: `python3 -m http.server 8000` e abra `http://localhost:8000`.

## Como publicar de graça (GitHub Pages)

1. Crie uma conta no GitHub (github.com) e crie um repositório novo, por exemplo `csharp-do-zero`.
2. Envie todos os arquivos desta pasta para o repositório (botão **Add file → Upload files**).
3. Vá em **Settings → Pages**.
4. Em **Branch**, escolha `main` e a pasta `/ (root)`. Salve.
5. Aguarde 1 a 2 minutos. O endereço aparece na mesma tela, algo como `https://seu-usuario.github.io/csharp-do-zero/`.
6. Abra esse endereço no PC e no iPhone — é o seu curso no ar.

## Como publicar de graça (Netlify — ainda mais rápido)

1. Acesse app.netlify.com e crie uma conta.
2. Arraste a pasta do projeto para a área **Drag and drop your site folder here**.
3. Pronto: o Netlify dá um endereço na hora. Você pode trocar o nome do endereço em **Site settings → Change site name**.

## Como instalar no iPhone (Safari)

1. Abra o endereço do curso no **Safari** (precisa ser o Safari, não outro navegador).
2. Toque no botão **Compartilhar** (o quadrado com a seta para cima, na barra inferior).
3. Role a lista e toque em **Adicionar à Tela de Início**.
4. Toque em **Adicionar**.
5. O ícone **C# do Zero** aparece na tela inicial, como um app. Toque nele para abrir — e ele funciona offline depois do primeiro carregamento.

## Como levar o progresso do PC para o iPhone (e vice-versa)

1. No aparelho onde você já estudou, abra o menu → **Exportar / importar progresso**.
2. Toque em **Copiar código** (ou baixe o arquivo JSON) e envie para você mesma — por e-mail, WhatsApp ou AirDrop.
3. No outro aparelho, abra o curso, vá em **Exportar / importar progresso**, cole o código e toque em **Importar código colado** (ou escolha o arquivo JSON).
4. Pronto: lições concluídas, notas do caderno e notas das provas aparecem no outro aparelho.

## Como pedir as próximas semanas

As Semanas 1 a 3 estão completas. As Semanas 4 a 12 já estão no menu com título e objetivo de cada lição.

Quando terminar a Semana 3, diga ao assistente:

> **“Me entrega a Semana 4 completa”**

Você recebe o `data.js` atualizado com as 5 lições completas, a prova de 5 questões, os erros comuns e o mini projeto da Semana 4. É só substituir o arquivo e recarregar a página — seu progresso é mantido.

Repita para as Semanas 5, 6, 7… até a 12. No fim, você terá o curso completo no mesmo endereço.

## Mini projetos (em ordem)

1. Semana 1 — Programa de apresentação
2. Semana 2 — Sobre mim (interativo)
3. Semana 3 — Calculadora com menu
4. Semana 4 — Adivinhe o número
5. Semana 6 — Jogo da velha (+ marco: jogo de texto sem consultar a solução)
6. Semana 7 — Ficha de personagem
7. Semana 8 — Batalha por turnos
8. Semana 10 — Jogo de texto com inventário e salas
9. Semana 11 — Protótipo de movimento
10. Semana 12 — Jogo 2D simples na Unity

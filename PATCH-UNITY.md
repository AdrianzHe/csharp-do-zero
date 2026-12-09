# Patch de atualização — Semana 12 agora é Unity (não Godot)

**Versão do patch:** Unity — Semana 12
**Data:** 2026-12-09
**O que muda:** só o destino final do curso. Todo o resto (Semanas 1 a 11, ritmo, provas, mini projetos, progresso) continua igual.

## O que mudou

- **Semana 12:** era “Godot 4 com C# e seu primeiro jogo 2D” → agora é **“Unity com C# e seu primeiro jogo 2D”**.
- **Mini projeto final:** era “Jogo 2D simples na Godot” → agora é **“Jogo 2D simples na Unity”** (personagem com WASD/setas, moedas com Collider2D em modo Trigger, placar e tela de fim).
- **Lições da Semana 12 (estrutura, ainda “em breve”):**
  - 12.1 — Instalando o Unity Hub e a Unity (2D) e criando o projeto
  - 12.2 — GameObjects, cenas e scripts C# (Start e Update)
  - 12.3 — Movendo um personagem com o teclado (Input + Time.deltaTime)
  - 12.4 — Colisão e coleta de moedas (Collider2D + Rigidbody2D + Trigger)
  - 12.5 — Finalizando e publicando seu jogo (placar, tela de fim e build para PC)
- **Erros comuns da Semana 12** atualizados para a Unity: criar o projeto como 3D em vez de 2D, esquecer de ligar o script ao GameObject, esquecer Rigidbody2D/Collider2D, esquecer o Is Trigger da moeda e mover sem Time.deltaTime.
- **Semana 11** agora diz “antes de abrir a Unity” e o protótipo de movimento é “a lógica pronta para levar para a Unity”.
- **Lição 1.1** agora explica o C# como a linguagem da Unity, sem mencionar a Godot.
- Não sobrou nenhuma menção à Godot no conteúdo do curso (lições, app, textos e README) — só este arquivo de patch menciona a Godot, para explicar a troca.
- O cache offline subiu para `csharp-do-zero-v2-unity`, para quem já abriu a versão antiga receber a nova.

## O que NÃO muda

- Semanas 1 a 3 continuam completas e iguais.
- Semanas 4 a 11 continuam com a mesma estrutura.
- Seu progresso **não se perde**: ele fica salvo no navegador (localStorage), não dentro destes arquivos. Trocar os arquivos não apaga lições concluídas, notas nem provas.
- Quando chegar na Semana 12, peça **“Me entrega a Semana 12 completa”** e você recebe as 5 lições completas **na Unity**, com prova, erros comuns e mini projeto.

## Como aplicar o patch (escolha 1 opção)

### Opção A — a mais simples (recomendada)
Baixe o ZIP novo (`csharp-do-zero-unity.zip`), descompacte e use essa pasta no lugar da antiga. Se já publicou no GitHub Pages ou Netlify, suba os arquivos novos por cima dos antigos.

### Opção B — só trocar os arquivos que mudaram
Substitua estes arquivos na sua pasta do projeto pelos novos:
- `data.js` (Semana 12, Semana 11 e Lição 1.1)
- `app.js` (textos da tela inicial)
- `index.html` (descrição)
- `manifest.json` (descrição)
- `service-worker.js` (versão do cache)
- `README.md` (lista de mini projetos)

Depois recarregue a página. Se o navegador mostrar a Semana 12 antiga, faça um refresh forçado: no PC, `Ctrl + Shift + R` (Windows/Linux) ou `Cmd + Shift + R` (Mac); no iPhone, feche o app da tela inicial e abra de novo.

## Arquivos alterados neste patch
`data.js`, `app.js`, `index.html`, `manifest.json`, `service-worker.js`, `README.md` + este arquivo `PATCH-UNITY.md`.

/* C# do Zero — app. Tudo em modo escuro, sem servidor.
   Progresso em localStorage + exportar/importar JSON.
   Revisão espaçada: 1, 3 e 7 dias depois de concluir a lição. */
(function () {
  "use strict";
  var KEY = "csharp-zero-v1";
  var INTERVALS = [1, 3, 7]; // dias
  var state = load();
  var quizState = {}; // semana -> {answers: [], done: bool}
  var flashState = { week: "all", idx: 0, flipped: false, order: [] };

  function blank() {
    return { completed: {}, reviews: {}, notes: {}, quiz: {}, miniDone: {},
      ex: {}, xp: 0, streak: { last: null, count: 0 }, treino: {}, warm: null, best: 0, fer: null };
  }
  function ensure(s) {
    var b = blank();
    Object.keys(b).forEach(function (k) { if (s[k] === undefined || s[k] === null) s[k] = b[k]; });
    return s;
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      return ensure(JSON.parse(raw));
    } catch (e) { return blank(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} renderProgressMini(); }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function isMobile() {
    try { return (typeof window.matchMedia === "function" && window.matchMedia("(max-width: 860px)").matches) || "ontouchstart" in window; }
    catch (e) { return false; }
  }
  function todayStr(d) { var t = d || new Date(); return t.toISOString().slice(0, 10); }
  function addDays(iso, n) { var d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  function allLessons() { return CURSO.semanas.flatMap(function (w) { return w.licoes; }); }
  function readyLessons() { return allLessons().filter(function (l) { return l.pronto !== false; }); }
  function findLesson(id) {
    for (var i = 0; i < CURSO.semanas.length; i++) {
      var w = CURSO.semanas[i];
      for (var j = 0; j < w.licoes.length; j++) if (w.licoes[j].id === id) return { week: w, lesson: w.licoes[j] };
    }
    return null;
  }
  function findWeek(n) { return CURSO.semanas.find(function (w) { return w.n === n; }); }
  function isDone(id) { return !!state.completed[id]; }
  function toggleDone(id) {
    if (state.completed[id]) { delete state.completed[id]; delete state.reviews[id]; }
    else { state.completed[id] = todayStr(); if (!state.reviews[id]) state.reviews[id] = []; }
    save(); renderSidebar();
  }
  // Revisão espaçada
  function reviewStage(id) { return (state.reviews[id] || []).length; }
  function nextDue(id) {
    if (!state.completed[id]) return null;
    var stage = reviewStage(id);
    if (stage >= INTERVALS.length) return null; // dominada
    var base = stage === 0 ? state.completed[id] : state.reviews[id][state.reviews[id].length - 1];
    return addDays(base, INTERVALS[stage]);
  }
  function dueList() {
    var today = todayStr();
    return readyLessons().filter(function (l) { return isDone(l.id) && nextDue(l.id) && nextDue(l.id) <= today; });
  }
  function upcomingList() {
    var today = todayStr();
    return readyLessons().filter(function (l) { return isDone(l.id) && nextDue(l.id) && nextDue(l.id) > today; })
      .sort(function (a, b) { return nextDue(a.id) < nextDue(b.id) ? -1 : 1; });
  }
  function markReviewed(id) {
    if (!state.reviews[id]) state.reviews[id] = [];
    state.reviews[id].push(todayStr());
    save(); renderSidebar();
  }

  // Destaque simples de sintaxe C#
  function highlight(code) {
    var e = esc(code);
    var re = /(\/\/[^\n]*)|(&quot;(?:[^&]|&(?!quot;))*?&quot;)|\b(using|namespace|class|public|private|void|int|float|double|string|bool|var|new|if|else|switch|case|default|break|for|while|foreach|in|return|true|false|static)\b|\b(\d+(?:\.\d+)?f?)\b/g;
    return e.replace(re, function (m, com, str, kw, num) {
      if (com) return '<span class="tok-c">' + com + "</span>";
      if (str) return '<span class="tok-s">' + str + "</span>";
      if (kw) return '<span class="tok-k">' + kw + "</span>";
      if (num) return '<span class="tok-n">' + num + "</span>";
      return m;
    });
  }
  function codeBlock(title, code, obs) {
    return '<div class="card"><h3>' + esc(title) + '</h3><pre><code>' + highlight(code) + "</code></pre>" +
      (obs ? '<p class="muted small">' + esc(obs) + "</p>" : "") + "</div>";
  }

  // ---------- Menu lateral ----------
  function renderSidebar() {
    var sb = $("sidebar");
    var html = '<input class="nav-search" id="navSearch" type="text" placeholder="Buscar lição… (ex.: switch)" aria-label="Buscar lição">';
    html += '<button class="nav-item" data-go="home">🏠 Início e progresso</button>';
    html += '<button class="nav-item" data-go="aquecimento">🔥 Aquecimento de hoje <span class="badge">' + (state.warm === todayStr() ? "feito ✓" : "5 min") + '</span></button>';
    html += '<button class="nav-item" data-go="relampago">⚡ Desafio relâmpago</button>';
    html += '<button class="nav-item" data-go="ferramenta">🧭 Qual ferramenta?</button>';
    html += '<button class="nav-item" data-go="mapa">🗺️ Mapa de ferramentas</button>';
    html += '<button class="nav-item" data-go="revisao">🔁 Revisão espaçada <span class="badge">' + dueList().length + ' para hoje</span></button>';
    html += '<button class="nav-item" data-go="flash">🃏 Flashcards</button>';
    html += '<button class="nav-item" data-go="caderno">📓 Caderno de erros</button>';
    html += '<button class="nav-item" data-go="progresso">💾 Exportar / importar progresso</button>';
    html += '<hr class="sep">';
    CURSO.semanas.forEach(function (w) {
      var done = w.licoes.filter(function (l) { return isDone(l.id); }).length;
      var ready = w.licoes.filter(function (l) { return l.pronto !== false; }).length;
      html += '<button class="week-head" data-week="' + w.n + '"><span><span class="n">Semana ' + w.n + '</span> — ' + esc(w.titulo) + '</span><span class="muted small">' + done + "/" + w.licoes.length + "</span></button>";
      html += '<div class="week-lessons" data-lessons="' + w.n + '">';
      w.licoes.forEach(function (l) {
        var soon = l.pronto === false;
        html += '<button class="lesson-link ' + (isDone(l.id) ? "done " : "") + (soon ? "soon" : "") + '" data-lesson="' + l.id + '"><span class="check">' + (isDone(l.id) ? "✓" : "") + "</span><span>" + esc(l.titulo) + (soon ? ' <span class="badge">em breve</span>' : "") + "</span></button>";
      });
      html += '<button class="lesson-link" data-review="' + w.n + '"><span class="check">★</span><span>Revisão da semana' + (w.mini ? " + mini projeto" : " + prova") + "</span></button>";
      html += "</div>";
    });
    html += '<p class="muted small" style="padding:12px 8px">Semanas 1 a 3 completas. Semanas 4 a 12 já estão no menu com título e objetivo — peça a próxima semana quando terminar a anterior.</p>';
    sb.innerHTML = html;
    var search = $("navSearch");
    if (search) search.addEventListener("input", function () {
      var q = search.value.toLowerCase();
      document.querySelectorAll(".lesson-link[data-lesson]").forEach(function (el) {
        el.style.display = el.textContent.toLowerCase().indexOf(q) === -1 ? "none" : "";
      });
    });
    sb.querySelectorAll("[data-go]").forEach(function (el) { el.addEventListener("click", function () { go(el.getAttribute("data-go")); closeMenu(); }); });
    sb.querySelectorAll("[data-lesson]").forEach(function (el) { el.addEventListener("click", function () { go("licao/" + el.getAttribute("data-lesson")); closeMenu(); }); });
    sb.querySelectorAll("[data-review]").forEach(function (el) { el.addEventListener("click", function () { go("semana/" + el.getAttribute("data-review")); closeMenu(); }); });
    sb.querySelectorAll("[data-week]").forEach(function (el) { el.addEventListener("click", function () { go("semana/" + el.getAttribute("data-week")); closeMenu(); }); });
    renderProgressMini();
  }
  function renderProgressMini() {
    var el = $("progressMini");
    if (el) el.textContent = "🔥 " + streakNow() + " · Nv " + levelOf(state.xp) + " · " + state.xp + " XP";
  }

  // ---------- Navegação ----------
  function go(route) { location.hash = "#/" + route; }
  function closeMenu() {
    $("sidebar").classList.remove("open"); $("scrim").classList.add("hidden");
    $("hamburger").setAttribute("aria-expanded", "false");
  }
  function route() {
    stopRelampago();
    var h = location.hash.replace(/^#\/?/, "");
    if (!h) return renderHome();
    var parts = h.split("/");
    if (parts[0] === "aquecimento") return renderAquecimento();
    if (parts[0] === "relampago") return renderRelampago();
    if (parts[0] === "ferramenta") return renderFerramenta();
    if (parts[0] === "mapa") return renderMapa();
    if (parts[0] === "licao") return renderLesson(parts[1]);
    if (parts[0] === "semana") return renderWeek(parseInt(parts[1], 10));
    if (parts[0] === "revisao") return renderRevisao();
    if (parts[0] === "flash") return renderFlashcards();
    if (parts[0] === "caderno") return renderCaderno();
    if (parts[0] === "progresso") return renderProgresso();
    return renderHome();
  }

  function nextLessonId(id) {
    var list = readyLessons();
    var i = list.findIndex(function (l) { return l.id === id; });
    return i >= 0 && i + 1 < list.length ? list[i + 1].id : null;
  }
  function prevLessonId(id) {
    var list = readyLessons();
    var i = list.findIndex(function (l) { return l.id === id; });
    return i > 0 ? list[i - 1].id : null;
  }

  // ---------- Início ----------
  function renderHome() {
    var ready = readyLessons(), done = ready.filter(function (l) { return isDone(l.id); }).length;
    var pct = ready.length ? Math.round(done / ready.length * 100) : 0;
    var due = dueList(), up = upcomingList();
    var next = ready.find(function (l) { return !isDone(l.id); });
    var c = $("content");
    var html = "";
    html += "<h1>C# do Zero até o seu primeiro jogo</h1>";
    html += '<p class="muted">Aprenda fazendo: cada lição tem um treino curto com exercícios que você resolve no toque ou digitando, e o app corrige na hora. Do zero absoluto até criar jogos com Unity.</p>';
    {
      html += xpCard();
      html += '<div class="quick">'
        + '<button data-go="licao/' + (next ? next.id : "1.1") + '"><b>▶ Continuar</b>' + (next ? esc(next.titulo) : "Começar") + '</button>'
        + '<button data-go="aquecimento"><b>🔥 Aquecimento</b>' + (state.warm === todayStr() ? "Feito hoje ✓ (dá para repetir)" : "5 minutos de repetição") + '</button>'
        + '<button data-go="relampago"><b>⚡ Relâmpago</b>60 segundos • recorde: ' + state.best + '</button>'
        + '<button data-go="ferramenta"><b>🧭 Qual ferramenta?</b>Aprender a decidir qual código usar</button>'
        + '<button data-go="mapa"><b>🗺️ Mapa de ferramentas</b>Situação → código</button>'
        + '<button data-go="flash"><b>🃏 Flashcards</b>Revisar rápido</button>'
        + '<button data-go="caderno"><b>📓 Caderno de erros</b>Ver minhas anotações</button></div>';
    }
    html += '<div class="card"><h2>Seu progresso</h2><div class="progressbar"><span style="width:' + pct + '%"></span></div>'
      + "<p><b>" + pct + "%</b> — " + done + " de " + ready.length + " lições prontas concluídas. Plano completo: 60 lições em 12 semanas (15 prontas agora, o resto chega por semana).</p>"
      + '<div class="btnrow">' + (next ? '<button class="btn" data-go="licao/' + next.id + '">Continuar: ' + esc(next.titulo) + '</button>' : '<button class="btn" data-go="licao/1.1">Começar pela Semana 1</button>')
      + '<button class="btn secondary" data-go="revisao">Ver revisão de hoje</button></div></div>';
    html += '<div class="kpi">'
      + '<div class="box"><div class="num">' + done + '</div><div class="lbl">lições concluídas</div></div>'
      + '<div class="box"><div class="num">' + due.length + '</div><div class="lbl">para revisar hoje</div></div>'
      + '<div class="box"><div class="num">' + Object.keys(state.notes).filter(function (k) { return state.notes[k]; }).length + '</div><div class="lbl">anotações no caderno</div></div>'
      + '<div class="box"><div class="num">' + Object.keys(state.quiz).length + '</div><div class="lbl">provas feitas</div></div></div>';
    if (due.length) {
      html += '<div class="card"><h2>🔁 Para revisar hoje</h2><p>Revisão espaçada: revisamos 1, 3 e 7 dias depois de concluir. Revisar na hora certa faz a memória durar.</p><ul class="clean">';
      due.forEach(function (l) { html += '<li><button class="btn ghost" data-go="licao/' + l.id + '">' + esc(l.titulo) + '</button> <button class="btn secondary" data-reviewed="' + l.id + '">Já revisei ✓</button></li>'; });
      html += "</ul></div>";
    } else {
      html += '<div class="card"><h2>🔁 Revisão espaçada</h2><p>Nada para revisar hoje. Conclua uma lição e ela volta aqui depois de 1 dia, depois de 3 dias e depois de 7 dias.</p></div>';
    }
    if (up.length) {
      html += '<div class="card"><h2>Próximas revisões</h2><p class="muted small">' + up.slice(0, 5).map(function (l) { return esc(l.titulo) + " — " + nextDue(l.id); }).join("<br>") + "</p></div>";
    }
    html += '<div class="card"><h2>Como funciona o plano</h2><ol class="steps">'
      + "<li><b>Semanas 1 a 3 (prontas):</b> primeiro programa, variáveis e decisões (if, else, switch).</li>"
      + "<li><b>Semanas 4 a 12 (no menu):</b> laços, métodos, arrays e listas, classes, herança, erros e debug, Dictionary e LINQ, conceitos de jogos e Unity.</li>"
      + "<li><b>Mini projetos:</b> calculadora, adivinhe o número, jogo da velha, ficha de personagem, batalha por turnos, jogo de texto e jogo 2D na Unity.</li>"
      + "<li><b>Marco da Semana 6:</b> crie um jogo de texto sem consultar a solução.</li>"
      + "<li><b>Provas:</b> 5 questões no fim de cada semana, feitas para o toque do celular.</li></ol>"
      + '<p class="muted small">Seu progresso fica salvo neste aparelho (localStorage). Para levar do PC para o iPhone, use <b>Exportar / importar progresso</b> no menu.</p></div>';
    html += '<p class="footer-note">Funciona offline depois do primeiro carregamento. Para instalar no iPhone: Safari → Compartilhar → Adicionar à Tela de Início. Veja o passo a passo no arquivo README.md do projeto.</p>';
    c.innerHTML = html;
    bindGo(c); bindReviewed(c);
  }
  function bindGo(root) {
    root.querySelectorAll("[data-go]").forEach(function (el) { el.addEventListener("click", function () { go(el.getAttribute("data-go")); }); });
  }
  function bindReviewed(root) {
    root.querySelectorAll("[data-reviewed]").forEach(function (el) { el.addEventListener("click", function () { markReviewed(el.getAttribute("data-reviewed")); route(); }); });
  }

  // ---------- Lição ----------
  function renderLesson(id) {
    var found = findLesson(id);
    var c = $("content");
    if (!found) { c.innerHTML = "<h1>Lição não encontrada</h1><p>Volte ao início e escolha uma lição no menu.</p>"; bindGo(c); return; }
    var w = found.week, l = found.lesson;
    if (l.pronto === false) {
      c.innerHTML = "<p class='muted'>Semana " + w.n + " • Dia " + l.dia + " • Em breve</p>"
        + "<h1>" + esc(l.titulo) + "</h1>"
        + '<div class="callout"><b>Esta lição ainda não está pronta.</b> Ela faz parte das Semanas 4 a 12, que já estão no menu com título e objetivo. Termine as Semanas 1 a 3 e peça a próxima semana.</div>'
        + "<p><b>Objetivo:</b> " + esc(l.objetivo) + "</p>"
        + "<h2>Como pedir as próximas semanas</h2><p>Quando terminar a Semana 3, me diga: <b>“Me entrega a Semana 4 completa”</b> — e eu devolvo o arquivo <code>data.js</code> atualizado com as 5 lições, a prova de 5 questões, os erros comuns e o mini projeto dessa semana. Repita para as Semanas 5, 6, 7… até a 12.</p>"
        + '<div class="btnrow"><button class="btn" data-go="home">Voltar ao início</button></div>';
      bindGo(c); return;
    }
    var html = "";
    html += "<p class='muted'>Semana " + w.n + " — " + esc(w.titulo) + " • Dia " + l.dia + " • cerca de " + l.minutos + " minutos</p>";
    html += "<h1>" + esc(l.titulo) + "</h1>";
    html += '<div class="callout"><b>Objetivo desta lição:</b> ' + esc(l.objetivo) + "<br><b>Como saber que aprendi:</b> " + esc(l.aprendi) + "</div>";
    var P = trainOf(l);
    if (P) {
      html += '<div class="card"><h2>⚡ Em 30 segundos</h2><p>' + esc(P.resumo) + "</p></div>";
      html += '<div class="card" id="treinoCard"><h2>🎮 Treino <span class="muted small">' + P.ex.length + " exercícios • uns 10 minutos</span></h2><div id=\"treinoHost\"></div></div>";
      html += '<p class="muted small">🧭 Não sabe qual código usar? <button class="btn secondary mini" data-go="mapa">Abrir o Mapa de ferramentas</button></p>';
    }
    html += '<details class="card"' + (P ? "" : " open") + '><summary class="sum"><b>📖 Explicação completa' + (P ? " (opcional — abra se travar)" : "") + "</b></summary>";
    (l.blocos || []).forEach(function (b) {
      if (b.h) html += "<h3>" + esc(b.h) + "</h3>";
      html += "<p>" + esc(b.t) + "</p>";
    });
    if (l.codigo) html += codeBlock(l.codigo.titulo, l.codigo.texto, l.codigo.obs);
    html += "</details>";
    if (l.exercicio || l.dica || l.solucao) {
      html += '<details class="card"><summary class="sum"><b>💻 Desafio no PC (opcional)</b></summary>';
      if (l.exercicio) {
        html += "<p><b>" + esc(l.exercicio.titulo) + "</b></p><p>" + esc(l.exercicio.texto) + "</p>";
        if (l.exercicio.passos) { html += '<ol class="steps">' + l.exercicio.passos.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>"; }
      }
      if (l.dica) html += '<details class="inner"><summary class="sum"><b>💡 Dica (tente primeiro sem ela)</b></summary><p>' + esc(l.dica) + "</p></details>";
      if (l.solucao) {
        html += '<details class="inner" id="solucao"><summary class="sum"><b>👀 Ver solução (só depois de tentar)</b></summary>'
          + "<pre><code>" + highlight(l.solucao.texto) + "</code></pre><p>" + esc(l.solucao.nota || "") + "</p></details>";
      }
      html += "</details>";
    }
    // Caderno de erros
    var note = state.notes[l.id] || "";
    var due = nextDue(l.id);
    html += '<div class="card"><h2>📓 Caderno de erros — esta lição</h2>'
      + '<p class="muted small">Errou alguma coisa? Anote aqui: “errei porque…” — escrever o motivo do erro é o que faz você não repetir ele.</p>'
      + '<label for="noteField">Errei porque…</label>'
      + '<textarea id="noteField" placeholder="Ex.: errei porque usei = no lugar de == e o programa guardou o valor em vez de comparar.">' + esc(note) + "</textarea>"
      + '<p class="note-saved" id="noteSaved"></p>'
      + (due ? "<p class='muted small'>Próxima revisão desta lição: <b>" + due + "</b> (revisão " + (reviewStage(l.id) + 1) + " de 3).</p>" : "")
      + "</div>";
    html += '<div class="btnrow"><button class="btn" id="doneBtn">' + (isDone(l.id) ? "✓ Concluída — desmarcar" : "Marcar como concluída") + "</button>"
      + (due && isDone(l.id) ? '<button class="btn secondary" id="reviewedBtn">Já revisei hoje ✓</button>' : "")
      + "</div>";
    var prev = prevLessonId(l.id), next = nextLessonId(l.id);
    html += '<div class="btnrow">'
      + (prev ? '<button class="btn secondary" data-go="licao/' + prev + '">← Lição anterior</button>' : "")
      + (next ? '<button class="btn secondary" data-go="licao/' + next + '">Próxima lição →</button>' : "")
      + '<button class="btn secondary" data-go="semana/' + w.n + '">Revisão da Semana ' + w.n + "</button></div>";
    if (l.flashcards && l.flashcards.length) {
      html += '<div class="card"><h3>🃏 Flashcards desta lição</h3><p class="muted small">' + l.flashcards.length + " cartões — toque para virar. Veja todos em Flashcards, no menu.</p></div>";
    }
    c.innerHTML = html;
    bindGo(c);
    if (P) startLessonTreino(l, P);
    $("doneBtn").addEventListener("click", function () { toggleDone(l.id); renderLesson(l.id); });
    var rb = $("reviewedBtn"); if (rb) rb.addEventListener("click", function () { markReviewed(l.id); renderLesson(l.id); });
    var nf = $("noteField");
    nf.addEventListener("input", function () {
      state.notes[l.id] = nf.value; save();
      var s = $("noteSaved"); if (s) s.textContent = "Anotação salva neste aparelho ✓";
    });
    window.scrollTo(0, 0);
  }

  // ---------- Semana: prova + erros + mini projeto ----------
  function renderWeek(n) {
    var w = findWeek(n); var c = $("content");
    if (!w) { c.innerHTML = "<h1>Semana não encontrada</h1>"; return; }
    var html = "<p class='muted'>Semana " + w.n + " de 12</p><h1>" + esc(w.titulo) + "</h1><p>" + esc(w.subtitulo) + "</p>";
    html += '<div class="callout"><b>Objetivo da semana:</b> ' + esc(w.objetivo) + "</div>";
    html += "<h2>Lições</h2><ul class='clean'>";
    w.licoes.forEach(function (l) {
      html += "<li>" + (isDone(l.id) ? "✓ " : "○ ") + "<a href='#/licao/" + l.id + "'>" + esc(l.titulo) + "</a>" + (l.pronto === false ? ' <span class="badge">em breve</span>' : "") + " — <span class='muted small'>" + esc(l.objetivo) + "</span></li>";
    });
    html += "</ul>";
    if (w.erros && w.erros.length) {
      html += "<h2>⚠️ Erros comuns de iniciante (neste bloco)</h2><ul class='clean'>" + w.erros.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul>";
    }
    if (w.mini) {
      html += '<div class="card"><h2>🎮 Mini projeto — ' + esc(w.mini.titulo) + '</h2><p>' + esc(w.mini.descricao) + "</p>";
      if (w.mini.pc) html += '<p><span class="badge pc">💻 Fazer no PC</span></p>';
      html += '<ol class="steps">' + w.mini.passos.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>";
      if (w.mini.desafio) html += "<p><b>Desafio:</b> " + esc(w.mini.desafio) + "</p>";
      html += '<div class="btnrow"><button class="btn secondary" id="miniBtn">' + (state.miniDone[w.n] ? "✓ Mini projeto concluído — desmarcar" : "Marcar mini projeto como concluído") + "</button></div></div>";
    }
    // Prova
    if (w.quiz && w.quiz.length) {
      html += '<div class="card" id="quizCard"><h2>📝 Prova da Semana ' + w.n + " — 5 questões</h2>";
      var saved = state.quiz[w.n];
      if (saved) html += "<p>Última nota: <b>" + saved.score + "/" + saved.total + "</b> (" + saved.date + "). Pode refazer quando quiser.</p>";
      html += '<div id="quizBox"></div><div class="btnrow"><button class="btn" id="startQuiz">Começar a prova</button></div></div>';
    } else {
      html += '<div class="card"><h2>📝 Prova da Semana ' + w.n + "</h2><p>A prova de 5 questões desta semana chega junto com as lições completas da semana. Peça a semana completa quando chegar nela.</p></div>";
    }
    html += '<div class="btnrow"><button class="btn secondary" data-go="home">← Início</button></div>';
    c.innerHTML = html; bindGo(c);
    var mb = $("miniBtn"); if (mb) mb.addEventListener("click", function () { state.miniDone[w.n] = !state.miniDone[w.n]; save(); renderWeek(w.n); });
    var sq = $("startQuiz"); if (sq) sq.addEventListener("click", function () { startQuiz(w); });
    window.scrollTo(0, 0);
  }
  function startQuiz(w) {
    quizState[w.n] = { answers: new Array(w.quiz.length).fill(null), done: false };
    var box = $("quizBox"); if (!box) return;
    var html = "";
    w.quiz.forEach(function (q, i) {
      html += '<div class="card"><p><b>Questão ' + (i + 1) + " de " + w.quiz.length + ":</b> " + esc(q.p) + "</p>";
      q.op.forEach(function (o, j) {
        html += '<button class="opt" data-q="' + i + '" data-o="' + j + '">' + esc(o) + "</button>";
      });
      html += '<p class="muted small quiz-exp hidden" data-exp="' + i + '"></p></div>';
    });
    html += '<div class="btnrow"><button class="btn" id="finishQuiz">Ver minha nota</button></div><p id="quizResult"></p>';
    box.innerHTML = html;
    box.querySelectorAll(".opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = parseInt(btn.getAttribute("data-q"), 10), oi = parseInt(btn.getAttribute("data-o"), 10);
        var st = quizState[w.n]; if (st.answers[qi] !== null) return; // uma chance por questão
        st.answers[qi] = oi;
        var q = w.quiz[qi];
        var card = btn.closest(".card");
        card.querySelectorAll(".opt").forEach(function (b) {
          var bj = parseInt(b.getAttribute("data-o"), 10);
          if (bj === q.certa) b.classList.add("correct");
          if (bj === oi && oi !== q.certa) b.classList.add("wrong");
          b.disabled = true;
        });
        var exp = card.querySelector("[data-exp]");
        exp.textContent = (oi === q.certa ? "✓ Certo! " : "✗ Não foi dessa vez. ") + q.exp;
        exp.classList.remove("hidden");
      });
    });
    $("finishQuiz").addEventListener("click", function () {
      var st = quizState[w.n];
      var score = 0;
      st.answers.forEach(function (a, i) { if (a === w.quiz[i].certa) score++; });
      state.quiz[w.n] = { score: score, total: w.quiz.length, date: todayStr() };
      save();
      var msg = score === w.quiz.length ? "Perfeito! Você dominou esta semana. 🎉" : score >= 3 ? "Muito bem! Revise as questões que errou e siga para a próxima semana." : "Vale revisar a semana e refazer a prova — errar aqui é o jeito mais rápido de aprender.";
      $("quizResult").innerHTML = "<b>Sua nota: " + score + "/" + w.quiz.length + "</b><br>" + msg;
      window.scrollTo(0, document.body.scrollHeight);
    });
  }

  // ---------- Revisão espaçada ----------
  function renderRevisao() {
    var c = $("content");
    var due = dueList(), up = upcomingList();
    var html = "<h1>🔁 Revisão espaçada</h1><p>Depois de concluir uma lição, ela volta para revisão depois de <b>1 dia</b>, depois de <b>3 dias</b> e depois de <b>7 dias</b>. Revisar na hora certa é o que faz a memória durar — não precisa revisar tudo todo dia.</p>";
    html += '<div class="card"><h2>Para revisar hoje (' + due.length + ")</h2>";
    if (!due.length) html += "<p>Nada para hoje. 🎉 Quando concluir lições novas, elas aparecem aqui nos dias certos.</p>";
    else {
      html += "<ul class='clean'>";
      due.forEach(function (l) {
        html += '<li><b>' + esc(l.titulo) + '</b> — revisão ' + (reviewStage(l.id) + 1) + " de 3<br>"
          + '<button class="btn ghost" data-go="licao/' + l.id + '">Revisar lição</button> '
          + '<button class="btn secondary" data-reviewed="' + l.id + '">Já revisei ✓</button></li>';
      });
      html += "</ul>";
    }
    html += "</div>";
    html += '<div class="card"><h2>Próximas revisões</h2>';
    if (!up.length) html += "<p class='muted'>Nenhuma revisão agendada.</p>";
    else html += "<ul class='clean'>" + up.map(function (l) { return "<li>" + esc(l.titulo) + " — <b>" + nextDue(l.id) + "</b> (revisão " + (reviewStage(l.id) + 1) + " de 3)</li>"; }).join("") + "</ul>";
    html += "</div>";
    html += '<div class="card"><h2>Como revisar bem (5 a 10 minutos)</h2><ol class="steps"><li>Abra a lição e tente lembrar o conceito antes de reler.</li><li>Refaça o exercício de cabeça ou no papel.</li><li>Se lembrar sem olhar, marque “Já revisei”.</li><li>Se não lembrar, releia a explicação e o exemplo — e deixe ela voltar no próximo intervalo.</li></ol></div>';
    c.innerHTML = html; bindGo(c); bindReviewed(c);
  }

  // ---------- Flashcards ----------
  function allCards() {
    var cards = [];
    readyLessons().forEach(function (l) {
      (l.flashcards || []).forEach(function (f) { cards.push({ week: l.id.split(".")[0], lesson: l.titulo, q: f.p, a: f.r }); });
    });
    return cards;
  }
  function flashDeck() {
    var cards = allCards();
    if (flashState.week !== "all") cards = cards.filter(function (x) { return x.week === String(flashState.week); });
    if (!flashState.order.length || flashState.order.length !== cards.length) {
      flashState.order = cards.map(function (_, i) { return i; });
    }
    return { cards: cards, order: flashState.order };
  }
  function renderFlashcards() {
    var c = $("content");
    var deck = flashDeck();
    var cards = deck.cards;
    if (!cards.length) { c.innerHTML = "<h1>🃏 Flashcards</h1><p>Ainda não há cartões. Conclua as lições das Semanas 1 a 3 para liberar os cartões.</p>"; return; }
    if (flashState.idx >= cards.length) flashState.idx = 0;
    var card = cards[deck.order[flashState.idx]];
    var html = "<h1>🃏 Flashcards</h1><p class='muted'>Toque no cartão para virar. Tente responder antes de virar — é assim que a memória fica forte.</p>";
    html += '<label for="flashWeek">Filtrar por semana</label><select id="flashWeek" style="width:100%;background:#1c212b;border:1px solid #2a3140;border-radius:10px;padding:12px;min-height:48px"><option value="all">Todas as semanas</option><option value="1">Semana 1</option><option value="2">Semana 2</option><option value="3">Semana 3</option></select>';
    html += '<p class="muted">Cartão ' + (flashState.idx + 1) + " de " + cards.length + " • " + esc(card.lesson) + "</p>";
    html += '<button class="flash" id="flashCard"><span class="q">' + (flashState.flipped ? esc(card.a) : esc(card.q)) + '</span><span class="muted small">' + (flashState.flipped ? "Resposta — toque para ver a pergunta" : "Pergunta — toque para ver a resposta") + "</span></button>";
    html += '<div class="btnrow"><button class="btn secondary" id="flashPrev">← Anterior</button><button class="btn" id="flashNext">Próximo →</button><button class="btn secondary" id="flashShuffle">Embaralhar</button></div>';
    c.innerHTML = html;
    var sel = $("flashWeek"); sel.value = String(flashState.week);
    sel.addEventListener("change", function () { flashState.week = sel.value; flashState.idx = 0; flashState.flipped = false; flashState.order = []; renderFlashcards(); });
    $("flashCard").addEventListener("click", function () { flashState.flipped = !flashState.flipped; renderFlashcards(); });
    $("flashNext").addEventListener("click", function () { flashState.idx = (flashState.idx + 1) % cards.length; flashState.flipped = false; renderFlashcards(); });
    $("flashPrev").addEventListener("click", function () { flashState.idx = (flashState.idx - 1 + cards.length) % cards.length; flashState.flipped = false; renderFlashcards(); });
    $("flashShuffle").addEventListener("click", function () {
      var o = flashState.order.slice();
      for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
      flashState.order = o; flashState.idx = 0; flashState.flipped = false; renderFlashcards();
    });
  }

  // ---------- Caderno de erros ----------
  function renderCaderno() {
    var c = $("content");
    var ids = Object.keys(state.notes).filter(function (k) { return state.notes[k] && state.notes[k].trim(); });
    var html = "<h1>📓 Caderno de erros</h1><p>Tudo que você anotou com “errei porque…”. Antes de uma prova ou de um mini projeto, releia este caderno — ele é o resumo dos seus aprendizados.</p>";
    if (!ids.length) html += '<div class="card"><p>Seu caderno ainda está vazio. Quando errar alguma coisa numa lição, anote no campo “Errei porque…” no fim da lição — a anotação aparece aqui.</p></div>';
    ids.forEach(function (id) {
      var f = findLesson(id);
      html += '<div class="card"><h3>' + (f ? esc(f.lesson.titulo) : esc(id)) + '</h3><p>' + esc(state.notes[id]) + "</p>"
        + (f ? '<button class="btn ghost" data-go="licao/' + id + '">Abrir a lição</button>' : "") + "</div>";
    });
    c.innerHTML = html; bindGo(c);
  }

  // ---------- Progresso: exportar / importar ----------
  function renderProgresso() {
    var c = $("content");
    var ready = readyLessons(), done = ready.filter(function (l) { return isDone(l.id); }).length;
    var html = "<h1>💾 Seu progresso</h1><p>" + done + " de " + ready.length + " lições prontas concluídas. O progresso fica salvo neste aparelho. Use a exportação para levar do PC para o iPhone (e vice-versa).</p>";
    html += '<div class="card"><h2>Exportar progresso</h2><p class="muted small">Copie o código abaixo ou baixe o arquivo. Ele contém lições concluídas, revisões, notas do caderno, notas das provas, pontos (XP), sequência e histórico de treino — nada mais.</p>'
      + '<textarea id="exportBox" readonly></textarea>'
      + '<div class="btnrow"><button class="btn" id="copyBtn">Copiar código</button><button class="btn secondary" id="dlBtn">Baixar arquivo JSON</button></div><p class="note-saved" id="copyMsg"></p></div>';
    html += '<div class="card"><h2>Importar progresso</h2><p class="muted small">Cole o código exportado de outro aparelho, ou escolha o arquivo JSON. Isso substitui o progresso deste aparelho — exporte antes, por segurança.</p>'
      + '<textarea id="importBox" placeholder="Cole aqui o código exportado…"></textarea>'
      + '<div class="btnrow"><button class="btn" id="importBtn">Importar código colado</button><label class="btn secondary" for="importFile" style="display:inline-flex;align-items:center;justify-content:center;cursor:pointer">Escolher arquivo JSON</label><input type="file" id="importFile" accept=".json,application/json" class="hidden"></div>'
      + '<p class="note-saved" id="importMsg"></p></div>';
    html += '<div class="card"><h2>Recomeçar do zero</h2><p class="muted small">Apaga todo o progresso, notas e provas deste aparelho. Não dá para desfazer — exporte antes se quiser guardar.</p><div class="btnrow"><button class="btn secondary" id="resetBtn">Apagar todo o progresso</button></div></div>';
    c.innerHTML = html;
    $("exportBox").value = JSON.stringify(state, null, 2);
    $("copyBtn").addEventListener("click", function () {
      var box = $("exportBox"); box.select();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(box.value).then(function () { $("copyMsg").textContent = "Código copiado ✓ — cole no outro aparelho, em Importar progresso."; });
      else { document.execCommand("copy"); $("copyMsg").textContent = "Código copiado ✓"; }
    });
    $("dlBtn").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "csharp-do-zero-progresso.json"; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    function doImport(text) {
      try {
        var s = JSON.parse(text);
        if (!s || typeof s !== "object" || !s.completed) throw new Error("formato");
        state = ensure(s);
        save(); renderSidebar(); renderProgresso();
        $("importMsg").textContent = "Progresso importado ✓ — confira no início.";
      } catch (e) { $("importMsg").textContent = "Não consegui ler esse código. Confira se copiou o texto inteiro, do começo ao fim."; }
    }
    $("importBtn").addEventListener("click", function () { doImport($("importBox").value); });
    $("importFile").addEventListener("change", function (e) {
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader(); r.onload = function () { doImport(String(r.result)); }; r.readAsText(f);
    });
    $("resetBtn").addEventListener("click", function () {
      if (confirm("Apagar todo o progresso, notas e provas deste aparelho?")) {
        state = blank(); save(); renderSidebar(); renderProgresso();
      }
    });
  }

  // ================= Treino interativo =================
  // Exercícios que rodam dentro do app: quiz, lacuna, erro, ordenar, digitar.
  // Repetição: caixas de Leitner (1, 2, 4, 8, 15 dias). Errou → volta para a caixa 0 e reaparece no aquecimento.
  var LEITNER = [0, 1, 2, 4, 8, 15];
  var relTimer = null;

  function trainOf(l) { return (typeof PRATICA !== "undefined" && PRATICA[l.id]) ? PRATICA[l.id] : null; }
  function exId(lid, i) { return lid + "#" + i; }
  function levelOf(xp) { return Math.floor(xp / 100) + 1; }
  function streakNow() {
    var s = state.streak, t = todayStr();
    if (!s || !s.last) return 0;
    return (s.last === t || addDays(s.last, 1) === t) ? s.count : 0;
  }
  function touchStreak() {
    var t = todayStr(), s = state.streak;
    if (s.last === t) return;
    s.count = (s.last && addDays(s.last, 1) === t) ? s.count + 1 : 1;
    s.last = t;
  }
  function shuffle(a) {
    var o = a.slice();
    for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
    return o;
  }
  function allExercises() {
    var out = [];
    readyLessons().forEach(function (l) {
      var p = trainOf(l); if (!p) return;
      p.ex.forEach(function (ex, i) { out.push({ id: exId(l.id, i), lesson: l, ex: ex }); });
    });
    if (typeof PENSAR !== "undefined") {
      var pl = { id: "pensar", titulo: "Qual ferramenta?" };
      PENSAR.forEach(function (ex, i) { out.push({ id: "P" + i, lesson: pl, ex: ex }); });
    }
    return out;
  }
  function xpCard() {
    var xp = state.xp, into = xp % 100;
    return '<div class="card xp"><div class="xp-row"><div><div class="xp-big">⭐ Nível ' + levelOf(xp) + '</div>'
      + '<div class="muted small">' + into + ' / 100 XP para o próximo nível</div></div>'
      + '<div class="xp-streak">🔥 ' + streakNow() + '<div class="muted small">dias seguidos</div></div></div>'
      + '<div class="progressbar"><span style="width:' + into + '%"></span></div></div>';
  }
  // Registra o resultado de um exercício: atualiza a caixa de repetição e dá XP.
  function record(id, firstTry, revealed) {
    var e = state.ex[id] || { box: 0, ok: 0, err: 0, last: null, due: null };
    if (firstTry) { e.box = Math.min(e.box + 1, LEITNER.length - 1); e.ok++; } else { e.box = 0; e.err++; }
    e.last = todayStr(); e.due = addDays(e.last, LEITNER[e.box]);
    state.ex[id] = e;
    var gain = revealed ? 0 : (firstTry ? 10 : 4);
    state.xp += gain; touchStreak(); save();
    return gain;
  }

  // Compara o que foi digitado com as respostas aceitas, ignorando espaços extras,
  // quebras de linha e aspas "curvas" (o teclado do iPhone troca " por “ ”).
  function normCode(s) {
    s = String(s == null ? "" : s)
      .replace(/[“”„]/g, '"').replace(/[‘’]/g, "'")
      .replace(/—/g, "--").replace(/–/g, "-").replace(/ /g, " ");
    var lits = [];
    s = s.replace(/"(?:[^"\\]|\\.)*"/g, function (m) { lits.push(m); return "\u0001" + (lits.length - 1) + "\u0002"; });
    s = s.replace(/\s+/g, " ").trim();
    s = s.replace(/ ?([=(){};,+*\/%<>!&|\[\]]) ?/g, "$1");
    return s.replace(/\u0001(\d+)\u0002/g, function (m, i) { return lits[+i]; });
  }
  function countOf(txt, re) { return (String(txt).match(re) || []).length; }
  function checkTyped(txt, ex) {
    var u = normCode(txt), list = ex.aceita.map(normCode), i, a;
    if (list.indexOf(u) !== -1) return { ok: true };
    for (i = 0; i < list.length; i++) {
      a = list[i];
      if (a.toLowerCase() === u.toLowerCase()) return { ok: false, msg: "Quase! Em C# as letras maiúsculas e minúsculas importam. Confira letra por letra." };
    }
    for (i = 0; i < list.length; i++) {
      a = list[i];
      if (a.replace(/;/g, "") === u.replace(/;/g, "")) return { ok: false, msg: "Quase! Confira os pontos e vírgulas (;): quase todo comando termina com um." };
    }
    if (countOf(txt, /["“”]/g) % 2 === 1) return { ok: false, msg: "Confira as aspas: todo texto abre e fecha com aspas duplas." };
    if (countOf(txt, /\(/g) !== countOf(txt, /\)/g)) return { ok: false, msg: "Confira os parênteses: cada ( precisa de um )." };
    if (countOf(txt, /\{/g) !== countOf(txt, /\}/g)) return { ok: false, msg: "Confira as chaves: cada { precisa de um }." };
    return { ok: false, msg: "Ainda não é isso. Releia o que foi pedido e confira cada símbolo." };
  }
  window.CSZ = { normCode: normCode, checkTyped: checkTyped };

  function addBtn(act, label, cls, fn) {
    var b = document.createElement("button");
    b.className = "btn " + (cls || ""); b.textContent = label;
    b.addEventListener("click", fn); act.appendChild(b);
    return b;
  }

  // Estrutura comum de um exercício: enunciado, área do exercício, feedback e botões.
  function exShell(host, ex, build, onDone) {
    var attempts = 0, finished = false, revealBtn = null;
    host.innerHTML = '<div class="ex"><p class="ex-p"><b>' + esc(ex.p) + '</b></p><div class="ex-body"></div>'
      + '<div class="ex-fb" aria-live="polite"></div><div class="btnrow ex-actions"></div></div>';
    var body = host.querySelector(".ex-body"), fb = host.querySelector(".ex-fb"), act = host.querySelector(".ex-actions");
    function say(html) { fb.innerHTML += html; }
    function finish(revealed) {
      if (finished) return; finished = true;
      revealBtn = null; act.innerHTML = "";
      onDone({ firstTry: attempts <= 1 && !revealed, revealed: !!revealed }, act, say);
    }
    var api = {
      body: body, act: act,
      note: function (msg) { fb.className = "ex-fb"; fb.textContent = msg; },
      right: function () {
        if (finished) return; attempts++;
        fb.className = "ex-fb ok"; fb.innerHTML = "✓ Certo! " + esc(ex.exp || "");
        finish(false);
      },
      wrong: function (msg, revealFn) {
        if (finished) return; attempts++;
        fb.className = "ex-fb bad"; fb.textContent = msg;
        if (attempts >= 2 && !revealBtn) {
          revealBtn = addBtn(act, "Ver a resposta", "secondary", function () {
            revealFn();
            fb.className = "ex-fb"; fb.innerHTML = "👀 Esta é a resposta. " + esc(ex.exp || "") + " Esse exercício volta no aquecimento para você tentar de novo.";
            finish(true);
          });
        }
      }
    };
    build(ex, api);
  }

  function lockAll(root) { root.querySelectorAll("button, select, textarea").forEach(function (el) { el.disabled = true; }); }

  var BUILDERS = {
    quiz: function (ex, api) {
      var order = ex.op.map(function (_, i) { return i; });
      if (!ex.fixo) order = shuffle(order);
      var html = ex.cod ? "<pre><code>" + highlight(ex.cod) + "</code></pre>" : "";
      order.forEach(function (i) { html += '<button class="opt" data-i="' + i + '">' + esc(ex.op[i]) + "</button>"; });
      api.body.innerHTML = html;
      var btns = api.body.querySelectorAll(".opt");
      function reveal() {
        btns.forEach(function (b) { if (+b.getAttribute("data-i") === ex.certa) b.classList.add("correct"); });
        lockAll(api.body);
      }
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          if (+b.getAttribute("data-i") === ex.certa) { b.classList.add("correct"); lockAll(api.body); api.right(); }
          else { b.classList.add("wrong"); b.disabled = true; api.wrong("✗ Ainda não. Tente outra opção.", reveal); }
        });
      });
    },

    lacuna: function (ex, api) {
      var parts = ex.cod.split("___"), html = '<pre class="ex-code"><code>';
      parts.forEach(function (seg, i) {
        html += highlight(seg);
        if (i < parts.length - 1) {
          html += '<select class="blank" aria-label="Espaço ' + (i + 1) + '"><option value="">…</option>'
            + ex.brancos[i].op.map(function (o, j) { return '<option value="' + j + '">' + esc(o) + "</option>"; }).join("") + "</select>";
        }
      });
      api.body.innerHTML = html + "</code></pre>";
      var sels = api.body.querySelectorAll("select");
      function reveal() { sels.forEach(function (s, i) { s.value = String(ex.brancos[i].certa); s.className = "blank good"; s.disabled = true; }); }
      addBtn(api.act, "Conferir", "", function () {
        var allOk = true, empty = false;
        sels.forEach(function (s, i) {
          s.className = "blank";
          if (s.value === "") { empty = true; return; }
          if (+s.value === ex.brancos[i].certa) s.className = "blank good"; else { s.className = "blank bad"; allOk = false; }
        });
        if (empty) return api.note("Escolha uma opção em todos os espaços.");
        if (allOk) { lockAll(api.body); api.right(); } else api.wrong("✗ Algum espaço está errado (em vermelho). Troque e confira de novo.", reveal);
      });
    },

    casar: function (ex, api) {
      var html = '<div class="casar">';
      ex.passos.forEach(function (ps, i) {
        html += '<div class="casar-row"><span class="casar-n">' + (i + 1) + '</span><span class="casar-t">' + esc(ps.txt) + "</span>"
          + '<select class="blank" aria-label="Ferramenta do passo ' + (i + 1) + '"><option value="">Escolher…</option>'
          + ex.op.map(function (o, j) { return '<option value="' + j + '">' + esc(o) + "</option>"; }).join("") + "</select></div>";
      });
      api.body.innerHTML = html + "</div>";
      var sels = api.body.querySelectorAll("select");
      function reveal() { sels.forEach(function (s, i) { s.value = String(ex.passos[i].certa); s.className = "blank good"; s.disabled = true; }); }
      addBtn(api.act, "Conferir", "", function () {
        var allOk = true, empty = false;
        sels.forEach(function (s, i) {
          s.className = "blank";
          if (s.value === "") { empty = true; return; }
          if (+s.value === ex.passos[i].certa) s.className = "blank good"; else { s.className = "blank bad"; allOk = false; }
        });
        if (empty) return api.note("Escolha uma ferramenta para cada passo.");
        if (allOk) { lockAll(api.body); api.right(); } else api.wrong("✗ Algum passo está com a ferramenta errada (em vermelho). Troque e confira de novo.", reveal);
      });
    },

    erro: function (ex, api) {
      var lines = ex.cod.split("\n"), html = '<div class="ex-lines">';
      lines.forEach(function (ln, i) {
        html += '<button class="ex-line" data-n="' + (i + 1) + '" aria-pressed="false"><span class="no">' + (i + 1) + "</span><code>" + highlight(ln) + "</code></button>";
      });
      api.body.innerHTML = html + "</div>";
      var btns = api.body.querySelectorAll(".ex-line");
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          var on = b.classList.toggle("sel"); b.setAttribute("aria-pressed", String(on));
        });
      });
      function mark() {
        btns.forEach(function (b) {
          var n = +b.getAttribute("data-n"), should = ex.erradas.indexOf(n) !== -1, sel = b.classList.contains("sel");
          b.classList.remove("sel");
          if (should) b.classList.add("ok"); else if (sel) b.classList.add("bad");
        });
        lockAll(api.body);
      }
      addBtn(api.act, "Conferir", "", function () {
        var picked = [];
        btns.forEach(function (b) { if (b.classList.contains("sel")) picked.push(+b.getAttribute("data-n")); });
        if (!picked.length) return api.note("Toque nas linhas que têm erro e depois em Conferir.");
        var want = ex.erradas.slice().sort().join(","), got = picked.sort().join(",");
        if (want === got) { mark(); api.right(); }
        else api.wrong("✗ Não é bem isso. Há " + ex.erradas.length + " linha" + (ex.erradas.length > 1 ? "s" : "") + " com erro. Leia de novo, linha por linha.", mark);
      });
    },

    ordenar: function (ex, api) {
      var correct = ex.linhas, n = correct.length, chosen = [], pool;
      pool = shuffle(correct.map(function (_, i) { return i; }));
      if (n > 1 && pool.every(function (v, i) { return v === i; })) pool = pool.reverse();
      api.body.innerHTML = '<p class="muted small">Sua ordem (toque numa linha para tirar dela):</p><div class="ord-ans"></div>'
        + '<p class="muted small">Linhas disponíveis (toque para colocar):</p><div class="ord-pool"></div>';
      var ans = api.body.querySelector(".ord-ans"), pl = api.body.querySelector(".ord-pool"), marks = null;
      function draw() {
        ans.innerHTML = chosen.length ? "" : '<p class="muted small ord-empty">Ainda vazio.</p>';
        chosen.forEach(function (idx, k) {
          var cls = "ord-item" + (marks ? (marks[k] ? " ok" : " bad") : "");
          ans.insertAdjacentHTML("beforeend", '<button class="' + cls + '" data-k="' + k + '"><span class="no">' + (k + 1) + "</span><code>" + highlight(correct[idx]) + "</code></button>");
        });
        pl.innerHTML = "";
        pool.forEach(function (idx) {
          if (chosen.indexOf(idx) === -1) pl.insertAdjacentHTML("beforeend", '<button class="ord-chip" data-i="' + idx + '"><code>' + highlight(correct[idx]) + "</code></button>");
        });
        ans.querySelectorAll(".ord-item").forEach(function (b) {
          b.addEventListener("click", function () { chosen.splice(+b.getAttribute("data-k"), 1); marks = null; draw(); });
        });
        pl.querySelectorAll(".ord-chip").forEach(function (b) {
          b.addEventListener("click", function () { chosen.push(+b.getAttribute("data-i")); marks = null; draw(); });
        });
      }
      function reveal() { chosen = correct.map(function (_, i) { return i; }); marks = chosen.map(function () { return true; }); draw(); lockAll(api.body); }
      draw();
      addBtn(api.act, "Conferir", "", function () {
        if (chosen.length < n) return api.note("Coloque todas as " + n + " linhas na sua ordem e depois confira.");
        marks = chosen.map(function (idx, k) { return correct[idx] === correct[k]; });
        var ok = marks.every(Boolean);
        draw();
        if (ok) { lockAll(api.body); api.right(); }
        else api.wrong("✗ As linhas em vermelho estão na posição errada. Toque nelas para tirar e tente de novo.", reveal);
      });
    },

    digitar: function (ex, api) {
      var rows = Math.max(2, ex.aceita[0].split("\n").length + 1);
      api.body.innerHTML = '<textarea class="ex-input" rows="' + rows + '" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Escreva o código aqui" placeholder="Escreva aqui, você mesma…"></textarea>'
        + (ex.dica ? '<details class="inner"><summary class="sum"><b>💡 Dica</b></summary><p>' + esc(ex.dica) + "</p></details>" : "");
      var ta = api.body.querySelector("textarea");
      function showOut() {
        if (ex.saida) api.body.insertAdjacentHTML("beforeend", '<div class="term"><div class="term-h">Resultado no terminal</div><pre>' + esc(ex.saida) + "</pre></div>");
      }
      addBtn(api.act, "Conferir", "", function () {
        if (!ta.value.trim()) return api.note("Escreva o código primeiro e depois confira.");
        var r = checkTyped(ta.value, ex);
        if (r.ok) { ta.disabled = true; api.right(); showOut(); }
        else api.wrong("✗ " + r.msg, function () { ta.value = ex.aceita[0]; ta.disabled = true; showOut(); });
      });
    }
  };

  // Roda uma lista de exercícios, um por vez, com barra de progresso.
  function runSession(host, items, opts) {
    var idx = 0, firsts = 0, gainSum = 0, revealed = 0;
    function show() {
      if (idx >= items.length) return opts.onFinish({ total: items.length, firsts: firsts, gain: gainSum, revealed: revealed });
      var it = items[idx];
      host.innerHTML = '<div class="ex-prog"><span>Exercício ' + (idx + 1) + " de " + items.length + "</span>"
        + (opts.showLesson ? '<span class="muted small">' + esc(it.lesson.titulo) + "</span>" : "") + "</div>"
        + '<div class="progressbar thin"><span style="width:' + Math.round(idx / items.length * 100) + '%"></span></div><div class="ex-host"></div>';
      var build = BUILDERS[it.ex.t];
      if (!build) { idx++; return show(); }
      exShell(host.querySelector(".ex-host"), it.ex, build, function (res, act, say) {
        var gain = record(it.id, res.firstTry, res.revealed);
        if (res.firstTry) firsts++;
        if (res.revealed) revealed++;
        gainSum += gain;
        say(gain ? ' <span class="xp-gain">+' + gain + " XP</span>" : "");
        var b = addBtn(act, idx + 1 < items.length ? "Próximo →" : "Ver resultado", "", function () { idx++; show(); });
        try { b.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
      });
    }
    show();
  }

  function summaryHtml(r, bonus, titulo) {
    var pct = r.total ? Math.round(r.firsts / r.total * 100) : 0;
    var msg = pct === 100 ? "Perfeito! Tudo de primeira. 🎉"
      : pct >= 60 ? "Muito bom! O que você errou volta no aquecimento para fixar."
      : "Tudo bem errar: é assim que a memória aprende. Os que você errou voltam no aquecimento.";
    return "<h3>" + titulo + "</h3><p>Acertos de primeira: <b>" + r.firsts + "/" + r.total + "</b></p>"
      + '<p class="xp-gain">+' + (r.gain + bonus) + " XP" + (bonus ? " (com bônus de " + bonus + ")" : "") + '</p><p class="muted">' + msg + "</p>";
  }

  // ---- Treino de uma lição ----
  function startLessonTreino(l, P) {
    var host = $("treinoHost"); if (!host) return;
    function begin() {
      var items = P.ex.map(function (ex, i) { return { id: exId(l.id, i), ex: ex, lesson: l }; });
      runSession(host, items, { onFinish: function (r) {
        var bonus = state.treino[l.id] ? 0 : 20;
        state.xp += bonus; state.treino[l.id] = { date: todayStr(), score: r.firsts, total: r.total };
        save();
        var next = nextLessonId(l.id);
        host.innerHTML = summaryHtml(r, bonus, "🎉 Treino completo!") + '<div class="btnrow" id="trBtns"></div>';
        var row = $("trBtns");
        if (!isDone(l.id)) addBtn(row, "Marcar lição como concluída ✓", "", function () { toggleDone(l.id); renderLesson(l.id); });
        addBtn(row, "Refazer treino", "secondary", begin);
        if (next) addBtn(row, "Próxima lição →", "secondary", function () { go("licao/" + next); });
      } });
    }
    var prev = state.treino[l.id];
    if (prev) {
      host.innerHTML = "<p>✓ Treino concluído em " + esc(prev.date) + " — <b>" + prev.score + "/" + prev.total + "</b> de primeira.</p>"
        + '<div class="btnrow" id="trBtns"></div>';
      addBtn($("trBtns"), "Refazer treino", "", begin);
    } else begin();
  }

  // ---- Aquecimento diário (repetição espaçada dos exercícios) ----
  function warmupItems(n) {
    var today = todayStr();
    var seen = allExercises().filter(function (x) { return state.ex[x.id]; });
    var due = seen.filter(function (x) { return state.ex[x.id].due <= today; });
    due.sort(function (a, b) { return state.ex[a.id].box - state.ex[b.id].box; });
    var picked = due.slice(0, n);
    if (picked.length < n) {
      var rest = shuffle(seen.filter(function (x) { return picked.indexOf(x) === -1; }));
      picked = picked.concat(rest.slice(0, n - picked.length));
    }
    return shuffle(picked);
  }
  function renderAquecimento() {
    var c = $("content"), items = warmupItems(6);
    if (!items.length) {
      c.innerHTML = '<h1>🔥 Aquecimento de hoje</h1><div class="card"><p>Ainda não há o que repetir. Faça o treino de uma lição e, a partir daí, o aquecimento traz de volta os exercícios que você precisa fixar — os que você mais erra aparecem primeiro.</p>'
        + '<div class="btnrow"><button class="btn" data-go="licao/1.1">Ir para a primeira lição</button></div></div>';
      bindGo(c); return;
    }
    c.innerHTML = '<h1>🔥 Aquecimento de hoje</h1><p class="muted">6 exercícios do que você já viu, 5 minutos. Os que você mais erra aparecem primeiro. Repetir é como a memória fixa — não é perda de tempo.</p><div class="card"><div id="warmHost"></div></div>';
    var host = $("warmHost");
    runSession(host, items, { showLesson: true, onFinish: function (r) {
      var bonus = state.warm === todayStr() ? 0 : 15;
      state.xp += bonus; state.warm = todayStr(); touchStreak(); save(); renderSidebar();
      host.innerHTML = summaryHtml(r, bonus, "🔥 Aquecimento feito!") + '<div class="btnrow" id="wBtns"></div>';
      addBtn($("wBtns"), "Repetir mais 6", "", function () { renderAquecimento(); });
      addBtn($("wBtns"), "Voltar ao início", "secondary", function () { go("home"); });
    } });
    window.scrollTo(0, 0);
  }

  // ---- Qual ferramenta? (como decidir qual código usar) ----
  function pensarItems(n) {
    var today = todayStr();
    var all = allExercises().filter(function (x) { return x.lesson.id === "pensar"; });
    var due = all.filter(function (x) { return state.ex[x.id] && state.ex[x.id].due <= today; });
    due.sort(function (a, b) { return state.ex[a.id].box - state.ex[b.id].box; });
    var picked = due.slice(0, Math.floor(n / 2));
    var unseen = shuffle(all.filter(function (x) { return !state.ex[x.id] && picked.indexOf(x) === -1; }));
    picked = picked.concat(unseen.slice(0, n - picked.length));
    if (picked.length < n) {
      var rest = shuffle(all.filter(function (x) { return picked.indexOf(x) === -1; }));
      picked = picked.concat(rest.slice(0, n - picked.length));
    }
    return shuffle(picked);
  }
  function metodoCard() {
    if (typeof MAPA === "undefined") return "";
    var m = MAPA.metodo;
    return '<div class="card"><h2>' + esc(m.titulo) + '</h2><ol class="steps">'
      + m.passos.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ol></div>";
  }
  function renderFerramenta() {
    var c = $("content");
    c.innerHTML = '<h1>🧭 Qual ferramenta?</h1>'
      + '<p class="muted">O treino que ninguém dá: olhar um problema, quebrar em passos e decidir <b>qual código usar</b>, <b>quando</b> e <b>onde</b>. 8 exercícios por rodada.</p>'
      + metodoCard()
      + '<div class="card"><div id="ferHost"></div></div>'
      + '<div class="btnrow"><button class="btn secondary" data-go="mapa">🗺️ Abrir o Mapa de ferramentas</button></div>';
    bindGo(c);
    var host = $("ferHost");
    runSession(host, pensarItems(8), { onFinish: function (r) {
      var bonus = state.fer === todayStr() ? 0 : 15;
      state.xp += bonus; state.fer = todayStr(); state.treino["pensar"] = { date: todayStr(), score: r.firsts, total: r.total };
      touchStreak(); save(); renderSidebar();
      host.innerHTML = summaryHtml(r, bonus, "🧭 Rodada completa!") + '<div class="btnrow" id="ferBtns"></div>';
      addBtn($("ferBtns"), "Mais 8", "", function () { renderFerramenta(); });
      addBtn($("ferBtns"), "Mapa de ferramentas", "secondary", function () { go("mapa"); });
      addBtn($("ferBtns"), "Voltar ao início", "secondary", function () { go("home"); });
    } });
    window.scrollTo(0, 0);
  }
  function renderMapa() {
    var c = $("content");
    if (typeof MAPA === "undefined") { c.innerHTML = "<h1>🗺️ Mapa de ferramentas</h1><p>Mapa indisponível.</p>"; return; }
    var m = MAPA, html = '<h1>🗺️ Mapa de ferramentas</h1>'
      + '<p class="muted">Quando travar, volte aqui. Ninguém decora todos os comandos: o que importa é saber <b>que tipo de ferramenta</b> o seu passo pede.</p>';
    html += metodoCard();
    html += '<div class="card"><h3>Exemplo: ' + esc(m.metodo.exemplo.pedido) + "</h3><ol class=\"steps\">"
      + m.metodo.exemplo.passos.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ol>"
      + "<pre><code>" + highlight(m.metodo.exemplo.codigo) + "</code></pre><p class=\"muted small\">" + esc(m.metodo.exemplo.obs) + "</p></div>";
    html += "<h2>As ferramentas</h2>";
    m.ferramentas.forEach(function (f) {
      html += '<div class="card"><h3>' + esc(f.nome) + ' <span class="badge">' + esc(f.semana) + "</span></h3>"
        + "<p><b>Pergunte:</b> " + esc(f.pergunta) + "</p><p>" + esc(f.quando) + "</p>"
        + "<pre><code>" + highlight(f.codigo) + "</code></pre><p class=\"muted small\">" + esc(f.cuidado) + "</p></div>";
    });
    html += '<div class="card"><h2>' + esc(m.onde.titulo) + "</h2>"
      + m.onde.texto.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("")
      + "<pre><code>" + highlight(m.onde.codigo) + "</code></pre><p class=\"muted small\">" + esc(m.onde.obs) + "</p></div>";
    html += '<div class="btnrow"><button class="btn" data-go="ferramenta">🧭 Treinar agora</button></div>';
    c.innerHTML = html; bindGo(c); window.scrollTo(0, 0);
  }

  // ---- Desafio relâmpago: 60 segundos de perguntas rápidas ----
  function stopRelampago() { if (relTimer) { clearInterval(relTimer); relTimer = null; } }
  function renderRelampago() {
    var c = $("content");
    c.innerHTML = '<h1>⚡ Desafio relâmpago</h1><p class="muted">Você tem 60 segundos para acertar o máximo de perguntas. Acertou: ganha um ponto. Errou: o app mostra a certa e segue. Seu recorde: <b>' + state.best + "</b>.</p>"
      + '<div class="card" id="relHost"><div class="btnrow"><button class="btn" id="relStart">Começar (60 s)</button></div></div>';
    $("relStart").addEventListener("click", startRelampago);
  }
  function startRelampago() {
    var host = $("relHost");
    var pool = allExercises().filter(function (x) { return x.ex.t === "quiz"; });
    var seen = pool.filter(function (x) { return state.treino[x.lesson.id] || isDone(x.lesson.id); });
    if (seen.length >= 8) pool = seen;
    if (!pool.length) { host.innerHTML = "<p>Ainda não há perguntas.</p>"; return; }
    pool = shuffle(pool);
    var i = 0, score = 0, wrong = 0, left = 60;
    host.innerHTML = '<div class="rel-top"><span id="relScore">⭐ 0</span><span id="relTime" class="rel-time">60</span></div>'
      + '<div class="progressbar"><span id="relBar" style="width:100%"></span></div><div id="relQ"></div>';
    function q() {
      if (i >= pool.length) { pool = shuffle(pool); i = 0; }
      var ex = pool[i++].ex, box = $("relQ"); if (!box) return;
      var order = ex.op.map(function (_, k) { return k; });
      if (!ex.fixo) order = shuffle(order);
      var html = '<p class="ex-p"><b>' + esc(ex.p) + "</b></p>" + (ex.cod ? "<pre><code>" + highlight(ex.cod) + "</code></pre>" : "");
      order.forEach(function (k) { html += '<button class="opt" data-k="' + k + '">' + esc(ex.op[k]) + "</button>"; });
      box.innerHTML = html;
      var locked = false;
      box.querySelectorAll(".opt").forEach(function (b) {
        b.addEventListener("click", function () {
          if (locked) return; locked = true;
          var ok = +b.getAttribute("data-k") === ex.certa;
          if (ok) { score++; b.classList.add("correct"); }
          else {
            wrong++; b.classList.add("wrong");
            box.querySelectorAll(".opt").forEach(function (o) { if (+o.getAttribute("data-k") === ex.certa) o.classList.add("correct"); });
          }
          var sc = $("relScore"); if (sc) sc.textContent = "⭐ " + score;
          setTimeout(function () { if (relTimer) q(); }, ok ? 350 : 1100);
        });
      });
    }
    function end() {
      stopRelampago();
      var novo = score > state.best; if (novo) state.best = score;
      var gain = score * 2; state.xp += gain; touchStreak(); save();
      host.innerHTML = "<h2>⏱ Tempo!</h2><p>Você acertou <b>" + score + "</b> e errou <b>" + wrong + "</b>. "
        + (novo ? "🏆 <b>Novo recorde!</b>" : "Seu recorde: <b>" + state.best + "</b>.") + '</p><p class="xp-gain">+' + gain + ' XP</p>'
        + '<div class="btnrow" id="relBtns"></div>';
      addBtn($("relBtns"), "Jogar de novo", "", startRelampago);
      addBtn($("relBtns"), "Voltar ao início", "secondary", function () { go("home"); });
    }
    relTimer = setInterval(function () {
      left--;
      var t = $("relTime"); if (t) t.textContent = left;
      var bar = $("relBar"); if (bar) bar.style.width = (left / 60 * 100) + "%";
      if (left <= 0) end();
    }, 1000);
    q();
  }

  // ---------- Início ----------
  function init() {
    renderSidebar();
    var ham = $("hamburger"), scrim = $("scrim");
    ham.addEventListener("click", function () {
      var open = $("sidebar").classList.toggle("open");
      scrim.classList.toggle("hidden", !open);
      ham.setAttribute("aria-expanded", String(open));
    });
    scrim.addEventListener("click", closeMenu);
    window.addEventListener("hashchange", route);
    route();
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("service-worker.js").catch(function () {});
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* GeoEstudo – app de estudos de Geotecnia (PWA, sem servidor). Dados ficam só neste aparelho. */
(function () {
  'use strict';
  const G = window.GEO;
  const $app = document.getElementById('app');
  const $nav = document.getElementById('nav');
  const KEY = 'geoapp.v1';
  const STAGES = [1, 7, 30, 90];           // revisão do assunto: 24 h, 7, 30 e 90 dias após "Avançar"
  const STAGE_NAMES = ['24 h', '7 dias', '30 dias', '90 dias'];
  const ORDER = G.areas.flatMap(a => a.aulas);

  /* ------------------------------------------------------------ utilidades */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const pad = n => String(n).padStart(2, '0');
  const fmtISO = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => fmtISO(new Date());
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return fmtISO(d); };
  const br = s => { const [y, m, d] = s.split('-'); return d + '/' + m; };
  const brFull = s => { const [y, m, d] = s.split('-'); return d + '/' + m + '/' + y; };
  const tex = (t, display) => {
    try { return window.katex.renderToString(t, { displayMode: !!display, throwOnError: false, strict: false }); }
    catch (e) { return esc(t); }
  };
  const sym = x => /[\\_{}^]/.test(x) ? tex(x, false) : '<i>' + esc(x) + '</i>';
  const pct = x => Math.round(x * 100);

  /* ------------------------------------------------------------ dados */
  function fresh() { return { v: 1, prefs: { dias: [1, 2, 3, 4, 5], hora: '20:00', alarme: 15 }, aulas: {} }; }
  function load() {
    try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j && j.v === 1) return j; } catch (e) { }
    return fresh();
  }
  let S = load();
  let storageOK = true;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { storageOK = false; } }
  function L(id) {
    if (!S.aulas[id]) S.aulas[id] = { visto: false, revisado: false, conc: { c: 0, t: 0 }, calc: { c: 0, t: 0 }, avancou: null, etapa: 0, prox: null, falhas: 0, reforco: false, rebaixado: false, concluido: false, hist: [] };
    return S.aulas[id];
  }

  /* ------------------------------------------------------------ domínio */
  function stats(id) {
    const l = L(id), t = l.conc.t + l.calc.t, c = l.conc.c + l.calc.c;
    return { t, c, p: (c + 1) / (t + 2), pk: (l.calc.c + 1) / (l.calc.t + 2), tk: l.calc.t, tc: l.conc.t };
  }
  function nivel(id) {
    const s = stats(id), l = L(id);
    let n = 0;                                    // 0 Em construção, 1 Consolidando, 2 Dominado
    if (s.t >= 4 && s.p >= 0.6) n = 1;
    if (s.t >= 8 && s.p >= 0.8 && s.tk >= 3 && s.pk >= 0.7) n = 2;
    if (l.rebaixado && n === 2) n = 1;
    return n;
  }
  const NIVEIS = ['Em construção', 'Consolidando', 'Dominado'];
  function sugestao(id) {
    const s = stats(id);
    if (s.t < 4) return 'Poucas respostas até agora. Faça a fixação e alguns exercícios de cálculo para o indicador ficar confiável.';
    if (s.tk < 3) return 'Faça mais exercícios de cálculo: ainda há poucos para avaliar essa parte.';
    if (s.pk < 0.6) return 'Os exercícios de cálculo são o ponto fraco aqui. Refaça alguns ou veja outra explicação.';
    if (s.p < 0.6) return 'Os erros estão em perguntas conceituais. Releia o núcleo e a seção de pegadinhas.';
    return 'Bom desempenho. Se quiser, avance. Você pode voltar a estudar este assunto quando quiser.';
  }

  /* ------------------------------------------------------------ revisão do assunto */
  function avancar(id) {
    const l = L(id);
    if (l.avancou) return false;
    l.avancou = today(); l.etapa = 0; l.prox = addDays(l.avancou, STAGES[0]); l.concluido = false; l.falhas = 0;
    l.hist.push({ d: today(), e: 'avançou' });
    save(); return true;
  }
  function revisaoPendentes() {
    const t = today();
    return ORDER.filter(id => { const l = L(id); return l.avancou && !l.concluido && l.prox && l.prox <= t; });
  }
  function concluirRevisao(id, score) {
    const l = L(id), ok = score >= 0.6;
    l.hist.push({ d: today(), e: ok ? 'passou ' + STAGE_NAMES[l.etapa] : 'reforço ' + STAGE_NAMES[l.etapa], s: Math.round(score * 100) });
    if (ok) {
      l.falhas = 0; l.reforco = false; l.rebaixado = false; l.etapa++;
      if (l.etapa >= STAGES.length) { l.concluido = true; l.prox = null; }
      else { const alvo = addDays(l.avancou, STAGES[l.etapa]); l.prox = alvo > today() ? alvo : addDays(today(), 2); }
    } else {
      l.falhas++; l.reforco = true; l.prox = addDays(today(), 3);
      if (l.falhas >= 2) l.rebaixado = true;
    }
    save(); return ok;
  }

  /* ------------------------------------------------------------ calendário (.ics) */
  function icsText() {
    const p = S.prefs, now = new Date();
    const stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + 'T' + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + '00Z';
    const [hh, mm] = p.hora.split(':').map(Number);
    const dt = (iso, h, m) => iso.replace(/-/g, '') + 'T' + pad(h) + pad(m) + '00';
    const alarm = (txt) => ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + txt, 'TRIGGER:-PT' + p.alarme + 'M', 'END:VALARM'];
    const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GeoEstudo//PT-BR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:GeoEstudo'];
    const BY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
    if (p.dias.length) {
      let d = today(); for (let i = 0; i < 7 && !p.dias.includes(parse(d).getDay()); i++) d = addDays(d, 1);
      out.push('BEGIN:VEVENT', 'UID:geoestudo-estudo@local', 'DTSTAMP:' + stamp, 'DTSTART:' + dt(d, hh, mm), 'DTEND:' + dt(d, hh + 1 > 23 ? 23 : hh + 1, mm),
        'RRULE:FREQ=WEEKLY;BYDAY=' + p.dias.slice().sort().map(x => BY[x]).join(',') + ';UNTIL=' + dt(addDays(today(), 180), 23, 59),
        'SUMMARY:Estudo de Geotecnia', 'DESCRIPTION:Bloco de estudo. Sem pressão de tempo.', ...alarm('Estudo de Geotecnia'), 'END:VEVENT');
    }
    ORDER.forEach(id => {
      const l = L(id); if (!l.avancou || l.concluido) return;
      for (let e = l.etapa; e < STAGES.length; e++) {
        const dia = e === l.etapa ? l.prox : addDays(l.avancou, STAGES[e]);
        out.push('BEGIN:VEVENT', 'UID:geoestudo-' + id + '-' + e + '@local', 'DTSTAMP:' + stamp, 'DTSTART:' + dt(dia, hh, mm), 'DTEND:' + dt(dia, hh, Math.min(mm + 15, 59)),
          'SUMMARY:' + 'Revisão ' + STAGE_NAMES[e] + ': ' + G.aulas[id].titulo, 'DESCRIPTION:Abra o GeoEstudo em Revisão.', ...alarm('Revisão ' + G.aulas[id].titulo), 'END:VEVENT');
      }
    });
    out.push('END:VCALENDAR');
    return out.join('\r\n');
  }
  function baixar(nome, tipo, texto) {
    try {
      const blob = new Blob([texto], { type: tipo }), url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000); return true;
    } catch (e) { return false; }
  }

  /* ------------------------------------------------------------ interface comum */
  const ICON = {
    hoje: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    estudar: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>',
    questoes: '<path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 12l3 3 5-6"/>',
    revisao: '<path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/>',
    painel: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  function nav(rota) {
    const itens = [['hoje', 'Hoje'], ['estudar', 'Estudar'], ['questoes', 'Questões'], ['revisao', 'Revisão'], ['painel', 'Painel']];
    const ativo = { aula: 'estudar', dominio: 'estudar', pratica: 'questoes', agenda: 'hoje' }[rota] || rota;
    const pend = revisaoPendentes().length;
    $nav.innerHTML = itens.map(([k, n]) => `<a href="#${k}" class="${k === ativo ? 'on' : ''}" aria-label="${n}${k === 'revisao' && pend ? ', ' + pend + ' pendentes' : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>${n}${k === 'revisao' && pend ? ' (' + pend + ')' : ''}</a>`).join('');
  }
  let toastT;
  function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
  const back = (h, t) => `<a class="back" href="${h}">‹ ${esc(t)}</a>`;
  const chipNivel = id => { const n = nivel(id), t = stats(id).t; return t === 0 ? '<span class="tag">Não iniciado</span>' : `<span class="tag ${n === 2 ? 'good' : n === 1 ? 'warn' : ''}">${NIVEIS[n]}</span>`; };
  const bar = (v, ruim) => `<div class="bar ${ruim ? 'bad' : ''}"><i style="width:${Math.max(0, Math.min(100, v))}%"></i></div>`;

  /* ------------------------------------------------------------ telas */
  function vHoje() {
    const pend = revisaoPendentes();
    const prox = ORDER.find(id => !L(id).avancou);
    const done = ORDER.filter(id => L(id).avancou).length;
    let sug;
    if (pend.length) sug = `<h3>${pend.length} revisão(ões) pendente(s)</h3><p class="small muted">${pend.map(id => esc(G.aulas[id].titulo)).join(' · ')}</p><a class="btn" href="#revisao">Fazer revisão</a>`;
    else if (prox) sug = `<h3>${esc(G.aulas[prox].titulo)}</h3><p class="small muted">Aula de cerca de ${G.aulas[prox].minutos} min no núcleo. Vá no seu ritmo.</p><a class="btn" href="#aula/${prox}/nucleo">${stats(prox).t || L(prox).visto ? 'Continuar' : 'Começar'}</a>`;
    else sug = `<h3>Todos os assuntos já foram avançados</h3><p class="small muted">Continue com as revisões do calendário ou refaça exercícios de cálculo.</p><a class="btn" href="#questoes">Exercícios</a>`;
    const ios = /iphone|ipad/i.test(navigator.userAgent) && !(navigator.standalone);
    return `<h1>Hoje</h1><p class="muted small">${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    <h2>Sugestão de hoje · sem pressão de tempo</h2><div class="card">${sug}</div>
    <a class="link" href="#agenda">Agenda e lembretes ›</a>
    <h2>Seu progresso</h2><div class="card"><div class="row between"><span>Assuntos avançados</span><b>${done} de ${ORDER.length}</b></div>${bar(done / ORDER.length * 100)}
    <p class="xs muted" style="margin-top:8px">O app só cobre 3 áreas da Prova 52 (Fluxo, Rochas, Caracterização e cálculos). As demais entram em versões futuras.</p></div>
    <div class="card warn small"><b>Conteúdo ainda não revisado por você.</b> Cada aula tem um selo. Confira com a bibliografia indicada antes de confiar nos números e nas faixas.</div>
    ${ios ? `<div class="card small"><b>Instalar no iPhone:</b> no Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início". Faça um backup de vez em quando em Painel, porque o iOS pode apagar dados de sites pouco usados.</div>` : ''}`;
  }

  function vEstudar() {
    return `<h1>Estudar</h1><p class="muted small">Escolha o assunto. Nada é liberado ou bloqueado: a ordem é sua.</p>` +
      G.areas.map(a => `<h2>${esc(a.nome)}</h2><p class="small muted" style="margin-top:-4px">${esc(a.desc)}</p>` + a.aulas.map(id => {
        const A = G.aulas[id], l = L(id);
        return `<a class="card" style="display:block" href="#aula/${id}/nucleo"><div class="row between"><h3 class="grow">${esc(A.titulo)}</h3>${chipNivel(id)}</div>
        <div class="xs muted">${l.avancou ? 'Avançou em ' + brFull(l.avancou) : l.visto ? 'Em estudo' : 'Não iniciado'} · núcleo ~${A.minutos} min${l.revisado ? ' · revisado por você' : ' · não revisado'}</div></a>`;
      }).join('')).join('');
  }

  function blocoNucleo(b) {
    if (b.t === 'p') return `<p>${rich(b.x)}</p>`;
    if (b.t === 'li') return `<ul class="l">${b.itens.map(i => `<li>${rich(i)}</li>`).join('')}</ul>`;
    if (b.t === 'ex') return `<div class="callout ex"><b class="t">${esc(b.titulo)}</b>${rich(b.x)}</div>`;
    if (b.t === 'f') return `<div class="formula"><div class="nm">${esc(b.nome)}</div><div class="ex">${tex(b.tex, true)}</div>
      <table class="vars">${b.vars.map(v => `<tr><td>${sym(v[0])}</td><td>${esc(v[1])}<span class="un">${esc(v[2])}</span></td></tr>`).join('')}</table>
      <div class="cond"><b>Condições:</b> ${esc(b.cond)}</div></div>`;
    return '';
  }

  const fx = {};     // estado da fixação na sessão
  function vAula(id, tab) {
    const A = G.aulas[id]; if (!A) return vEstudar();
    const l = L(id); if (!l.visto) { l.visto = true; save(); }
    tab = ['nucleo', 'fixacao', 'complementos'].includes(tab) ? tab : 'nucleo';
    const head = `${back('#estudar', 'Estudar')}<div class="row between"><h1 class="grow">${esc(A.titulo)}</h1></div>
      <div class="row" style="flex-wrap:wrap;gap:6px"><span class="tag ${l.revisado ? 'good' : 'warn'}">${l.revisado ? 'Revisado por você' : 'Não revisado'}</span>${chipNivel(id)}</div>
      <div class="seg" role="tablist">${[['nucleo', 'Núcleo'], ['fixacao', 'Fixação'], ['complementos', 'Complementos']].map(([k, n]) => `<a role="tab" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}" href="#aula/${id}/${k}">${n}</a>`).join('')}</div>`;
    let body = '';
    if (tab === 'nucleo') {
      body = `<div class="card"><b>Objetivo.</b> ${esc(A.objetivo)}</div>` + A.nucleo.map(blocoNucleo).join('') +
        `<h2>Pegadinhas de prova</h2><div class="callout peg"><b class="t">Armadilhas conceituais comuns</b><ul>${A.pegadinhas.map(p => `<li>${rich(p)}</li>`).join('')}</ul>
        <p class="xs" style="margin:8px 0 0">São armadilhas de conteúdo, não questões reais de provas anteriores.</p></div>
        <h2>Entendendo na prática</h2><div class="callout ana"><b class="t">Analogia: ${esc(A.analogia.titulo)}</b>${esc(A.analogia.texto)}
        <p style="margin:8px 0 0"><b>Onde funciona:</b> ${esc(A.analogia.funciona)}</p><p style="margin:6px 0 0"><b>Onde falha:</b> ${esc(A.analogia.falha)}</p></div>
        <a class="btn" href="#aula/${id}/fixacao">Ir para a fixação</a>`;
    } else if (tab === 'fixacao') {
      const st = fx[id] = fx[id] || {};
      body = `<p class="muted small">Três perguntas autorais para treino. Cada resposta alimenta seu indicador de domínio, sem limite de tempo.</p>` +
        A.fixacao.map((q, i) => {
          const s = st[i];
          return `<div class="card"><span class="tag">Questão autoral para treinamento</span><p class="cardq" style="font-size:16px">${i + 1}. ${rich(q.q)}</p>` +
            q.op.map((o, k) => `<button class="opt ${s !== undefined ? (k === q.r ? 'ok' : k === s ? 'no' : '') : ''}" ${s !== undefined ? 'disabled' : ''} data-act="resp" data-id="${id}" data-q="${i}" data-k="${k}">${'ABCD'[k]}) ${rich(o)}</button>`).join('') +
            (s !== undefined ? `<div class="callout ${s === q.r ? '' : 'peg'}" style="margin-top:10px"><b class="t">${s === q.r ? 'Correto' : 'Não foi dessa vez'}</b>${rich(q.exp)}</div>` : '') + `</div>`;
        }).join('') +
        `<div class="grid2"><a class="btn alt" href="#pratica/${id}">Exercícios de cálculo</a><a class="btn alt" href="#dominio/${id}">Meu domínio</a></div>
        ${Object.keys(st).length ? `<button class="btn ghost" style="margin-top:10px" data-act="refazer" data-id="${id}">Refazer a fixação</button>` : ''}`;
    } else {
      body = `<h2>Aplicação em petróleo e gás</h2><div class="card">${esc(A.aplicacoes)}</div>
        <h2>Outra explicação</h2><details class="card"><summary>Ver explicação alternativa</summary><p>${esc(A.reforco)}</p></details>
        <h2>Flashcards</h2>${A.flash.map(f => `<details class="card"><summary>${esc(f.q)}</summary><p>${rich(f.a)}</p></details>`).join('')}
        <h2>Videoaulas</h2><div class="card"><p class="small"><b>Curadoria pendente.</b> Os 3 vídeos desta aula ainda não foram selecionados e verificados, e o app não inventa links. Você pode buscar enquanto isso:</p>
        <a class="btn alt sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(A.titulo + ' mecânica dos solos')}">Buscar no YouTube</a></div>
        <h2>Referências</h2><div class="card"><ul class="l">${A.refs.map(r => `<li>${esc(r.r)}${r.lacuna ? `<br><span class="tag warn" style="margin-top:4px">Lacuna</span> <span class="xs muted">${esc(r.lacuna)}</span>` : ''}</li>`).join('')}</ul>
        <p class="xs muted">Normas ABNT estão sem ano de propósito. Confirme título e versão vigente no catálogo da ABNT.</p></div>
        <h2>Revisão do conteúdo</h2><div class="card"><p class="small">Marque quando você tiver conferido esta aula com a bibliografia.</p>
        <button class="btn ${l.revisado ? 'ghost' : ''}" data-act="revisado" data-id="${id}">${l.revisado ? 'Desmarcar "revisado por mim"' : 'Marcar como revisado por mim'}</button></div>`;
    }
    return head + body;
  }

  function vDominio(id) {
    const A = G.aulas[id]; if (!A) return vEstudar();
    const l = L(id), s = stats(id), n = nivel(id);
    const lad = STAGES.map((d, i) => `<div class="${l.avancou && (l.concluido || i < l.etapa) ? 'done' : l.avancou && i === l.etapa ? 'now' : ''}">${STAGE_NAMES[i]}</div>`).join('');
    return `${back('#aula/' + id + '/fixacao', A.titulo)}<h1>Seu domínio neste assunto</h1>
      <div class="card"><h2 style="margin-top:0">Nível atual</h2><div class="lvl">${NIVEIS.map((x, i) => `<span class="${i === n ? 'on ' + (n === 2 ? 'd' : n === 0 && s.t >= 4 ? 'c0' : '') : ''}">${x}</span>`).join('')}</div>
      ${l.rebaixado ? '<p class="xs muted" style="margin-top:8px">Rebaixado por duas revisões seguidas com erros. Volta a subir quando você passar numa revisão.</p>' : ''}</div>
      <div class="card"><h2 style="margin-top:0">Como chegamos aqui</h2>
      <div class="row between"><span>Perguntas conceituais</span><b>${l.conc.c} de ${l.conc.t}</b></div>
      <div class="row between"><span>Exercícios de cálculo</span><b>${l.calc.c} de ${l.calc.t}</b></div>
      <p class="xs muted" style="margin:8px 0 0">Poucas respostas dão um indicador instável: ele orienta, não decide. A estimativa suaviza (soma 1 acerto e 1 erro virtuais).</p></div>
      <div class="card warn"><b>Sugestão do app.</b> ${esc(sugestao(id))}</div>
      <div class="card"><h2 style="margin-top:0">Se estiver difícil</h2><a class="link" href="#aula/${id}/complementos">Ver uma explicação alternativa</a><a class="link" href="#pratica/${id}" style="border-top:1px solid var(--line)">Fazer exercícios de cálculo</a></div>
      <div class="card"><h2 style="margin-top:0">Revisões deste assunto</h2><div class="ladder">${lad}</div>
      <p class="small muted">${l.avancou ? (l.concluido ? 'Ciclo completo.' : 'Próxima revisão: ' + brFull(l.prox) + ' (' + STAGE_NAMES[l.etapa] + ').') : 'Ao avançar, o assunto entra nas revisões de 24 h, 7, 30 e 90 dias.'}</p></div>
      ${l.avancou ? `<button class="btn" disabled>Já avançou em ${brFull(l.avancou)}</button>` : `<button class="btn" data-act="avancar" data-id="${id}">Avançar para o próximo assunto</button>`}
      <a class="btn alt" style="margin-top:10px" href="#aula/${id}/nucleo">Continuar estudando</a>
      <p class="xs muted" style="text-align:center;margin-top:10px">A decisão é sempre sua. O botão fica ativo em qualquer nível.</p>`;
  }

  /* exercícios de cálculo (parametrizados) */
  const pr = {};
  function vQuestoes() {
    return `<h1>Questões</h1><p class="muted small">Exercícios de cálculo com números novos a cada tentativa. Sem cronômetro.</p>
      <a class="btn" href="#pratica/all">Cálculo misto (todas as aulas)</a><h2>Por assunto</h2>` +
      ORDER.map(id => `<a class="card" style="display:block" href="#pratica/${id}"><div class="row between"><h3 class="grow">${esc(G.aulas[id].titulo)}</h3><span class="xs muted">${L(id).calc.c}/${L(id).calc.t}</span></div></a>`).join('') +
      `<p class="xs muted">Todas as questões são autorais, feitas para treino. O app não traz questões históricas de provas.</p>`;
  }
  function novoEx(alvo) {
    const id = alvo === 'all' ? ORDER[Math.floor(Math.random() * ORDER.length)] : alvo;
    pr[alvo] = { id, ex: G.aulas[id].calc(), res: null };
  }
  function vPratica(alvo) {
    if (alvo !== 'all' && !G.aulas[alvo]) return vQuestoes();
    if (!pr[alvo]) novoEx(alvo);
    const p = pr[alvo], A = G.aulas[p.id], e = p.ex;
    return `${back('#questoes', 'Questões')}<h1>Exercício de cálculo</h1><p class="small muted">${esc(A.titulo)}</p>
      <div class="card"><span class="tag">Questão autoral para treinamento</span><p class="cardq">${esc(e.q)}</p>
      <label class="small muted" for="resp">Sua resposta ${esc(e.unit)} (use vírgula ou ponto)</label>
      <input id="resp" class="inp" inputmode="decimal" autocomplete="off" ${p.res ? 'disabled value="' + esc(p.res.txt) + '"' : ''}>
      ${p.res ? `<div class="callout ${p.res.ok ? '' : 'peg'}" style="margin-top:12px"><b class="t">${p.res.ok ? 'Correto' : 'Não foi dessa vez'}</b>${esc(e.sol)}${p.res.ok ? '' : '<br>' + (p.res.nan ? 'Não consegui ler o número digitado.' : '')}</div>
      <button class="btn" style="margin-top:10px" data-act="outro" data-alvo="${alvo}">Outro exercício</button>
      <a class="link" href="#aula/${p.id}/nucleo">Reler a aula</a>` : `<button class="btn" style="margin-top:12px" data-act="conferir" data-alvo="${alvo}">Conferir</button>`}</div>
      <p class="xs muted">Tolerância de correção: ${e.abs ? '± ' + String(e.tol).replace('.', ',') : '± ' + Math.round(e.tol * 100) + '%'}. Os resultados contam para o seu domínio.</p>`;
  }

  /* revisão */
  let rev = null;
  function vRevisao(id) {
    if (id && G.aulas[id] && L(id).avancou) return vSessao(id);
    const pend = revisaoPendentes(), t = today();
    const fut = ORDER.filter(i => L(i).avancou && !L(i).concluido && L(i).prox > t).sort((a, b) => L(a).prox.localeCompare(L(b).prox));
    return `<h1>Revisão</h1><p class="muted small">A revisão é por assunto, no ciclo 24 h, 7, 30 e 90 dias contados a partir do "Avançar". Cada sessão usa os flashcards do assunto.</p>
      <h2>Pendentes hoje</h2>${pend.length ? pend.map(i => `<div class="card"><div class="row between"><div class="grow"><h3>${esc(G.aulas[i].titulo)}</h3><div class="xs muted">Revisão de ${STAGE_NAMES[L(i).etapa]}${L(i).reforco ? ' · com reforço' : ''}</div></div><a class="btn sm" style="width:auto" href="#revisao/${i}">Revisar</a></div></div>`).join('') : '<div class="card muted small">Nada pendente. Quando você avançar um assunto, a primeira revisão aparece após 24 h.</div>'}
      <h2>Próximas</h2>${fut.length ? fut.map(i => `<div class="card"><div class="row between"><span>${esc(G.aulas[i].titulo)}</span><b>${br(L(i).prox)} · ${STAGE_NAMES[L(i).etapa]}</b></div></div>`).join('') : '<div class="card muted small">Sem revisões agendadas.</div>'}
      <a class="link" href="#agenda">Levar para o calendário ›</a>`;
  }
  function vSessao(id) {
    const A = G.aulas[id], l = L(id);
    if (!rev || rev.id !== id) rev = { id, i: 0, mostrou: false, notas: [], fim: null };
    if (rev.fim) {
      const r = rev.fim;
      return `${back('#revisao', 'Revisão')}<h1>${r.ok ? 'Revisão concluída' : 'Reforço necessário'}</h1>
        <div class="card ${r.ok ? 'good' : 'warn'}"><p>Aproveitamento: <b>${r.sc}%</b>.</p>${r.ok ? `<p>${l.concluido ? 'Você completou o ciclo de revisões deste assunto.' : 'Próxima revisão (' + STAGE_NAMES[l.etapa] + '): <b>' + brFull(l.prox) + '</b>.'}</p>` :
          `<p>O assunto volta ao mesmo estágio e será revisado de novo em <b>${brFull(l.prox)}</b>. Antes disso, veja a explicação alternativa:</p><p class="small">${esc(A.reforco)}</p>${l.rebaixado ? '<p class="small">Duas revisões seguidas com erros: o nível de domínio foi rebaixado até você passar numa revisão.</p>' : ''}`}</div>
        <a class="btn" href="#revisao">Voltar</a>${r.ok ? '' : `<a class="btn alt" style="margin-top:10px" href="#aula/${id}/nucleo">Reler o núcleo</a>`}`;
    }
    const f = A.flash[rev.i];
    return `${back('#revisao', 'Revisão')}<h1>${esc(A.titulo)}</h1><p class="small muted">Revisão de ${STAGE_NAMES[l.etapa]} · cartão ${rev.i + 1} de ${A.flash.length}. Tente lembrar antes de ver a resposta.</p>
      ${bar(rev.i / A.flash.length * 100)}<div class="card" style="margin-top:12px"><p class="cardq">${esc(f.q)}</p>
      ${rev.mostrou ? `<div class="callout ana">${rich(f.a)}</div><div class="grid2" style="grid-template-columns:repeat(3,1fr)"><button class="btn bad sm" data-act="nota" data-n="0">Errei</button><button class="btn warnb sm" data-act="nota" data-n="0.5">Difícil</button><button class="btn good sm" data-act="nota" data-n="1">Acertei</button></div>` : `<button class="btn" data-act="mostrar">Mostrar resposta</button>`}</div>
      <p class="xs muted">O intervalo da próxima revisão segue o ciclo do assunto, não o botão que você tocar.</p>`;
  }

  function vPainel() {
    const areas = [['Fluxo', 1, 4], ['Geossintéticos', 1, 4], ['Rochas', 2, 7], ['Caracterização e compactação', 2, 7], ['Tensões e adensamento', 3, 8], ['Fundações', 3, 5], ['Estabilidade e contenção', 4, 6], ['Investigação', 6, 9]];
    const tc = ORDER.reduce((a, i) => a + L(i).conc.t, 0), cc = ORDER.reduce((a, i) => a + L(i).conc.c, 0), tk = ORDER.reduce((a, i) => a + L(i).calc.t, 0), ck = ORDER.reduce((a, i) => a + L(i).calc.c, 0);
    return `<h1>Painel</h1>
      <h2>Diagnóstico da Prova 52 (Transpetro)</h2><div class="card"><div class="row between"><b>Específicas</b><b>22 de 50 (44%)</b></div>${bar(44, true)}
      <p class="xs muted" style="margin:8px 0">Dado lançado a partir do seu gabarito. A nota de corte eliminatória em Fase 1 é 50%.</p>
      ${areas.map(a => `<div style="margin-top:10px"><div class="row between small"><span>${a[0]}</span><span>${a[1]}/${a[2]}</span></div>${bar(a[1] / a[2] * 100, a[1] / a[2] < 0.5)}</div>`).join('')}</div>
      <h2>Seu estudo no app</h2><div class="card">
      <div class="row between"><span>Perguntas conceituais</span><b>${cc}/${tc}${tc ? ' (' + pct(cc / tc) + '%)' : ''}</b></div>
      <div class="row between"><span>Exercícios de cálculo</span><b>${ck}/${tk}${tk ? ' (' + pct(ck / tk) + '%)' : ''}</b></div>
      <div style="margin-top:10px">${ORDER.map(id => `<a class="row between" style="min-height:44px;border-top:1px solid var(--line)" href="#dominio/${id}"><span class="small">${esc(G.aulas[id].titulo)}</span>${chipNivel(id)}</a>`).join('')}</div></div>
      <h2>Dados e backup</h2><div class="card"><p class="small">Seus dados ficam só neste aparelho. O iOS pode apagar dados de sites que ficam semanas sem uso, então exporte de vez em quando.${storageOK ? '' : ' <b>Atenção: o armazenamento falhou neste navegador.</b>'}</p>
      <div class="stack"><button class="btn alt" data-act="exportar">Baixar backup (.json)</button><button class="btn alt" data-act="copiar">Copiar backup</button>
      <textarea id="imp" placeholder="Cole aqui o texto do backup para restaurar"></textarea><button class="btn ghost" data-act="importar">Restaurar do texto colado</button>
      <button class="btn bad" data-act="zerar">Apagar todos os dados</button></div></div>
      <p class="xs muted">Versão de protótipo. Conteúdo não revisado por você até ser marcado em cada aula.</p>`;
  }

  function vAgenda() {
    const p = S.prefs, DN = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const ag = ORDER.filter(i => L(i).avancou && !L(i).concluido);
    const lista = [];
    ag.forEach(i => { for (let e = L(i).etapa; e < STAGES.length; e++) lista.push([e === L(i).etapa ? L(i).prox : addDays(L(i).avancou, STAGES[e]), STAGE_NAMES[e], G.aulas[i].titulo]); });
    lista.sort((a, b) => a[0].localeCompare(b[0]));
    return `${back('#hoje', 'Hoje')}<h1>Agenda e lembretes</h1><p class="small muted">Os lembretes vêm do seu calendário (Apple Calendário, Google Agenda ou Outlook). O app não envia notificações próprias.</p>
      <div class="card"><h2 style="margin-top:0">Dias e horário de estudo</h2><div class="days">${DN.map((n, d) => `<button class="${p.dias.includes(d) ? 'on' : ''}" data-act="dia" data-d="${d}" aria-pressed="${p.dias.includes(d)}">${n}</button>`).join('')}</div>
      <div class="row between" style="margin-top:12px"><label for="hora">Horário</label><input id="hora" type="time" value="${p.hora}" data-act="hora"></div>
      <div class="row between" style="margin-top:10px"><label for="alarme">Lembrete antes</label><select id="alarme" data-act="alarme">${[0, 5, 15, 30, 60].map(m => `<option value="${m}" ${m === p.alarme ? 'selected' : ''}>${m ? m + ' min' : 'na hora'}</option>`).join('')}</select></div></div>
      <div class="card"><h2 style="margin-top:0">Revisões que vão para o calendário</h2>${lista.length ? lista.map(x => `<div class="row between small" style="margin-bottom:6px"><span>Revisão ${x[1]} · ${esc(x[2])}</span><b>${br(x[0])}</b></div>`).join('') : '<p class="small muted">Ainda não há revisões: elas nascem quando você toca em "Avançar para o próximo assunto".</p>'}
      <p class="xs muted">Se uma data mudar, baixe o arquivo de novo e substitua os eventos no calendário.</p></div>
      <button class="btn" data-act="ics">Baixar arquivo para o calendário (.ics)</button>
      <p class="xs muted" style="margin-top:8px">Alguns apps de calendário ignoram o alerta embutido no arquivo. Confira o lembrete depois de importar.</p>`;
  }

  /* ------------------------------------------------------------ roteador */
  function render() {
    const h = (location.hash || '#hoje').replace(/^#/, '').split('/');
    const rota = h[0] || 'hoje';
    let html;
    if (rota === 'estudar') html = vEstudar();
    else if (rota === 'aula') html = vAula(h[1], h[2]);
    else if (rota === 'dominio') html = vDominio(h[1]);
    else if (rota === 'questoes') html = vQuestoes();
    else if (rota === 'pratica') html = vPratica(h[1] || 'all');
    else if (rota === 'revisao') html = vRevisao(h[1]);
    else if (rota === 'painel') html = vPainel();
    else if (rota === 'agenda') html = vAgenda();
    else html = vHoje();
    $app.innerHTML = html; nav(rota);
  }
  window.addEventListener('hashchange', () => { if (/^#revisao\//.test(location.hash)) rev = null; render(); window.scrollTo(0, 0); });

  /* ------------------------------------------------------------ eventos */
  function parseNum(s) { s = String(s).trim().replace(/\s/g, '').replace(',', '.'); return /^-?\d*\.?\d+(e-?\d+)?$/i.test(s) ? parseFloat(s) : NaN; }
  document.addEventListener('click', ev => {
    const el = ev.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act, d = el.dataset;
    if (a === 'resp') {
      const q = G.aulas[d.id].fixacao[+d.q], k = +d.k, st = fx[d.id] = fx[d.id] || {};
      if (st[d.q] !== undefined) return; st[d.q] = k;
      const l = L(d.id); l.conc.t++; if (k === q.r) l.conc.c++; save(); render();
    } else if (a === 'refazer') { fx[d.id] = {}; render(); }
    else if (a === 'revisado') { const l = L(d.id); l.revisado = !l.revisado; save(); render(); }
    else if (a === 'avancar') { if (avancar(d.id)) { toast('Avançou. Primeira revisão em ' + brFull(L(d.id).prox)); const i = ORDER.indexOf(d.id), n = ORDER[i + 1]; location.hash = n ? '#aula/' + n + '/nucleo' : '#hoje'; } }
    else if (a === 'conferir') {
      const p = pr[d.alvo], inp = document.getElementById('resp'), v = parseNum(inp.value), e = p.ex;
      if (isNaN(v)) { toast('Digite um número'); return; }
      const ok = Math.abs(v - e.ans) <= (e.abs ? e.tol : Math.abs(e.ans) * e.tol);
      p.res = { ok, txt: inp.value, nan: false }; const l = L(p.id); l.calc.t++; if (ok) l.calc.c++; save(); render();
    } else if (a === 'outro') { novoEx(d.alvo); render(); }
    else if (a === 'mostrar') { rev.mostrou = true; render(); }
    else if (a === 'nota') {
      rev.notas.push(+d.n); rev.mostrou = false; rev.i++;
      const A = G.aulas[rev.id];
      if (rev.i >= A.flash.length) { const sc = rev.notas.reduce((x, y) => x + y, 0) / rev.notas.length; const ok = concluirRevisao(rev.id, sc); rev.fim = { ok, sc: pct(sc) }; }
      render();
    }
    else if (a === 'dia') { const n = +d.d, i = S.prefs.dias.indexOf(n); if (i >= 0) S.prefs.dias.splice(i, 1); else S.prefs.dias.push(n); save(); render(); }
    else if (a === 'ics') { if (baixar('geoestudo.ics', 'text/calendar', icsText())) toast('Arquivo gerado'); else toast('Não foi possível baixar neste navegador'); }
    else if (a === 'exportar') { if (baixar('geoestudo-backup.json', 'application/json', JSON.stringify(S))) toast('Backup gerado'); else toast('Use "Copiar backup"'); }
    else if (a === 'copiar') { const txt = JSON.stringify(S); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Backup copiado'), () => { const t = document.getElementById('imp'); t.value = txt; t.select(); toast('Copie o texto da caixa'); }); }
    else if (a === 'importar') {
      try { const j = JSON.parse(document.getElementById('imp').value); if (!j || j.v !== 1 || !j.aulas) throw 0; S = j; save(); toast('Backup restaurado'); render(); } catch (e) { toast('Texto de backup inválido'); }
    } else if (a === 'zerar') {
      if (el.dataset.c === '1') { S = fresh(); save(); rev = null; toast('Dados apagados'); render(); }
      else { el.dataset.c = '1'; el.textContent = 'Toque de novo para confirmar'; setTimeout(() => { if (el.isConnected) { el.dataset.c = ''; el.textContent = 'Apagar todos os dados'; } }, 4000); }
    }
  });
  document.addEventListener('change', ev => {
    const el = ev.target.closest('[data-act]'); if (!el) return;
    if (el.dataset.act === 'hora' && /^\d\d:\d\d$/.test(el.value)) { S.prefs.hora = el.value; save(); }
    if (el.dataset.act === 'alarme') { S.prefs.alarme = +el.value; save(); }
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'resp') { const b = document.querySelector('[data-act="conferir"]'); if (b) b.click(); } });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  window.__geo = { S: () => S, L, nivel, avancar, concluirRevisao, icsText, addDays, today, ORDER, render };
  render();
})();

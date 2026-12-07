/* Conteúdo – Área: Caracterização e cálculos
   Regras: nada de questão histórica inventada; questões são autorais; referências sem página/capítulo
   que eu não tenha verificado (campo "lacuna"); normas sem ano. Status inicial: não revisado. */
(function () {
  const T = String.raw;
  const G = (window.GEO = window.GEO || { areas: [], aulas: {} });
  const rnd = (a, b, s) => { s = s || 1; const n = Math.floor((b - a) / s) + 1; return a + s * Math.floor(Math.random() * n); };
  G.rnd = rnd;

  G.areas.push({
    id: 'caracterizacao', nome: 'Caracterização e cálculos', cor: '#0B6E6A',
    desc: 'Índices físicos, limites de consistência e compactação.',
    aulas: ['indices', 'atterberg', 'compactacao']
  });

  /* ---------------------------------------------------------------- A1 */
  G.aulas.indices = {
    id: 'indices', area: 'caracterizacao', titulo: 'Índices físicos e densidade relativa', minutos: 10,
    objetivo: 'Relacionar volumes e massas das três fases do solo e usar a densidade relativa em solos granulares.',
    nucleo: [
      { t: 'p', x: 'O solo é um conjunto de **sólidos**, **água** e **ar**. Todo índice físico é uma razão entre volumes ou entre massas dessas fases.' },
      { t: 'f', nome: 'Índice de vazios e porosidade', tex: T`e=\dfrac{V_v}{V_s}\qquad n=\dfrac{V_v}{V}=\dfrac{e}{1+e}`,
        vars: [['e', 'índice de vazios', 'adimensional'], ['n', 'porosidade', 'adimensional (ou %)'], ['V_v', 'volume de vazios', 'm³'], ['V_s', 'volume de sólidos', 'm³'], ['V', 'volume total', 'm³']],
        cond: 'Vale para qualquer solo. O índice de vazios pode ser maior que 1 (argilas moles); a porosidade é sempre menor que 1.' },
      { t: 'f', nome: 'Relação fundamental', tex: T`S\,e = w\,G_s`,
        vars: [['S', 'grau de saturação (Vw/Vv)', 'decimal ou %'], ['w', 'teor de umidade (Mw/Ms)', 'decimal ou %'], ['G_s', 'densidade relativa dos grãos', 'adimensional']],
        cond: 'Use w e S na mesma base (decimal com decimal). Gs próximo de 2,65 é ordem de grandeza para areias quartzosas; solos tropicais podem diferir, então use o valor do enunciado ou do ensaio.' },
      { t: 'f', nome: 'Pesos específicos', tex: T`\gamma_d=\dfrac{G_s\,\gamma_w}{1+e}\qquad \gamma=\gamma_d\,(1+w)\qquad \gamma_{sat}=\dfrac{(G_s+e)\,\gamma_w}{1+e}`,
        vars: [['\\gamma_d', 'peso específico seco', 'kN/m³'], ['\\gamma', 'peso específico natural', 'kN/m³'], ['\\gamma_{sat}', 'peso específico saturado', 'kN/m³'], ['\\gamma_w', 'peso específico da água (≈ 9,81; muitos enunciados adotam 10)', 'kN/m³']],
        cond: 'γd não depende de w: depende só de Gs e e. O γsat vale para S = 100%.' },
      { t: 'f', nome: 'Densidade relativa', tex: T`D_r=\dfrac{e_{max}-e}{e_{max}-e_{min}}`,
        vars: [['D_r', 'densidade relativa (também ID, índice de compacidade)', 'decimal ou %'], ['e_{max}', 'índice de vazios no estado mais fofo', 'adimensional'], ['e_{min}', 'índice de vazios no estado mais compacto', 'adimensional'], ['e', 'índice de vazios in situ', 'adimensional']],
        cond: 'Só para solos granulares sem coesão. Dr = 0 é o estado mais fofo; Dr = 100% é o mais compacto.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Areia com emax = 0,90 e emin = 0,50 está com Dr = 60%. Então e = 0,90 − 0,60 × (0,90 − 0,50) = **0,66**.' },
      { t: 'p', x: 'Os limites de classe de Dr **variam por autor**. Com três classes (Terzaghi e Peck): fofa até 1/3, medianamente compacta de 1/3 a 2/3, compacta acima de 2/3. Confira a tabela do livro que sua banca usa.' }
    ],
    pegadinhas: [
      'Na fórmula de Dr, **emax** fica no numerador e na diferença: se você trocar a ordem, o resultado fica negativo ou invertido.',
      'γd **não muda** com a umidade. O que muda com w é o peso específico natural γ.',
      'Dr não se aplica a argilas: emax e emin só fazem sentido em solos granulares.',
      'Use o γw do enunciado (9,81 ou 10 kN/m³). A resposta final muda e a alternativa certa pode depender disso.'
    ],
    analogia: {
      titulo: 'Caixa de bolinhas de gude',
      texto: 'Uma caixa com bolinhas jogadas de qualquer jeito ocupa mais volume do que a mesma caixa com as bolinhas bem arrumadas. O índice de vazios mede quanto "espaço de ar" sobra entre as bolinhas.',
      funciona: 'Mostra por que e diminui quando o solo é compactado e por que existe um estado máximo de arrumação (emin).',
      falha: 'Esferas iguais têm emin ≈ 0,35 e emax em torno de 0,91 (arranjo cúbico). Grãos reais têm formas e tamanhos variados, então seus emax e emin vêm de ensaio, não dessa conta.'
    },
    flash: [
      { q: 'Como se define a densidade relativa Dr?', a: 'Dr = (emax − e)/(emax − emin). Mede onde o solo granular está entre o estado mais fofo (0) e o mais compacto (100%).' },
      { q: 'Qual é a relação fundamental entre S, e, w e Gs?', a: 'S·e = w·Gs' },
      { q: 'Como se calcula γd em função de Gs e e?', a: 'γd = Gs·γw/(1 + e). Não depende de w.' },
      { q: 'Como converter e em n?', a: 'n = e/(1 + e)' }
    ],
    fixacao: [
      { q: 'Duas amostras do mesmo solo têm o mesmo índice de vazios e o mesmo Gs, mas teores de umidade diferentes. Qual afirmação é correta?',
        op: ['Têm o mesmo γd e γ diferentes.', 'Têm o mesmo γ e γd diferentes.', 'Têm γd diferentes, porque o peso de água é diferente.', 'Têm o mesmo grau de saturação.'], r: 0,
        exp: 'γd = Gs·γw/(1+e) depende só de Gs e e. Já γ = γd(1+w) muda com w. O grau de saturação também muda, pois S = wGs/e.' },
      { q: 'Uma areia apresenta Dr = 0%. Isso significa que:',
        op: ['e = emin: estado mais compacto.', 'e = emax: estado mais fofo.', 'a areia está seca.', 'e = 0.'], r: 1,
        exp: 'Dr = (emax − e)/(emax − emin). Com e = emax o numerador é zero.' },
      { q: 'Por que a densidade relativa não é usada para classificar argilas moles?',
        op: ['Porque emax e emin, obtidos por ensaios de despejo e vibração, só têm sentido em solos granulares sem coesão.', 'Porque argilas têm Gs menor que areias.', 'Porque argilas não possuem vazios.', 'Porque em argilas o índice de vazios nunca passa de 1.'], r: 0,
        exp: 'A última alternativa é falsa: argilas moles podem ter e bem maior que 1. A coesão e a estrutura da argila impedem definir um "estado mais fofo" por despejo.' }
    ],
    calc: function () {
      const emax = rnd(80, 110, 2) / 100, emin = rnd(40, 55, 1) / 100, Dr = rnd(30, 85, 5);
      const e = emax - (Dr / 100) * (emax - emin);
      return { q: `Uma areia tem emax = ${emax.toFixed(2)} e emin = ${emin.toFixed(2)}. Qual o índice de vazios in situ quando Dr = ${Dr}%?`,
        unit: '(adimensional)', ans: e, tol: 0.01, abs: true,
        sol: `e = emax − Dr·(emax − emin) = ${emax.toFixed(2)} − ${(Dr / 100).toFixed(2)} × (${emax.toFixed(2)} − ${emin.toFixed(2)}) = ${e.toFixed(3)}` };
    },
    reforco: 'Pense em uma régua. A ponta zero é o estado mais fofo possível (emax) e a ponta 100% é o mais compacto possível (emin). Dr diz em que ponto da régua a areia está. Se e está a 60% do caminho entre emax e emin, Dr = 60%.',
    aplicacoes: 'Aterros de plataformas e bases de equipamentos são especificados por grau de compactação ou, em areias, por compacidade relativa. Dr também é usada para avaliar areias de fundação sob tanques e estruturas industriais.',
    refs: [
      { r: 'PINTO, C. S. Curso Básico de Mecânica dos Solos. São Paulo: Oficina de Textos.', lacuna: 'Localizar capítulo de índices físicos na edição que você usa.' },
      { r: 'DAS, B. M. Principles of Geotechnical Engineering. Cengage.', lacuna: 'Conferir a tabela de classes de Dr na edição.' },
      { r: 'LAMBE, T. W.; WHITMAN, R. V. Soil Mechanics. New York: Wiley, 1969.' },
      { r: 'ABNT NBR 6508 (massa específica dos grãos), NBR 12004 e NBR 12051 (índices de vazios máximo e mínimo).', lacuna: 'Confirmar título e vigência no catálogo da ABNT.' }
    ]
  };

  /* ---------------------------------------------------------------- A2 */
  G.aulas.atterberg = {
    id: 'atterberg', area: 'caracterizacao', titulo: 'Limites de Atterberg e plasticidade', minutos: 10,
    objetivo: 'Calcular IP, IC e atividade e interpretar a carta de plasticidade de Casagrande.',
    nucleo: [
      { t: 'p', x: 'Conforme o teor de umidade aumenta, o solo fino passa de **sólido** a **semissólido**, **plástico** e **líquido**. Os limites de consistência marcam essas fronteiras: **LP** (plástico para semissólido) e **LL** (líquido para plástico).' },
      { t: 'f', nome: 'Índices de plasticidade e consistência', tex: T`IP=LL-LP\qquad IC=\dfrac{LL-w}{IP}\qquad IL=\dfrac{w-LP}{IP}=1-IC`,
        vars: [['LL', 'limite de liquidez', '% (umidade)'], ['LP', 'limite de plasticidade', '% (umidade)'], ['IP', 'índice de plasticidade', '% (pontos de umidade)'], ['w', 'umidade natural', '%'], ['IC', 'índice de consistência', 'adimensional'], ['IL', 'índice de liquidez', 'adimensional']],
        cond: 'IC = 1 significa w = LP; IC = 0 significa w = LL. As faixas de classificação de consistência variam por autor, então use a do enunciado.' },
      { t: 'f', nome: 'Atividade da argila (Skempton)', tex: T`A=\dfrac{IP}{\%\ \text{de partículas}<2\,\mu m}`,
        vars: [['A', 'atividade', 'adimensional'], ['IP', 'índice de plasticidade', '%'], ['% < 2 µm', 'fração argila', '%']],
        cond: 'Skempton (1953): inativa A < 0,75; normal 0,75 a 1,25; ativa A > 1,25. A fração argila é a menor que 2 µm.' },
      { t: 'f', nome: 'Linha A da carta de plasticidade', tex: T`IP=0{,}73\,(LL-20)`,
        vars: [['IP', 'ordenada', '%'], ['LL', 'abscissa', '%']],
        cond: 'Pontos acima da linha A: argilas (C). Abaixo: siltos (M) ou orgânicos (O). LL = 50% separa baixa (L) e alta (H) plasticidade.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'LL = 62%, LP = 28%, w = 40%. IP = 34%. IC = (62 − 40)/34 = **0,65**. IL = 0,35.' }
    ],
    pegadinhas: [
      'IP é uma **diferença** entre limites, não um limite. Areia sem plasticidade é "NP".',
      'IC e IL somam 1. Se um item pede IL e você calcula IC, a resposta fica errada.',
      'LL e LP são determinados na fração que passa na peneira nº 40 (0,42 mm), não no solo todo.',
      'A atividade usa a fração menor que 2 µm. Cuidado se o enunciado der "% menor que 0,005 mm".'
    ],
    analogia: {
      titulo: 'Massa de modelar',
      texto: 'Seca demais, a massa quebra. Com a água certa, ela molda sem rachar. Com água demais, escorre. O intervalo em que ela molda é a faixa plástica, e o IP mede a largura dessa faixa.',
      funciona: 'Ajuda a ver a sequência dos estados e por que um IP maior significa que o solo suporta mais água ainda mantendo comportamento plástico.',
      falha: 'LL e LP não são sensações de modelagem: são definidos por ensaios padronizados (concha de Casagrande e rolamento de cilindros). E o efeito da água em argilas depende da mineralogia, algo que a massa de modelar não mostra.'
    },
    flash: [
      { q: 'IC = 1 significa que a umidade natural é igual a quê?', a: 'Ao limite de plasticidade (w = LP). IC = 0 corresponde a w = LL.' },
      { q: 'Qual a equação da linha A de Casagrande?', a: 'IP = 0,73·(LL − 20). Acima: argilas. Abaixo: siltos e orgânicos.' },
      { q: 'Como se calcula a atividade de Skempton?', a: 'A = IP / (% de partículas < 2 µm). Inativa < 0,75, normal 0,75 a 1,25, ativa > 1,25.' },
      { q: 'Qual a relação entre IC e IL?', a: 'IC + IL = 1' }
    ],
    fixacao: [
      { q: 'Um solo apresenta IC = 1,0. Isso indica que o teor de umidade natural é igual:',
        op: ['ao limite de liquidez.', 'ao limite de plasticidade.', 'ao índice de plasticidade.', 'a zero.'], r: 1,
        exp: 'IC = (LL − w)/IP = 1, então w = LL − IP = LP.' },
      { q: 'Um ponto da carta de plasticidade tem LL = 60% e IP = 35%. Com a linha A em IP = 0,73(LL − 20), a classificação mais provável é:',
        op: ['Argila de alta plasticidade (CH).', 'Silte de alta plasticidade (MH).', 'Argila de baixa plasticidade (CL).', 'Silte de baixa plasticidade (ML).'], r: 0,
        exp: 'Na linha A, para LL = 60: 0,73 × 40 = 29,2. Como IP = 35 está acima, é argila. Como LL > 50, é de alta plasticidade.' },
      { q: 'Uma argila tem IP = 30% e 60% de partículas menores que 2 µm. Qual a atividade e a classificação de Skempton?',
        op: ['0,50, inativa.', '2,0, ativa.', '0,50, ativa.', '2,0, inativa.'], r: 0,
        exp: 'A = 30/60 = 0,50, menor que 0,75, portanto inativa.' }
    ],
    calc: function () {
      const LL = rnd(40, 80, 2), LP = rnd(20, 34, 1), IP = LL - LP;
      const w = Math.round(LP + (0.25 + Math.random() * 0.6) * IP);
      const IC = (LL - w) / IP;
      return { q: `Um solo tem LL = ${LL}%, LP = ${LP}% e umidade natural w = ${w}%. Qual o índice de consistência IC?`,
        unit: '(adimensional)', ans: IC, tol: 0.02, abs: true,
        sol: `IP = ${LL} − ${LP} = ${IP}. IC = (LL − w)/IP = (${LL} − ${w})/${IP} = ${IC.toFixed(3)}` };
    },
    reforco: 'Imagine uma escada de umidade. Em cima está o LL (líquido), embaixo o LP (plástico). O IC diz quão perto do degrau de cima você está: IC = 0 no LL, IC = 1 no LP. Quanto maior o IC, mais "firme" está a argila.',
    aplicacoes: 'IC e IL ajudam a avaliar a consistência de argilas de fundação e de aterros. A classificação por plasticidade orienta a escolha de solo para aterros compactados e a previsão de comportamento de argilas moles.',
    refs: [
      { r: 'PINTO, C. S. Curso Básico de Mecânica dos Solos. São Paulo: Oficina de Textos.', lacuna: 'Conferir as faixas de consistência por IC na edição que você usa.' },
      { r: 'CASAGRANDE, A. Research on the Atterberg limits of soils. Public Roads, 1932.' },
      { r: 'SKEMPTON, A. W. The colloidal activity of clays. Proc. 3rd ICSMFE, 1953.' },
      { r: 'ABNT NBR 6459 (limite de liquidez), NBR 7180 (limite de plasticidade), NBR 6457 (preparação de amostras).', lacuna: 'Confirmar título e vigência no catálogo da ABNT.' }
    ]
  };

  /* ---------------------------------------------------------------- A3 */
  G.aulas.compactacao = {
    id: 'compactacao', area: 'caracterizacao', titulo: 'Compactação e curva de saturação', minutos: 10,
    objetivo: 'Interpretar a curva de Proctor, calcular o grau de compactação e a curva de ar zero.',
    nucleo: [
      { t: 'p', x: 'Compactar é aplicar energia mecânica para **expulsar ar** de um solo parcialmente saturado. No ensaio de Proctor, para cada umidade se obtém um γd; o pico da curva é o **γd,máx** na **umidade ótima (wót)**.' },
      { t: 'f', nome: 'Grau de compactação', tex: T`GC=\dfrac{\gamma_{d,campo}}{\gamma_{d,m\acute{a}x}}\times 100`,
        vars: [['GC', 'grau de compactação', '%'], ['\\gamma_{d,campo}', 'peso específico seco obtido em campo', 'kN/m³'], ['\\gamma_{d,máx}', 'máximo do ensaio de compactação na energia especificada', 'kN/m³']],
        cond: 'Compara pesos específicos **secos**, nunca o γ úmido. A energia do ensaio (normal, intermediária, modificada) deve ser a da especificação.' },
      { t: 'f', nome: 'Curva de saturação (ar zero)', tex: T`\gamma_{d,sat}=\dfrac{G_s\,\gamma_w}{1+\dfrac{w\,G_s}{S}}`,
        vars: [['\\gamma_{d,sat}', 'γd para o grau de saturação S', 'kN/m³'], ['G_s', 'densidade relativa dos grãos', 'adimensional'], ['\\gamma_w', 'peso específico da água', 'kN/m³'], ['w', 'umidade', 'decimal'], ['S', 'grau de saturação (S = 1 para ar zero)', 'decimal']],
        cond: 'Nenhum ponto real de compactação pode ficar acima da curva S = 100%. Curvas reais ficam abaixo e se aproximam dela no ramo úmido.' },
      { t: 'li', itens: [
        'Aumentando a energia: **γd,máx sobe** e **wót diminui**, deslocando a curva para cima e para a esquerda.',
        'Ramo seco: atrito e ar dificultam o rearranjo. Ramo úmido: a água ocupa espaço e o ar já está quase todo expulso.',
        'Interpretações de estrutura (floculada no ramo seco, dispersa no úmido) vêm de Lambe (1958) e são clássicas, mas simplificadas.'
      ] },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Gs = 2,70, w = 18%, γw = 9,81 kN/m³. γd,sat = 2,70 × 9,81/(1 + 0,18 × 2,70) = **17,8 kN/m³**. Em campo, γd = 17,1 com γd,máx = 18,0 resulta em GC = 95%.' }
    ],
    pegadinhas: [
      '**Compactação não é adensamento.** Compactação expulsa ar, é rápida, e ocorre em solo não saturado. Adensamento é a dissipação lenta de pressão neutra em solo saturado.',
      'GC usa γd. Se você dividir pesos específicos úmidos, o resultado não é o grau de compactação.',
      'Um ponto acima da curva de saturação é impossível, mesmo que pareça "ótimo".',
      'Mais água depois do wót não aumenta γd: a água passa a ocupar o lugar do ar e dos grãos.'
    ],
    analogia: {
      titulo: 'Castelo de areia',
      texto: 'Areia seca desmorona. Com um pouco de água ela se molda e fica firme. Com água demais vira lama e perde a forma. Existe uma umidade em que a areia se deixa "apertar" melhor.',
      funciona: 'Mostra a ideia de umidade ótima e por que mais água nem sempre ajuda a compactar.',
      falha: 'Na areia de praia o efeito é principalmente capilaridade. Em solos finos o mecanismo é outro (lubrificação e estrutura). Areias limpas muito permeáveis não mostram um pico claro na curva de Proctor.'
    },
    flash: [
      { q: 'Como se calcula o grau de compactação?', a: 'GC = γd,campo / γd,máx × 100, com γd (seco) nos dois termos.' },
      { q: 'O que acontece com γd,máx e wót quando a energia de compactação aumenta?', a: 'γd,máx aumenta e wót diminui.' },
      { q: 'Qual a equação da curva de ar zero (S = 1)?', a: 'γd = Gs·γw / (1 + w·Gs)' },
      { q: 'Qual a diferença entre compactação e adensamento?', a: 'Compactação: expulsão de ar por energia mecânica, rápida, solo não saturado. Adensamento: dissipação lenta de pressão neutra, solo saturado.' }
    ],
    fixacao: [
      { q: 'Qual a diferença essencial entre compactação e adensamento?',
        op: ['Compactação reduz vazios expulsando ar, por energia mecânica e rapidamente; adensamento é a dissipação lenta de pressão neutra em solo saturado.', 'São o mesmo fenômeno em escalas de tempo diferentes.', 'Compactação ocorre só em argilas e adensamento só em areias.', 'Adensamento ocorre por energia de impacto e compactação por carga estática.'], r: 0,
        exp: 'Compactação atua em solo não saturado e retira ar. Adensamento é consequência de carga sobre solo saturado e depende da saída de água.' },
      { q: 'Ao passar da energia normal para a modificada no mesmo solo, espera-se:',
        op: ['γd,máx maior e wót menor.', 'γd,máx maior e wót maior.', 'γd,máx menor e wót maior.', 'Nenhuma alteração significativa.'], r: 0,
        exp: 'Mais energia permite chegar a maior γd com menos água de lubrificação, deslocando o pico para cima e para a esquerda.' },
      { q: 'Um ponto de ensaio tem w = 15% e γd = 19,5 kN/m³ para Gs = 2,70 e γw = 9,81 kN/m³. Sobre esse resultado:',
        op: ['É possível: o solo está saturado.', 'É impossível: está acima da curva de saturação.', 'É possível se a energia for alta.', 'É impossível porque w < wót.'], r: 1,
        exp: 'γd,sat = 2,70 × 9,81/(1 + 0,15 × 2,70) = 18,85 kN/m³. Nenhum ponto pode superar esse valor.' }
    ],
    calc: function () {
      const Gs = rnd(260, 280, 1) / 100, w = rnd(10, 22, 1) / 100, gw = 9.81;
      const g = (Gs * gw) / (1 + w * Gs);
      return { q: `Com Gs = ${Gs.toFixed(2)} e γw = 9,81 kN/m³, qual o γd da curva de saturação (S = 100%) para w = ${(w * 100).toFixed(0)}%?`,
        unit: 'kN/m³', ans: g, tol: 0.1, abs: true,
        sol: `γd = Gs·γw/(1 + w·Gs) = ${Gs.toFixed(2)} × 9,81/(1 + ${w.toFixed(2)} × ${Gs.toFixed(2)}) = ${g.toFixed(2)} kN/m³` };
    },
    reforco: 'Pense no solo como um copo de grãos com ar entre eles. Um pouco de água ajuda os grãos a deslizarem e se acomodarem, e o ar sai. Passando de certo ponto, a água ocupa o espaço que o ar deixou e já não há mais ar para tirar. Esse ponto é o wót.',
    aplicacoes: 'Controle de aterros de plataformas, bases de tanques e diques: especifica-se GC mínimo e desvio de umidade, verificados por frasco de areia ou equivalente.',
    refs: [
      { r: 'PROCTOR, R. R. Fundamental principles of soil compaction. Engineering News-Record, 1933.' },
      { r: 'LAMBE, T. W. The structure of compacted clay. J. Soil Mechanics and Foundations Div., ASCE, 1958.' },
      { r: 'PINTO, C. S. Curso Básico de Mecânica dos Solos. São Paulo: Oficina de Textos.', lacuna: 'Localizar capítulo de compactação na sua edição.' },
      { r: 'ABNT NBR 7182 (ensaio de compactação) e NBR 7185 (frasco de areia).', lacuna: 'Confirmar título e vigência no catálogo da ABNT.' }
    ]
  };
})();

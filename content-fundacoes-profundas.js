/* Conteúdo – Área: Fundações profundas */
(function () {
  const T = String.raw;
  const G = window.GEO, rnd = G.rnd;

  G.areas.push({
    id: 'fund-prof', nome: 'Fundações profundas', cor: '#6B3E8E',
    desc: 'Tipos de estaca, capacidade de carga semiempírica, provas de carga, grupo e atrito negativo.',
    aulas: ['prof-tipos', 'prof-capacidade', 'prof-provas', 'prof-grupo']
  });

  /* ---------------------------------------------------------------- P1 */
  G.aulas['prof-tipos'] = {
    id: 'prof-tipos', area: 'fund-prof', titulo: 'Fundações profundas: tipos de estaca e execução', minutos: 10,
    objetivo: 'Classificar as estacas pelo efeito da execução no solo, relacionar cada tipo ao solo e ao controle, e determinar o número de estacas de um bloco.',
    nucleo: [
      { t: 'p', x: 'A fundação **profunda** transmite a carga por **atrito lateral (fuste)**, por **resistência de ponta** ou pelos dois. Estaca é o elemento executado por equipamento ou ferramenta, sem trabalho manual descendente. **Tubulão** é o elemento em que, ao menos na etapa final, há trabalho manual de escavação.' },
      { t: 'p', x: '**Classificação mais útil para prova: efeito da execução no solo.**' },
      { t: 'li', itens: [
        '**Deslocamento (cravadas):** pré-moldada de concreto, metálica (perfis e tubos de ponta fechada), Franki (tubo cravado com concreto moldado no local). O solo é empurrado, então em areia há **densificação** e sobe a resistência.',
        '**Substituição/retirada (escavadas):** broca, estacão (com lama bentonítica ou polímero), barrete, **hélice contínua monitorada**, **raiz** e injetadas. O solo é retirado e há **alívio de tensões**, que reduz o atrito em relação a uma estaca de deslocamento.'
      ] },
      { t: 'p', x: '**Hélice contínua** perfura com trado contínuo e concreta pelo tubo central enquanto retira a hélice. É de execução rápida e dispensa lama, mas depende de **monitoramento** (profundidade, torque, pressão e volume de concreto) para garantir a integridade do fuste.' },
      { t: 'p', x: '**Estaca raiz** é armada, injetada e de diâmetro pequeno, com perfuração rotativa revestida. Aparece no edital também como técnica de reforço. Serve para espaços restritos e solos com blocos ou rocha.' },
      { t: 'p', x: '**Controle de cravação.** Nas cravadas, registram-se a **nega** (penetração por golpe ou por série de golpes) e o **repique** (parcela elástica). A nega é um controle de **uniformidade** e uma estimativa de capacidade por fórmula dinâmica (a escolha e a validade das fórmulas dinâmicas não foram verificadas nesta fonte).' },
      { t: 'f', nome: 'Número de estacas de um bloco', tex: T`n\ge\dfrac{P\,(1+p)}{P_{adm}}`,
        vars: [['n', 'número de estacas (inteiro, arredondado para cima)', 'adimensional'], ['P', 'carga vertical do pilar', 'kN'], ['p', 'acréscimo para peso próprio do bloco (fração)', 'adimensional'], ['P_{adm}', 'carga admissível da estaca (geotécnica ou estrutural, a menor)', 'kN']],
        cond: 'A carga admissível adotada é a **menor** entre a geotécnica e a estrutural. Momentos e cargas horizontais mudam a distribuição de carga entre as estacas, e a verificação é feita por estaca.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'P = 2400 kN, peso do bloco estimado em 8% (p = 0,08), Padm = 700 kN. n ≥ 2400 × 1,08 / 700 = 3,70, então **4 estacas**.' },
      { t: 'p', x: '**Critério de escolha** (indicativo): solo mole espesso com camada resistente profunda leva a estaca de ponta, e solo com atrito significativo ao longo do fuste admite estacas flutuantes. Vizinhança sensível a vibração e ruído favorece escavadas. A escolha também considera nível d’água, presença de matacões e prazo.' }
    ],
    pegadinhas: [
      '**Cravada** desloca solo (areia fica mais densa), e **escavada** retira solo (alivia tensão). Isso muda o atrito e a ponta.',
      'A carga admissível adotada é a **menor** entre a estrutural e a geotécnica, e não a média.',
      'Hélice contínua **sem monitoramento** perde a garantia de integridade do concreto no fuste.',
      'Tubulão exige **trabalho manual** na etapa final, e a estaca escavada de grande diâmetro (estacão) não exige.'
    ],
    analogia: {
      titulo: 'Prego e furo com broca',
      texto: 'Cravar um prego em uma massa de areia empurra os grãos para os lados e compacta o entorno. Furar com broca e depois colocar um pino retira o material e deixa o furo.',
      funciona: 'Explica o efeito de execução: deslocamento densifica e aumenta o atrito em areia, e retirada alivia a tensão lateral.',
      falha: 'Em argila saturada, a cravação gera excesso de poropressão e amolgamento, e a resistência final só aparece depois de um tempo (o efeito do tempo, ou "set-up"). A areia compactando é só parte da história.'
    },
    flash: [
      { q: 'Como se classificam as estacas pelo efeito da execução?', a: 'Deslocamento (cravadas) e substituição/retirada (escavadas).' },
      { q: 'O que é nega e o que é repique?', a: 'Nega: penetração por golpe (ou série de golpes). Repique: parcela elástica do deslocamento.' },
      { q: 'Qual a vantagem e o ponto crítico da hélice contínua?', a: 'Rapidez e ausência de lama. O ponto crítico é o monitoramento de profundidade, torque, pressão e volume de concreto.' },
      { q: 'Qual carga admissível se adota para a estaca?', a: 'A menor entre a admissível geotécnica e a estrutural.' }
    ],
    fixacao: [
      { q: 'Em areia, uma estaca cravada tende a apresentar, em relação a uma escavada de mesmo diâmetro, atrito lateral:',
        op: ['menor, porque desloca o solo.', 'maior, porque densifica a areia ao deslocá-la.', 'igual, pois o tipo de estaca não importa.', 'nulo.'], r: 1,
        exp: 'Estacas de deslocamento densificam a areia vizinha e aumentam a tensão horizontal. Estacas escavadas aliviam tensões.' },
      { q: 'A estaca hélice contínua monitorada diferencia-se por:',
        op: ['ser sempre de ponta.', 'ser moldada no local com concretagem pelo tubo central e controle eletrônico.', 'ser pré-moldada.', 'ser cravada por golpes.'], r: 1,
        exp: 'A hélice perfura com trado contínuo e concreta pelo tubo central. O monitoramento controla a integridade.' },
      { q: 'Um pilar de 3000 kN, com 5% de acréscimo para o bloco, sobre estacas de Padm = 800 kN, exige no mínimo:',
        op: ['3 estacas.', '4 estacas.', '5 estacas.', '6 estacas.'], r: 1,
        exp: 'n ≥ 3000 × 1,05/800 = 3,94, então 4 estacas (arredonda-se para cima).' }
    ],
    calc: function () {
      const P = rnd(1500, 4500, 100), p = rnd(5, 10, 1) / 100, Pa = rnd(500, 1000, 50);
      const n = Math.ceil(P * (1 + p) / Pa - 1e-9);
      return { q: `Pilar com P = ${P} kN. Acréscimo de ${(p * 100).toFixed(0)}% para o peso do bloco. Carga admissível da estaca Padm = ${Pa} kN. Qual o número mínimo de estacas (inteiro)?`,
        unit: 'estacas', ans: n, tol: 0.001, abs: false, sol: `n ≥ P(1+p)/Padm = ${P}×${(1 + p).toFixed(2)}/${Pa} = ${(P * (1 + p) / Pa).toFixed(2)}, então ${n} estacas` };
    },
    reforco: 'Cada estaca tem um limite de carga. Divide-se a carga total (com o peso do bloco) pela carga que uma estaca suporta, e arredonda-se para cima, porque não existe meia estaca.',
    aplicacoes: 'Fundações de tanques com estacas sob radier ou anel, pipe racks, fundações de equipamentos pesados e estruturas offshore de apoio em terra (com estacas de grande diâmetro).',
    refs: [
      { r: 'VELLOSO, D. A.; LOPES, F. R. Fundações. Vol. 2: Fundações Profundas. São Paulo: Oficina de Textos.' },
      { r: 'CINTRA, J. C. A.; AOKI, N. Fundações por Estacas: Projeto Geotécnico. São Paulo: Oficina de Textos, 2010.' },
      { r: 'HACHICH, W. et al. (eds.) Fundações: Teoria e Prática. 2. ed. São Paulo: Pini, 1998.' },
      { r: 'ABNT NBR 6122 – Projeto e execução de fundações.', lacuna: 'Confirmar na versão vigente a lista de tipos de estaca admitidos, o tratamento da estaca Strauss e as exigências de controle de execução e de nega.' }
    ]
  };

  /* ---------------------------------------------------------------- P2 */
  G.aulas['prof-capacidade'] = {
    id: 'prof-capacidade', area: 'fund-prof', titulo: 'Capacidade de carga de estacas: Aoki–Velloso e Décourt–Quaresma', minutos: 14,
    objetivo: 'Calcular a capacidade de carga de uma estaca a partir de SPT pelos dois métodos mais usados no Brasil e interpretar a decomposição em ponta e atrito.',
    nucleo: [
      { t: 'p', x: 'A carga de ruptura é a soma da parcela de **ponta** e da parcela **lateral** (atrito ao longo do fuste). O peso próprio da estaca em geral é desprezado ou compensado pelo solo removido.' },
      { t: 'f', nome: 'Decomposição geral', tex: T`Q_u=Q_p+Q_l\qquad Q_{adm}=\dfrac{Q_u}{FS}`,
        vars: [['Q_u', 'carga de ruptura', 'kN'], ['Q_p', 'parcela de ponta', 'kN'], ['Q_l', 'parcela de atrito lateral', 'kN'], ['FS', 'fator de segurança global', 'adimensional']],
        cond: 'O valor de FS vem da norma de fundações e depende do método e da existência de prova de carga. O valor deve ser conferido no texto vigente. O FS global de 2,0 é usado nos exemplos e problemas deste app apenas como dado do enunciado.' },
      { t: 'f', nome: 'Aoki–Velloso (1975)', tex: T`Q_u=\dfrac{K\,N_p}{F_1}A_p+\dfrac{U}{F_2}\sum \alpha\,K\,N_L\,\Delta L`,
        vars: [['K', 'coeficiente que depende do tipo de solo', 'MPa'], ['\\alpha', 'razão de atrito, depende do solo', '% (ou decimal)'], ['N_p', 'NSPT na cota da ponta', 'golpes/30 cm'], ['N_L', 'NSPT médio na camada de espessura ΔL', 'golpes/30 cm'], ['F_1,\\ F_2', 'fatores de correção de escala e execução (dependem do tipo de estaca)', 'adimensional'], ['A_p', 'área da ponta', 'm²'], ['U', 'perímetro do fuste', 'm'], ['\\Delta L', 'espessura de cada camada', 'm']],
        cond: 'Os valores de K e α **por solo**, e de F1 e F2 **por tipo de estaca**, variam entre as publicações (Aoki–Velloso original e propostas posteriores, para escavadas e hélice). Use a tabela indicada no enunciado ou no livro adotado (veja a lacuna nas referências). K em MPa, e para cálculo em kPa multiplica-se por 1000.' },
      { t: 'ex', titulo: 'Exemplo curto (Aoki–Velloso)', x: 'Pré-moldada, D = 0,30 m, L = 8 m, solo uniforme, K = 0,80 MPa, α = 2,0%, F1 = 1,75, F2 = 3,5, Np = 18 e NL médio = 10. Ponta: 0,80 × 18/1,75 = 8,23 MPa, então Qp = 8229 × 0,0707 = 582 kN. Lateral: 0,02 × 0,80 × 10/3,5 = 0,0457 MPa = 45,7 kPa, então Ql = 45,7 × 0,942 × 8 = 345 kN. **Qu ≈ 926 kN.**' },
      { t: 'f', nome: 'Décourt–Quaresma (1978)', tex: T`q_l=10\left(\dfrac{\bar N_L}{3}+1\right)\qquad q_p=C\,\bar N_p\qquad Q_u=\alpha\,q_p\,A_p+\beta\,q_l\,U\,L`,
        vars: [['q_l', 'atrito lateral unitário médio', 'kPa'], ['\\bar N_L', 'média do NSPT ao longo do fuste, excluindo os valores usados na ponta, com 3 ≤ N ≤ 50', 'golpes/30 cm'], ['q_p', 'resistência de ponta unitária', 'kPa'], ['C', 'coeficiente do solo na ponta', 'kPa'], ['\\bar N_p', 'média do NSPT na ponta, da cota da ponta, do anterior e do posterior', 'golpes/30 cm'], ['\\alpha,\\ \\beta', 'fatores de ajuste por tipo de estaca e de solo (= 1 no método original, para cravadas)', 'adimensional'], ['L', 'comprimento do fuste', 'm']],
        cond: 'C original (1978): argila 120 kPa; silte argiloso (solo residual) 200 kPa; silte arenoso (solo residual) 250 kPa; areia 400 kPa. Os fatores α e β de **Décourt (1996)** para escavadas, hélice, raiz e injetadas variam por solo e estaca, e **não foram verificados** (veja as referências).' },
      { t: 'ex', titulo: 'Exemplo curto (Décourt–Quaresma)', x: 'Pré-moldada D = 0,30 m, L = 10 m, areia (C = 400 kPa), N̄L = 12 e N̄p = 20. qp = 400 × 20 = 8000 kPa, então Qp = 8000 × 0,0707 = 565 kN. ql = 10 × (12/3 + 1) = 50 kPa, então Ql = 50 × 0,942 × 10 = 471 kN. Qu = **1037 kN**. Com FS = 2, Qadm ≈ **518 kN**.' },
      { t: 'p', x: 'Esses métodos são **correlações empíricas** calibradas por provas de carga em solos e regiões específicos. Dão ordem de grandeza e são **conservadores ou contra a segurança** conforme o solo (solos lateríticos e colapsíveis mostram desvios na literatura). Não os trate como relações universais.' }
    ],
    pegadinhas: [
      'Em **Décourt–Quaresma**, o N da **ponta** é média de três valores (ponta, acima e abaixo). O N do **atrito** exclui os da ponta e fica entre 3 e 50.',
      'Em **Aoki–Velloso**, K vem em MPa, e a conversão para kPa é ×1000. Erro de unidade muda a resposta em mil vezes.',
      'F1 e F2 dependem do **tipo de estaca**. Usar os da cravada para uma escavada é erro de método.',
      'A estaca **não é dimensionada** só pelo SPT: a carga final depende de FS, da carga estrutural e de prova de carga quando exigida.'
    ],
    analogia: {
      titulo: 'Tabela de preços calibrada',
      texto: 'Os métodos semiempíricos funcionam como uma tabela de preço: dado o SPT e o tipo de solo, ela devolve um valor de resistência calibrado em ensaios passados.',
      funciona: 'Explica por que os coeficientes K, α, C, α e β são **tabelados** e por que mudam com o solo e o tipo de estaca.',
      falha: 'Uma tabela de preço não tem **erro inerente**. Os métodos têm dispersão real, e a prova de carga existe justamente para checar a previsão.'
    },
    flash: [
      { q: 'Escreva Qu pelo método de Aoki–Velloso.', a: 'Qu = (K·Np/F1)·Ap + (U/F2)·Σ(α·K·NL·ΔL).' },
      { q: 'Como se obtém o atrito unitário em Décourt–Quaresma?', a: 'ql = 10·(N̄L/3 + 1) em kPa, com N̄L médio ao longo do fuste (excluídos os da ponta, 3 ≤ N ≤ 50).' },
      { q: 'Como se obtém a ponta em Décourt–Quaresma?', a: 'qp = C·N̄p, com N̄p média de três valores (ponta, anterior e posterior) e C por tipo de solo.' },
      { q: 'Qual a ordem de grandeza de C para areia?', a: 'C = 400 kPa (versão original).' }
    ],
    fixacao: [
      { q: 'No método de Décourt–Quaresma, o NSPT que entra na parcela de ponta é:',
        op: ['o NSPT apenas na cota da ponta.', 'a média de três valores: ponta, anterior e posterior.', 'a média de todo o perfil.', 'o maior NSPT do perfil.'], r: 1,
        exp: 'O método usa a média do NSPT na cota da ponta, no metro acima e no metro abaixo para suavizar a variabilidade.' },
      { q: 'No método de Aoki–Velloso, os fatores F1 e F2:',
        op: ['dependem apenas do tipo de solo.', 'dependem do tipo de estaca (escala e execução).', 'são sempre iguais a 1.', 'dependem apenas do diâmetro do tubulão.'], r: 1,
        exp: 'F1 e F2 são fatores de correção que dependem do tipo de estaca (cravada, escavada etc.).' },
      { q: 'Uma estaca pré-moldada tem Qp = 600 kN e Ql = 400 kN. Com FS global de 2,0, a carga admissível geotécnica é:',
        op: ['200 kN.', '500 kN.', '1000 kN.', '2000 kN.'], r: 1,
        exp: 'Qu = 600 + 400 = 1000 kN. Qadm = 1000/2 = 500 kN.' }
    ],
    calc: function () {
      const D = rnd(0.25, 0.4, 0.05), L = rnd(8, 16, 1), NL = rnd(6, 20, 1), Np = rnd(15, 40, 1);
      const Ap = Math.PI * D * D / 4, U = Math.PI * D;
      const Qp = 400 * Np * Ap, Ql = 10 * (NL / 3 + 1) * U * L, adm = (Qp + Ql) / 2;
      return { q: `Estaca pré-moldada D = ${D} m, L = ${L} m, em areia (C = 400 kPa), com N̄L = ${NL} e N̄p = ${Np}. Pelo método de Décourt–Quaresma original (α = β = 1) e FS = 2, qual a carga admissível, em kN?`,
        unit: 'kN', ans: adm, tol: 0.03, abs: false,
        sol: `Ap = ${Ap.toFixed(4)} m², U = ${U.toFixed(3)} m. Qp = 400×${Np}×Ap = ${Qp.toFixed(0)} kN. ql = 10(${NL}/3+1) = ${(10 * (NL / 3 + 1)).toFixed(1)} kPa, Ql = ql·U·L = ${Ql.toFixed(0)} kN. Qu = ${(Qp + Ql).toFixed(0)} kN. Qadm = ${adm.toFixed(0)} kN` };
    },
    reforco: 'Pense na estaca como um pino com dois apoios: a ponta, que encosta em uma camada resistente, e a lateral, que agarra o solo ao longo do fuste. O SPT, que mede a compacidade, é traduzido em tensões nos dois apoios por tabelas calibradas.',
    aplicacoes: 'Pré-dimensionamento de estacas de tanques, bases de equipamentos e pipe racks, com sondagem SPT (NBR 6484) como dado de entrada, e definição do programa de provas de carga.',
    refs: [
      { r: 'AOKI, N.; VELLOSO, D. A. An approximate method to estimate the bearing capacity of piles. In: PAN-AMERICAN CONFERENCE ON SOIL MECHANICS AND FOUNDATION ENGINEERING, 5., Buenos Aires, 1975.', lacuna: 'Conferir tabela de K e α e os valores de F1 e F2 por tipo de estaca. Diferem entre publicações.' },
      { r: 'DÉCOURT, L.; QUARESMA, A. R. Capacidade de carga de estacas a partir de valores de SPT. In: COBRAMSEF, 6., Rio de Janeiro, 1978.' },
      { r: 'DÉCOURT, L. Análise e projeto de fundações profundas. In: HACHICH, W. et al. (eds.) Fundações: Teoria e Prática. São Paulo: Pini, 1998.', lacuna: 'Fatores α e β para escavadas, hélice, raiz e injetadas (Décourt, 1996) não verificados no texto original.' },
      { r: 'CINTRA, J. C. A.; AOKI, N. Fundações por Estacas: Projeto Geotécnico. São Paulo: Oficina de Textos, 2010.' }
    ]
  };

  /* ---------------------------------------------------------------- P3 */
  G.aulas['prof-provas'] = {
    id: 'prof-provas', area: 'fund-prof', titulo: 'Provas de carga em estacas', minutos: 10,
    objetivo: 'Entender o papel da prova de carga estática, interpretar a curva carga–recalque e calcular o recalque de ruptura convencional.',
    nucleo: [
      { t: 'p', x: 'A **prova de carga estática** carrega a estaca em estágios e mede o deslocamento do topo. É o único ensaio que mede o **comportamento real** da estaca, e por isso calibra e valida os métodos semiempíricos. Sua execução segue a norma de prova de carga estática em fundação profunda (NBR 16903).' },
      { t: 'p', x: 'A norma de fundações define os casos em que a prova de carga é **obrigatória** e as condições em que ela permite reduzir o fator de segurança. Os critérios exatos (quantidade, tipo de obra, valores de FS) devem ser lidos no texto vigente.' },
      { t: 'p', x: '**Tipos:** estática de compressão (a mais comum), de tração e de carregamento transversal. Há também ensaios **dinâmicos** (carregamento dinâmico com instrumentação), que são complementares e seguem norma própria.' },
      { t: 'p', x: '**Carga de ruptura.** Em curvas com ruptura nítida o valor é lido direto. Em curvas sem ruptura nítida (comuns), é preciso **convencionar** ou **extrapolar**:' },
      { t: 'f', nome: 'Recalque de ruptura convencional (NBR 6122)', tex: T`\rho_r=\dfrac{P\,L}{A\,E}+\dfrac{D}{30}`,
        vars: [['\\rho_r', 'recalque que define a carga de ruptura convencional', 'mm (m no cálculo)'], ['P', 'carga na curva (a ruptura é a carga que causa ρr)', 'kN'], ['L', 'comprimento da estaca', 'm'], ['A', 'área da seção transversal', 'm²'], ['E', 'módulo de elasticidade do material da estaca', 'kPa'], ['D', 'diâmetro (ou lado) da estaca', 'mm']],
        cond: 'O primeiro termo é o **encurtamento elástico** da estaca, e o segundo é o recalque da ponta associado à mobilização do solo (D/30). A carga de ruptura convencional é a carga da curva correspondente a ρr. **Confirmar no texto vigente**, pois esta forma foi obtida de fonte secundária.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'D = 300 mm (A = 0,0707 m²), L = 15 m, E = 30 GPa e P = 1500 kN. PL/(AE) = 1500 × 15/(0,0707 × 30 × 10⁶) = 0,0106 m = 10,6 mm. D/30 = 10 mm. **ρr ≈ 20,6 mm.** A carga de ruptura é a ordenada da curva para este recalque.' },
      { t: 'f', nome: 'Extrapolação de Van der Veen', tex: T`Q=Q_u\left(1-e^{-a\,\rho}\right)`,
        vars: [['Q', 'carga aplicada', 'kN'], ['Q_u', 'carga de ruptura (assíntota)', 'kN'], ['a', 'parâmetro de forma, ajustado à curva', '1/mm'], ['\\rho', 'recalque do topo', 'mm']],
        cond: 'Ajusta uma função exponencial à curva medida e extrapola a assíntota. Funciona bem quando a curva tende à assíntota, e o resultado depende do trecho usado no ajuste. A equação e o procedimento (inclusive a modificação de Aoki) devem ser conferidos na referência.' },
      { t: 'p', x: '**Leitura da curva:** inclinação inicial (rigidez), região de transição e a tendência assintótica. Curva que **não se aproxima de ruptura** indica que a carga máxima do ensaio é só um limite inferior da capacidade.' }
    ],
    pegadinhas: [
      'O recalque de ruptura convencional soma o **encurtamento elástico** e **D/30**. Esquecer o primeiro termo subestima ρr.',
      'Carga máxima do ensaio **não é** a carga de ruptura quando a curva não chegou à ruptura.',
      'Prova de carga **valida** o método semiempírico, e não o substitui no projeto inicial.',
      'Cuidado com unidades: D em mm no termo D/30, e PL/AE em metros. Converta antes de somar.'
    ],
    analogia: {
      titulo: 'Teste de esforço em esteira',
      texto: 'A prova de carga sobe a carga em degraus e observa a resposta da estaca, como um teste de esforço. A curva mostra quando o sistema começa a perder rigidez.',
      funciona: 'Explica a leitura em estágios e a ideia de que o ponto de ruptura é uma interpretação sobre uma curva contínua.',
      falha: 'O teste de esforço pode ser interrompido por segurança. A prova de carga em estaca, quando levada à ruptura, **danifica ou compromete** a estaca de ensaio, e por isso muitas vezes é limitada a 1,6 a 2 vezes a carga de projeto (conferir na norma).'
    },
    flash: [
      { q: 'Qual o objetivo da prova de carga estática?', a: 'Medir o comportamento real carga–recalque da estaca e validar ou ajustar a previsão de capacidade.' },
      { q: 'Escreva o recalque de ruptura convencional.', a: 'ρr = PL/(AE) + D/30.' },
      { q: 'Quando a curva não tem ruptura nítida, o que se faz?', a: 'Adota-se critério convencional (ρr) ou extrapolação (por exemplo, Van der Veen).' },
      { q: 'Qual a norma da prova de carga estática?', a: 'NBR 16903 (prova de carga estática em fundação profunda).' }
    ],
    fixacao: [
      { q: 'Em uma prova de carga cuja curva não atingiu ruptura, a carga máxima aplicada representa:',
        op: ['a carga de ruptura da estaca.', 'um limite inferior da capacidade de carga.', 'a carga admissível de projeto.', 'a carga de ruptura estrutural do concreto.'], r: 1,
        exp: 'Se a curva ainda é crescente e não plastificou, a ruptura está acima do último estágio. Por isso aplica-se critério convencional ou extrapolação.' },
      { q: 'O primeiro termo PL/(AE) do critério de ruptura convencional representa:',
        op: ['o recalque do solo na ponta.', 'o encurtamento elástico da estaca.', 'o atrito negativo.', 'a perda de carga por fluência.'], r: 1,
        exp: 'É o encurtamento elástico do fuste sob a carga P. O segundo termo, D/30, está associado à ponta.' },
      { q: 'Uma estaca de D = 400 mm e encurtamento elástico de 12 mm na carga considerada tem ρr aproximado de:',
        op: ['12,0 mm.', '13,3 mm.', '25,3 mm.', '40 mm.'], r: 2,
        exp: 'D/30 = 400/30 = 13,3 mm. ρr = 12 + 13,3 = 25,3 mm.' }
    ],
    calc: function () {
      const D = [300, 400, 500, 600][Math.floor(Math.random() * 4)], L = rnd(10, 25, 1), P = rnd(1000, 3000, 100), Eg = rnd(25, 35, 1);
      const A = Math.PI * (D / 1000) ** 2 / 4, el = P * L / (A * Eg * 1e6) * 1000, r = el + D / 30;
      return { q: `Estaca de concreto D = ${D} mm, L = ${L} m, E = ${Eg} GPa, carga considerada P = ${P} kN. Pelo critério de ruptura convencional (ρr = PL/AE + D/30), qual o recalque ρr, em mm?`,
        unit: 'mm', ans: r, tol: 0.03, abs: false,
        sol: `A = ${A.toFixed(4)} m². PL/AE = ${el.toFixed(2)} mm. D/30 = ${(D / 30).toFixed(2)} mm. ρr = ${r.toFixed(2)} mm` };
    },
    reforco: 'A prova de carga é uma conferência. Carrega-se a estaca de verdade e vê-se quanto ela afunda. Como a ruptura raramente é nítida, usa-se uma regra convencional: o recalque da ruptura é o encurtamento da própria estaca mais um pedaço do diâmetro.',
    aplicacoes: 'Aceitação de estacas de tanques, verificação de desempenho em obras com muitas estacas e calibração de parâmetros do método semiempírico para uso na região.',
    refs: [
      { r: 'ABNT NBR 16903 – Solo: prova de carga estática em fundação profunda.', lacuna: 'Texto da norma não acessado. Confirmar modalidades de ensaio, estágios e limites de carga.' },
      { r: 'ABNT NBR 6122 – Projeto e execução de fundações.', lacuna: 'Confirmar o critério de ruptura convencional (PL/AE + D/30) e as regras de obrigatoriedade e redução de FS.' },
      { r: 'VAN DER VEEN, C. The bearing capacity of a pile. In: ICSMFE, 3., Zurich, 1953.', lacuna: 'Conferir a equação e a modificação de Aoki (1976).' },
      { r: 'VELLOSO, D. A.; LOPES, F. R. Fundações. Vol. 2. São Paulo: Oficina de Textos.' }
    ]
  };

  /* ---------------------------------------------------------------- P4 */
  G.aulas['prof-grupo'] = {
    id: 'prof-grupo', area: 'fund-prof', titulo: 'Efeito de grupo e atrito negativo', minutos: 12,
    objetivo: 'Entender por que um grupo não se comporta como estacas isoladas e estimar o atrito negativo em estaca sob aterro sobre argila mole.',
    nucleo: [
      { t: 'p', x: 'Em um **grupo de estacas**, os bulbos de tensões das estacas se superpõem. Isso muda a **capacidade** e, principalmente, o **recalque** do grupo em relação à estaca isolada. Em argila, a ruptura pode ocorrer como **bloco** (o grupo atua como uma sapata profunda).' },
      { t: 'p', x: '**Eficiência do grupo:** razão entre a capacidade do grupo e a soma das capacidades isoladas. Existem fórmulas empíricas (Converse–Labarre, entre outras). Estas são aproximações, e o próprio uso de eficiências é discutido. **Recalque do grupo** costuma ser o critério decisivo.' },
      { t: 'f', nome: 'Eficiência de Converse–Labarre', tex: T`E=1-\theta\,\dfrac{(n-1)\,m+(m-1)\,n}{90\,m\,n}\qquad \theta=\arctan\dfrac{d}{s}\ (\text{graus})`,
        vars: [['E', 'eficiência do grupo', 'adimensional'], ['m,\\ n', 'número de linhas e de colunas de estacas', 'adimensional'], ['d', 'diâmetro da estaca', 'm'], ['s', 'espaçamento entre eixos', 'm'], ['\\theta', 'ângulo', 'graus']],
        cond: 'Fórmula empírica aplicada por tradição. A forma e a validade devem ser **confirmadas** na fonte (não verificada nesta sessão), e não representa o comportamento de estacas de ponta em solo resistente.' },
      { t: 'p', x: '**Espaçamento.** Valores mínimos usuais na prática são da ordem de 2,5 D para cravadas e 3 D para escavadas (conferir a norma). Espaçamento maior reduz a interação, mas aumenta o bloco.' },
      { t: 'p', x: '**Atrito negativo** ocorre quando o solo ao redor da estaca **recalca mais que a estaca**, por exemplo aterro novo sobre argila mole em adensamento. O solo, ao descer, **arrasta** a estaca para baixo e soma carga. Acima do **plano neutro** o atrito é negativo, e abaixo dele é positivo.' },
      { t: 'f', nome: 'Atrito negativo (método β)', tex: T`Q_n=\beta\,\bar\sigma'_v\,\pi\,D\,H`,
        vars: [['Q_n', 'carga adicional por atrito negativo', 'kN'], ['\\beta', 'coeficiente empírico (K·tan δ)', 'adimensional'], ['\\bar\\sigma\'_v', 'tensão vertical efetiva média na zona em que há atrito negativo', 'kPa'], ['D', 'diâmetro da estaca', 'm'], ['H', 'altura em que o solo recalca mais que a estaca (até o plano neutro)', 'm']],
        cond: 'Abordagem em tensões efetivas (Fellenius e outros). A faixa típica de β na literatura varia com o solo (valores da ordem de 0,2 a 0,3 em argilas) e **deve ser conferida**. Tomar H como toda a camada mole é conservador, pois o plano neutro está acima da base da camada.' },
      { t: 'p', x: 'O atrito negativo **não reduz a capacidade geotécnica** de ruptura, mas **aumenta a carga** na estaca e o recalque. Verifica-se a **carga estrutural** com a soma da carga de projeto e do atrito negativo. Mitigação: pintura betuminosa ou camisa na estaca, pré-adensamento da argila (sobrecarga e drenos) e antecipação do aterro.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Aterro de 2 m (γ = 19 kN/m³) sobre argila mole de 8 m (γ′ = 6 kN/m³), N.A. no topo da argila. No meio da argila, σ′v = 19 × 2 + 6 × 4 = 62 kPa. Estaca D = 0,40 m, β = 0,25. Qn = 0,25 × 62 × π × 0,40 × 8 = **156 kN**.' }
    ],
    pegadinhas: [
      'Atrito negativo **soma carga** na estaca, mas não reduz a capacidade geotécnica. A verificação crítica é a **estrutural**.',
      'Estaca isolada com boa capacidade **não garante** o grupo. O recalque do grupo pode governar.',
      'O atrito negativo vai **até o plano neutro**, e não necessariamente até a ponta.',
      'Usar a tensão **total** no lugar da efetiva no método β superestima Qn.'
    ],
    analogia: {
      titulo: 'Fila de pessoas na escada rolante',
      texto: 'Uma pessoa parada em um corrimão fixo enquanto a escada desce ao redor é puxada para baixo pelo atrito da mão. A estaca é o corrimão e a argila em adensamento é a escada.',
      funciona: 'Mostra que a carga extra vem do **movimento relativo**: se o solo recalca mais que a estaca, ele a puxa.',
      falha: 'Na escada a velocidade é constante, mas no solo o recalque diminui com o tempo e o plano neutro se move, então o atrito negativo não é uma carga fixa. Ele evolui e deve ser avaliado em cenário crítico.'
    },
    flash: [
      { q: 'O que é efeito de grupo?', a: 'Interação entre estacas vizinhas, com superposição de bulbos de tensões, que altera capacidade e recalque do grupo.' },
      { q: 'Quando ocorre atrito negativo?', a: 'Quando o solo recalca mais que a estaca, como aterro novo sobre argila mole em adensamento.' },
      { q: 'O atrito negativo reduz a capacidade geotécnica?', a: 'Não. Adiciona carga à estaca, e a verificação crítica é a estrutural e o recalque.' },
      { q: 'Como mitigar o atrito negativo?', a: 'Pintura betuminosa ou camisa, pré-adensamento (sobrecarga e drenos) e antecipação do aterro.' }
    ],
    fixacao: [
      { q: 'O atrito negativo em uma estaca sob aterro sobre argila mole:',
        op: ['reduz a carga atuante na estaca.', 'adiciona carga à estaca até o plano neutro.', 'só ocorre em estacas de ponta em solo mole.', 'não depende do recalque da argila.'], r: 1,
        exp: 'O solo que recalca mais que a estaca a arrasta para baixo. Acima do plano neutro o atrito é negativo e soma carga.' },
      { q: 'Em um grupo de estacas, o recalque do grupo em relação ao da estaca isolada, para a mesma carga por estaca, tende a ser:',
        op: ['menor.', 'igual.', 'maior, pela superposição dos bulbos de tensões.', 'nulo.'], r: 2,
        exp: 'O grupo carrega um volume maior de solo, e o bulbo mais profundo mobiliza camadas inferiores.' },
      { q: 'Uma medida para mitigar o atrito negativo é:',
        op: ['aumentar o aterro sem controle.', 'aplicar pintura betuminosa ou camisa no fuste.', 'reduzir o diâmetro da estaca.', 'cravar mais rápido.'], r: 1,
        exp: 'A pintura ou a camisa reduz o atrito com o solo em recalque. Outras medidas: pré-adensamento e antecipação do aterro.' }
    ],
    calc: function () {
      const h = rnd(1.5, 3, 0.5), g = 19, H = rnd(6, 12, 2), gp = rnd(5, 7, 1), D = rnd(0.3, 0.5, 0.1), be = 0.25;
      const sm = g * h + gp * H / 2, Qn = be * sm * Math.PI * D * H;
      return { q: `Aterro de ${h} m (γ = 19 kN/m³) sobre argila mole de ${H} m (γ′ = ${gp} kN/m³), com N.A. no topo da argila. Estaca D = ${D} m, β = 0,25. Estime o atrito negativo ao longo de toda a espessura da argila, usando a tensão efetiva no meio da camada, em kN.`,
        unit: 'kN', ans: Qn, tol: 0.03, abs: false,
        sol: `σ′v médio = 19×${h} + ${gp}×${H}/2 = ${sm.toFixed(1)} kPa. Qn = β·σ′v·π·D·H = 0,25×${sm.toFixed(1)}×π×${D}×${H} = ${Qn.toFixed(0)} kN` };
    },
    reforco: 'Imagine a estaca como um poste fincado em uma argila que está afundando. A argila desce, agarra o poste e o puxa. Esse puxão é o atrito negativo, e ele soma carga ao poste em vez de ajudá-lo.',
    aplicacoes: 'Estacas de tanques e de pipe racks em área de aterro hidráulico ou de aterro novo sobre argila mole costeira, e análise de interação entre estacas e radier.',
    refs: [
      { r: 'FELLENIUS, B. H. Basics of Foundation Design. Electronic ed.', lacuna: 'Confirmar a faixa de β por tipo de solo e a formulação do plano neutro.' },
      { r: 'VELLOSO, D. A.; LOPES, F. R. Fundações. Vol. 2. São Paulo: Oficina de Textos.', lacuna: 'Conferir a fórmula de Converse–Labarre e o tratamento de atrito negativo e efeito de grupo.' },
      { r: 'ABNT NBR 6122 – Projeto e execução de fundações.', lacuna: 'Confirmar espaçamento mínimo, tratamento de efeito de grupo e de atrito negativo na versão vigente.' },
      { r: 'ALONSO, U. R. Previsão e Controle das Fundações. São Paulo: Blucher.' }
    ]
  };
})();

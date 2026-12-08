/* Conteúdo – Área: Fundações rasas */
(function () {
  const T = String.raw;
  const G = window.GEO, rnd = G.rnd;

  G.areas.push({
    id: 'fund-rasas', nome: 'Fundações rasas', cor: '#8A5A12',
    desc: 'Tipos e critérios, capacidade de carga e recalques de fundações diretas.',
    aulas: ['rasas-tipos', 'rasas-capacidade', 'rasas-recalques']
  });

  /* ---------------------------------------------------------------- R1 */
  G.aulas['rasas-tipos'] = {
    id: 'rasas-tipos', area: 'fund-rasas', titulo: 'Fundações rasas: tipos, critérios e tensão admissível', minutos: 10,
    objetivo: 'Distinguir fundação rasa de profunda, reconhecer os tipos de fundação direta e dimensionar a área em planta pela tensão admissível.',
    nucleo: [
      { t: 'p', x: 'Fundação **rasa (direta ou superficial)** transmite a carga ao terreno principalmente pela **base**. Pela norma de fundações, a definição usual é a de elemento cuja base está assente a uma profundidade menor que **duas vezes a sua menor dimensão**. A fundação **profunda** transmite carga pela base, pelo fuste ou pelos dois, e tem base a mais de **oito vezes** a menor dimensão em planta e no mínimo **3 m**. Versões antigas da norma usavam outros limites, então confira o texto vigente (veja a lacuna nas referências).' },
      { t: 'p', x: '**Tipos de fundação rasa:** sapata isolada, sapata corrida, sapata associada, viga de fundação, **radier** (placa que recebe vários pilares ou a carga de um tanque) e bloco. Em tanques de petróleo, o **anel de concreto (ringwall)** sob a parede do casco é uma variante muito usada.' },
      { t: 'p', x: '**Dois critérios independentes** governam o projeto: (1) **ruptura** do terreno (estado limite último) e (2) **recalque** aceitável pela estrutura (estado limite de serviço). A tensão admissível é a menor que atende aos dois.' },
      { t: 'f', nome: 'Tensão admissível por ruptura', tex: T`\sigma_{adm}=\dfrac{q_u}{FS}`,
        vars: [['\\sigma_{adm}', 'tensão admissível (limitada pela ruptura)', 'kPa'], ['q_u', 'capacidade de carga do terreno (tensão de ruptura)', 'kPa'], ['FS', 'fator de segurança global', 'adimensional']],
        cond: 'A norma admite valores diferentes de FS conforme o método de obtenção de qu (teórico, semiempírico ou prova de carga em placa). Em fonte secundária aparecem FS = 3 para métodos teóricos ou semiempíricos e FS = 2 com prova de carga em placa. Confirme no texto da norma.' },
      { t: 'f', nome: 'Área em planta', tex: T`A\ge\dfrac{P}{\sigma_{adm}}\qquad B=\sqrt{A}\ \text{(sapata quadrada)}`,
        vars: [['A', 'área da base', 'm²'], ['P', 'carga vertical total na base, incluindo peso próprio da sapata e do solo sobre ela', 'kN'], ['\\sigma_{adm}', 'tensão admissível', 'kPa'], ['B', 'lado da sapata quadrada', 'm']],
        cond: 'Carga centrada. Com momento ou excentricidade, a pressão de contato deixa de ser uniforme e a área efetiva diminui (Meyerhof: B′ = B − 2e).' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'P = 1200 kN e σadm = 200 kPa dão A = 1200/200 = 6,0 m². Sapata quadrada: B = √6 = **2,45 m**, que se arredonda para 2,50 m.' },
      { t: 'p', x: '**Cota de assentamento.** Deve estar abaixo de camada de aterro não controlado, de solo orgânico e da zona de variação sazonal. Também deve respeitar a profundidade mínima de embutimento e a proteção contra erosão, e fica acima do lençol sempre que possível. Em solo colapsível ou expansivo, o comportamento sob umedecimento é crítico.' },
      { t: 'p', x: '**Correlações com SPT para σadm** existem na literatura brasileira, como a razão σadm ≈ NSPT/50 em MPa, citada para a faixa de NSPT entre 5 e 20. Trate isso como **ordem de grandeza** para pré-dimensionamento, sem validade universal (a origem exata e as condições devem ser conferidas na referência). Não substitui a verificação de ruptura e de recalque.' }
    ],
    pegadinhas: [
      'Passar no critério de **ruptura** não basta. Em argilas moles e em radier grande, quem governa costuma ser o **recalque**.',
      'Esquecer o **peso próprio** da sapata e do solo de reaterro sobre ela subestima P.',
      'O limite 2B/8B é **da norma**, e o enunciado pode dar o critério antigo. Leia qual está sendo cobrado.',
      'Radier não é sapata grande: a carga se distribui em área ampla, o bulbo de tensões é profundo e atinge camadas mais compressíveis.'
    ],
    analogia: {
      titulo: 'Sapatos e salto alto',
      texto: 'A mesma pessoa pisando no chão mole afunda com um salto fino e fica em pé com um sapato largo. A tensão no solo é carga dividida pela área de contato.',
      funciona: 'Explica por que aumentar a área reduz a tensão aplicada e por que ela precisa respeitar a tensão admissível.',
      falha: 'Alargar a sapata reduz a tensão mas aprofunda o bulbo de tensões, então o recalque em solo compressível pode até crescer. O sapato largo não resolve camada mole abaixo.'
    },
    flash: [
      { q: 'Como a norma de fundações distingue rasa de profunda?', a: 'Rasa: base a profundidade menor que 2B. Profunda: base a mais de 8B e no mínimo 3 m. Confirmar no texto vigente.' },
      { q: 'Quais são os dois critérios do projeto de fundação rasa?', a: 'Ruptura do terreno (ELU) e recalque admissível (ELS). Vale o mais restritivo.' },
      { q: 'O que é ringwall?', a: 'Anel de concreto sob a parede do casco de um tanque, que distribui a carga linear de parede e teto ao terreno.' },
      { q: 'Como se obtém a área da sapata centrada?', a: 'A = P/σadm, com P incluindo o peso próprio e o solo sobre a sapata.' }
    ],
    fixacao: [
      { q: 'Em projeto de fundação direta, a tensão admissível adotada deve:',
        op: ['depender apenas do critério de ruptura.', 'atender simultaneamente à ruptura e ao recalque admissível.', 'ser sempre igual a qu/3.', 'ser obtida sem considerar a cota de assentamento.'], r: 1,
        exp: 'São dois estados limites independentes. A tensão adotada é a menor que satisfaz os dois.' },
      { q: 'Sobre o radier, é correto afirmar que:',
        op: ['dispensa verificação de recalque por ser rígido.', 'transmite menor tensão e aprofunda o bulbo de tensões, podendo mobilizar camadas compressíveis profundas.', 'é uma fundação profunda.', 'só pode ser usado em rocha.'], r: 1,
        exp: 'Área grande leva a tensões baixas, mas o bulbo se estende em profundidade (da ordem de 2B), então o recalque costuma governar.' },
      { q: 'Um pilar transmite 1500 kN ao terreno de uma sapata quadrada, com σadm = 250 kPa e peso próprio desprezado. A dimensão B mínima é aproximadamente:',
        op: ['2,0 m.', '2,45 m.', '3,5 m.', '6,0 m.'], r: 1,
        exp: 'A = 1500/250 = 6,0 m². B = √6 ≈ 2,45 m.' }
    ],
    calc: function () {
      const P = rnd(600, 2000, 100), s = rnd(150, 300, 10);
      const B = Math.sqrt(P / s);
      return { q: `Pilar com carga total P = ${P} kN (já inclui o peso próprio). Tensão admissível do terreno σadm = ${s} kPa. Qual o lado B de uma sapata quadrada centrada, em metros?`,
        unit: 'm', ans: B, tol: 0.02, abs: false, sol: `A = P/σadm = ${P}/${s} = ${(P / s).toFixed(2)} m². B = √A = ${B.toFixed(2)} m` };
    },
    reforco: 'Pense na tensão como pressão: a mesma carga sobre uma área maior pressiona menos o solo. A tensão admissível é a pressão máxima que o solo aguenta com segurança e sem afundar demais. A área da sapata é a carga dividida por essa pressão.',
    aplicacoes: 'Fundações de equipamentos e de tanques sobre aterro, anel de concreto sob parede de tanque, radier de base de tanque, bases de tubovias e de pequenas edificações industriais.',
    refs: [
      { r: 'VELLOSO, D. A.; LOPES, F. R. Fundações. Vol. 1: Critérios de Projeto, Investigação do Subsolo, Fundações Superficiais. São Paulo: Oficina de Textos.' },
      { r: 'CINTRA, J. C. A.; AOKI, N.; ALBIERO, J. H. Fundações Diretas: Projeto Geotécnico. São Paulo: Oficina de Textos, 2011.' },
      { r: 'ABNT NBR 6122 – Projeto e execução de fundações.', lacuna: 'Texto da norma não acessado. Confirmar definições de rasa e profunda, fatores de segurança e exigências de prova de carga na versão vigente.' },
      { r: 'Correlação σadm ≈ NSPT/50 (MPa).', lacuna: 'Localizar a fonte original, o tipo de solo e a faixa de validade antes de usar em prova.' }
    ]
  };

  /* ---------------------------------------------------------------- R2 */
  G.aulas['rasas-capacidade'] = {
    id: 'rasas-capacidade', area: 'fund-rasas', titulo: 'Capacidade de carga de sapatas (Terzaghi e generalizações)', minutos: 12,
    objetivo: 'Aplicar a equação de capacidade de carga com fatores de forma, entender cada parcela e tratar lençol freático e solo saturado.',
    nucleo: [
      { t: 'p', x: 'A teoria de **Terzaghi** considera uma sapata corrida rasa em solo homogêneo e **ruptura geral**. A resistência vem de três parcelas: **coesão**, **sobrecarga** ao lado da sapata e **peso do solo** abaixo da base.' },
      { t: 'f', nome: 'Terzaghi – sapata corrida', tex: T`q_u=c\,N_c+q\,N_q+\tfrac12\,\gamma\,B\,N_\gamma`,
        vars: [['q_u', 'tensão de ruptura', 'kPa'], ['c', 'coesão do solo sob a base', 'kPa'], ['q', 'sobrecarga ao nível da base, q = γ·Df (ou tensão vertical efetiva)', 'kPa'], ['\\gamma', 'peso específico do solo sob a base (efetivo se abaixo do N.A.)', 'kN/m³'], ['B', 'menor dimensão da sapata', 'm'], ['N_c,N_q,N_\\gamma', 'fatores de capacidade de carga, função de φ', 'adimensional']],
        cond: 'Solo homogêneo, carga vertical centrada, base horizontal. Os fatores Nc e Nq têm solução clássica (Prandtl–Reissner), mas **Nγ muda conforme o autor**: Terzaghi, Meyerhof, Hansen e Vesic apresentam expressões diferentes.' },
      { t: 'f', nome: 'Formas de base (Terzaghi)', tex: T`\text{quadrada: } q_u=1{,}3\,c\,N_c+q\,N_q+0{,}4\,\gamma\,B\,N_\gamma\qquad \text{circular: } 1{,}3\,c\,N_c+q\,N_q+0{,}3\,\gamma\,B\,N_\gamma`,
        vars: [['B', 'lado da sapata quadrada ou diâmetro da circular', 'm'], ['1{,}3;\\ 0{,}4;\\ 0{,}3', 'fatores de forma de Terzaghi', 'adimensional']],
        cond: 'Meyerhof, Hansen e Vesic usam fatores de forma, profundidade e inclinação distintos. Em prova, use a formulação indicada no enunciado.' },
      { t: 'f', nome: 'Argila saturada, curto prazo (φ = 0)', tex: T`q_u=c_u\,N_c+q\qquad N_c=5{,}14\ \text{(corrida)}`,
        vars: [['c_u', 'resistência não drenada', 'kPa'], ['q', 'sobrecarga total ao nível da base', 'kPa'], ['N_c', 'fator da solução de Prandtl', 'adimensional']],
        cond: 'Análise em tensões totais. Com φ = 0 tem-se Nq = 1 e Nγ = 0. O fator de forma para sapata quadrada usa 1,3 sobre o termo de coesão (Terzaghi); outros autores adotam valores diferentes.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Sapata quadrada B = 2 m, Df = 1,5 m, γ = 18 kN/m³, c = 0, φ = 30°. Fatores usados no enunciado: Nq = 22,5 e Nγ = 19,1. q = 18 × 1,5 = 27 kPa. qu = 27 × 22,5 + 0,4 × 18 × 2 × 19,1 = 607,5 + 275,0 = **882,5 kPa**. Com FS = 3, qadm = **294 kPa**.' },
      { t: 'p', x: '**Lençol freático.** Abaixo do N.A. use o peso específico **submerso (efetivo)**. Se o N.A. está acima da base, q usa tensão efetiva na cota da base e o termo de γ usa γ′. Se está dentro de B abaixo da base, usa-se um γ intermediário (interpolação).' },
      { t: 'p', x: '**Modos de ruptura** (Vesic): geral (areia compacta, argila rija), **local** e por **punção** (areia fofa, argila mole). Nos dois últimos a curva carga–recalque não tem pico nítido e a teoria de ruptura geral superestima qu. Costuma-se reduzir c e φ nesses casos, conforme o autor.' },
      { t: 'p', x: '**Efeito de excentricidade.** Dimensiona-se com área efetiva, B′ = B − 2e, e a capacidade é aplicada a esta área reduzida.' }
    ],
    pegadinhas: [
      'Nγ **não é único**. Dois autores diferentes dão valores diferentes para o mesmo φ, e Nγ cresce muito rápido com φ.',
      'Abaixo do lençol, o termo de peso usa **γ′ = γsat − γw**, e não γsat.',
      'Em argila saturada, curto prazo: φ = 0, só vale **cu·Nc + q**. Aplicar φ′ na análise de curto prazo é erro conceitual.',
      'FS aplica-se à **tensão de ruptura**, não à tensão líquida, a menos que o enunciado especifique outro critério.'
    ],
    analogia: {
      titulo: 'Tripé de apoio',
      texto: 'A resistência de ruptura tem três apoios independentes: a **coesão** (cola do solo), a **sobrecarga** (peso do solo ao lado, que confina) e o **peso do solo abaixo da base** (atrito que cresce com a largura).',
      funciona: 'Ajuda a lembrar quais parcelas se anulam: em argila saturada de curto prazo só ficam coesão e sobrecarga. Em areia limpa, c = 0 e só restam as outras duas.',
      falha: 'As parcelas não são rigorosamente independentes na superfície de ruptura real, pois a superposição é uma aproximação (a teoria de Terzaghi superpõe três soluções). Não trate como soma exata.'
    },
    flash: [
      { q: 'Quais as três parcelas da equação de Terzaghi?', a: 'Coesão (cNc), sobrecarga (qNq) e peso do solo abaixo da base (½γBNγ).' },
      { q: 'Quanto vale qu de uma sapata corrida em argila saturada não drenada?', a: 'qu = cu·5,14 + q (φ = 0, Nq = 1, Nγ = 0).' },
      { q: 'Como tratar o lençol freático?', a: 'Abaixo do N.A., usar γ′ (submerso). Se acima da base, usar tensão efetiva na cota da base.' },
      { q: 'O que muda em ruptura local ou por punção?', a: 'Não há pico nítido na curva carga–recalque. A teoria de ruptura geral superestima qu, e adota-se redução de parâmetros.' }
    ],
    fixacao: [
      { q: 'Para sapata em argila saturada, na análise de curto prazo (não drenada), a tensão de ruptura da sapata corrida é:',
        op: ['c′·Nc + q·Nq + ½γBNγ com φ′.', 'cu·Nc + q, com Nc = 5,14.', 'somente ½γBNγ.', 'independente da resistência da argila.'], r: 1,
        exp: 'Com φu = 0 tem-se Nq = 1 e Nγ = 0. Sobram a parcela de coesão não drenada e a sobrecarga.' },
      { q: 'Em areia com o N.A. no nível da base da sapata, o termo ½γBNγ deve usar:',
        op: ['γ natural da areia.', 'γ saturado.', 'γ′ = γsat − γw.', 'γw.'], r: 2,
        exp: 'Abaixo do N.A., a resistência depende da tensão efetiva. Por isso usa-se o peso específico submerso.' },
      { q: 'Em areia fofa a curva carga–recalque de uma sapata não apresenta pico nítido, o que caracteriza:',
        op: ['ruptura geral.', 'ruptura local ou por punção.', 'ruptura por cisalhamento puro.', 'ausência de ruptura.'], r: 1,
        exp: 'Vesic associa ruptura local ou por punção a solos compressíveis. A teoria de ruptura geral tende a superestimar qu.' }
    ],
    calc: function () {
      const B = rnd(1.5, 3, 0.5), Df = rnd(1, 2, 0.5), g = rnd(17, 20, 1), c = rnd(5, 20, 5);
      const Nc = 37.2, Nq = 22.5, Ng = 19.1;
      const q = g * Df, qu = 1.3 * c * Nc + q * Nq + 0.4 * g * B * Ng, adm = qu / 3;
      return { q: `Sapata quadrada B = ${B} m com Df = ${Df} m, γ = ${g} kN/m³ (sem lençol), c = ${c} kPa, φ = 30°. Use Terzaghi com Nc = 37,2; Nq = 22,5; Nγ = 19,1 e fatores de forma 1,3 e 0,4. Qual a tensão admissível com FS = 3, em kPa?`,
        unit: 'kPa', ans: adm, tol: 0.03, abs: false,
        sol: `q = ${g}×${Df} = ${q.toFixed(1)} kPa. qu = 1,3×${c}×37,2 + ${q.toFixed(1)}×22,5 + 0,4×${g}×${B}×19,1 = ${qu.toFixed(0)} kPa. qadm = qu/3 = ${adm.toFixed(0)} kPa` };
    },
    reforco: 'Imagine empurrar um bloco para dentro de uma caixa de areia. O solo resiste porque (1) está grudado (coesão), (2) o peso da areia ao lado trava o movimento (sobrecarga) e (3) o próprio peso da areia sob o bloco oferece atrito. A equação soma essas três ajudas.',
    aplicacoes: 'Verificação de capacidade de carga de anéis de tanque, bases de equipamentos e sapatas de pórticos de tubulação, incluindo cenários de lençol alto e de aterro novo sobre argila mole (curto prazo).',
    refs: [
      { r: 'TERZAGHI, K. Theoretical Soil Mechanics. New York: Wiley, 1943.' },
      { r: 'MEYERHOF, G. G. Some recent research on the bearing capacity of foundations. Canadian Geotechnical Journal, v. 1, n. 1, p. 16–26, 1963.' },
      { r: 'VESIC, A. S. Bearing capacity of shallow foundations. In: WINTERKORN, H. F.; FANG, H. Y. (eds.) Foundation Engineering Handbook. Van Nostrand Reinhold, 1975.' },
      { r: 'VELLOSO, D. A.; LOPES, F. R. Fundações. Vol. 1. São Paulo: Oficina de Textos.', lacuna: 'Conferir a tabela de Nc, Nq e Nγ do livro. Para φ = 30°, o Nγ de Terzaghi varia entre fontes (da ordem de 19), e a expressão de Vesic para Nγ não foi verificada nesta fonte.' }
    ]
  };

  /* ---------------------------------------------------------------- R3 */
  G.aulas['rasas-recalques'] = {
    id: 'rasas-recalques', area: 'fund-rasas', titulo: 'Recalques de fundações rasas', minutos: 12,
    objetivo: 'Separar as parcelas de recalque, estimar tensões no solo pelo espraiamento e calcular o recalque primário por adensamento.',
    nucleo: [
      { t: 'p', x: 'O recalque total é a soma de três parcelas: **imediato (elástico)**, por **adensamento primário** (expulsão de água em solos finos saturados) e **secundário** (fluência). Em areias predomina o imediato. Em argilas moles saturadas, o adensamento primário costuma dominar.' },
      { t: 'p', x: '**Acréscimo de tensão em profundidade.** Pelo **método 2:1** (espraiamento), a carga se espalha com inclinação de 2 vertical para 1 horizontal. Para sapata retangular de lados B e L, a uma profundidade z abaixo da base:' },
      { t: 'f', nome: 'Espraiamento 2:1', tex: T`\Delta\sigma_z=\dfrac{P}{(B+z)(L+z)}`,
        vars: [['\\Delta\\sigma_z', 'acréscimo de tensão vertical à profundidade z', 'kPa'], ['P', 'carga aplicada pela sapata', 'kN'], ['B,\\ L', 'dimensões da sapata', 'm'], ['z', 'profundidade abaixo da base', 'm']],
        cond: 'Método aproximado. Para precisão, use a teoria da elasticidade (Boussinesq e soluções de carga retangular ou circular). O bulbo de tensões significativo vai até cerca de 2B para sapata quadrada e 4B para sapata corrida, segundo a literatura clássica.' },
      { t: 'f', nome: 'Recalque por adensamento primário (argila normalmente adensada)', tex: T`\rho_{ad}=\dfrac{C_c\,H}{1+e_0}\,\log_{10}\!\dfrac{\sigma'_{v0}+\Delta\sigma}{\sigma'_{v0}}`,
        vars: [['\\rho_{ad}', 'recalque por adensamento primário', 'm'], ['C_c', 'índice de compressão', 'adimensional'], ['H', 'espessura da camada compressível (ou subcamada)', 'm'], ['e_0', 'índice de vazios inicial', 'adimensional'], ['\\sigma\'_{v0}', 'tensão vertical efetiva inicial no meio da camada', 'kPa'], ['\\Delta\\sigma', 'acréscimo de tensão no meio da camada', 'kPa']],
        cond: 'Argila normalmente adensada. Se pré-adensada, usa-se Cs (recompressão) até σ′vm e Cc a partir daí. Camadas espessas devem ser divididas em subcamadas.' },
      { t: 'f', nome: 'Recalque imediato (meio elástico)', tex: T`\rho_i=q\,B\,\dfrac{1-\nu^2}{E}\,I_\rho`,
        vars: [['\\rho_i', 'recalque imediato', 'm'], ['q', 'pressão líquida aplicada na base', 'kPa'], ['B', 'menor dimensão (ou diâmetro)', 'm'], ['\\nu', 'coeficiente de Poisson', 'adimensional'], ['E', 'módulo de deformabilidade do solo', 'kPa'], ['I_\\rho', 'fator de influência (forma, rigidez da sapata, ponto considerado)', 'adimensional']],
        cond: 'Semiespaço elástico homogêneo. O valor de Iρ depende da forma da sapata e do ponto (centro, canto, médio), e deve ser tomado da tabela da referência (não verificado nesta fonte). E vem de ensaios, de correlações com SPT ou CPT ou de retroanálise, e **varia muito** com a correlação.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Argila NA: Cc = 0,35; H = 4 m; e0 = 1,1; σ′v0 = 60 kPa; Δσ = 40 kPa. ρ = 0,35 × 4 / 2,1 × log₁₀(100/60) = 0,667 × 0,222 = 0,148 m, ou **148 mm**.' },
      { t: 'p', x: '**Recalque diferencial** é o que prejudica a estrutura. É medido por **distorção angular** (recalque diferencial dividido pela distância entre pontos). Limites clássicos, como 1/500 para evitar trincas em alvenaria (Skempton e MacDonald, Bjerrum), variam com o tipo de estrutura e a fonte. Em tanques, avaliam-se recalque uniforme, inclinação de corpo rígido e recalque diferencial no perímetro. Os limites de aceitação dependem do critério de projeto e da norma aplicável, e não foram verificados nesta fonte.' },
      { t: 'p', x: '**Tempo.** O recalque por adensamento é função do tempo (teoria de Terzaghi do adensamento unidimensional, com fator tempo e coeficiente de adensamento cv). A área de **Tensões e adensamento** detalha isso.' }
    ],
    pegadinhas: [
      'Use a **tensão efetiva** no meio da camada, e não a tensão total, em σ′v0.',
      'O logaritmo da fórmula é **decimal** (log₁₀) quando se usa Cc. Com ln, o coeficiente muda.',
      'Δσ **não** é a pressão de contato da sapata. Ela decai com a profundidade e deve ser avaliada no meio da camada.',
      'Recalque **máximo** não é o problema, e sim o **diferencial**. Uma estrutura rígida admite recalque total maior que uma flexível.'
    ],
    analogia: {
      titulo: 'Esponja sob um peso',
      texto: 'A argila saturada é uma esponja cheia de água. Ao colocar um peso, a água sai devagar e a esponja diminui de altura com o tempo.',
      funciona: 'Explica por que o recalque por adensamento é lento e depende da drenagem (distância de drenagem e cv), enquanto o imediato ocorre logo com o carregamento.',
      falha: 'Uma esponja é elástica e recupera o volume ao descarregar. A argila tem compressão plástica irrecuperável em boa parte, e o Cc reflete a curva virgem, não a recompressão.'
    },
    flash: [
      { q: 'Quais as três parcelas do recalque total?', a: 'Imediato (elástico), adensamento primário e secundário (fluência).' },
      { q: 'Escreva o espraiamento 2:1 para sapata retangular.', a: 'Δσ = P/[(B+z)(L+z)].' },
      { q: 'Escreva o recalque primário de argila NA.', a: 'ρ = Cc·H/(1+e0)·log₁₀[(σ′v0+Δσ)/σ′v0].' },
      { q: 'O que mais afeta a estrutura: recalque total ou diferencial?', a: 'O diferencial, medido pela distorção angular.' }
    ],
    fixacao: [
      { q: 'Em argila mole saturada sob um radier, a parcela do recalque que geralmente domina e é dependente do tempo é:',
        op: ['elástico imediato.', 'adensamento primário.', 'secundário apenas.', 'térmico.'], r: 1,
        exp: 'A expulsão de água dos vazios em solo fino saturado é lenta. É o adensamento primário que costuma governar.' },
      { q: 'Uma sapata quadrada B = L = 2 m recebe P = 800 kN. Pelo espraiamento 2:1, o acréscimo de tensão a z = 2 m abaixo da base é:',
        op: ['200 kPa.', '100 kPa.', '50 kPa.', '25 kPa.'], r: 2,
        exp: 'Δσ = 800/[(2+2)(2+2)] = 800/16 = 50 kPa.' },
      { q: 'No cálculo do recalque por adensamento de uma camada espessa de argila, o procedimento recomendável é:',
        op: ['usar um único σ′v0 na superfície da camada.', 'dividir em subcamadas e calcular σ′v0 e Δσ no meio de cada uma.', 'usar a tensão total no lugar da efetiva.', 'desprezar Δσ abaixo de 1 m.'], r: 1,
        exp: 'Tensões variam com a profundidade. Dividir em subcamadas melhora a estimativa, com valores no meio de cada subcamada.' }
    ],
    calc: function () {
      const Cc = rnd(0.2, 0.5, 0.05), H = rnd(2, 6, 1), e0 = rnd(0.9, 1.6, 0.1), s0 = rnd(40, 100, 10), ds = rnd(20, 60, 10);
      const r = Cc * H / (1 + e0) * Math.log10((s0 + ds) / s0) * 1000;
      return { q: `Camada de argila normalmente adensada: Cc = ${Cc}, H = ${H} m, e0 = ${e0}, σ′v0 = ${s0} kPa (no meio da camada) e Δσ = ${ds} kPa nesse ponto. Qual o recalque por adensamento primário, em mm?`,
        unit: 'mm', ans: r, tol: 0.03, abs: false,
        sol: `ρ = Cc·H/(1+e0)·log₁₀((σ′v0+Δσ)/σ′v0) = ${Cc}×${H}/${(1 + e0).toFixed(1)} × log₁₀(${s0 + ds}/${s0}) = ${r.toFixed(1)} mm` };
    },
    reforco: 'Ao carregar uma argila saturada, a água precisa sair para o solo reduzir de volume. Isso leva tempo. A fórmula mede o quanto a camada vai encurtar quando a água sair, usando a curva de compressão da argila e o aumento de tensão efetiva.',
    aplicacoes: 'Tanques sobre argila mole costeira (carregamento por teste hidrostático e monitoramento de recalques), aterros de plataformas e radier de grandes equipamentos.',
    refs: [
      { r: 'TERZAGHI, K.; PECK, R. B.; MESRI, G. Soil Mechanics in Engineering Practice. 3. ed. New York: Wiley, 1996.' },
      { r: 'LAMBE, T. W.; WHITMAN, R. V. Soil Mechanics. New York: Wiley, 1969.' },
      { r: 'VELLOSO, D. A.; LOPES, F. R. Fundações. Vol. 1. São Paulo: Oficina de Textos.', lacuna: 'Conferir o valor de Iρ por forma de sapata e as correlações de E com SPT/CPT. Limites de distorção angular (Skempton e MacDonald; Bjerrum) devem ser conferidos na fonte original.' },
      { r: 'Limites de recalque de tanques de armazenamento.', lacuna: 'Critérios de aceitação não verificados nesta fonte. Consultar a norma de tanques aplicável antes de citar valores.' }
    ]
  };
})();

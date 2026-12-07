/* Conteúdo – Área: Rochas */
(function () {
  const T = String.raw;
  const G = window.GEO, rnd = G.rnd;

  G.areas.push({
    id: 'rochas', nome: 'Rochas', cor: '#7A4B1E',
    desc: 'Classificação de maciços, resistência e descontinuidades.',
    aulas: ['rqd', 'resistencia', 'descont']
  });

  /* ---------------------------------------------------------------- C1 */
  G.aulas.rqd = {
    id: 'rqd', area: 'rochas', titulo: 'RQD e classificação de maciços', minutos: 10,
    objetivo: 'Calcular o RQD, interpretar suas classes e situar RMR e Q como sistemas mais completos.',
    nucleo: [
      { t: 'p', x: 'O maciço rochoso é a **rocha intacta** mais as **descontinuidades**. O RQD (Rock Quality Designation, Deere et al., 1967) mede o grau de fraturamento a partir de testemunhos de sondagem rotativa.' },
      { t: 'f', nome: 'RQD', tex: T`RQD=\dfrac{\sum \text{peças íntegras}\ \ge 10\ \text{cm}}{\text{comprimento da manobra}}\times 100`,
        vars: [['RQD', 'índice de qualidade da rocha', '%'], ['Σ peças ≥ 10 cm', 'soma dos comprimentos dos fragmentos íntegros com 10 cm ou mais, medidos ao longo do eixo', 'cm'], ['comprimento da manobra', 'trecho perfurado em cada avanço', 'cm']],
        cond: 'Fraturas **induzidas** por perfuração ou manuseio não contam como descontinuidades: o fragmento é contado como íntegro. Deere recomendava testemunhos de diâmetro NX (~54 mm) ou maior.' },
      { t: 'li', itens: [
        'Classes clássicas: 0–25% muito ruim; 25–50% ruim; 50–75% regular; 75–90% boa; 90–100% excelente.',
        'Estimativa pela contagem volumétrica de juntas Jv (juntas/m³): RQD ≈ 115 − 3,3·Jv, com limite de 100% (Palmström, 1982).'
      ] },
      { t: 'p', x: '**RMR** (Bieniawski, 1989) soma cinco parâmetros (resistência da rocha intacta, RQD, espaçamento das descontinuidades, condição das descontinuidades e água subterrânea) e aplica um ajuste pela orientação. Classes I a V: I (81–100), II (61–80), III (41–60), IV (21–40), V (< 21).' },
      { t: 'f', nome: 'Índice Q (Barton et al., 1974)', tex: T`Q=\dfrac{RQD}{J_n}\cdot\dfrac{J_r}{J_a}\cdot\dfrac{J_w}{SRF}`,
        vars: [['J_n', 'número de famílias de juntas', 'adimensional'], ['J_r', 'rugosidade das juntas', 'adimensional'], ['J_a', 'alteração das juntas', 'adimensional'], ['J_w', 'fator de água', 'adimensional'], ['SRF', 'fator de redução de tensões', 'adimensional']],
        cond: 'Sistema desenvolvido para túneis. As tabelas de Jn, Jr, Ja, Jw e SRF estão em Barton et al. e não são para memorizar sem consulta.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Manobra de 1,50 m. Fragmentos (cm): 25, 18, 12, 8, 30, 15, 9, 22, 10. Contam os ≥ 10 cm: 25 + 18 + 12 + 30 + 15 + 22 + 10 = 132 cm. RQD = 132/150 = **88%** (classe boa).' }
    ],
    pegadinhas: [
      'Um fragmento de 9,8 cm **não** entra na soma, mesmo estando íntegro.',
      'Mede-se ao longo do eixo do testemunho. Fragmentos quebrados na perfuração ou no transporte não reduzem o RQD.',
      'O RQD ignora abertura, preenchimento, rugosidade, água e orientação. Dois maciços com o mesmo RQD podem se comportar de forma muito diferente.',
      'O sentido do furo importa: um furo paralelo às famílias de fraturas pode superestimar o RQD.'
    ],
    analogia: {
      titulo: 'Barra de chocolate quebrada',
      texto: 'Quanto mais a barra está quebrada, menos pedaços longos sobram. O RQD só conta os pedaços com pelo menos 10 cm, em relação ao comprimento total.',
      funciona: 'Explica por que o RQD cai com o fraturamento e por que pedaços curtos "não ajudam".',
      falha: 'A barra não mostra o que está **dentro** das fraturas (preenchimento, rugosidade, água). Isso muda o comportamento do maciço e o RQD não mede.'
    },
    flash: [
      { q: 'Como se calcula o RQD?', a: 'Soma dos fragmentos íntegros ≥ 10 cm, dividida pelo comprimento da manobra, × 100.' },
      { q: 'Quais as classes de RQD?', a: '<25 muito ruim; 25–50 ruim; 50–75 regular; 75–90 boa; 90–100 excelente.' },
      { q: 'Quais os cinco parâmetros do RMR?', a: 'Resistência da rocha intacta, RQD, espaçamento das descontinuidades, condição das descontinuidades e água subterrânea (mais ajuste pela orientação).' },
      { q: 'Qual a expressão do índice Q de Barton?', a: 'Q = (RQD/Jn)·(Jr/Ja)·(Jw/SRF)' }
    ],
    fixacao: [
      { q: 'Um fragmento íntegro de testemunho com 9,8 cm de comprimento, em uma manobra para RQD:',
        op: ['Não entra na soma, pois é menor que 10 cm.', 'Entra na soma, por estar íntegro.', 'Entra apenas se o diâmetro for NX.', 'Entra se o RMR for classe I ou II.'], r: 0,
        exp: 'O critério é ≥ 10 cm. Mesmo íntegro, o fragmento de 9,8 cm não é contado.' },
      { q: 'Por que o RQD sozinho não basta para caracterizar o comportamento de um maciço?',
        op: ['Porque ignora condição das descontinuidades (rugosidade, preenchimento, água) e orientação.', 'Porque é difícil de medir em campo.', 'Porque só se aplica a rochas sedimentares.', 'Porque já inclui o efeito da água subterrânea.'], r: 0,
        exp: 'O RQD é só uma medida de fraturamento. Sistemas como RMR e Q agregam as condições das descontinuidades e da água.' },
      { q: 'Qual sistema de classificação é definido por Q = (RQD/Jn)·(Jr/Ja)·(Jw/SRF)?',
        op: ['O índice Q de Barton (NGI).', 'O RMR de Bieniawski.', 'O GSI de Hoek.', 'A densidade relativa Dr.'], r: 0,
        exp: 'Essa é a definição do índice Q (Barton, Lien e Lunde, 1974), usado em túneis.' }
    ],
    calc: function () {
      const n = rnd(6, 9, 1), L = rnd(100, 180, 10), pcs = [];
      let rest = L;
      for (let i = 0; i < n - 1; i++) { const p = Math.min(rest - (n - 1 - i) * 3, rnd(5, 40, 1)); pcs.push(p); rest -= p; }
      pcs.push(Math.max(rest, 3));
      const tot = pcs.reduce((a, b) => a + b, 0);
      const sum = pcs.filter(p => p >= 10).reduce((a, b) => a + b, 0);
      const rqd = (sum / tot) * 100;
      return { q: `Em uma manobra de ${tot} cm, os fragmentos íntegros medem (cm): ${pcs.join(', ')}. Qual o RQD?`,
        unit: '%', ans: rqd, tol: 1, abs: true,
        sol: `Fragmentos ≥ 10 cm: soma = ${sum} cm. RQD = ${sum}/${tot} × 100 = ${rqd.toFixed(1)}%` };
    },
    reforco: 'Pense só em "pedaços longos". O RQD pergunta: que fração do furo veio em pedaços de pelo menos 10 cm? Se veio quase tudo em pedaços longos, a rocha é pouco fraturada. Se veio em cacos curtos, é muito fraturada.',
    aplicacoes: 'Taludes e cortes em rocha, fundações em rocha de estruturas industriais, galerias e túneis, estimativa de parâmetros do maciço a partir de sondagens rotativas.',
    refs: [
      { r: 'DEERE, D. U.; HENDRON, A. J.; PATTON, F. D.; CORDING, E. J. Design of surface and near-surface construction in rock. Proc. 8th US Symp. Rock Mechanics, 1967.' },
      { r: 'BIENIAWSKI, Z. T. Engineering Rock Mass Classifications. New York: Wiley, 1989.' },
      { r: 'BARTON, N.; LIEN, R.; LUNDE, J. Engineering classification of rock masses for the design of tunnel support. Rock Mechanics, v. 6, 1974.' },
      { r: 'PALMSTRÖM, A. The volumetric joint count: a useful and simple measure of the degree of rock jointing. IAEG Congress, 1982.', lacuna: 'Confirmar título completo e dados de publicação.' }
    ]
  };

  /* ---------------------------------------------------------------- C2 */
  G.aulas.resistencia = {
    id: 'resistencia', area: 'rochas', titulo: 'Resistência da rocha intacta', minutos: 10,
    objetivo: 'Calcular a tração indireta (ensaio brasileiro), aplicar Mohr-Coulomb em rocha e reconhecer o critério de Hoek-Brown.',
    nucleo: [
      { t: 'p', x: 'A resistência da rocha intacta é obtida em corpos de prova. A **compressão uniaxial** fornece σci. A **tração** é difícil de medir diretamente, então se usa o **ensaio brasileiro** (compressão diametral).' },
      { t: 'f', nome: 'Ensaio brasileiro (tração indireta)', tex: T`\sigma_t=\dfrac{2P}{\pi\,D\,L}`,
        vars: [['\\sigma_t', 'resistência à tração indireta', 'Pa (use N e m)'], ['P', 'carga de ruptura', 'N'], ['D', 'diâmetro do disco', 'm'], ['L', 'espessura do disco', 'm']],
        cond: 'Disco carregado ao longo do diâmetro. Os métodos sugeridos pela ISRM definem a geometria e a taxa de carregamento.' },
      { t: 'f', nome: 'Mohr-Coulomb para rocha', tex: T`\sigma_1=\sigma_{ci}+N\,\sigma_3\qquad N=\dfrac{1+\sin\phi}{1-\sin\phi}\qquad \sigma_{ci}=\dfrac{2c\cos\phi}{1-\sin\phi}`,
        vars: [['\\sigma_1', 'tensão principal maior na ruptura', 'MPa'], ['\\sigma_3', 'tensão confinante', 'MPa'], ['\\sigma_{ci}', 'resistência à compressão uniaxial', 'MPa'], ['c', 'coesão', 'MPa'], ['\\phi', 'ângulo de atrito interno', 'graus']],
        cond: 'Critério linear, bom em faixas limitadas de σ3. Compressão é positiva.' },
      { t: 'f', nome: 'Hoek-Brown (rocha intacta)', tex: T`\sigma_1=\sigma_3+\sigma_{ci}\left(m_i\dfrac{\sigma_3}{\sigma_{ci}}+1\right)^{0{,}5}`,
        vars: [['m_i', 'constante da rocha intacta, depende do tipo de rocha', 'adimensional'], ['\\sigma_{ci}', 'resistência uniaxial da rocha intacta', 'MPa']],
        cond: 'Critério não linear (Hoek e Brown). Para maciços fraturados, entram GSI e o fator de perturbação D (edição de 2002), que não são tema deste resumo.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Brasileiro: P = 28 kN, D = 54 mm, L = 27 mm. σt = 2 × 28.000/(π × 0,054 × 0,027) = 12,2 MPa. Mohr-Coulomb: σci = 80 MPa, φ = 35°, σ3 = 5 MPa → N = 3,69 e σ1 = 80 + 3,69 × 5 = **98,5 MPa**.' }
    ],
    pegadinhas: [
      'Converta unidades antes: N com m dá Pa. Divida por 10⁶ para MPa.',
      'σt é muito menor que σci. Se a conta der tração perto da compressão, há erro de unidade.',
      'A resistência diminui com o **tamanho** do corpo de prova (efeito de escala) e com a umidade.',
      'A relação L/D recomendada varia por norma: ISRM sugere 2,5 a 3,0, enquanto a ASTM admite 2,0 a 2,5 na compressão uniaxial. Confira a que o enunciado cita.'
    ],
    analogia: {
      titulo: 'Giz de lousa',
      texto: 'Esmagar um giz entre os dedos é difícil. Puxá-lo pelas duas pontas é fácil. Rochas se comportam de forma semelhante: aguentam muito mais compressão do que tração.',
      funciona: 'Explica por que σt << σci e por que a tração é medida de forma indireta.',
      falha: 'O giz é muito frágil e quase homogêneo. Rochas têm microfissuras, anisotropia e, sob alto confinamento, podem se comportar de forma mais dúctil.'
    },
    flash: [
      { q: 'Qual a fórmula do ensaio brasileiro?', a: 'σt = 2P/(π·D·L)' },
      { q: 'Como se obtém N em Mohr-Coulomb para rocha?', a: 'N = (1 + sen φ)/(1 − sen φ). Então σ1 = σci + N·σ3.' },
      { q: 'Qual a forma do critério de Hoek-Brown para rocha intacta?', a: 'σ1 = σ3 + σci·(mi·σ3/σci + 1)^0,5' },
      { q: 'O que o efeito de escala diz sobre σci?', a: 'Corpos de prova maiores tendem a ter σci menor.' }
    ],
    fixacao: [
      { q: 'O ensaio brasileiro determina a resistência à tração de rocha a partir de:',
        op: ['um disco carregado em compressão ao longo do diâmetro.', 'um cilindro tracionado pelas extremidades.', 'uma viga em flexão de quatro pontos.', 'um bloco cisalhado sobre plano pré-cortado.'], r: 0,
        exp: 'A compressão diametral gera tração no centro do disco. Por isso o ensaio é "indireto".' },
      { q: 'Comparando a rocha intacta, é esperado que:',
        op: ['σt seja muito menor que σci.', 'σt seja maior que σci.', 'σt seja igual a σci.', 'σt seja o dobro de σci.'], r: 0,
        exp: 'Rochas são frágeis em tração por causa de microfissuras. σt costuma ser uma fração pequena de σci.' },
      { q: 'No critério de Mohr-Coulomb para rocha, aumentar φ (mantendo σci e σ3):',
        op: ['aumenta N e a σ1 de ruptura.', 'diminui N e a σ1 de ruptura.', 'não altera N.', 'anula a coesão.'], r: 0,
        exp: 'N = (1 + sen φ)/(1 − sen φ) cresce com φ, e σ1 = σci + N·σ3 também.' }
    ],
    calc: function () {
      const P = rnd(10, 35, 1), D = rnd(50, 62, 2), L = Math.round(D / 2);
      const st = (2 * P * 1000) / (Math.PI * (D / 1000) * (L / 1000)) / 1e6;
      return { q: `Ensaio brasileiro: P = ${P} kN, D = ${D} mm, L = ${L} mm. Qual a resistência à tração indireta σt?`,
        unit: 'MPa', ans: st, tol: 0.03, abs: false,
        sol: `σt = 2P/(π·D·L) = 2 × ${P * 1000}/(π × ${(D / 1000).toFixed(3)} × ${(L / 1000).toFixed(3)}) = ${st.toFixed(2)} MPa` };
    },
    reforco: 'Pense em apertar um disco entre as palmas. Ele tende a se abrir no meio, por tração, na direção perpendicular ao aperto. O ensaio mede a carga que abre o disco e converte em tração.',
    aplicacoes: 'Parâmetros de projeto para fundações em rocha, taludes e escavações; entrada para classificações de maciço (RMR usa σci).',
    refs: [
      { r: 'ULUSAY, R.; HUDSON, J. A. (eds.). The Complete ISRM Suggested Methods for Rock Characterization, Testing and Monitoring: 1974-2006. ISRM, 2007.' },
      { r: 'GOODMAN, R. E. Introduction to Rock Mechanics. 2. ed. Wiley, 1989.', lacuna: 'Localizar capítulo de resistência da rocha intacta na sua cópia.' },
      { r: 'HOEK, E.; CARRANZA-TORRES, C.; CORKUM, B. Hoek-Brown failure criterion – 2002 edition. Proc. NARMS-TAC, 2002.' }
    ]
  };

  /* ---------------------------------------------------------------- C3 */
  G.aulas.descont = {
    id: 'descont', area: 'rochas', titulo: 'Descontinuidades e ruptura planar', minutos: 10,
    objetivo: 'Aplicar a resistência de juntas (Barton-Bandis) e verificar a estabilidade de um bloco em plano.',
    nucleo: [
      { t: 'p', x: 'Em maciços rochosos, as **descontinuidades** (juntas, falhas, acamamento) controlam a estabilidade. A ISRM descreve: orientação, espaçamento, persistência, rugosidade, resistência das paredes, abertura, preenchimento e percolação.' },
      { t: 'f', nome: 'Resistência ao cisalhamento de juntas (Barton e Choubey)', tex: T`\tau=\sigma_n\tan\!\left[\phi_r+JRC\,\log_{10}\!\left(\dfrac{JCS}{\sigma_n}\right)\right]`,
        vars: [['\\tau', 'resistência ao cisalhamento da junta', 'MPa'], ['\\sigma_n', 'tensão normal efetiva na junta', 'MPa'], ['\\phi_r', 'ângulo de atrito residual', 'graus'], ['JRC', 'coeficiente de rugosidade da junta (0 a 20)', 'adimensional'], ['JCS', 'resistência à compressão das paredes da junta', 'MPa']],
        cond: 'Juntas sem preenchimento. A contribuição da rugosidade desaparece quando σn → JCS. Use σn e JCS na mesma unidade.' },
      { t: 'f', nome: 'Estabilidade de bloco em plano (seco, sem coesão)', tex: T`FS=\dfrac{W\cos\psi_p\,\tan\phi}{W\sin\psi_p}=\dfrac{\tan\phi}{\tan\psi_p}`,
        vars: [['FS', 'fator de segurança', 'adimensional'], ['W', 'peso do bloco', 'kN/m'], ['\\psi_p', 'mergulho do plano de ruptura', 'graus'], ['\\phi', 'ângulo de atrito do plano', 'graus']],
        cond: 'Condições cinemáticas (Hoek e Bray): o plano mergulha para fora da face, com ψf > ψp, e há possibilidade de deslizamento se ψp > φ. Com coesão ou água, usa-se FS = [cA + (W cos ψp − U) tan φ] / (W sen ψp).' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Barton: JRC = 10, JCS = 100 MPa, φr = 30°, σn = 2 MPa → ângulo = 30 + 10 × log₁₀(50) = 47,0° e τ = 2 × tan 47,0° = **2,1 MPa**. Plano: φ = 30°, ψp = 35° → FS = 0,577/0,700 = **0,82** (instável).' }
    ],
    pegadinhas: [
      'Não confunda **mergulho** (ângulo com a horizontal) com **direção de mergulho** (azimute). A análise cinemática usa os dois.',
      'No log da equação de Barton, a razão JCS/σn precisa ter as duas tensões na mesma unidade.',
      'Subpressão U reduz a força normal efetiva e **diminui** o FS.',
      'Com FS < 1 o bloco desliza. Se ψp < φ, em um plano seco e sem coesão, não há deslizamento.'
    ],
    analogia: {
      titulo: 'Tábua áspera num plano inclinado',
      texto: 'Uma tábua apoiada em uma rampa de lixa só desliza quando a rampa fica mais inclinada que o atrito permite. A aspereza ajuda no começo, mas se os dentes forem cortados sob carga alta, o atrito cai para o residual.',
      funciona: 'Mostra a ideia de que ψp > φ leva a deslizamento e como a rugosidade soma ao atrito residual na equação de Barton.',
      falha: 'Juntas naturais têm efeito de escala: o que se mede em amostras pequenas pode não representar a junta em campo. Além disso, a análise real usa vários planos e cunhas.'
    },
    flash: [
      { q: 'Qual a equação de Barton e Choubey para juntas?', a: 'τ = σn·tan[φr + JRC·log10(JCS/σn)]' },
      { q: 'O que acontece quando σn tende a JCS na equação de Barton?', a: 'O logaritmo vai a zero. A rugosidade deixa de contribuir e o ângulo vira φr.' },
      { q: 'Qual o FS de bloco em plano, seco e sem coesão?', a: 'FS = tan φ / tan ψp' },
      { q: 'Qual a condição cinemática da ruptura planar?', a: 'Plano mergulhando para fora da face, ψf > ψp, e ψp > φ para haver deslizamento.' }
    ],
    fixacao: [
      { q: 'Em um talude rochoso, qual das condições é necessária para ruptura planar (plano seco, c = 0)?',
        op: ['O plano mergulha para fora da face, com ψf > ψp > φ.', 'O plano mergulha para dentro do maciço, com ψp > φ.', 'ψp < φ e ψf < ψp.', 'A direção de mergulho do plano deve ser perpendicular à face.'], r: 0,
        exp: 'Pela análise cinemática, o plano deve aflorar na face (ψf > ψp) e o mergulho deve superar o atrito (ψp > φ).' },
      { q: 'Na equação de Barton e Choubey, quando σn se aproxima de JCS:',
        op: ['a contribuição da rugosidade tende a zero e o ângulo tende a φr.', 'τ tende a infinito.', 'JRC passa a valer 20.', 'φr passa a ser zero.'], r: 0,
        exp: 'log10(JCS/σn) → log10(1) = 0. O ângulo fica φr.' },
      { q: 'A presença de subpressão (água) na superfície de deslizamento de um bloco:',
        op: ['reduz o fator de segurança por reduzir a força normal efetiva.', 'aumenta o fator de segurança por lubrificar o plano.', 'não altera o fator de segurança.', 'anula a coesão e aumenta o atrito.'], r: 0,
        exp: 'U reduz W·cos ψp − U e, portanto, a parcela friccional da resistência.' }
    ],
    calc: function () {
      const phi = rnd(25, 40, 1), psi = rnd(25, 50, 1);
      const fs = Math.tan(phi * Math.PI / 180) / Math.tan(psi * Math.PI / 180);
      return { q: `Bloco em plano seco, sem coesão: φ = ${phi}° e mergulho do plano ψp = ${psi}°. Qual o fator de segurança?`,
        unit: '(adimensional)', ans: fs, tol: 0.02, abs: true,
        sol: `FS = tan φ / tan ψp = tan ${phi}° / tan ${psi}° = ${fs.toFixed(3)}${fs < 1 ? ' (instável)' : ''}` };
    },
    reforco: 'Pense em uma moeda sobre um livro inclinado. Ela escorrega quando o ângulo do livro passa do ângulo de atrito entre a moeda e o livro. O FS compara esses dois ângulos pelas tangentes. Água e carga extra mudam as forças, mas a ideia é a mesma.',
    aplicacoes: 'Taludes e cortes em rocha, estabilidade de blocos, avaliação de risco de queda de blocos em encostas próximas a dutos e instalações.',
    refs: [
      { r: 'BARTON, N.; CHOUBEY, V. The shear strength of rock joints in theory and practice. Rock Mechanics, v. 10, 1977.' },
      { r: 'HOEK, E.; BRAY, J. W. Rock Slope Engineering. 3. ed. London: Institution of Mining and Metallurgy, 1981.', lacuna: 'Confirmar a edição que você tem e o capítulo de ruptura planar.' },
      { r: 'GOODMAN, R. E. Introduction to Rock Mechanics. 2. ed. Wiley, 1989.', lacuna: 'Localizar o capítulo de resistência de juntas.' }
    ]
  };
})();

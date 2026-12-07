/* Conteúdo – Área: Fluxo e percolação */
(function () {
  const T = String.raw;
  const G = window.GEO, rnd = G.rnd;

  G.areas.push({
    id: 'fluxo', nome: 'Fluxo e percolação', cor: '#1F5E8C',
    desc: 'Lei de Darcy, tensões efetivas com percolação e redes de fluxo.',
    aulas: ['darcy', 'efetivas', 'redefluxo']
  });

  /* ---------------------------------------------------------------- B1 */
  G.aulas.darcy = {
    id: 'darcy', area: 'fluxo', titulo: 'Lei de Darcy e permeabilidade', minutos: 10,
    objetivo: 'Aplicar a lei de Darcy, interpretar ensaios de carga constante e variável e calcular a permeabilidade equivalente de camadas.',
    nucleo: [
      { t: 'p', x: 'A água se move no solo porque há diferença de **carga total** entre dois pontos. A vazão é proporcional ao gradiente.' },
      { t: 'f', nome: 'Lei de Darcy', tex: T`v=k\,i\qquad i=\dfrac{\Delta h}{L}\qquad q=k\,i\,A`,
        vars: [['v', 'velocidade de Darcy (descarga específica)', 'm/s'], ['k', 'coeficiente de permeabilidade', 'm/s'], ['i', 'gradiente hidráulico', 'adimensional'], ['\\Delta h', 'perda de carga total no percurso', 'm'], ['L', 'comprimento do percurso', 'm'], ['q', 'vazão', 'm³/s'], ['A', 'área total da seção (grãos + vazios)', 'm²']],
        cond: 'Fluxo laminar, solo saturado, regime permanente. A faixa de validade em termos de Reynolds é da ordem de 1 a 10 (varia por autor); em pedregulhos grossos o fluxo pode ser turbulento.' },
      { t: 'f', nome: 'Velocidade real nos poros', tex: T`v_s=\dfrac{v}{n}`,
        vars: [['v_s', 'velocidade média de percolação', 'm/s'], ['v', 'velocidade de Darcy', 'm/s'], ['n', 'porosidade', 'adimensional']],
        cond: 'v é a vazão dividida pela área total. A água só passa pelos vazios, então a velocidade real é maior: vs > v.' },
      { t: 'f', nome: 'Ensaio de carga constante', tex: T`k=\dfrac{Q\,L}{A\,h\,t}`,
        vars: [['Q', 'volume coletado no tempo t', 'cm³'], ['L', 'altura da amostra', 'cm'], ['A', 'área da seção', 'cm²'], ['h', 'carga constante aplicada', 'cm'], ['t', 'tempo', 's']],
        cond: 'Indicado para solos granulares (alta permeabilidade). O resultado vem em cm/s com essas unidades.' },
      { t: 'f', nome: 'Ensaio de carga variável', tex: T`k=\dfrac{a\,L}{A\,t}\ln\!\dfrac{h_1}{h_2}`,
        vars: [['a', 'área da bureta (tubo de alimentação)', 'cm²'], ['A', 'área da amostra', 'cm²'], ['L', 'altura da amostra', 'cm'], ['t', 'tempo para a carga cair de h1 a h2', 's'], ['h_1, h_2', 'cargas inicial e final', 'cm']],
        cond: 'Indicado para solos finos (baixa permeabilidade). Corrige-se k para a temperatura de referência (20 °C) pela razão de viscosidades da água.' },
      { t: 'f', nome: 'Camadas horizontais (permeabilidade equivalente)', tex: T`k_h=\dfrac{\sum k_i H_i}{\sum H_i}\qquad k_v=\dfrac{\sum H_i}{\sum \dfrac{H_i}{k_i}}`,
        vars: [['k_h', 'equivalente para fluxo paralelo às camadas', 'm/s'], ['k_v', 'equivalente para fluxo perpendicular às camadas', 'm/s'], ['k_i', 'permeabilidade da camada i', 'm/s'], ['H_i', 'espessura da camada i', 'm']],
        cond: 'kh é média aritmética ponderada e kv é média harmônica ponderada. Por isso kh ≥ kv.' },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Carga constante: L = 15 cm, A = 45 cm², h = 30 cm, Q = 120 cm³ em t = 100 s. k = 120 × 15 / (45 × 30 × 100) = **1,33 × 10⁻² cm/s** = 1,33 × 10⁻⁴ m/s.' },
      { t: 'p', x: 'As ordens de grandeza de k por tipo de solo **variam entre autores**, então use a tabela do seu livro (veja a lacuna nas referências). A relação empírica de Hazen, k ≈ C·D10², foi obtida para areias limpas e uniformes e **não vale para solos finos**.' }
    ],
    pegadinhas: [
      '1 cm/s = 10⁻² m/s. Trocar de unidade erra a resposta por duas ordens de grandeza.',
      'v de Darcy **não é** a velocidade da água nos poros. A real é v/n, sempre maior.',
      'Δh é a diferença de **carga total** (cota + pressão), não só a diferença de cotas.',
      'Camadas empilhadas: o fluxo vertical é governado pela camada **menos permeável** (média harmônica).'
    ],
    analogia: {
      titulo: 'Lei de Ohm',
      texto: 'Trocando termos: a corrente é a vazão, a tensão elétrica é a carga hidráulica e a condutividade do fio é o k. O gradiente é a "tensão por comprimento".',
      funciona: 'Explica a linearidade (v proporcional a i) e a associação de camadas: em série (fluxo vertical, média harmônica) e em paralelo (fluxo horizontal, média aritmética).',
      falha: 'A lei de Darcy deixa de valer em fluxo turbulento (cascalhos) e há discussão sobre limiar de gradiente em argilas muito densas. Já a lei de Ohm vale para a maioria dos condutores comuns.'
    },
    flash: [
      { q: 'Escreva a lei de Darcy e diga o que é cada termo.', a: 'v = k·i. v: velocidade de Darcy (vazão/área total). k: permeabilidade. i = Δh/L: gradiente hidráulico.' },
      { q: 'Qual a relação entre a velocidade de Darcy e a velocidade real nos poros?', a: 'vs = v/n. Como n < 1, vs > v.' },
      { q: 'Qual ensaio de permeabilidade se usa para solos granulares e qual para solos finos?', a: 'Granulares: carga constante. Finos: carga variável.' },
      { q: 'Como se calculam kh e kv equivalentes de um depósito estratificado?', a: 'kh = Σ(ki·Hi)/ΣHi (aritmética). kv = ΣHi/Σ(Hi/ki) (harmônica). kh ≥ kv.' }
    ],
    fixacao: [
      { q: 'A velocidade de Darcy v, calculada como vazão dividida pela área total da seção, em relação à velocidade média real da água nos poros vs, é:',
        op: ['igual, v = vs.', 'menor, pois vs = v/n.', 'maior, pois a água passa só pelos grãos.', 'dependente apenas do coeficiente k.'], r: 1,
        exp: 'A mesma vazão passa por uma área menor (só vazios). Por isso vs = v/n, com n < 1.' },
      { q: 'Em um depósito formado por camadas horizontais de permeabilidades diferentes, as permeabilidades equivalentes satisfazem:',
        op: ['kh,eq ≥ kv,eq.', 'kv,eq > kh,eq.', 'kh,eq = kv,eq.', 'kv,eq é a média aritmética das camadas.'], r: 0,
        exp: 'kh é média aritmética ponderada e kv é harmônica ponderada. A aritmética nunca é menor que a harmônica.' },
      { q: 'O ensaio de permeabilidade com carga variável é preferencialmente indicado para:',
        op: ['solos finos, de baixa permeabilidade.', 'pedregulhos limpos.', 'rochas sãs.', 'areias grossas e uniformes.'], r: 0,
        exp: 'Em solos finos o fluxo é muito lento e a queda da carga na bureta é medida com boa precisão.' }
    ],
    calc: function () {
      const L = rnd(10, 20, 1), A = rnd(30, 60, 5), h = rnd(20, 50, 5), t = rnd(60, 200, 10), Q = rnd(80, 200, 10);
      const k = (Q * L) / (A * h * t);
      const k3 = k * 1000;
      return { q: `Ensaio de carga constante: L = ${L} cm, A = ${A} cm², h = ${h} cm. Em t = ${t} s foram coletados Q = ${Q} cm³. Qual o coeficiente k, em unidades de 10⁻³ cm/s?`,
        unit: '× 10⁻³ cm/s', ans: k3, tol: 0.03, abs: false,
        sol: `k = Q·L/(A·h·t) = ${Q} × ${L}/(${A} × ${h} × ${t}) = ${k.toExponential(3)} cm/s = ${k3.toFixed(2)} × 10⁻³ cm/s` };
    },
    reforco: 'Pense em uma fila de pessoas atravessando uma sala cheia de colunas. A vazão total depende de quão "empurrados" estão (gradiente) e de quão fácil é passar entre as colunas (k). Quem mede a velocidade dividindo pela largura inteira da sala subestima a velocidade de quem realmente passa pelos vãos.',
    aplicacoes: 'Drenagem de bases de tanques e aterros, infiltração em diques de contenção, rebaixamento de lençol em escavações para fundações.',
    refs: [
      { r: 'PINTO, C. S. Curso Básico de Mecânica dos Solos. São Paulo: Oficina de Textos.', lacuna: 'Localizar capítulo sobre permeabilidade e a tabela de ordens de grandeza de k.' },
      { r: 'DAS, B. M. Principles of Geotechnical Engineering. Cengage.', lacuna: 'Conferir a constante C de Hazen e suas limitações na edição.' },
      { r: 'TERZAGHI, K.; PECK, R. B.; MESRI, G. Soil Mechanics in Engineering Practice. 3. ed. Wiley, 1996.' },
      { r: 'ABNT NBR 13292 (carga constante) e NBR 14545 (carga variável).', lacuna: 'Confirmar título e vigência no catálogo da ABNT.' }
    ]
  };

  /* ---------------------------------------------------------------- B2 */
  G.aulas.efetivas = {
    id: 'efetivas', area: 'fluxo', titulo: 'Tensões efetivas e gradiente crítico', minutos: 10,
    objetivo: 'Calcular tensões efetivas sob fluxo e identificar a condição de gradiente crítico.',
    nucleo: [
      { t: 'p', x: 'Em solo saturado, a tensão total é dividida entre o **esqueleto sólido** (tensão efetiva) e a **água** (pressão neutra). Só a tensão efetiva controla resistência e deformação.' },
      { t: 'f', nome: 'Princípio de Terzaghi', tex: T`\sigma'=\sigma-u`,
        vars: [["\\sigma'", 'tensão efetiva', 'kPa'], ['\\sigma', 'tensão total', 'kPa'], ['u', 'pressão neutra (poropressão)', 'kPa']],
        cond: 'Solo saturado. Em fluxo, u deve ser calculada pela carga total do ponto, não pela posição do nível d\'água.' },
      { t: 'f', nome: 'Gradiente crítico', tex: T`i_{cr}=\dfrac{\gamma_{sub}}{\gamma_w}=\dfrac{G_s-1}{1+e}`,
        vars: [['i_{cr}', 'gradiente que anula a tensão efetiva', 'adimensional'], ['\\gamma_{sub}', 'peso específico submerso (γsat − γw)', 'kN/m³'], ['\\gamma_w', 'peso específico da água', 'kN/m³'], ['G_s', 'densidade relativa dos grãos', 'adimensional'], ['e', 'índice de vazios', 'adimensional']],
        cond: 'Fluxo ascendente vertical em solo granular sem coesão. Para areias típicas, icr é da ordem de 1.' },
      { t: 'f', nome: 'Segurança contra levantamento', tex: T`FS=\dfrac{i_{cr}}{i_{saída}}`,
        vars: [['FS', 'fator de segurança', 'adimensional'], ['i_{saída}', 'gradiente de saída calculado', 'adimensional']],
        cond: 'O valor mínimo de FS depende do critério do projeto ou da norma adotada. Não memorize um número solto.' },
      { t: 'li', itens: [
        'Fluxo **ascendente** diminui σ\'. Fluxo **descendente** aumenta σ\'.',
        'A força de percolação por volume é j = i·γw. Quando j iguala o peso submerso, σ\' = 0.',
        '"Areia movediça" é uma **condição** (σ\' = 0 por fluxo ascendente), não um tipo de solo.'
      ] },
      { t: 'ex', titulo: 'Exemplo curto', x: 'Gs = 2,65 e e = 0,65. icr = (2,65 − 1)/(1 + 0,65) = **1,0**.' }
    ],
    pegadinhas: [
      'Carga de pressão não é carga total. A carga total soma cota e carga de pressão.',
      'Com σ\' = 0, o que se anula é a tensão efetiva, não a pressão neutra. u continua existindo.',
      'Rebaixar o nível d\'água reduz u e **aumenta** σ\'. Em argilas moles isso causa adensamento e recalque.',
      'icr ≈ 1 vale para areias. Não confunda com o gradiente de ruptura de um maciço real, que depende da geometria.'
    ],
    analogia: {
      titulo: 'Bola de praia sob jato de água',
      texto: 'Um jato de baixo para cima levanta uma bola quando a força do jato iguala o peso dela. Nos grãos de areia, a água subindo faz o mesmo: quando a força de percolação iguala o peso submerso, os grãos perdem contato.',
      funciona: 'Explica o equilíbrio entre peso submerso e força de percolação, base do icr.',
      falha: 'No solo real a ruptura costuma ser localizada (levantamento do fundo ou erosão interna progressiva), não uma flutuação uniforme. O icr é um critério global para fluxo vertical.'
    },
    flash: [
      { q: 'Enuncie o princípio das tensões efetivas.', a: "σ' = σ − u, para solo saturado." },
      { q: 'Como se calcula o gradiente crítico?', a: 'icr = γsub/γw = (Gs − 1)/(1 + e).' },
      { q: "O que acontece com σ' sob fluxo ascendente? E descendente?", a: "Ascendente: σ' diminui. Descendente: σ' aumenta." },
      { q: 'Qual o efeito imediato de rebaixar o nível d\'água em uma camada de argila mole saturada?', a: "u diminui e σ' aumenta, o que pode gerar adensamento e recalque." }
    ],
    fixacao: [
      { q: 'O nível d\'água em uma camada de argila mole saturada é rebaixado permanentemente. O efeito esperado na camada é:',
        op: ['Diminui u, aumenta σ\' e pode ocorrer adensamento.', 'Aumenta u, diminui σ\' e a camada incha.', 'Nenhum efeito, pois a tensão total não muda.', 'σ\' se anula.'], r: 0,
        exp: 'A tensão total muda pouco, mas u cai. Como σ\' = σ − u, σ\' aumenta, e a argila sofre adensamento e recalque.' },
      { q: 'Em fluxo vertical ascendente, o gradiente hidráulico atinge icr. O que ocorre?',
        op: ["A tensão efetiva se anula e o solo granular perde resistência por atrito.", 'A pressão neutra se anula.', 'A tensão efetiva dobra.', 'O peso específico submerso passa a ser nulo.'], r: 0,
        exp: "No icr a força de percolação iguala o peso submerso. σ' = 0, e o solo sem coesão não tem resistência por atrito." },
      { q: "Comparado com a condição sem fluxo, o fluxo descendente através de uma camada de areia:",
        op: ["aumenta σ'.", "diminui σ'.", "não altera σ'.", "anula σ'."], r: 0,
        exp: 'A força de percolação passa a atuar no mesmo sentido do peso, comprimindo o esqueleto.' }
    ],
    calc: function () {
      const Gs = rnd(255, 280, 1) / 100, e = rnd(45, 90, 1) / 100;
      const i = (Gs - 1) / (1 + e);
      return { q: `Uma areia tem Gs = ${Gs.toFixed(2)} e e = ${e.toFixed(2)}. Qual o gradiente crítico icr?`,
        unit: '(adimensional)', ans: i, tol: 0.02, abs: true,
        sol: `icr = (Gs − 1)/(1 + e) = (${Gs.toFixed(2)} − 1)/(1 + ${e.toFixed(2)}) = ${i.toFixed(3)}` };
    },
    reforco: 'Comece pelo peso. Dentro d\'água, cada grão pesa menos (peso submerso). Quando a água sobe com força suficiente para igualar esse peso reduzido, os grãos deixam de se apoiar uns nos outros, e a tensão efetiva é zero.',
    aplicacoes: 'Escavações abaixo do nível d\'água, ensecadeiras, fundo de diques e bacias de contenção sujeitos a subpressão, poços de alívio em obras industriais.',
    refs: [
      { r: 'TERZAGHI, K.; PECK, R. B.; MESRI, G. Soil Mechanics in Engineering Practice. 3. ed. Wiley, 1996.' },
      { r: 'LAMBE, T. W.; WHITMAN, R. V. Soil Mechanics. New York: Wiley, 1969.', lacuna: 'Localizar o capítulo sobre tensões efetivas e fluxo na sua cópia.' },
      { r: 'PINTO, C. S. Curso Básico de Mecânica dos Solos. São Paulo: Oficina de Textos.', lacuna: 'Conferir a notação de carga total e o critério de FS adotado.' }
    ]
  };

  /* ---------------------------------------------------------------- B3 */
  G.aulas.redefluxo = {
    id: 'redefluxo', area: 'fluxo', titulo: 'Redes de fluxo', minutos: 10,
    objetivo: 'Ler uma rede de fluxo, calcular a vazão e identificar onde o gradiente é máximo.',
    nucleo: [
      { t: 'p', x: 'Em meio isotrópico e fluxo permanente bidimensional, a carga total obedece à equação de Laplace. Sua solução gráfica é a **rede de fluxo**: linhas de fluxo e equipotenciais que se cruzam em ângulo reto formando "quadrados" curvilíneos.' },
      { t: 'f', nome: 'Vazão pela rede', tex: T`q=k\,H\,\dfrac{N_f}{N_d}`,
        vars: [['q', 'vazão por metro de comprimento', 'm³/s por m'], ['k', 'permeabilidade', 'm/s'], ['H', 'perda de carga total entre montante e jusante', 'm'], ['N_f', 'número de canais de fluxo', 'adimensional'], ['N_d', 'número de quedas de potencial', 'adimensional']],
        cond: 'Meio homogêneo e isotrópico (kh = kv). A vazão é por unidade de comprimento na direção perpendicular ao desenho.' },
      { t: 'f', nome: 'Perda de carga por queda e gradiente de saída', tex: T`\Delta h=\dfrac{H}{N_d}\qquad i_{saída}=\dfrac{\Delta h}{\ell}`,
        vars: [['\\Delta h', 'perda de carga entre duas equipotenciais vizinhas', 'm'], ['\\ell', 'comprimento do último elemento junto à saída', 'm']],
        cond: 'O gradiente é maior onde os elementos são menores, em geral na saída junto ao pé da estrutura.' },
      { t: 'f', nome: 'Anisotropia (seção transformada)', tex: T`x_t=x\sqrt{\dfrac{k_v}{k_h}}\qquad k_{eq}=\sqrt{k_h\,k_v}`,
        vars: [['x_t', 'coordenada horizontal transformada', 'm'], ['k_h, k_v', 'permeabilidades horizontal e vertical', 'm/s'], ['k_{eq}', 'permeabilidade a usar na seção transformada', 'm/s']],
        cond: 'Desenhe a rede na seção transformada e use keq para calcular q.' },
      { t: 'li', itens: [
        'Nd = número de **quedas**: é o número de equipotenciais menos 1, contando as de montante e jusante.',
        'A geometria da rede **não depende de k**. Só q depende.',
        'Pressão num ponto: u = γw·(h − z), onde h é a carga total lida na rede e z é a cota do ponto.'
      ] },
      { t: 'ex', titulo: 'Exemplo curto', x: 'k = 2 × 10⁻⁵ m/s, H = 6 m, Nf = 4, Nd = 10. q = 2 × 10⁻⁵ × 6 × 4/10 = **4,8 × 10⁻⁵ m³/s por metro**.' }
    ],
    pegadinhas: [
      'Conte **canais** de fluxo, não linhas de fluxo. Com 5 linhas de fluxo há 4 canais.',
      'Nd é o número de quedas, não de equipotenciais. Com 11 equipotenciais, Nd = 10.',
      'q sai por metro de comprimento. Para a obra inteira, multiplique pelo comprimento.',
      'Em meio anisotrópico, a rede deve ser desenhada na seção transformada.'
    ],
    analogia: {
      titulo: 'Mapa de curvas de nível',
      texto: 'As equipotenciais são como curvas de nível: a água "desce" pelo caminho mais íngreme, cruzando-as em ângulo reto. Onde as curvas estão mais juntas, a descida é mais forte.',
      funciona: 'Explica a ortogonalidade e por que o gradiente é maior onde os elementos da rede são menores.',
      falha: 'No mapa, a "altura" é a cota do terreno. Na rede, o potencial é a carga hidráulica no solo, com fronteiras impermeáveis e condições de contorno que não existem em um mapa topográfico.'
    },
    flash: [
      { q: 'Qual a fórmula da vazão por uma rede de fluxo?', a: 'q = k·H·Nf/Nd, por metro de comprimento.' },
      { q: 'O que são Nf e Nd?', a: 'Nf: número de canais de fluxo. Nd: número de quedas de potencial (equipotenciais − 1).' },
      { q: 'Onde o gradiente hidráulico é maior na rede?', a: 'Onde os elementos são menores, geralmente na saída junto ao pé da estrutura.' },
      { q: 'O que fazer em solo anisotrópico?', a: 'Desenhar a rede na seção transformada (x·√(kv/kh)) e usar keq = √(kh·kv).' }
    ],
    fixacao: [
      { q: 'Em um meio isotrópico, se k dobrar mantendo geometria e H, a rede de fluxo:',
        op: ['mantém a mesma geometria e q dobra.', 'muda de forma e q se mantém.', 'dobra o número de canais Nf.', 'não altera q.'], r: 0,
        exp: 'A rede depende só da geometria e das condições de contorno. q = k·H·Nf/Nd é proporcional a k.' },
      { q: 'Em qual região de uma rede de fluxo o gradiente hidráulico é maior?',
        op: ['Onde os elementos são menores, em geral na saída junto ao pé da estrutura.', 'Onde os elementos são maiores.', 'É uniforme em toda a rede.', 'No centro da seção, longe das fronteiras.'], r: 0,
        exp: 'A perda de carga por queda é constante (H/Nd). Onde o percurso ℓ é menor, o gradiente Δh/ℓ é maior.' },
      { q: 'Uma rede de fluxo tem 11 equipotenciais, contando as de montante e jusante. O valor de Nd é:',
        op: ['10', '11', '12', '9'], r: 0,
        exp: 'Nd é o número de quedas de potencial, ou seja, o número de espaços entre equipotenciais: 11 − 1 = 10.' }
    ],
    calc: function () {
      const k = rnd(10, 50, 5), H = rnd(3, 9, 1), Nf = rnd(3, 6, 1), Nd = rnd(8, 14, 1);
      const q = k * H * Nf / Nd;
      return { q: `Uma rede de fluxo tem Nf = ${Nf} e Nd = ${Nd}. Com k = ${k} × 10⁻⁶ m/s e H = ${H} m, qual a vazão por metro, em unidades de 10⁻⁶ m³/s por m?`,
        unit: '× 10⁻⁶ m³/s/m', ans: q, tol: 0.02, abs: false,
        sol: `q = k·H·Nf/Nd = ${k} × ${H} × ${Nf}/${Nd} = ${q.toFixed(2)} × 10⁻⁶ m³/s por m` };
    },
    reforco: 'Pense na carga total H como um desnível a ser "gasto" em Nd degraus iguais. Cada canal de fluxo carrega a mesma parcela da vazão total. Com mais canais (Nf), passa mais água. Com mais degraus (Nd), cada um perde pouca carga e a vazão cai.',
    aplicacoes: 'Percolação sob barragens e diques de contenção, ensecadeiras com cortina de estacas-prancha e fundo de escavações próximas a tanques.',
    refs: [
      { r: 'CEDERGREN, H. R. Seepage, Drainage, and Flow Nets. 3. ed. Wiley, 1989.', lacuna: 'Confirmar a edição disponível para você.' },
      { r: 'TERZAGHI, K.; PECK, R. B.; MESRI, G. Soil Mechanics in Engineering Practice. 3. ed. Wiley, 1996.' },
      { r: 'DAS, B. M. Principles of Geotechnical Engineering. Cengage.', lacuna: 'Conferir a notação Nf/Nd e o tratamento de anisotropia na sua edição.' }
    ]
  };
})();

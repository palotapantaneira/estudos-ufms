window.UFMS_R7_W4={
 "w4d14vet/s1": {
  "content": [
   "Imagem vetorial e raster — O vetor descreve formas matematicamente; raster armazena pixels. Ampliar um vetor mantém seus contornos, mas uma fotografia embutida continua raster.",
   "Âncoras e alças Bézier — Âncoras definem pontos do caminho; alças controlam direção tangente e curvatura. Uma âncora suave permite transição contínua.",
   "Caminho aberto e fechado — Caminho aberto tem extremidades distintas; fechado liga início e fim. Traçado é contorno; preenchimento é área interior.",
   "Ponto de canto — Permite mudança abrupta da direção do caminho, como no vértice de um triângulo.",
   "Ponto suave — As tangentes dos segmentos adjacentes mantêm continuidade, como na curva de uma elipse.",
   "Preenchimento — Cor ou padrão aplicado à área interna de uma forma.",
   "Traçado — Linha que acompanha o caminho; pode ter espessura, cor e terminação próprias.",
   "Prática: use a Seleção Direta para mover uma âncora; use a Seleção para mover o objeto inteiro. Uma curva é controlada pela direção e pelo comprimento das alças. Contornar traçado cria uma forma preenchida a partir da espessura da linha. Fotografias incorporadas permanecem raster."
  ],
  "questions": [
   {
    "id": "r7w4_w4d14vet_s1_1",
    "text": "Uma marca deverá ser usada em cartão e fachada. Qual matriz é mais adequada para suas formas geométricas?",
    "options": [
     "Captura de tela",
     "PNG pequeno",
     "Vetor editável",
     "JPEG de 200 pixels",
     "Fotografia ampliada"
    ],
    "answer": 2,
    "hint": "Pense na independência da resolução.",
    "wrongHint": "Pense na independência da resolução.",
    "explain": "O vetor descreve formas matematicamente; raster armazena pixels. Ampliar um vetor mantém seus contornos, mas uma fotografia embutida continua raster. Resposta: Vetor editável.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d14vet_s1_2",
    "text": "Para ajustar a curvatura sem deslocar a âncora, deve-se editar:",
    "options": [
     "Os pontos de ancoragem vizinhos",
     "As alças de direção",
     "A espessura do traçado",
     "A escala do objeto inteiro",
     "O alinhamento da prancheta"
    ],
    "answer": 1,
    "hint": "Procure o controle da tangente.",
    "wrongHint": "Procure o controle da tangente.",
    "explain": "As alças definem a direção tangente e influenciam a forma do segmento Bézier. Ajustá-las permite modificar a curva sem mudar a posição da âncora selecionada.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d14vet_s1_3",
    "text": "Qual propriedade determina a espessura da linha de um pictograma?",
    "options": [
     "Opacidade do traçado",
     "Traçado",
     "Preenchimento",
     "Alinhamento do traçado",
     "Cor do traçado"
    ],
    "answer": 1,
    "hint": "Distingua interior de contorno.",
    "wrongHint": "Distingua interior de contorno.",
    "explain": "A largura ou peso do traçado determina a espessura da linha. Preenchimento controla a área interna; alinhamento, cor e opacidade são propriedades diferentes.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s1_4",
    "text": "Ao selecionar com a ferramenta Seleção Direta apenas uma âncora de um contorno, qual edição é possível?",
    "options": [
     "Mover todos os pontos do caminho juntos",
     "Mover a âncora sem transladar o objeto inteiro",
     "Alterar apenas a cor do preenchimento",
     "Deslocar a prancheta junto com todos os objetos",
     "Modificar a espessura do traçado sem mover pontos"
    ],
    "answer": 1,
    "hint": "Diferencie seleção de objeto e de ponto.",
    "wrongHint": "Diferencie seleção de objeto e de ponto.",
    "explain": "A Seleção Direta permite manipular uma âncora ou segmento individual, ao contrário da seleção do objeto inteiro.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s1_5",
    "text": "Para criar um vértice com mudança abrupta de direção entre dois segmentos, usa-se preferencialmente qual tipo de ponto?",
    "options": [
     "Ponto suave com alças colineares",
     "Ponto de canto",
     "Ponto suave simétrico",
     "Ponto suave com alças de comprimentos diferentes",
     "Ponto suave em uma transição tangente"
    ],
    "answer": 1,
    "hint": "Observe a continuidade da tangente.",
    "wrongHint": "Observe a continuidade da tangente.",
    "explain": "Um ponto de canto permite uma mudança abrupta na direção entre segmentos. Um ponto suave mantém a continuidade tangencial, mesmo que os comprimentos das alças sejam diferentes.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s1_6",
    "text": "Uma fotografia foi incorporada a um arquivo AI e o documento foi ampliado em 400%. O que ocorre com a fotografia?",
    "options": [
     "Ela conserva o mesmo PPI efetivo apesar da ampliação",
     "A incorporação a converte automaticamente em caminhos",
     "Seu PPI efetivo aumenta na proporção da escala",
     "Ela fica independente da quantidade de pixels",
     "Ela continua limitada por sua resolução em pixels"
    ],
    "answer": 4,
    "hint": "O contêiner não determina a natureza do conteúdo.",
    "wrongHint": "O contêiner não determina a natureza do conteúdo.",
    "explain": "Incorporar a foto não a vetoriza. Uma ampliação para 400% da dimensão inicial, sem reamostragem, reduz a densidade efetiva a um quarto.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s1_7",
    "text": "Uma ilustração de contorno com espessura de 4 pt precisa virar forma fechada editável como área. Qual operação é adequada?",
    "options": [
     "Expandir somente o preenchimento",
     "Criar máscara de recorte",
     "Contornar traçado (Outline Stroke)",
     "Agrupar o caminho e uma forma auxiliar",
     "Aumentar a largura do traçado sem convertê-lo"
    ],
    "answer": 2,
    "hint": "A linha precisa deixar de ser apenas um atributo do caminho.",
    "wrongHint": "A linha precisa deixar de ser apenas um atributo do caminho.",
    "explain": "Contornar traçado converte a largura visível do traçado em um caminho preenchido, permitindo editar seus limites como geometria.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d14vet/s2": {
  "content": [
   "União de formas — Operação booleana de união combina as áreas ocupadas por formas, removendo limites internos.",
   "Máscara de recorte — Limita a região visível de um objeto pela forma usada como máscara, preservando o conteúdo oculto para ajustes.",
   "Conversão de texto em contornos — Transforma caracteres em caminhos, mantendo a aparência mas perdendo edição textual. Guarde arquivo com texto editável.",
   "Interseção — Mantém apenas a área comum entre duas formas.",
   "Subtração — Remove de uma forma a área de outra conforme ordem e operação selecionadas.",
   "Exclusão — Retém regiões não sobrepostas quando aplicada como exclusão booleana.",
   "Seleção direta — Permite selecionar âncoras ou segmentos em vez do objeto inteiro.",
   "Grupo e camada — Grupo reúne objetos; camada organiza conjuntos e permite controlar edição e visibilidade.",
   "Compare união (área total), interseção (área comum) e subtração (remove a forma frontal da forma posterior). Máscaras de recorte escondem partes sem apagar o conteúdo. Preserve uma matriz editável antes de expandir efeitos. Na vetorização automática, verifique fidelidade e reduza pontos excessivos."
  ],
  "questions": [
   {
    "id": "r7w4_w4d14vet_s2_1",
    "text": "Dois círculos sobrepostos devem virar uma única silhueta. Qual operação é indicada?",
    "options": [
     "Divisão",
     "Exclusão de sobreposição",
     "Subtração",
     "União",
     "Interseção"
    ],
    "answer": 3,
    "hint": "A silhueta precisa incluir a área de ambos.",
    "wrongHint": "A silhueta precisa incluir a área de ambos.",
    "explain": "Operação booleana de união combina as áreas ocupadas por formas, removendo limites internos. Resposta: União.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d14vet_s2_2",
    "text": "Uma foto deve aparecer dentro de uma forma circular sem apagar pixels fora dela. Use:",
    "options": [
     "Interseção de formas com expansão",
     "Rasterizar e recortar a região externa",
     "Apagar os pixels externos",
     "Expandir a aparência e excluir o conteúdo externo",
     "Máscara de recorte"
    ],
    "answer": 4,
    "hint": "Prefira edição reversível.",
    "wrongHint": "Prefira edição reversível.",
    "explain": "No Illustrator, coloque a forma vetorial da máscara acima da imagem e crie uma máscara de recorte. Ela delimita a região visível sem eliminar o conteúdo encoberto.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d14vet_s2_3",
    "text": "Antes de converter a tipografia de uma marca em curvas, qual cuidado é apropriado?",
    "options": [
     "Excluir a fonte original do sistema",
     "Reduzir os vetores a 72 ppi",
     "Salvar uma cópia com texto editável",
     "Desativar o preenchimento",
     "Converter todo o documento em JPEG"
    ],
    "answer": 2,
    "hint": "Pense em alterações futuras de grafia.",
    "wrongHint": "Pense em alterações futuras de grafia.",
    "explain": "Transforma caracteres em caminhos, mantendo a aparência mas perdendo edição textual. Guarde arquivo com texto editável. Resposta: Salvar uma cópia com texto editável.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s2_4",
    "text": "Duas formas parcialmente sobrepostas devem resultar apenas na área comum. Qual operação do Pathfinder atende ao objetivo?",
    "options": [
     "Menos frente",
     "Unir",
     "Interseção",
     "Excluir",
     "Dividir"
    ],
    "answer": 2,
    "hint": "Imagine a região que pertence simultaneamente às duas formas.",
    "wrongHint": "Imagine a região que pertence simultaneamente às duas formas.",
    "explain": "Interseção mantém somente a região compartilhada pelas formas. Resposta: Interseção.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s2_5",
    "text": "No Illustrator, um círculo vetorial está acima de uma fotografia retangular. A imagem deve aparecer apenas dentro do círculo, sem apagar o conteúdo externo. Qual recurso é indicado?",
    "options": [
     "Unir formas",
     "Máscara de recorte",
     "Expandir aparência",
     "Dividir prancheta",
     "Contornar texto"
    ],
    "answer": 1,
    "hint": "Procure um recurso de visibilidade não destrutiva.",
    "wrongHint": "Procure um recurso de visibilidade não destrutiva.",
    "explain": "A máscara de recorte usa o círculo como limite de visibilidade da fotografia. O conteúdo encoberto continua disponível para edição.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s2_6",
    "text": "Qual procedimento preserva melhor a editabilidade de um efeito de aparência aplicado a um caminho antes da entrega de uma matriz de trabalho?",
    "options": [
     "Converter todo o documento em uma única forma",
     "Manter o efeito como aparência editável em uma cópia AI",
     "Expandir todos os efeitos e apagar o original",
     "Rasterizar toda a composição",
     "Exportar apenas um JPEG"
    ],
    "answer": 1,
    "hint": "Diferencie matriz de trabalho e arquivo final.",
    "wrongHint": "Diferencie matriz de trabalho e arquivo final.",
    "explain": "Manter o efeito editável permite modificar seus parâmetros posteriormente. Resposta: Manter o efeito como aparência editável em uma cópia AI.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s2_7",
    "text": "Na vetorização automática de um logotipo raster, o resultado apresenta dezenas de pontos desnecessários. Qual medida é adequada?",
    "options": [
     "Aumentar a quantidade de âncoras sem limite",
     "Aumentar a resolução da prancheta para eliminar pontos",
     "Aplicar uma máscara que esconda todo o símbolo",
     "Simplificar o caminho e ajustar pontos preservando o contorno",
     "Exportar para JPEG com compressão elevada"
    ],
    "answer": 3,
    "hint": "Menos pontos bem posicionados podem melhorar a edição.",
    "wrongHint": "Menos pontos bem posicionados podem melhorar a edição.",
    "explain": "A simplificação reduz complexidade, desde que a fidelidade visual seja verificada. Resposta: Simplificar o caminho e ajustar pontos preservando o contorno.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d14vet/s3": {
  "content": [
   "Pranchetas — Definem áreas independentes de saída; uma arte pode ter versões de diferentes dimensões no mesmo arquivo.",
   "SVG e PNG — SVG descreve gráficos vetoriais; PNG guarda pixels e admite transparência. Recursos complexos do vetor podem exigir testes de compatibilidade.",
   "Exportação gráfica — PDF pode preservar vetores e fontes; a saída deve respeitar o padrão solicitado, cores e sangria. PDF não garante automaticamente que tudo é vetor.",
   "AI — Formato de trabalho do Illustrator, adequado para manter recursos editáveis compatíveis.",
   "JPEG — Formato raster geralmente com compressão com perdas e sem transparência alfa usual.",
   "Fluxo de entrega: salve a matriz AI com texto editável, verifique imagens vinculadas e licenças, gere cópia final conforme o destino. Para ícones raster 2x, multiplique as duas dimensões por 2. SVG é adequado a formas escaláveis, mas teste os recursos no navegador."
  ],
  "questions": [
   {
    "id": "r7w4_w4d14vet_s3_1",
    "text": "Para organizar versões horizontal e vertical de uma marca em um arquivo vetorial, é adequado utilizar:",
    "options": [
     "Camadas sem áreas de exportação distintas",
     "Pranchetas distintas",
     "Apenas guias dentro de uma única área de exportação",
     "Um único grupo sem delimitação de saída",
     "Máscaras de recorte sem pranchetas separadas"
    ],
    "answer": 1,
    "hint": "Procure uma unidade de organização da saída.",
    "wrongHint": "Procure uma unidade de organização da saída.",
    "explain": "Pranchetas delimitam áreas de saída e permitem exportar versões de dimensões próprias no mesmo arquivo. Camadas e grupos organizam objetos, mas não definem por si só áreas independentes de exportação.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d14vet_s3_2",
    "text": "Um ícone simples deve escalar em interface web. Qual formato favorece isso?",
    "options": [
     "PNG de tamanho fixo",
     "SVG",
     "BMP",
     "JPEG",
     "TIFF raster"
    ],
    "answer": 1,
    "hint": "Procure o formato que descreve geometria.",
    "wrongHint": "Procure o formato que descreve geometria.",
    "explain": "SVG descreve gráficos vetoriais; PNG guarda pixels e admite transparência. Recursos complexos do vetor podem exigir testes de compatibilidade. Resposta: SVG.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d14vet_s3_3",
    "text": "Uma gráfica solicita PDF com sangria. Qual providência é correta?",
    "options": [
     "Configurar sangria e conferir o PDF exportado",
     "Renomear um PNG para PDF",
     "Converter o logotipo em JPEG pequeno",
     "Eliminar toda margem de segurança",
     "Ignorar as dimensões finais"
    ],
    "answer": 0,
    "hint": "A extensão não substitui a configuração de saída.",
    "wrongHint": "A extensão não substitui a configuração de saída.",
    "explain": "PDF pode preservar vetores e fontes; a saída deve respeitar o padrão solicitado, cores e sangria. PDF não garante automaticamente que tudo é vetor. Resposta: Configurar sangria e conferir o PDF exportado.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s3_4",
    "text": "A gráfica solicita fontes convertidas em contornos, mas a equipe ainda precisará corrigir o texto no futuro. Como proceder?",
    "options": [
     "Remover as fontes e salvar o arquivo com texto ausente",
     "Converter o texto na única matriz e excluir o original",
     "Substituir todas as fontes por linhas de guia",
     "Salvar a matriz editável e converter o texto apenas na cópia de entrega",
     "Exportar texto como JPEG para todas as versões"
    ],
    "answer": 3,
    "hint": "Separe preservação editorial e requisitos de saída.",
    "wrongHint": "Separe preservação editorial e requisitos de saída.",
    "explain": "A conversão em contornos elimina a edição textual; a matriz deve conservar o texto editável. Resposta: Salvar a matriz editável e converter o texto apenas na cópia de entrega.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s3_5",
    "text": "Um ícone quadrado de 24 × 24 pixels lógicos será exportado para telas de densidade dupla (2×). Qual tamanho raster fornece duas amostras por unidade lógica em cada eixo?",
    "options": [
     "96 × 96 px",
     "48 × 48 px",
     "24 × 24 px",
     "12 × 12 px",
     "24 × 48 px"
    ],
    "answer": 1,
    "hint": "Multiplique cada dimensão por dois.",
    "wrongHint": "Multiplique cada dimensão por dois.",
    "explain": "Multiplique cada dimensão por 2: 24 × 2 = 48 px. A saída é 48 × 48 px e contém quatro vezes o número de pixels da versão 1×.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14vet_s3_6",
    "text": "Um arquivo AI usa uma imagem vinculada que não está disponível no computador destinatário. Qual ação evita a perda do vínculo na entrega?",
    "options": [
     "Alterar somente a extensão do AI para PDF",
     "Diminuir a quantidade de pranchetas",
     "Reunir os arquivos vinculados permitidos ou incorporar a imagem",
     "Alterar a unidade de medida para milímetros",
     "Converter todos os traçados em guias"
    ],
    "answer": 2,
    "hint": "Pense nos recursos externos necessários para abrir o projeto.",
    "wrongHint": "Pense nos recursos externos necessários para abrir o projeto.",
    "explain": "Empacotar ou incorporar os vínculos evita dependência de um caminho local inacessível. Resposta: Reunir os arquivos vinculados permitidos ou incorporar a imagem.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d14sint/s1": {
  "content": [
   "Sujeito e oração sem sujeito — Sujeito é termo de referência da predicação; verbos impessoais não possuem sujeito. Haver no sentido de existir fica no singular.",
   "Predicado verbo-nominal — Possui verbo significativo e predicativo. Em “Os alunos chegaram cansados”, chegaram indica ação e cansados caracteriza o sujeito.",
   "Objeto direto e indireto — Objeto direto completa verbo sem preposição exigida; indireto completa verbo com preposição regida. Em “entregou o relatório ao diretor”, ambos aparecem.",
   "Sujeito simples — Um núcleo: em “Os candidatos chegaram”, candidatos é o núcleo.",
   "Sujeito composto — Mais de um núcleo: “A direção e a coordenação decidiram”.",
   "Sujeito oculto — Identificável pela flexão ou contexto: “Chegamos cedo” (nós).",
   "Sujeito indeterminado — Existe agente, mas não é identificado: “Precisa-se de técnicos”.",
   "Predicado verbal — Verbo significativo como núcleo: “Os alunos chegaram”.",
   "Predicado nominal — Predicativo do sujeito como núcleo: “Os alunos estão cansados”.",
   "Roteiro: localize o verbo; identifique o termo com que concorda; classifique sujeito e predicado; verifique a regência. Ex.: “Publicaram-se os resultados” equivale a “Os resultados foram publicados”: sujeito paciente. “Precisa-se de revisores” tem sujeito indeterminado porque o verbo exige de. Sujeito oculto é recuperável pelo contexto ou pela desinência."
  ],
  "questions": [
   {"id": "r7w4_w4d14sint_s1_1", "text": "Em “Havia três solicitações pendentes”, a oração apresenta:", "options": ["Sujeito oculto nós", "Sujeito simples três solicitações", "Sujeito composto", "Oração sem sujeito", "Sujeito indeterminado pelo se"], "answer": 3, "hint": "Analise a impessoalidade do verbo haver.", "wrongHint": "Analise a impessoalidade do verbo haver.", "explain": "Haver no sentido de existir é impessoal: não tem sujeito e permanece no singular. Três solicitações pendentes é objeto direto; compare com “Existiam três solicitações”, em que o grupo nominal é sujeito.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d14sint_s1_2", "text": "Qual frase apresenta predicado verbo-nominal?", "options": ["Os técnicos são responsáveis.", "Os técnicos saíram ontem.", "Os técnicos saíram satisfeitos.", "Os técnicos permanecem atentos.", "Havia técnicos na sala."], "answer": 2, "hint": "Procure ação acompanhada de estado do sujeito.", "wrongHint": "Procure ação acompanhada de estado do sujeito.", "explain": "Em “Os técnicos saíram satisfeitos”, saíram expressa uma ação e satisfeitos é predicativo do sujeito, indicando seu estado ao sair. O predicado tem núcleo verbal e nominal.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d14sint_s1_3", "text": "Em “A secretaria enviou o aviso aos candidatos”, qual é o objeto indireto?", "options": ["O aviso", "A secretaria", "Aos candidatos", "Enviou", "Aos"], "answer": 2, "hint": "Identifique o destinatário exigido pelo verbo.", "wrongHint": "Identifique o destinatário exigido pelo verbo.", "explain": "Enviar, nesse contexto, admite objeto direto (o aviso) e indireto (aos candidatos), que indica o destinatário. A preposição a integra o complemento regido pelo verbo.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {
    "id": "r7p11_w4d14sint_s1_4",
    "text": "Em “Chegaram ontem os documentos solicitados”, qual é o núcleo do sujeito?",
    "options": [
     "os",
     "ontem",
     "chegaram",
     "solicitados",
     "documentos"
    ],
    "answer": 4,
    "hint": "A ordem invertida não elimina o sujeito.",
    "wrongHint": "A ordem invertida não elimina o sujeito.",
    "explain": "Os documentos solicitados é o sujeito posposto; documentos é seu núcleo. Resposta: documentos.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14sint_s1_5",
    "text": "Em “A coordenadora e o secretário revisaram o edital”, o sujeito é classificado como:",
    "options": [
     "Oculto",
     "Simples",
     "Composto",
     "Inexistente",
     "Indeterminado"
    ],
    "answer": 2,
    "hint": "Conte os núcleos, não os artigos.",
    "wrongHint": "Conte os núcleos, não os artigos.",
    "explain": "Coordenadora e secretário são dois núcleos do sujeito. Resposta: Composto.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14sint_s1_6",
    "text": "Em “Protocolamos o pedido pela manhã”, o sujeito é:",
    "options": [
     "Inexistente",
     "Composto, expresso por pedido e manhã",
     "Oculto, identificável como nós",
     "Simples, expresso por pedido",
     "Indeterminado, sem identificação possível"
    ],
    "answer": 2,
    "hint": "A desinência verbal indica a pessoa.",
    "wrongHint": "A desinência verbal indica a pessoa.",
    "explain": "Protocolamos permite recuperar o sujeito nós, não expresso na oração. Resposta: Oculto, identificável como nós.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14sint_s1_7",
    "text": "Em “Precisa-se de revisores”, na análise normativa, o se funciona como:",
    "options": [
     "Partícula apassivadora",
     "Pronome reflexivo de sujeito expresso",
     "Índice de indeterminação do sujeito",
     "Conjunção integrante",
     "Objeto direto"
    ],
    "answer": 2,
    "hint": "O verbo precisar exige a preposição de.",
    "wrongHint": "O verbo precisar exige a preposição de.",
    "explain": "Com verbo transitivo indireto, o se indetermina o sujeito e o verbo fica no singular. Resposta: Índice de indeterminação do sujeito.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14sint_s1_8",
    "text": "Em “Publicaram-se os resultados”, a análise da voz passiva sintética identifica:",
    "options": [
     "Os resultados como objeto direto",
     "Se como índice de indeterminação",
     "Sujeito oculto nós",
     "Os resultados como sujeito paciente",
     "Oração sem sujeito"
    ],
    "answer": 3,
    "hint": "Transforme em “os resultados foram publicados”.",
    "wrongHint": "Transforme em “os resultados foram publicados”.",
    "explain": "O se é apassivador e o verbo concorda com o sujeito paciente. Resposta: Os resultados como sujeito paciente.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14sint_s1_9",
    "text": "Em “A equipe permaneceu atenta”, qual a classificação do predicado?",
    "options": [
     "Sem predicado",
     "Nominal",
     "Verbal",
     "Aposto explicativo",
     "Verbo-nominal"
    ],
    "answer": 1,
    "hint": "Observe a função de permaneceu no contexto.",
    "wrongHint": "Observe a função de permaneceu no contexto.",
    "explain": "O verbo de ligação associa ao sujeito o predicativo atenta. Resposta: Nominal.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {"id": "r7p11_w4d14sint_s1_10", "text": "Em “O técnico necessita de autorização”, o segmento de autorização exerce função de:", "options": ["Agente da passiva", "Complemento nominal", "Adjunto adnominal", "Predicativo do sujeito", "Objeto indireto"], "answer": 4, "hint": "Qual palavra rege a preposição?", "wrongHint": "Qual palavra rege a preposição?", "explain": "De autorização complementa o verbo necessitar, regido aqui pela preposição de; por isso é objeto indireto, não complemento de um nome.", "difficulty": "medium", "kind": "application", "type": "single_select"}
  ]
 },
 "w4d14sint/s2": {
  "content": [
   "Complemento nominal — Completa sentido de substantivo abstrato, adjetivo ou advérbio, normalmente por preposição. Em “favorável à proposta”, à proposta completa favorável.",
   "Vocativo e aposto — Vocativo chama interlocutor; aposto explica ou especifica termo. Ambos podem ser isolados por pontuação conforme a construção.",
   "Predicativo do objeto — Atribui qualidade ou estado ao objeto. Em “Consideraram a proposta adequada”, adequada caracteriza proposta.",
   "Adjunto adnominal — Determina ou caracteriza substantivo: “os novos editais”.",
   "Adjunto adverbial — Expressa circunstância: “Chegou ontem” (tempo).",
   "Predicativo do sujeito — Atribui estado ao sujeito: “O processo está concluído”.",
   "Aposto explicativo — Explica referente: “A UFMS, universidade federal, publicou o edital”.",
   "Compare: “necessita de autorização” (objeto indireto ligado ao verbo), “necessidade de autorização” (complemento nominal ligado ao nome) e “relatório da pesquisadora” (adjunto adnominal de autoria). Adjunto adverbial indica circunstância, aposto explica termo e vocativo chama interlocutor. O predicativo atribui estado ou qualidade por meio da predicação."
  ],
  "questions": [
   {"id": "r7w4_w4d14sint_s2_1", "text": "Em “O parecer foi favorável ao recurso”, ao recurso exerce função de:", "options": ["Complemento nominal", "Adjunto adverbial de tempo", "Objeto direto", "Vocativo", "Aposto"], "answer": 0, "hint": "Identifique a palavra que exige complemento: um adjetivo.", "wrongHint": "Identifique a palavra que exige complemento: um adjetivo.", "explain": "Ao recurso completa o sentido do adjetivo favorável, ligado a ele pela preposição a. É complemento nominal, não objeto de um verbo.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d14sint_s2_2", "text": "Em “Candidatos, confiram o resultado”, Candidatos é:", "options": ["Objeto direto", "Complemento nominal", "Vocativo", "Sujeito expresso", "Predicativo do objeto"], "answer": 2, "hint": "A palavra funciona como chamamento.", "wrongHint": "A palavra funciona como chamamento.", "explain": "Candidatos é vocativo: chama os interlocutores e fica isolado pela vírgula. O sujeito de confiram é vocês, recuperável pela forma verbal e pelo contexto.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d14sint_s2_3", "text": "Em “A banca julgou o recurso improcedente”, improcedente é:", "options": ["Aposto enumerativo", "Predicativo do objeto", "Adjunto adverbial", "Vocativo", "Objeto indireto"], "answer": 1, "hint": "Observe a qualidade atribuída durante o julgamento.", "wrongHint": "Observe a qualidade atribuída durante o julgamento.", "explain": "Improcedente atribui uma característica ao objeto direto o recurso, em consequência do julgamento. Exerce função de predicativo do objeto, não de adjunto adnominal.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {
    "id": "r7p11_w4d14sint_s2_4",
    "text": "Em “O relatório foi elaborado pela equipe”, pela equipe é:",
    "options": [
     "Vocativo",
     "Sujeito paciente",
     "Complemento nominal",
     "Agente da passiva",
     "Objeto indireto"
    ],
    "answer": 3,
    "hint": "Identifique quem pratica a ação na voz passiva.",
    "wrongHint": "Identifique quem pratica a ação na voz passiva.",
    "explain": "A equipe pratica a ação; o relatório recebe a ação. Resposta: Agente da passiva.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {"id": "r7p11_w4d14sint_s2_5", "text": "Em “A análise do recurso ocorreu ontem”, do recurso, entendido como aquilo que foi analisado, funciona como:", "options": ["Adjunto adverbial", "Vocativo", "Objeto direto", "Complemento nominal", "Predicativo"], "answer": 3, "hint": "O substantivo análise recebe um complemento de sentido passivo.", "wrongHint": "O substantivo análise recebe um complemento de sentido passivo.", "explain": "O recurso é o alvo da análise, não seu autor. O segmento completa o sentido do substantivo abstrato análise e funciona como complemento nominal. Compare com “a análise da banca”, quando a banca é quem analisa.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {
    "id": "r7p11_w4d14sint_s2_6",
    "text": "Em “O relatório da pesquisadora está pronto”, da pesquisadora, indicando autoria, é:",
    "options": [
     "Complemento nominal",
     "Adjunto adverbial de lugar",
     "Objeto indireto",
     "Adjunto adnominal",
     "Agente da passiva"
    ],
    "answer": 3,
    "hint": "O termo caracteriza o substantivo relatório.",
    "wrongHint": "O termo caracteriza o substantivo relatório.",
    "explain": "A expressão indica autoria e determina o substantivo, exercendo função de adjunto adnominal. Resposta: Adjunto adnominal.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14sint_s2_7",
    "text": "Em “A comissão reuniu-se na biblioteca”, na biblioteca exerce função de:",
    "options": [
     "Adjunto adverbial de lugar",
     "Objeto indireto",
     "Complemento nominal",
     "Predicativo do objeto",
     "Aposto"
    ],
    "answer": 0,
    "hint": "Pergunte onde ocorreu a reunião.",
    "wrongHint": "Pergunte onde ocorreu a reunião.",
    "explain": "A expressão modifica o evento verbal indicando lugar. Resposta: Adjunto adverbial de lugar.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p11_w4d14sint_s2_8",
    "text": "Em “Ana, a responsável pelo setor, assinou o documento”, o trecho entre vírgulas é:",
    "options": [
     "Aposto explicativo",
     "Vocativo",
     "Adjunto adverbial",
     "Sujeito composto",
     "Objeto indireto"
    ],
    "answer": 0,
    "hint": "O trecho explica quem é Ana, sem chamá-la.",
    "wrongHint": "O trecho explica quem é Ana, sem chamá-la.",
    "explain": "O aposto explicativo esclarece um termo anterior. Resposta: Aposto explicativo.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {"id": "r7p11_w4d14sint_s2_9", "text": "Em “Os pareceres técnicos chegaram incompletos”, técnicos e incompletos desempenham, respectivamente, as funções de:", "options": ["Adjunto adnominal e predicativo do sujeito", "Dois adjuntos adverbiais", "Predicativo do objeto e vocativo", "Objeto direto e complemento nominal", "Dois núcleos do sujeito"], "answer": 0, "hint": "Distinga característica ligada ao nome e estado atribuído pelo predicado.", "wrongHint": "Distinga característica ligada ao nome e estado atribuído pelo predicado.", "explain": "Técnicos é adjunto adnominal: integra o grupo nominal os pareceres técnicos. Incompletos é predicativo do sujeito, indicando o estado dos pareceres quando chegaram.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {
    "id": "r7p11_w4d14sint_s2_10",
    "text": "Em “O candidato apresentou o recurso ao conselho com urgência”, qual termo indica circunstância de modo?",
    "options": [
     "O candidato",
     "com urgência",
     "apresentou",
     "o recurso",
     "ao conselho"
    ],
    "answer": 1,
    "hint": "Identifique a expressão que descreve como a ação ocorreu.",
    "wrongHint": "Identifique a expressão que descreve como a ação ocorreu.",
    "explain": "Com urgência modifica a ação verbal e funciona como adjunto adverbial de modo. Resposta: com urgência.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d14est/s1": {
  "content": [
   "Art. 10 — estrutura organizacional — O Estatuto distingue conselhos superiores, administrações central e setorial, unidades suplementares e assembleia. São categorias organizacionais diferentes. Fonte: Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Administração central e setorial — Reitoria e pró-reitorias integram a central; faculdades e câmpus integram a setorial. A distinção indica nível e função administrativa. Fonte: Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Deliberação e execução — Conselhos tomam decisões colegiadas; direções administram e executam competências. Uma instância não substitui automaticamente a outra. Fonte: Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Art. 9 — descentralização — A organização administrativa descentraliza atividades preservando a unidade patrimonial institucional.",
   "Unidades suplementares — Integram estrutura de apoio institucional; não se confundem com unidades setoriais.",
   "Art. 62 — Programa de Cuidado à Saúde do Servidor — A alteração de 2025 estabelece adesão e contribuição voluntárias para servidores ativos, inativos e pensionistas usuários. O programa possui recursos e orçamento próprios; seu regulamento é aprovado pelo Conselho Diretor, ouvido o colegiado do programa. Fonte: Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da UFMS), com alteração da Resolução nº 436-COUN/UFMS, de 28 de agosto de 2025. https://boletimoficial.ufms.br/publicacao?id=571370",
   "Arts. 9–16: descentralizar a administração não cria pessoas jurídicas distintas. Agências integram a Administração Central; institutos, escolas, faculdades e câmpus são setoriais. Unidades suplementares vinculam-se à Reitoria. O Regimento Geral define a estrutura. Art. 3º: capacitação de pessoal é exemplo de autonomia administrativa."
  ],
  "questions": [
   {"id": "r7w4_w4d14est_s1_1", "text": "Considerando Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul): Qual elemento integra a estrutura institucional, sem ser uma faculdade?", "options": ["Secretaria Municipal de Ensino", "Ministério Público", "Câmara Municipal", "Assembleia Universitária", "Conselho Estadual de Educação"], "answer": 3, "hint": "Procure uma instância interna da universidade.", "wrongHint": "Procure uma instância interna da universidade.", "explain": "Art. 10, V: a Assembleia integra a estrutura institucional. Os arts. 29–30 definem sua composição e finalidade solene, diferentes das unidades setoriais.", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7w4_w4d14est_s1_2", "text": "Considerando Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul): Uma faculdade da UFMS pertence a qual componente organizacional?", "options": ["Ministério da Educação", "Assembleia Universitária", "Administração central", "Conselhos superiores", "Administração setorial"], "answer": 4, "hint": "A faculdade é unidade acadêmica setorial.", "wrongHint": "A faculdade é unidade acadêmica setorial.", "explain": "Art. 13, II: faculdades são unidades setoriais, ao lado de câmpus, institutos e escolas; agências são centrais.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7w4_w4d14est_s1_3", "text": "Considerando Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul): Ao distinguir conselho de unidade e diretoria, qual relação é adequada?", "options": ["Execução individual e jurisdição penal", "Subordinação ao diretório estudantil", "Duas instâncias necessariamente idênticas", "Fiscalização externa e eleição federal", "Deliberação colegiada e execução administrativa"], "answer": 4, "hint": "Compare decisão coletiva e gestão cotidiana.", "wrongHint": "Compare decisão coletiva e gestão cotidiana.", "explain": "Art. 14: o conselho delibera em âmbito colegiado e a diretoria executa; a distinção impede confundir aprovação com execução.", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7legal2_003", "text": "Considerando Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da UFMS), com alteração da Resolução nº 436-COUN/UFMS, de 28 de agosto de 2025: Um servidor inativo deseja aderir ao Programa de Cuidado à Saúde do Servidor. Qual afirmação corresponde à nova redação do art. 62?", "options": ["A contribuição é obrigatória para todo servidor.", "Somente servidores ativos podem participar.", "A adesão e a contribuição são voluntárias.", "O programa é regulamentado exclusivamente pelo Cograd.", "O programa não pode ter orçamento próprio."], "answer": 2, "hint": "Observe se o dispositivo impõe participação compulsória.", "wrongHint": "Observe se o dispositivo impõe participação compulsória.", "explain": "Art. 62, na redação da Res. 436/2025: ativos, inativos e pensionistas usuários podem aderir e contribuir voluntariamente; o regulamento é aprovado pelo CD, ouvido o colegiado do programa.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da UFMS), com alteração da Resolução nº 436-COUN/UFMS, de 28 de agosto de 2025", "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=571370"},
   {"id": "r7p11_w4d14est_s1_5", "text": "Segundo o Estatuto da UFMS: Uma agência da UFMS integra qual categoria organizacional?", "options": ["Unidades Suplementares", "Conselhos Superiores", "Administração Central", "Administração Setorial", "Assembleia Universitária"], "answer": 2, "hint": "Consulte a lista do art. 12.", "wrongHint": "Consulte a lista do art. 12.", "explain": "Art. 12, IV: agências integram a Administração Central, diferentemente das faculdades e institutos acadêmicos.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s1_6", "text": "Segundo o Estatuto da UFMS: Um instituto da UFMS, enquanto unidade acadêmica prevista no Estatuto, integra qual categoria?", "options": ["Órgão externo de controle", "Assembleia Universitária", "Administração Central", "Conselhos Superiores", "Administração Setorial"], "answer": 4, "hint": "Compare os arts. 12 e 13.", "wrongHint": "Compare os arts. 12 e 13.", "explain": "Art. 13, III: institutos são setoriais e executam atividades acadêmicas; não confundir com unidades suplementares de apoio.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s1_7", "text": "Segundo o Estatuto da UFMS: A que instância se vinculam as Unidades Suplementares, conforme o art. 15?", "options": ["Conselho de uma faculdade obrigatoriamente", "Conselho de Graduação", "Diretório Central de Estudantes", "Reitoria", "Ministério Público"], "answer": 3, "hint": "Diferencie vinculação institucional e finalidade de apoio.", "wrongHint": "Diferencie vinculação institucional e finalidade de apoio.", "explain": "Art. 15: unidades suplementares prestam apoio e serviços e vinculam-se à Reitoria nos termos do Regimento Geral.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s1_8", "text": "Segundo o Estatuto da UFMS: Qual instrumento define a estrutura organizacional da UFMS, segundo o art. 16?", "options": ["Regimento Geral", "Histórico escolar", "Plano de aula", "Calendário acadêmico", "Edital de ingresso"], "answer": 0, "hint": "O Estatuto remete a um instrumento de detalhamento.", "wrongHint": "O Estatuto remete a um instrumento de detalhamento.", "explain": "Art. 16: a estrutura organizacional é detalhada no Regimento Geral; o Estatuto apresenta as categorias gerais de órgãos e unidades.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s1_9", "text": "Segundo o Estatuto da UFMS: A descentralização administrativa da UFMS permite que cada câmpus se torne uma pessoa jurídica independente da Fundação?", "options": ["Sim, mediante decisão isolada de seu diretor", "Sim, se houver curso de pós-graduação", "Sim, automaticamente após sua implantação", "Sim, por mera previsão orçamentária local", "Não, preserva-se a unidade patrimonial e administrativa"], "answer": 4, "hint": "Descentralização não é dissolução da unidade institucional.", "wrongHint": "Descentralização não é dissolução da unidade institucional.", "explain": "Art. 1º, § 3º, e art. 9º, I: descentralização não cria fundações independentes; patrimônio e administração permanecem unitários.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s1_10", "text": "Segundo o Estatuto da UFMS: A elaboração de políticas de capacitação de servidores exemplifica qual dimensão de autonomia prevista no art. 3º?", "options": ["Administrativa", "Jurisdicional", "Eleitoral", "Didático-científica exclusivamente", "Legislativa federal"], "answer": 0, "hint": "Consulte o § 2º.", "wrongHint": "Consulte o § 2º.", "explain": "Art. 3º, § 2º, III: qualificação de docentes e técnicos integra a gestão administrativa, não a autonomia de orçamento ou de criação de cursos.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"}
  ]
 },
 "w4d14est/s2": {
  "content": [
   "Art. 11 — conselhos superiores — Os cinco conselhos superiores incluem COUN, CD, Cograd, Copp e Coece. Cada um tem esfera de competência. Fonte: Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Art. 17 — criação e alteração de unidades — Cabe ao COUN decidir sobre criação e mudanças de unidades setoriais e suplementares, ouvido o CD e observada a maioria qualificada prevista. Fonte: Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Quórum qualificado — Dois terços de 30 integrantes equivalem a 20. A regra especial prevalece sobre a maioria simples. Fonte: Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul).",
   "COUN — Conselho Universitário — Órgão colegiado superior com competências de política institucional.",
   "CD — Conselho Diretor — Conselho superior com atribuições administrativas próprias.",
   "Cograd — Conselho de Graduação — Órgão colegiado superior da área de graduação.",
   "Copp — Conselho de Pesquisa e Pós-Graduação — Órgão colegiado superior de pesquisa e pós-graduação.",
   "Coece — Conselho de Extensão, Cultura e Esporte — Órgão colegiado superior dessas três áreas.",
   "Arts. 17–18: proposta fundamentada do Reitor ou de membro do COUN; consulta ao CD; deliberação por dois terços do COUN; verificação de cargos e funções disponíveis e viabilidades econômica, social e técnica. Arts. 19–26: compare COUN, CD, Cograd e Copp pela matéria de competência; Cograd é presidido pelo Pró-Reitor de Graduação. Art. 20, X: representação discente do COUN dividida igualmente entre graduação e pós-graduação."
  ],
  "questions": [
   {"id": "r7w4_w4d14est_s2_1", "text": "Considerando Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul): Qual conselho é voltado à graduação?", "options": ["Assembleia Universitária", "Copp", "Coece", "CD", "Cograd"], "answer": 4, "hint": "Associe a sigla ao campo de graduação.", "wrongHint": "Associe a sigla ao campo de graduação.", "explain": "Art. 23: o Cograd é o conselho superior de matérias didático-pedagógicas da graduação; pós-graduação e pesquisa competem ao Copp.", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7w4_w4d14est_s2_2", "text": "Considerando Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul): Para criar unidade setorial, qual conselho exerce a decisão indicada no art. 17?", "options": ["Conselho Universitário", "Conselho de Graduação isoladamente", "Conselho de unidade isoladamente", "Conselho de Extensão isoladamente", "Conselho de Pesquisa e Pós-Graduação isoladamente"], "answer": 0, "hint": "Distinga conselho consultado e deliberante.", "wrongHint": "Distinga conselho consultado e deliberante.", "explain": "Art. 17: o COUN delibera por dois terços de seus membros após ouvir o CD; o conselho ouvido não é o órgão decisor.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7w4_w4d14est_s2_3", "text": "Considerando Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul): Em um COUN hipotético de 30 membros, quantos votos correspondem a dois terços?", "options": ["16", "18", "20", "21", "15"], "answer": 2, "hint": "Multiplique o total por 2/3.", "wrongHint": "Multiplique o total por 2/3.", "explain": "Art. 17: 30 × 2/3 = 20. A fração incide sobre os membros, não apenas os presentes.", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s2_4", "text": "Segundo o Estatuto da UFMS: Antes de deliberar sobre a extinção de uma Unidade Suplementar, qual conselho deve ser ouvido pelo COUN?", "options": ["Conselho Diretor", "Conselho de Graduação", "Conselho de Extensão, Cultura e Esporte", "Conselho de Pesquisa e Pós-Graduação", "Conselho de uma unidade qualquer"], "answer": 0, "hint": "O art. 17 prevê consulta prévia específica.", "wrongHint": "O art. 17 prevê consulta prévia específica.", "explain": "Art. 17: a oitiva do CD precede a decisão do COUN tanto na criação quanto na extinção ou alteração de unidades.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s2_5", "text": "Segundo o Estatuto da UFMS: Uma proposta fundamentada de criação de unidade setorial pode ser encaminhada por quem, conforme o art. 17, parágrafo único?", "options": ["Reitor ou membro do Conselho Universitário", "Somente a direção da agência de comunicação", "Qualquer pessoa sem vínculo institucional", "Exclusivamente o Conselho Diretor", "Exclusivamente um estudante"], "answer": 0, "hint": "Diferencie quem encaminha e quem delibera.", "wrongHint": "Diferencie quem encaminha e quem delibera.", "explain": "Art. 17, parágrafo único: a iniciativa da proposta fundamentada pode partir do Reitor ou de integrante do COUN; sua aprovação exige o procedimento colegiado próprio.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s2_6", "text": "Segundo o Estatuto da UFMS: Qual conjunto reúne requisitos de implantação de unidades previstos no art. 18?", "options": ["Autorização sindical, número de alunos e prazo fixo de implantação", "Somente disponibilidade orçamentária e voto do reitor", "Disponibilidade de cargos e funções, viabilidades econômica, social e técnica", "Quantidade de cursos, idade do câmpus e eleição municipal", "Apenas existência de terreno e aprovação estudantil"], "answer": 2, "hint": "São quatro requisitos indicados na norma.", "wrongHint": "São quatro requisitos indicados na norma.", "explain": "Art. 18: avaliar simultaneamente recursos de direção e funções, viabilidade econômica, social e técnica; não basta disponibilidade financeira.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s2_7", "text": "Segundo o Estatuto da UFMS: Em matéria econômico-financeira e patrimonial, qual conselho possui jurisdição superior de caráter deliberativo, normativo e consultivo segundo o art. 21?", "options": ["Assembleia Universitária", "Colegiado de curso", "Conselho de Extensão, Cultura e Esporte", "Conselho de Graduação", "Conselho Diretor"], "answer": 4, "hint": "O artigo define o conselho voltado a matérias administrativas e patrimoniais.", "wrongHint": "O artigo define o conselho voltado a matérias administrativas e patrimoniais.", "explain": "Art. 21: o CD possui jurisdição superior administrativa, disciplinar, econômico-financeira e patrimonial; o COUN tem atribuições gerais de política e recursos.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s2_8", "text": "Segundo o Estatuto da UFMS: Qual conselho tem jurisdição superior sobre pesquisa científica, inovação e ensino de pós-graduação?", "options": ["Conselho de Extensão, Cultura e Esporte", "Conselho de Pesquisa e Pós-Graduação", "Conselho Diretor exclusivamente", "Assembleia Universitária", "Conselho de Graduação"], "answer": 1, "hint": "Associe o objeto ao art. 25.", "wrongHint": "Associe o objeto ao art. 25.", "explain": "Art. 25: o Copp atua em pesquisa, desenvolvimento tecnológico, inovação e pós-graduação; não confundir com o Cograd.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s2_9", "text": "Segundo o Estatuto da UFMS: Quem preside o Conselho de Graduação, segundo o art. 24?", "options": ["Representante discente", "Diretor de uma agência", "Pró-Reitor de Pesquisa e Pós-Graduação", "Reitor necessariamente", "Pró-Reitor de Graduação"], "answer": 4, "hint": "Não confunda presidência do COUN com a do Cograd.", "wrongHint": "Não confunda presidência do COUN com a do Cograd.", "explain": "Art. 24, I: o Pró-Reitor de Graduação preside o Cograd e tem voto de qualidade, não o Reitor por regra geral.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"},
   {"id": "r7p11_w4d14est_s2_10", "text": "Segundo o Estatuto da UFMS: Nos termos do art. 20, qual é a representação discente prevista no Conselho Universitário?", "options": ["Quatro representantes, dois de graduação e dois de pós-graduação", "Dois representantes, ambos de graduação", "Um representante de cada câmpus, sem limite", "Não há representação discente", "Cinco representantes, todos da pós-graduação"], "answer": 0, "hint": "Leia a composição expressa no inciso X.", "wrongHint": "Leia a composição expressa no inciso X.", "explain": "Art. 20, X: o DCE indica quatro estudantes, divididos igualmente entre graduação e pós-graduação, por um ano, com uma recondução permitida.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 93-COUN/UFMS, de 28 de maio de 2021 (Estatuto)", "sourceUrl": "https://digov.ufms.br/resolucao-no-93-coun-ufms-de-28-de-maio-de-2021/"}
  ]
 },
 "w4d15atos/s1": {
  "content": [
   "Resolução — A resolução formaliza decisões de órgão colegiado, conforme sua competência. A espécie não cria competência inexistente. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Portaria — A portaria é ato de autoridade singular conforme atribuições; pode, por exemplo, designar comissão. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Instrução normativa — Orienta e detalha procedimentos para execução de normas superiores, sem contrariá-las. Fonte: Manual de Atos Oficiais da UFMS, edição 2026."
  ],
  "questions": [
   {
    "id": "r7w4_w4d15atos_s1_1",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Um conselho superior aprova regulamento dentro de sua competência. Qual espécie é usual?",
    "options": [
     "Ofício circular",
     "Ata isolada",
     "Resolução",
     "Mensagem eletrônica informal",
     "Certidão"
    ],
    "answer": 2,
    "hint": "Identifique a natureza colegiada do ato.",
    "wrongHint": "Identifique a natureza colegiada do ato.",
    "explain": "A resolução formaliza decisões de órgão colegiado, conforme sua competência. A espécie não cria competência inexistente. Resposta: Resolução.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d15atos_s1_2",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Uma autoridade competente designa membros de comissão. Qual ato é usualmente adequado?",
    "options": [
     "Ata de reunião",
     "Portaria",
     "Relatório técnico",
     "Ofício de convite",
     "Edital de seleção"
    ],
    "answer": 1,
    "hint": "Distinga designação administrativa de comunicação.",
    "wrongHint": "Distinga designação administrativa de comunicação.",
    "explain": "A portaria é ato de autoridade singular conforme atribuições; pode, por exemplo, designar comissão. Resposta: Portaria.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d15atos_s1_3",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Para uniformizar procedimentos internos de execução de uma norma, qual espécie é apropriada, se houver competência?",
    "options": [
     "Certidão",
     "Instrução normativa",
     "Ofício de encaminhamento",
     "Ata",
     "Exposição de motivos isolada"
    ],
    "answer": 1,
    "hint": "Pense na regulamentação de rotinas.",
    "wrongHint": "Pense na regulamentação de rotinas.",
    "explain": "Orienta e detalha procedimentos para execução de normas superiores, sem contrariá-las. Resposta: Instrução normativa.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   }
  ]
 },
 "w4d15atos/s2": {
  "content": [
   "Epígrafe — Identifica espécie, número, órgão emissor e data do ato. Não é o resumo de seu conteúdo. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Ementa — Resume a matéria tratada pelo ato, de forma objetiva. Não substitui os dispositivos normativos. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Articulação — Artigo é unidade básica; parágrafo complementa; incisos enumeram; alíneas subdividem incisos e itens subdividem alíneas. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Preâmbulo — Identifica autoridade e fundamento para expedir o ato, conforme espécie.",
   "Artigo e caput — Artigo é unidade básica; caput é seu texto principal, antes das subdivisões.",
   "Parágrafo — Complementa ou excepciona disposição do caput.",
   "Inciso — Enumera elementos ou disposições relacionadas à unidade superior.",
   "Alínea e item — Alínea subdivide inciso; item subdivide alínea.",
   "Estrutura do ato (pp. 25–26): diferencie identificação inicial, conteúdo regulador e disposições finais. A epígrafe segue padrão tipográfico próprio; o preâmbulo demonstra autoria e competência. Treine classificando cada elemento de uma resolução real."
  ],
  "questions": [
   {
    "id": "r7w4_w4d15atos_s2_1",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Em uma resolução, qual elemento identifica a espécie e o número do ato?",
    "options": [
     "Assinatura",
     "Parágrafo único",
     "Epígrafe",
     "Ementa",
     "Cláusula de vigência"
    ],
    "answer": 2,
    "hint": "Distinga identificação de síntese temática.",
    "wrongHint": "Distinga identificação de síntese temática.",
    "explain": "Identifica espécie, número, órgão emissor e data do ato. Não é o resumo de seu conteúdo. Resposta: Epígrafe.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d15atos_s2_2",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: A expressão “Aprova o regulamento de matrícula” situada no cabeçalho funciona como:",
    "options": [
     "Inciso",
     "Vocativo",
     "Alínea",
     "Revogação",
     "Ementa"
    ],
    "answer": 4,
    "hint": "É uma síntese do assunto.",
    "wrongHint": "É uma síntese do assunto.",
    "explain": "Resume a matéria tratada pelo ato, de forma objetiva. Não substitui os dispositivos normativos. Resposta: Ementa.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d15atos_s2_3",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Qual unidade normalmente é utilizada para subdividir um inciso?",
    "options": [
     "Assinatura",
     "Alínea",
     "Epígrafe",
     "Preâmbulo",
     "Ementa"
    ],
    "answer": 1,
    "hint": "Recorde a hierarquia artigo, inciso, alínea e item.",
    "wrongHint": "Recorde a hierarquia artigo, inciso, alínea e item.",
    "explain": "Artigo é unidade básica; parágrafo complementa; incisos enumeram; alíneas subdividem incisos e itens subdividem alíneas. Resposta: Alínea.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7p12_w4d15atos_s2_1",
    "text": "Qual sequência corresponde às três partes básicas de um ato normativo, conforme o Manual 2026?",
    "options": [
     "Preliminar, normativa e final",
     "Final, deliberativa e recursal",
     "Normativa, consultiva e preliminar",
     "Epígrafe, ofício e parecer",
     "Preliminar, edital e ata"
    ],
    "answer": 0,
    "hint": "Distinga partes do ato de espécies documentais.",
    "wrongHint": "Distinga partes do ato de espécies documentais.",
    "explain": "A identificação vem antes das disposições e das regras finais. Resposta: Preliminar, normativa e final.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026, seções 7.1.4, 8 e 9.2",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7p12_w4d15atos_s2_2",
    "text": "Uma epígrafe foi redigida em minúsculas, com negrito e ponto final. Qual ajuste segue o Manual 2026?",
    "options": [
     "Maiúsculas, em negrito e com ponto final",
     "Maiúsculas, sem negrito, centralizada e sem ponto final",
     "Minúsculas, sem negrito, alinhada à direita",
     "Maiúsculas, em itálico e com ponto final",
     "Minúsculas, centralizada e sublinhada"
    ],
    "answer": 1,
    "hint": "Observe as quatro características de formatação.",
    "wrongHint": "Observe as quatro características de formatação.",
    "explain": "O manual de 2026 especifica esse padrão para a epígrafe (p. 25). Resposta: Maiúsculas, sem negrito, centralizada e sem ponto final.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026, seções 7.1.4, 8 e 9.2",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7p12_w4d15atos_s2_3",
    "text": "No preâmbulo, um dispositivo do Estatuto é citado para demonstrar que a autoridade pode expedir o ato. Qual função tem essa referência?",
    "options": [
     "Resumir o assunto da norma",
     "Informar a data de vigência",
     "Fundamentar a competência da autoridade",
     "Enumerar as sanções previstas",
     "Identificar o número sequencial do ato"
    ],
    "answer": 2,
    "hint": "A pergunta é sobre quem pode emitir a norma.",
    "wrongHint": "A pergunta é sobre quem pode emitir a norma.",
    "explain": "O fundamento de autoridade demonstra o respaldo jurídico da competência (p. 26). Resposta: Fundamentar a competência da autoridade.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026, seções 7.1.4, 8 e 9.2",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7p12_w4d15atos_s2_4",
    "text": "Qual formulação atende melhor ao padrão de ementa do Manual 2026?",
    "options": [
     "A gente vai mudar a matrícula.",
     "Matrícula: várias coisas e outras providências.",
     "Estabelecer procedimentos para matrícula.",
     "Estabelece procedimentos para matrícula na pós-graduação.",
     "PROPP: procedimentos diversos."
    ],
    "answer": 3,
    "hint": "Procure verbo no presente do indicativo e síntese clara sem sigla.",
    "wrongHint": "Procure verbo no presente do indicativo e síntese clara sem sigla.",
    "explain": "A ementa apresenta o objeto com clareza e começa com verbo na terceira pessoa do presente do indicativo (p. 26). Resposta: Estabelece procedimentos para matrícula na pós-graduação..",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026, seções 7.1.4, 8 e 9.2",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   }
  ]
 },
 "w4d15atos/s3": {
  "content": [
   "Vigência — Indica quando o ato começa a produzir vigência jurídica. Publicação e início de vigência podem ocorrer em datas diferentes. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Retificação — Corrige lapso manifesto no texto do ato, conforme procedimento aplicável. Divergência da publicação em relação ao original exige republicação. Correções ao texto de ato normativo em vigor são consideradas ato normativo novo pelo Manual 2026 (seção 9.2).",
   "Revogação — Retira norma ou ato válido conforme competência e hipóteses jurídicas; não equivale à anulação por ilegalidade. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Republicação — Nova publicação para corrigir incorreção conforme procedimento aplicável.",
   "Retificação e republicação (seções 8.1 e 9.2, pp. 36–40) — Retificação trata de erro manifesto; republicação corrige divergência em relação ao original. Ex.: uma referência omitida no ato pode exigir retificação; uma edição que reproduziu incorretamente o original demanda republicação. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Anulação (seção 10.1, p. 41) — Ato ilegal deve ser anulado, observados limites legais. Ex.: decisão baseada em objeto proibido por lei. Atenção: o manual traz erro de digitação na referência; o art. 53 pertence à Lei nº 9.784/1999, não à Lei nº 9.874. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Ab-rogação e derrogação (seção 10.2, pp. 41–42) — Ab-rogação é revogação total; derrogação, parcial. Ex.: revogar somente o art. 4º não elimina os demais artigos. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Art. 55 — Convalidação (Manual de Atos Oficiais, seção 10.3) — É possível sanar defeito corrigível se não houver lesão ao interesse público ou prejuízo a terceiros. Ex.: formalidade não essencial que possa ser regularizada. Fonte: Lei nº 9.784, de 29 de janeiro de 1999 (Processo Administrativo Federal).",
   "Tornar sem efeito (seção 10.4, p. 43) — Nomeação sem posse no prazo legal de 30 dias perde efeito, conforme art. 13, §§ 1º e 6º, da Lei nº 8.112, de 11/12/1990. Não confundir com exoneração por falta de exercício. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Consolidação (seção 11, p. 44) — Reúne normas sobre a mesma matéria em um diploma, preservando seu alcance. Ex.: reunir atos dispersos de um regulamento sem criar obrigação material nova. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Publicação: na UFMS, o Boletim Oficial é o veículo indicado para divulgação dos atos. A seção 8 estabelece até dez dias úteis para atos deliberativos dos colegiados. Não confunda retificação de lapso manifesto com republicação por divergência na reprodução do original."
  ],
  "questions": [
   {
    "id": "r7w4_w4d15atos_s3_1",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Uma norma publicada em 1º de dezembro prevê vigência a partir de 15 de dezembro. Qual é a data de início?",
    "options": [
     "Data do primeiro requerimento",
     "31 de dezembro",
     "Data da assinatura necessariamente",
     "15 de dezembro",
     "1º de dezembro necessariamente"
    ],
    "answer": 3,
    "hint": "Observe a disposição expressa de vigência.",
    "wrongHint": "Observe a disposição expressa de vigência.",
    "explain": "Indica quando o ato começa a produzir vigência jurídica. Publicação e início de vigência podem ocorrer em datas diferentes. Resposta: 15 de dezembro.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d15atos_s3_2",
    "text": "Considerando o Manual de Atos Oficiais da UFMS, edição 2026: O texto originalmente assinado e publicado contém um lapso manifesto de grafia, sem divergência entre publicação e original. Qual providência é pertinente?",
    "options": [
     "Revogação obrigatória de toda a norma",
     "Mudança de mérito por errata",
     "Retificação conforme procedimento aplicável",
     "Invalidação automática de todos os atos",
     "Ofício informal substitutivo"
    ],
    "answer": 2,
    "hint": "Diferencie lapso manifesto no texto original de erro na reprodução do original.",
    "wrongHint": "Diferencie lapso manifesto no texto original de erro na reprodução do original.",
    "explain": "O lapso manifesto é objeto de retificação; a reprodução divergente do original é objeto de republicação (seções 8.1 e 9.2). Resposta: Retificação conforme procedimento aplicável.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7w4_w4d15atos_s3_3",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Uma norma válida será substituída por outra. Qual providência permite indicar expressamente os dispositivos que deixam de vigorar?",
    "options": [
     "Ementa sem dispositivo",
     "Epígrafe",
     "Cláusula de revogação",
     "Aposto",
     "Ofício de divulgação"
    ],
    "answer": 2,
    "hint": "Procure a disposição normativa final.",
    "wrongHint": "Procure a disposição normativa final.",
    "explain": "Retira norma ou ato válido conforme competência e hipóteses jurídicas; não equivale à anulação por ilegalidade. Resposta: Cláusula de revogação.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7norm3_01",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: A edição do boletim diverge do original assinado. Qual procedimento é indicado para essa incorreção de reprodução?",
    "options": [
     "Revogação.",
     "Republicação.",
     "Anulação.",
     "Consolidação.",
     "Convalidação."
    ],
    "answer": 1,
    "hint": "Compare o texto publicado ao documento original, não a conveniência do ato.",
    "wrongHint": "Compare o texto publicado ao documento original, não a conveniência do ato.",
    "explain": "Retificação trata de erro manifesto; republicação corrige divergência em relação ao original. Ex.: uma referência omitida no ato pode exigir retificação; uma edição que reproduziu incorretamente o original demanda republicação. Gabarito: Republicação.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7norm3_02",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: Um ato administrativo tem objeto expressamente proibido por lei, sem possibilidade de saneamento. Qual instituto se aplica?",
    "options": [
     "Consolidação.",
     "Revogação por oportunidade.",
     "Republicação.",
     "Anulação.",
     "Retificação de grafia."
    ],
    "answer": 3,
    "hint": "Identifique se o problema é de legalidade ou de conveniência.",
    "wrongHint": "Identifique se o problema é de legalidade ou de conveniência.",
    "explain": "Ato ilegal deve ser anulado, observados limites legais. Ex.: decisão baseada em objeto proibido por lei. Atenção: o manual traz erro de digitação na referência; o art. 53 pertence à Lei nº 9.784/1999, não à Lei nº 9.874. Gabarito: Anulação.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7norm3_03",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: Um ato novo retira expressamente apenas dois artigos de uma resolução. Como se denomina essa revogação?",
    "options": [
     "Ab-rogação.",
     "Convalidação.",
     "Republicação.",
     "Derrogação.",
     "Anulação integral."
    ],
    "answer": 3,
    "hint": "Verifique quanto do ato anterior deixa de vigorar.",
    "wrongHint": "Verifique quanto do ato anterior deixa de vigorar.",
    "explain": "Ab-rogação é revogação total; derrogação, parcial. Ex.: revogar somente o art. 4º não elimina os demais artigos. Gabarito: Derrogação.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7norm3_04",
    "text": "Considerando Lei nº 9.784, de 29 de janeiro de 1999 (Processo Administrativo Federal): Um ato apresenta defeito formal sanável, sem lesão ao interesse público nem prejuízo a terceiros. Qual providência a Administração pode adotar?",
    "options": [
     "Declarar extinto todo o processo por desistência.",
     "Anulá-lo necessariamente, sem examinar saneamento.",
     "Ignorar qualquer vício.",
     "Revogá-lo obrigatoriamente.",
     "Convalidar o ato."
    ],
    "answer": 4,
    "hint": "O art. 55 admite corrigir determinados defeitos, em vez de eliminar o ato.",
    "wrongHint": "O art. 55 admite corrigir determinados defeitos, em vez de eliminar o ato.",
    "explain": "É possível sanar defeito corrigível se não houver lesão ao interesse público ou prejuízo a terceiros. Ex.: formalidade não essencial que possa ser regularizada. Gabarito: Convalidar o ato.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Lei nº 9.784, de 29 de janeiro de 1999 (Processo Administrativo Federal)",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
   },
   {
    "id": "r7norm3_05",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: Uma candidata nomeada não tomou posse no prazo legal. Qual providência relativa à nomeação é prevista?",
    "options": [
     "Revogar o concurso inteiro.",
     "Convalidar a ausência de posse.",
     "Aplicar demissão disciplinar.",
     "Tornar sem efeito o ato de provimento.",
     "Exonerar por falta de exercício após posse."
    ],
    "answer": 3,
    "hint": "Diferencie nomeação, posse e exercício: a investidura ainda não aconteceu.",
    "wrongHint": "Diferencie nomeação, posse e exercício: a investidura ainda não aconteceu.",
    "explain": "Nomeação sem posse no prazo legal de 30 dias perde efeito, conforme art. 13, §§ 1º e 6º, da Lei nº 8.112, de 11/12/1990. Não confundir com exoneração por falta de exercício. Gabarito: Tornar sem efeito o ato de provimento.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7norm3_06",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: A universidade reúne normas dispersas sobre um tema em um único diploma, sem alterar o conteúdo material. Qual procedimento exemplifica?",
    "options": [
     "Convalidação de competência.",
     "Retificação de erro de grafia.",
     "Consolidação.",
     "Anulação.",
     "Revogação por ilegalidade."
    ],
    "answer": 2,
    "hint": "A finalidade é organizar regras dispersas, e não modificar seu alcance.",
    "wrongHint": "A finalidade é organizar regras dispersas, e não modificar seu alcance.",
    "explain": "Reúne normas sobre a mesma matéria em um diploma, preservando seu alcance. Ex.: reunir atos dispersos de um regulamento sem criar obrigação material nova. Gabarito: Consolidação.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7p12_w4d15atos_s3_5",
    "text": "Segundo o Manual 2026, qual prazo máximo é indicado para publicação dos atos deliberativos dos órgãos colegiados da UFMS, contado da emissão?",
    "options": [
     "Dez dias corridos",
     "Cinco dias úteis",
     "Trinta dias úteis",
     "Quinze dias corridos",
     "Dez dias úteis"
    ],
    "answer": 4,
    "hint": "Não confunda prazo de publicação com idade máxima do ato.",
    "wrongHint": "Não confunda prazo de publicação com idade máxima do ato.",
    "explain": "O Manual indica dez dias úteis na seção 8, p. 36. Resposta: Dez dias úteis.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026, seções 7.1.4, 8 e 9.2",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   }
  ]
 },
 "w4d15log/s1": {
  "content": [
   "Orientação e giros — O giro depende da direção atual. À direita a partir do norte leva ao leste; do leste leva ao sul.",
   "Deslocamento — É a mudança de posição entre início e fim. Percurso soma os comprimentos de cada trecho.",
   "Coordenadas — Adote leste positivo em x e norte positivo em y. Some movimentos por eixo.",
   "Norte, sul, leste e oeste — No plano usual, norte corresponde a cima, sul a baixo, leste a direita e oeste a esquerda.",
   "Distância percorrida — Soma os comprimentos de todos os trechos, inclusive os de retorno.",
   "Método espacial: desenhe uma rosa dos ventos, marque a posição inicial e atualize x e y a cada trecho. Percurso é soma dos comprimentos; distância em linha reta usa Pitágoras quando os eixos são perpendiculares. Escalas 1:n multiplicam medidas no mapa por n na mesma unidade."
  ],
  "questions": [
   {"id": "r7w4_w4d15log_s1_1", "text": "Uma pessoa olha para o oeste, gira 90° à direita e depois 90° à esquerda. Para onde olha?", "options": ["Sul", "Norte", "Nordeste", "Oeste", "Leste"], "answer": 3, "hint": "Giros opostos de 90° se cancelam.", "wrongHint": "Giros opostos de 90° se cancelam.", "explain": "Voltada para o oeste, a pessoa gira à direita e passa a olhar para o norte. O giro de 90° à esquerda desfaz o anterior, retornando ao oeste.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d15log_s1_2", "text": "Uma pessoa anda 6 m ao leste e 6 m ao oeste. Qual é seu deslocamento resultante?", "options": ["6 m ao leste", "12 m ao oeste", "12 m ao leste", "6 m ao oeste", "0 m"], "answer": 4, "hint": "Voltar à origem não significa percurso zero.", "wrongHint": "Voltar à origem não significa percurso zero.", "explain": "Somando deslocamentos com sinal, +6−6=0 m. A pessoa retorna ao ponto inicial; a distância percorrida é 12 m, mas o módulo do deslocamento é zero.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d15log_s1_3", "text": "Partindo de (0,0), caminhe 4 unidades ao norte, 3 ao leste e 2 ao sul. Onde termina?", "options": ["(2,3)", "(3,6)", "(4,3)", "(3,2)", "(-3,2)"], "answer": 3, "hint": "Some leste no eixo horizontal e norte no vertical.", "wrongHint": "Some leste no eixo horizontal e norte no vertical.", "explain": "Adote leste como x positivo e norte como y positivo. A coordenada horizontal é 3; a vertical é 4−2=2. O ponto final é (3,2).", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {"id": "r7p12_w4d15log_s1_6", "text": "Uma pessoa está voltada para o sul. Gira 90° à esquerda e depois 180°. Para onde fica voltada?", "options": ["Oeste", "Norte", "Sul", "Leste", "Nordeste"], "answer": 0, "hint": "Sul → esquerda → leste. Depois inverta.", "wrongHint": "Sul → esquerda → leste. Depois inverta.", "explain": "Partindo do sul, um giro de 90° à esquerda aponta para o leste. Um giro de 180° inverte essa direção, chegando ao oeste.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {
    "id": "r7p12_w4d15log_s1_7",
    "text": "Um servidor caminha 3 m para leste e 4 m para norte, sem outros deslocamentos. Qual é a distância em linha reta ao ponto inicial?",
    "options": [
     "7 m",
     "5 m",
     "1 m",
     "12 m",
     "25 m"
    ],
    "answer": 1,
    "hint": "Use o teorema de Pitágoras.",
    "wrongHint": "Use o teorema de Pitágoras.",
    "explain": "A distância é √(3²+4²)=5; o percurso foi 7 m. Resposta: 5 m.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15log_s1_8",
    "text": "Partindo de (2,−1), uma pessoa percorre 5 unidades para oeste e 4 para norte. Qual posição final?",
    "options": [
     "(7,3)",
     "(−3,−5)",
     "(−3,3)",
     "(3,−3)",
     "(−5,4)"
    ],
    "answer": 2,
    "hint": "Oeste diminui x; norte aumenta y.",
    "wrongHint": "Oeste diminui x; norte aumenta y.",
    "explain": "x=2−5=−3 e y=−1+4=3. Resposta: (−3,3).",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15log_s1_9",
    "text": "A biblioteca fica a leste da reitoria. O laboratório fica ao norte da biblioteca. Em relação à reitoria, onde está o laboratório?",
    "options": [
     "Noroeste",
     "Sudeste",
     "Sudoeste",
     "Nordeste",
     "Sul"
    ],
    "answer": 3,
    "hint": "Combine leste e norte.",
    "wrongHint": "Combine leste e norte.",
    "explain": "O laboratório está simultaneamente ao norte e a leste da reitoria. Resposta: Nordeste.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {"id": "r7p12_w4d15log_s1_10", "text": "O mapa tem escala 1:2.000. Dois prédios estão separados por 4 cm no mapa. Qual a distância real?", "options": ["8 m", "800 m", "20 m", "2 m", "80 m"], "answer": 4, "hint": "Multiplique 4 cm por 2.000 e converta centímetros em metros.", "wrongHint": "Multiplique 4 cm por 2.000 e converta centímetros em metros.", "explain": "Cada centímetro no mapa representa 2.000 cm reais. Logo 4×2.000=8.000 cm. Dividindo por 100 cm/m, a distância real é 80 m.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {
    "id": "r7p12_w4d15log_s1_11",
    "text": "Um ciclista percorre 5 km ao norte, 2 km ao sul e 4 km ao sul. Qual seu deslocamento final em relação ao início?",
    "options": [
     "1 km ao sul",
     "1 km ao norte",
     "11 km ao norte",
     "3 km ao sul",
     "7 km ao sul"
    ],
    "answer": 0,
    "hint": "Considere norte positivo e sul negativo.",
    "wrongHint": "Considere norte positivo e sul negativo.",
    "explain": "5−2−4=−1 km. O percurso é 11 km. Resposta: 1 km ao sul.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15log_s1_12",
    "text": "Um objeto aponta para o norte. Após três giros sucessivos de 90° no sentido horário, para onde aponta?",
    "options": [
     "Leste",
     "Oeste",
     "Sul",
     "Norte",
     "Sudeste"
    ],
    "answer": 1,
    "hint": "Conte os quartos de volta no sentido do relógio.",
    "wrongHint": "Conte os quartos de volta no sentido do relógio.",
    "explain": "Norte → leste → sul → oeste. Resposta: Oeste.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d15log/s2": {
  "content": [
   "Ciclo semanal — Divida a quantidade de dias por sete; o resto informa o avanço no dia da semana.",
   "Intervalo e contagem inclusiva — O intervalo é a diferença entre instantes; contar datas inclusive acrescenta os extremos.",
   "Horas e minutos — Uma hora equivale a 60 minutos; somas de minutos acima de 59 passam para a próxima hora.",
   "Conversão de duração — Uma hora equivale a sessenta minutos; 90 minutos correspondem a 1h30.",
   "Método temporal: transforme horas em minutos quando necessário; no ciclo semanal use o resto da divisão por sete. Em uma série de eventos, o primeiro é o instante zero: o quinto ocorre após quatro intervalos. Datas inclusivas não são iguais ao intervalo entre datas."
  ],
  "questions": [
   {"id": "r7w4_w4d15log_s2_1", "text": "Se hoje é terça-feira, que dia será daqui a 17 dias?", "options": ["Domingo", "Quarta-feira", "Sexta-feira", "Sábado", "Quinta-feira"], "answer": 2, "hint": "17 = 14 + 3.", "wrongHint": "17 = 14 + 3.", "explain": "17=2×7+3. Duas semanas completas retornam à terça-feira; avançar mais três dias resulta em sexta-feira.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d15log_s2_2", "text": "De 8 a 12 de dezembro, incluindo ambas as datas, quantos dias são contados?", "options": ["4", "5", "3", "6", "7"], "answer": 1, "hint": "Subtraia as datas e inclua o dia inicial.", "wrongHint": "Subtraia as datas e inclua o dia inicial.", "explain": "Contando as datas 8, 9, 10, 11 e 12, são cinco dias. Para contar ambos os extremos, use 12−8+1=5. A diferença entre as datas é de quatro dias.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d15log_s2_3", "text": "Uma atividade começa às 13h45 e dura 2h35. Quando termina?", "options": ["15h20", "16h20", "16h10", "16h30", "17h20"], "answer": 1, "hint": "Some 35 a 45 e converta 80 minutos.", "wrongHint": "Some 35 a 45 e converta 80 minutos.", "explain": "13h45+2h=15h45. Somando 35 minutos, os primeiros 15 chegam às 16h e restam 20 minutos. Resultado: 16h20.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {
    "id": "r7p12_w4d15log_s2_13",
    "text": "Uma reunião marcada para quarta-feira será realizada 23 dias depois. Em que dia da semana ocorrerá?",
    "options": [
     "Quinta-feira",
     "Sábado",
     "Sexta-feira",
     "Segunda-feira",
     "Terça-feira"
    ],
    "answer": 2,
    "hint": "23 = 3 × 7 + 2.",
    "wrongHint": "23 = 3 × 7 + 2.",
    "explain": "Avance dois dias a partir de quarta-feira. Resposta: Sexta-feira.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {"id": "r7p12_w4d15log_s2_14", "text": "Um turno começa às 22h40 e dura 3h35. Em que horário termina?", "options": ["01h15 do dia seguinte", "02h05 do dia seguinte", "01h55 do dia seguinte", "02h15 do dia seguinte", "03h15 do dia seguinte"], "answer": 3, "hint": "Some a duração e subtraia 24 horas se necessário.", "wrongHint": "Some a duração e subtraia 24 horas se necessário.", "explain": "De 22h40 à meia-noite passam 1h20. Dos 3h35 totais, restam 2h15 após a meia-noite. O término é às 02h15 do dia seguinte.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {
    "id": "r7p12_w4d15log_s2_15",
    "text": "Entre 9h20 e 12h05, com uma pausa de 15 minutos, quanto tempo efetivo foi trabalhado?",
    "options": [
     "2h45",
     "3h00",
     "2h15",
     "2h50",
     "2h30"
    ],
    "answer": 4,
    "hint": "Calcule o intervalo e retire a pausa.",
    "wrongHint": "Calcule o intervalo e retire a pausa.",
    "explain": "O intervalo é 2h45; menos 15 min = 2h30. Resposta: 2h30.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15log_s2_16",
    "text": "Se 1º de março é domingo, qual é o dia da semana de 20 de março do mesmo ano?",
    "options": [
     "Sexta-feira",
     "Quinta-feira",
     "Sábado",
     "Domingo",
     "Terça-feira"
    ],
    "answer": 0,
    "hint": "A diferença entre os números das datas é 19.",
    "wrongHint": "A diferença entre os números das datas é 19.",
    "explain": "19 deixa resto 5 na divisão por 7; domingo + 5 = sexta. Resposta: Sexta-feira.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {"id": "r7p12_w4d15log_s2_17", "text": "Um aviso é emitido a cada 45 minutos. O primeiro foi emitido às 8h. A que horas sai o quinto aviso?", "options": ["11h45", "11h00", "10h15", "12h00", "09h45"], "answer": 1, "hint": "O primeiro aviso ocorre no instante inicial.", "wrongHint": "O primeiro aviso ocorre no instante inicial.", "explain": "O primeiro aviso é no instante inicial, 8h. O quinto ocorre após quatro intervalos de 45 min: 4×45=180 min=3h. Logo, 11h00.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {"id": "r7p12_w4d15log_s2_18", "text": "Uma tarefa inicia na segunda às 18h e termina na quarta às 9h. Qual é a duração?", "options": ["33 horas", "24 horas", "39 horas", "48 horas", "42 horas"], "answer": 2, "hint": "Conte até terça às 18h e depois até quarta às 9h.", "wrongHint": "Conte até terça às 18h e depois até quarta às 9h.", "explain": "De segunda 18h a terça 18h passam 24 horas. De terça 18h a quarta 9h passam mais 15 horas (6 até meia-noite e 9 depois). Total: 39 horas.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {
    "id": "r7p12_w4d15log_s2_19",
    "text": "Um período de inscrição inclui os dias 27, 28, 29 e 30 de um mês de 30 dias e os dias 1 a 3 do mês seguinte. Quantos dias inclui?",
    "options": [
     "6",
     "8",
     "5",
     "7",
     "9"
    ],
    "answer": 3,
    "hint": "Conte as datas incluídas de cada mês separadamente.",
    "wrongHint": "Conte as datas incluídas de cada mês separadamente.",
    "explain": "Quatro dias no primeiro mês e três no seguinte: 7. Resposta: 7.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d15eng/s1": {
  "content": [
   "Inferência textual — Inferir é concluir algo apoiado por pistas do texto, sem acrescentar fatos sem evidência.",
   "However — contraste — However introduz ressalva ou contraste: “The form is short. However, it is mandatory.”",
   "Although — concessão — Although significa embora; uma situação ocorre apesar de outra.",
   "Yet e but — Conectores que podem indicar contraste; identifique a oposição no contexto.",
   "Inferência: localize as pistas e não extrapole o texto. Marcadores de contraste (but, yet, nevertheless, still, while em certos usos) ligam ideias que divergem. Modal may expressa possibilidade; only restringe o grupo ou condição."
  ],
  "questions": [
   {
    "id": "r7w4_w4d15eng_s1_1",
    "text": "Leia: “The office is closed today. Requests will be processed tomorrow.” Quando os pedidos serão processados, segundo o texto?",
    "options": [
     "Todos os pedidos foram negados",
     "Os pedidos serão processados amanhã",
     "Os pedidos foram processados hoje",
     "Apenas pedidos em papel serão aceitos",
     "O setor encerrou permanentemente"
    ],
    "answer": 1,
    "hint": "Use o contraste entre today e tomorrow.",
    "wrongHint": "Use o contraste entre today e tomorrow.",
    "explain": "Will be processed tomorrow informa que os pedidos serão processados amanhã. O texto não diz se havia um prazo anterior.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d15eng_s1_2",
    "text": "Leia: “The form is short. However, it is mandatory.” Qual relação however estabelece entre as frases?",
    "options": [
     "Contraste",
     "Finalidade",
     "Condição",
     "Enumeração",
     "Causa"
    ],
    "answer": 0,
    "hint": "A segunda frase limita uma expectativa criada pela primeira.",
    "wrongHint": "A segunda frase limita uma expectativa criada pela primeira.",
    "explain": "However introduz ressalva ou contraste: “The form is short. However, it is mandatory.”",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d15eng_s1_3",
    "text": "“Although it was late, the team completed the report.” Qual interpretação é adequada?",
    "options": [
     "A equipe só concluiria amanhã",
     "Apesar do horário, a equipe concluiu o relatório",
     "O atraso impediu o trabalho",
     "A equipe concluiu porque era cedo",
     "O relatório ficou incompleto"
    ],
    "answer": 1,
    "hint": "Procure a ideia de obstáculo superado.",
    "wrongHint": "Procure a ideia de obstáculo superado.",
    "explain": "Although significa embora; uma situação ocorre apesar de outra.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s1_20",
    "text": "“The library is open to visitors, but only registered users can borrow books.” O que se pode inferir?",
    "options": [
     "Todos os visitantes podem levar livros.",
     "A biblioteca está fechada a visitantes.",
     "Nenhum usuário registrado pode levar livros.",
     "O cadastro é proibido.",
     "Visitantes podem entrar, mas apenas cadastrados podem tomar livros emprestados."
    ],
    "answer": 4,
    "hint": "But introduz uma restrição; only limita quem pode emprestar.",
    "wrongHint": "But introduz uma restrição; only limita quem pode emprestar.",
    "explain": "Borrow significa tomar emprestado; lend significa emprestar. O texto permite a visita e restringe o empréstimo a usuários registrados.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s1_21",
    "text": "“The printer is old; nevertheless, it works reliably.” Qual é a função de nevertheless?",
    "options": [
     "Marcar contraste com uma expectativa",
     "Apresentar causa",
     "Ordenar eventos cronologicamente",
     "Introduzir finalidade",
     "Acrescentar exemplo equivalente"
    ],
    "answer": 0,
    "hint": "O bom funcionamento contrasta com a expectativa associada à idade.",
    "wrongHint": "O bom funcionamento contrasta com a expectativa associada à idade.",
    "explain": "Nevertheless equivale a mesmo assim ou contudo.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s1_22",
    "text": "“The instructions were clear. Still, some applicants submitted incomplete forms.” Qual leitura é correta?",
    "options": [
     "As instruções eram necessariamente incompreensíveis.",
     "Houve formulários incompletos apesar da clareza das instruções.",
     "Todos enviaram formulários completos.",
     "Os formulários foram enviados antes das instruções.",
     "Nenhum candidato leu as instruções."
    ],
    "answer": 1,
    "hint": "Still, no início da segunda frase, marca ressalva.",
    "wrongHint": "Still, no início da segunda frase, marca ressalva.",
    "explain": "O trecho contrasta as instruções claras com o resultado observado.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s1_23",
    "text": "“While the main office opens at eight, the help desk starts at nine.” Neste contexto, while estabelece:",
    "options": [
     "Causa do atraso",
     "Finalidade do atendimento",
     "Contraste entre horários",
     "Conclusão lógica",
     "Condição suficiente"
    ],
    "answer": 2,
    "hint": "As duas orações comparam horários distintos.",
    "wrongHint": "As duas orações comparam horários distintos.",
    "explain": "While pode significar enquanto ou ao passo que; aqui estabelece contraste.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s1_24",
    "text": "“Applications received after Friday will not be considered.” Qual afirmação é sustentada?",
    "options": [
     "Toda inscrição recebida até sexta será aprovada.",
     "Sexta-feira é feriado.",
     "O prazo termina na quinta.",
     "Inscrições recebidas após sexta-feira serão desconsideradas.",
     "Todas as inscrições já foram avaliadas."
    ],
    "answer": 3,
    "hint": "Separe recebimento no prazo de aprovação.",
    "wrongHint": "Separe recebimento no prazo de aprovação.",
    "explain": "O texto informa exclusão das inscrições tardias, não aprovação automática das demais.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s1_25",
    "text": "“The report is brief, yet it covers all the required topics.” Qual expressão traduz melhor yet?",
    "options": [
     "Por isso",
     "Porque",
     "Antes de",
     "A menos que",
     "Contudo"
    ],
    "answer": 4,
    "hint": "Identifique a oposição entre brevidade e abrangência.",
    "wrongHint": "Identifique a oposição entre brevidade e abrangência.",
    "explain": "Yet conecta duas características em contraste.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s1_26",
    "text": "“The system may be unavailable during maintenance.” Qual inferência é legítima?",
    "options": [
     "Existe possibilidade de indisponibilidade durante a manutenção.",
     "O sistema certamente ficará indisponível o dia inteiro.",
     "A manutenção foi cancelada.",
     "O sistema nunca ficará indisponível.",
     "Todos os dados serão perdidos."
    ],
    "answer": 0,
    "hint": "May indica possibilidade, não certeza.",
    "wrongHint": "May indica possibilidade, não certeza.",
    "explain": "O modal may limita a afirmação à possibilidade.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d15eng/s2": {
  "content": [
   "Because — causa — Because apresenta razão. Em “The event was postponed because of rain”, a chuva é a causa.",
   "Therefore — consequência — Therefore introduz consequência ou conclusão. Ex.: “The file was damaged; therefore, we sent a new copy.”",
   "Referência pronominal — Pronomes retomam referentes conforme contexto e concordância.",
   "Since e as — Podem introduzir causa; since também indica tempo conforme o contexto.",
   "Despite e in spite of — Introduzem concessão, normalmente seguidos de nome ou gerúndio.",
   "Conectores: consequently (resultado), since (causa ou tempo), otherwise (caso contrário), in addition/moreover (adição), so that (finalidade), unless (condição negativa). Traduza a relação antes de traduzir palavra por palavra."
  ],
  "questions": [
   {
    "id": "r7w4_w4d15eng_s2_1",
    "text": "Leia: “The event was postponed because of rain.” Qual fato motivou o adiamento?",
    "options": [
     "The schedule",
     "Rain",
     "The event",
     "The attendees",
     "The venue"
    ],
    "answer": 1,
    "hint": "Identifique a expressão depois de because of.",
    "wrongHint": "Identifique a expressão depois de because of.",
    "explain": "Because apresenta razão. Em “The event was postponed because of rain”, a chuva é a causa.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d15eng_s2_2",
    "text": "Leia: “The file was damaged; therefore, we sent a new copy.” Qual relação therefore expressa?",
    "options": [
     "Oposição",
     "Consequência",
     "Concessão",
     "Alternância",
     "Comparação"
    ],
    "answer": 1,
    "hint": "O segundo fato decorre do primeiro.",
    "wrongHint": "O segundo fato decorre do primeiro.",
    "explain": "Therefore introduz consequência ou conclusão. Ex.: “The file was damaged; therefore, we sent a new copy.”",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d15eng_s2_3",
    "text": "“The students received their certificates. They thanked the staff.” A quem They se refere?",
    "options": [
     "The event",
     "The certificates",
     "The students",
     "The staff",
     "The office"
    ],
    "answer": 2,
    "hint": "Procure o referente plural que pode agradecer.",
    "wrongHint": "Procure o referente plural que pode agradecer.",
    "explain": "Pronomes retomam referentes conforme contexto e concordância.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s2_27",
    "text": "“The server failed; consequently, the office extended the deadline.” Qual relação consequently expressa?",
    "options": [
     "Concessão",
     "Consequência",
     "Simultaneidade",
     "Alternativa",
     "Exemplificação"
    ],
    "answer": 1,
    "hint": "O segundo evento decorre do primeiro.",
    "wrongHint": "O segundo evento decorre do primeiro.",
    "explain": "Consequently equivale a consequentemente.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s2_28",
    "text": "“Since the document was incomplete, the team requested a new copy.” Neste contexto, since introduz:",
    "options": [
     "Tempo inicial",
     "Comparação",
     "Causa",
     "Concessão",
     "Condição negativa"
    ],
    "answer": 2,
    "hint": "A incompletude explica o pedido.",
    "wrongHint": "A incompletude explica o pedido.",
    "explain": "Since pode indicar tempo, mas aqui equivale a because.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s2_29",
    "text": "“Bring your ID; otherwise, you may be denied entry.” Qual leitura está correta?",
    "options": [
     "A identidade é desnecessária.",
     "A entrada será sempre negada.",
     "O documento já foi entregue.",
     "Caso contrário, a entrada poderá ser negada.",
     "A entrada é garantida sem identidade."
    ],
    "answer": 3,
    "hint": "Otherwise significa caso contrário.",
    "wrongHint": "Otherwise significa caso contrário.",
    "explain": "O trecho relaciona a falta do documento a uma possível consequência.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s2_30",
    "text": "“In addition to the form, applicants must submit a photo.” O que é exigido?",
    "options": [
     "Apenas foto",
     "Apenas formulário",
     "Formulário ou foto, à escolha",
     "Nenhum dos dois",
     "Formulário e foto"
    ],
    "answer": 4,
    "hint": "In addition to significa além de.",
    "wrongHint": "In addition to significa além de.",
    "explain": "A expressão adiciona uma exigência, não substitui a primeira.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s2_31",
    "text": "“The deadline was extended so that more students could apply.” Qual é a relação de so that?",
    "options": [
     "Finalidade",
     "Contraste",
     "Causa anterior",
     "Condição negativa",
     "Exemplificação"
    ],
    "answer": 0,
    "hint": "Pergunte para quê o prazo foi prorrogado.",
    "wrongHint": "Pergunte para quê o prazo foi prorrogado.",
    "explain": "So that indica o objetivo da prorrogação.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s2_32",
    "text": "“Unless the payment is confirmed, the application will remain pending.” Qual condição mantém a inscrição pendente?",
    "options": [
     "O pagamento ser confirmado.",
     "O pagamento não ser confirmado.",
     "A inscrição ser aprovada.",
     "O prazo ser ampliado.",
     "O formulário ser publicado."
    ],
    "answer": 1,
    "hint": "Unless equivale a if not.",
    "wrongHint": "Unless equivale a if not.",
    "explain": "A ausência de confirmação mantém a pendência.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p12_w4d15eng_s2_33",
    "text": "“The course is free. Moreover, learning materials are provided.” Qual função de moreover?",
    "options": [
     "Expressar oposição",
     "Marcar condição",
     "Adicionar informação",
     "Indicar causa",
     "Estabelecer limite temporal"
    ],
    "answer": 2,
    "hint": "Moreover equivale a além disso.",
    "wrongHint": "Moreover equivale a além disso.",
    "explain": "Acrescenta outro benefício ao fato de o curso ser gratuito.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d16ps/s1": {
  "content": [
   "Pixels e dimensões — Raster é uma grade de pixels. Uma imagem de 3000 × 2000 tem seis milhões de pixels; o tamanho físico depende do PPI de saída.",
   "Reamostragem — Altera o número de pixels por interpolação ou descarte. Aumentar pixels não recupera automaticamente detalhes inexistentes.",
   "PPI e DPI — PPI mede densidade de pixels da imagem; DPI mede pontos do dispositivo de impressão. Não são conceitos rigorosamente idênticos.",
   "Dimensões e proporção — Dimensões são largura e altura em pixels; proporção 3:2 significa largura 1,5 vez a altura.",
   "Resolução efetiva e histograma — Divida a dimensão em pixels pela medida em polegadas para obter o PPI de saída. O histograma representa a distribuição tonal; acúmulos nos limites podem indicar perda de gradações. Canais RGB representam componentes de cor."
  ],
  "questions": [
   {
    "id": "r7w4_w4d16ps_s1_1",
    "text": "Sem reamostragem, uma imagem de 3000 pixels de largura a 300 ppi terá qual largura impressa?",
    "options": [
     "100 polegadas",
     "30 polegadas",
     "1 polegada",
     "10 polegadas",
     "300 polegadas"
    ],
    "answer": 3,
    "hint": "Divida pixels por pixels por polegada.",
    "wrongHint": "Divida pixels por pixels por polegada.",
    "explain": "Largura impressa = quantidade de pixels ÷ densidade de saída. 3000 ÷ 300 = 10 polegadas (25,4 cm), sem reamostrar a imagem.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d16ps_s1_2",
    "text": "Ao ampliar uma foto pequena por interpolação, o que ocorre?",
    "options": [
     "A resolução óptica da câmera aumenta",
     "A compressão deixa de existir",
     "Novos pixels são estimados",
     "Detalhe original perdido é sempre recuperado",
     "A imagem vira vetor"
    ],
    "answer": 2,
    "hint": "Diferencie estimativa digital e captura.",
    "wrongHint": "Diferencie estimativa digital e captura.",
    "explain": "A interpolação estima valores para novos pixels com base nos dados da imagem. Aumenta suas dimensões em pixels, mas não garante a recuperação de detalhes que a captura original não registrou.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d16ps_s1_3",
    "text": "Qual unidade indica densidade de pixels no tamanho físico da imagem?",
    "options": [
     "Kelvin",
     "DPI de impressora",
     "PPI",
     "FPS",
     "Megabyte"
    ],
    "answer": 2,
    "hint": "Leia a unidade por extenso.",
    "wrongHint": "Leia a unidade por extenso.",
    "explain": "PPI mede densidade de pixels da imagem; DPI mede pontos do dispositivo de impressão. Não são conceitos rigorosamente idênticos. Resposta: PPI.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s1_1",
    "text": "Uma foto de 2400 × 1800 pixels será impressa com 12 polegadas de largura, sem alterar a proporção. Qual será a resolução efetiva?",
    "options": [
     "200 ppi",
     "150 ppi",
     "300 ppi",
     "600 ppi",
     "12 ppi"
    ],
    "answer": 0,
    "hint": "Divida a largura em pixels pela largura em polegadas.",
    "wrongHint": "Divida a largura em pixels pela largura em polegadas.",
    "explain": "2400 ÷ 12 = 200 ppi; a altura será de 9 polegadas.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s1_2",
    "text": "Uma fotografia de 4000 × 3000 pixels é reduzida para 2000 × 1500 pixels. Qual fração do número original de pixels permanece?",
    "options": [
     "Metade",
     "Três quartos",
     "Um quarto",
     "Um oitavo",
     "O mesmo número"
    ],
    "answer": 2,
    "hint": "Compare os produtos das duas dimensões.",
    "wrongHint": "Compare os produtos das duas dimensões.",
    "explain": "12 milhões de pixels passam a 3 milhões; cada dimensão cai pela metade, mas a área cai a um quarto.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s1_3",
    "text": "Ao analisar o histograma de uma foto, observa-se grande acúmulo de pixels no extremo direito. Qual problema merece investigação?",
    "options": [
     "Subexposição exclusivamente nas sombras",
     "Ausência de canal alfa",
     "Incompatibilidade entre camadas vetoriais",
     "Resolução insuficiente em ppi",
     "Perda de detalhes nas altas luzes por saturação tonal"
    ],
    "answer": 4,
    "hint": "O extremo direito representa os valores mais claros.",
    "wrongHint": "O extremo direito representa os valores mais claros.",
    "explain": "O acúmulo no extremo direito pode indicar recorte tonal das altas luzes, mas uma imagem intencionalmente clara também pode concentrar pixels nessa região. Inspecione os canais e a imagem para confirmar perda de detalhe.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Adobe Photoshop — documentação oficial",
    "sourceUrl": "https://helpx.adobe.com/photoshop/desktop/adjust-color/color-corrections/use-the-histogram-panel.html"
   },
   {
    "id": "r7p13_w4d16ps_s1_4",
    "text": "Qual é a principal função dos canais RGB em uma imagem colorida?",
    "options": [
     "Armazenar três versões completas da foto",
     "Representar as intensidades de vermelho, verde e azul",
     "Controlar exclusivamente a opacidade global",
     "Definir a resolução física de impressão",
     "Substituir as camadas de texto"
    ],
    "answer": 1,
    "hint": "Cada canal representa uma componente de cor.",
    "wrongHint": "Cada canal representa uma componente de cor.",
    "explain": "Os três canais registram componentes aditivas; sua combinação forma as cores da imagem RGB.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d16ps/s2": {
  "content": [
   "Camadas — Organizam elementos independentes em uma composição. A ordem influencia o que aparece sobre o quê.",
   "Máscaras de camada — Em máscara usual, preto oculta, branco revela e cinza revela parcialmente, sem apagar o conteúdo original.",
   "Camadas de ajuste — Aplicam correções de cor ou tonalidade de forma reversível e podem ser limitadas por máscaras.",
   "Opacidade — Define contribuição visual da camada; 0% torna-a invisível.",
   "Objeto inteligente — Preserva dados de origem para transformações e filtros compatíveis não destrutivos.",
   "Edição reversível — Máscara de camada controla visibilidade; máscara de corte limita a camada superior à base. Objetos inteligentes permitem filtros compatíveis reajustáveis. Em Níveis, monitore os extremos para não perder detalhes."
  ],
  "questions": [
   {
    "id": "r7w4_w4d16ps_s2_1",
    "text": "Para reposicionar um título sem alterar a fotografia de fundo, o ideal é:",
    "options": [
     "Achatar todas as camadas antes",
     "Manter o título em camada separada",
     "Apagar o fundo",
     "Reduzir o fundo a um pixel",
     "Salvar apenas JPEG"
    ],
    "answer": 1,
    "hint": "A edição deve atingir somente o título.",
    "wrongHint": "A edição deve atingir somente o título.",
    "explain": "Organizam elementos independentes em uma composição. A ordem influencia o que aparece sobre o quê. Resposta: Manter o título em camada separada.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d16ps_s2_2",
    "text": "Em uma máscara de camada convencional do Photoshop, com densidade de 100%, qual cor oculta totalmente a camada naquela região?",
    "options": [
     "Cinza médio",
     "Vermelho",
     "Branco",
     "Preto",
     "Azul"
    ],
    "answer": 3,
    "hint": "Pense em visibilidade, não cor do objeto.",
    "wrongHint": "Pense em visibilidade, não cor do objeto.",
    "explain": "Preto oculta, branco revela e cinza produz visibilidade parcial. O conteúdo da camada não é apagado; parâmetros como densidade e difusão podem modificar a ação da máscara.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d16ps_s2_3",
    "text": "Para corrigir contraste e permitir alteração futura, use:",
    "options": [
     "Aplicar Curvas diretamente aos pixels da única camada",
     "Aplicar Níveis diretamente à camada original",
     "Achatar as camadas após corrigir o contraste",
     "Camada de ajuste de curvas",
     "Exportar o ajuste como JPEG e descartar a matriz"
    ],
    "answer": 3,
    "hint": "Prefira ajuste não destrutivo.",
    "wrongHint": "Prefira ajuste não destrutivo.",
    "explain": "Uma camada de ajuste de Curvas mantém os parâmetros de correção editáveis, sem gravar a transformação diretamente nos pixels de origem. Pode ser limitada por máscara ou recorte.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s2_1",
    "text": "Uma camada de ajuste deve afetar apenas a fotografia imediatamente abaixo dela, sem alterar o fundo. Qual recurso é indicado?",
    "options": [
     "Achatar a composição",
     "Alterar o perfil de cor do documento",
     "Reduzir a opacidade de todas as camadas",
     "Máscara de corte na camada de ajuste",
     "Desativar a visibilidade do fundo"
    ],
    "answer": 3,
    "hint": "Restrinja o ajuste à camada-base.",
    "wrongHint": "Restrinja o ajuste à camada-base.",
    "explain": "Vincule a camada de ajuste à fotografia abaixo por máscara de corte, para limitar seu alcance à camada-base. Uma máscara de camada comum define regiões espaciais de aplicação, não necessariamente o vínculo com a camada inferior.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Adobe Photoshop — documentação oficial",
    "sourceUrl": "https://helpx.adobe.com/photoshop/desktop/adjust-color/color-corrections/apply-color-adjustments-with-adjustments-panel.html"
   },
   {
    "id": "r7p13_w4d16ps_s2_2",
    "text": "Para aplicar um desfoque que possa ser reajustado depois, sem modificar permanentemente os pixels de origem, qual fluxo é adequado?",
    "options": [
     "Converter a camada em objeto inteligente e aplicar filtro inteligente compatível",
     "Aplicar desfoque diretamente e achatar",
     "Exportar em JPEG antes de aplicar o filtro",
     "Duplicar a imagem e apagar a camada original",
     "Rasterizar todas as camadas de texto"
    ],
    "answer": 0,
    "hint": "Procure um recurso que permita reabrir os parâmetros do filtro.",
    "wrongHint": "Procure um recurso que permita reabrir os parâmetros do filtro.",
    "explain": "Filtros inteligentes compatíveis podem ser editados ou desativados posteriormente no objeto inteligente.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s2_3",
    "text": "Em uma máscara de camada, uma transição gradual do preto para o branco produz qual efeito?",
    "options": [
     "Conversão automática em escala de cinza da foto",
     "Alteração da resolução do documento",
     "Visibilidade progressiva do conteúdo mascarado",
     "Fusão permanente entre todas as camadas",
     "Seleção exclusiva de contornos vetoriais"
    ],
    "answer": 2,
    "hint": "Tons intermediários controlam a visibilidade.",
    "wrongHint": "Tons intermediários controlam a visibilidade.",
    "explain": "A máscara controla quanto da camada aparece. Tons intermediários produzem uma revelação parcial, sem apagar os pixels originais.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s2_4",
    "text": "Ao usar Níveis, qual é a consequência possível de deslocar excessivamente os pontos de entrada preto e branco?",
    "options": [
     "Aumentar a quantidade original de pixels",
     "Adicionar automaticamente transparência alfa",
     "Converter texto em vetor",
     "Preservar obrigatoriamente todos os detalhes tonais",
     "Perder gradações nas sombras e nas altas luzes"
    ],
    "answer": 4,
    "hint": "Pense nos valores que são comprimidos nos extremos.",
    "wrongHint": "Pense nos valores que são comprimidos nos extremos.",
    "explain": "Valores mapeados aos limites podem perder distinção tonal. Confira o histograma e a imagem antes de finalizar.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Adobe Photoshop — documentação oficial",
    "sourceUrl": "https://helpx.adobe.com/photoshop/desktop/adjust-color/color-corrections/adjust-levels-in-an-image.html"
   }
  ]
 },
 "w4d16ps/s3": {
  "content": [
   "PSD e arquivo editável — PSD preserva camadas e recursos de edição compatíveis. Arquivo de entrega pode ser uma cópia exportada.",
   "JPEG e PNG — JPEG normalmente tem perdas e não oferece transparência alfa convencional; PNG usa compressão sem perdas e pode ter alfa.",
   "Fluxo não destrutivo — Preserve o original, trabalhe em cópia com camadas e exporte conforme finalidade; revise cor, nitidez, dimensões e acessibilidade.",
   "TIFF — Formato de imagem raster com opções de compressão e uso em fluxos gráficos.",
   "Exportação — Preserve o PSD como matriz e gere cópias JPEG ou PNG de acordo com o destino. Para web, considere sRGB e dimensões em pixels; para transparência, use um formato compatível com alfa."
  ],
  "questions": [
   {
    "id": "r7w4_w4d16ps_s3_1",
    "text": "Qual formato é mais adequado para entregar matriz com camadas editáveis do Photoshop?",
    "options": [
     "PNG achatado",
     "BMP",
     "GIF",
     "PSD",
     "JPEG"
    ],
    "answer": 3,
    "hint": "Procure o formato de trabalho do programa.",
    "wrongHint": "Procure o formato de trabalho do programa.",
    "explain": "PSD preserva camadas e recursos de edição compatíveis. Arquivo de entrega pode ser uma cópia exportada. Resposta: PSD.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d16ps_s3_2",
    "text": "Para exportar um recorte raster com transparência alfa para uso comum em navegadores, qual opção é adequada?",
    "options": [
     "PNG",
     "JPEG convencional",
     "BMP de 24 bits sem alfa",
     "PNG exportado sobre fundo opaco",
     "TIFF achatado sem canal alfa"
    ],
    "answer": 0,
    "hint": "A transparência é requisito da saída.",
    "wrongHint": "A transparência é requisito da saída.",
    "explain": "PNG admite canal alfa e compressão sem perdas. Exporte com a transparência ativada; JPEG convencional não oferece canal alfa. O formato PNG por si só não garante que a imagem exportada esteja transparente.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d16ps_s3_3",
    "text": "Qual prática protege a matriz ao produzir versões para redes sociais?",
    "options": [
     "Sobrescrever o original a cada exportação",
     "Achatar antes de qualquer ajuste",
     "Renomear arquivos sem verificar formato",
     "Salvar cópia editável e exportar derivados",
     "Reduzir a única matriz ao menor tamanho"
    ],
    "answer": 3,
    "hint": "Separe matriz e derivados.",
    "wrongHint": "Separe matriz e derivados.",
    "explain": "Preserve o original, trabalhe em cópia com camadas e exporte conforme finalidade; revise cor, nitidez, dimensões e acessibilidade. Resposta: Salvar cópia editável e exportar derivados.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s3_1",
    "text": "Uma foto será publicada como JPEG e continuará sendo editada ao longo do projeto. Qual procedimento evita perdas acumuladas?",
    "options": [
     "Reabrir e recomprimir o JPEG a cada ajuste",
     "Manter a matriz editável e gerar cada JPEG a partir dela",
     "Converter o JPEG para BMP e presumir recuperação dos detalhes",
     "Aumentar o ppi de cada JPEG sem reamostrar",
     "Achatar a matriz e guardar apenas a última exportação"
    ],
    "answer": 1,
    "hint": "Evite ciclos sucessivos de compressão com perdas.",
    "wrongHint": "Evite ciclos sucessivos de compressão com perdas.",
    "explain": "O JPEG pode perder informação a cada nova compressão. A matriz editável serve de fonte para novas exportações.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s3_2",
    "text": "Ao preparar uma peça RGB para uso em navegadores comuns, qual prática favorece a consistência das cores?",
    "options": [
     "Atribuir qualquer perfil sem verificar as cores",
     "Eliminar todos os canais de cor",
     "Converter obrigatoriamente para CMYK",
     "Converter a cópia para sRGB e incorporar o perfil quando possível",
     "Aumentar a profundidade de bits sem considerar o formato final"
    ],
    "answer": 3,
    "hint": "Considere o perfil mais amplamente usado na web.",
    "wrongHint": "Considere o perfil mais amplamente usado na web.",
    "explain": "Converter para sRGB recalcula os valores para conservar a aparência tanto quanto possível no espaço de destino. Atribuir perfil muda a interpretação dos mesmos valores. Incorpore o perfil quando o formato e a plataforma permitirem; cores fora do gamut podem sofrer alteração.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p13_w4d16ps_s3_3",
    "text": "Ao editar gradientes e fazer correções tonais intensas, qual vantagem pode oferecer uma matriz de 16 bits por canal em comparação com uma de 8 bits por canal?",
    "options": [
     "Maior quantidade de níveis tonais disponíveis, reduzindo o risco de faixas visíveis",
     "Maior resolução espacial sem reamostragem",
     "Conversão automática da imagem em vetor",
     "Garantia de arquivos menores",
     "Eliminação da necessidade de perfis de cor"
    ],
    "answer": 0,
    "hint": "Diferencie profundidade de bits de dimensões em pixels.",
    "wrongHint": "Diferencie profundidade de bits de dimensões em pixels.",
    "explain": "Uma profundidade maior permite representar mais níveis por canal. Isso favorece ajustes e gradações suaves, mas não aumenta a resolução espacial nem recupera detalhes ausentes.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d16cor/s1": {
  "content": [
   "Ofício — É correspondência oficial utilizada para comunicação administrativa. O texto precisa identificar assunto, destinatário e finalidade, conforme o modelo aplicável. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Ofício circular — É utilizado para comunicar o mesmo conteúdo a vários destinatários, respeitando o modelo oficial. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Assunto e pedido — O assunto identifica o tema; o corpo apresenta contexto e solicitação objetiva, com prazo ou referência quando necessários. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Fecho do ofício (seção 14.3, p. 63) — Use Respeitosamente para destinatário superior; Atenciosamente para igual ou inferior. Ex.: coordenador escreve a autoridade hierarquicamente superior. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Tratamento e endereçamento (arts. 2º–4º; Manual, seção 15) — Em comunicações abrangidas pelo decreto, emprega-se senhor/senhora; o endereçamento normalmente indica o cargo, sem nome ou tratamento. Há exceções legais para a identificação e para comunicações externas específicas. Fonte: Decreto nº 9.758, de 11 de abril de 2019 (Forma de tratamento e endereçamento na Administração Pública federal).",
   "Ofício de resposta — Identifique o expediente anterior no início; em assinatura de substituição, escreva o cargo seguido de substituto em minúsculas, sem hífen. Consulte o Manual 2026, p. 64."
  ],
  "questions": [
   {
    "id": "r7w4_w4d16cor_s1_1",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Uma unidade solicita informações formais a outra autoridade. Qual documento é adequado?",
    "options": [
     "Ata deliberativa",
     "Portaria de designação",
     "Edital de concurso",
     "Resolução normativa",
     "Ofício"
    ],
    "answer": 4,
    "hint": "É comunicação, não criação de norma.",
    "wrongHint": "É comunicação, não criação de norma.",
    "explain": "É correspondência oficial utilizada para comunicação administrativa. O texto precisa identificar assunto, destinatário e finalidade, conforme o modelo aplicável. Resposta: Ofício.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d16cor_s1_2",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: O mesmo comunicado deve ser encaminhado a todos os diretores de unidade. Qual modalidade favorece a uniformidade?",
    "options": [
     "Resolução de colegiado",
     "Portaria de nomeação",
     "Ofício circular",
     "Certidão individual",
     "Ata de reunião"
    ],
    "answer": 2,
    "hint": "Considere a pluralidade de destinatários.",
    "wrongHint": "Considere a pluralidade de destinatários.",
    "explain": "É utilizado para comunicar o mesmo conteúdo a vários destinatários, respeitando o modelo oficial. Resposta: Ofício circular.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d16cor_s1_3",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Qual assunto é mais informativo para uma solicitação de dados de matrícula?",
    "options": [
     "Urgente",
     "Solicitação de dados de matrícula de 2026",
     "Assuntos diversos",
     "Sem assunto",
     "Informações gerais"
    ],
    "answer": 1,
    "hint": "O leitor deve identificar o objeto antes de abrir o texto.",
    "wrongHint": "O leitor deve identificar o objeto antes de abrir o texto.",
    "explain": "O assunto identifica o tema; o corpo apresenta contexto e solicitação objetiva, com prazo ou referência quando necessários. Resposta: Solicitação de dados de matrícula de 2026.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7norm3_07",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: Em ofício a uma autoridade hierarquicamente superior, qual fecho segue o manual?",
    "options": [
     "Sem mais para o momento.",
     "Cordialmente.",
     "Saudações acadêmicas.",
     "Respeitosamente.",
     "Atenciosamente."
    ],
    "answer": 3,
    "hint": "A escolha depende da relação hierárquica.",
    "wrongHint": "A escolha depende da relação hierárquica.",
    "explain": "Use Respeitosamente para destinatário superior; Atenciosamente para igual ou inferior. Ex.: coordenador escreve a autoridade hierarquicamente superior. Gabarito: Respeitosamente.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7norm3_08",
    "text": "Considerando Decreto nº 9.758, de 11 de abril de 2019 (Forma de tratamento e endereçamento na Administração Pública federal): Em comunicação interna ordinária entre agentes públicos federais, qual pronome de tratamento é adequado?",
    "options": [
     "Ilustríssima.",
     "Doutora, em razão do cargo.",
     "Vossa Magnificência.",
     "Senhora.",
     "Vossa Senhoria."
    ],
    "answer": 3,
    "hint": "Considere a padronização introduzida pelo decreto, independentemente da hierarquia.",
    "wrongHint": "Considere a padronização introduzida pelo decreto, independentemente da hierarquia.",
    "explain": "Em comunicações abrangidas pelo decreto, emprega-se senhor/senhora; o endereçamento normalmente indica o cargo, sem nome ou tratamento. Há exceções legais para a identificação e para comunicações externas específicas. Gabarito: Senhora.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Decreto nº 9.758, de 11 de abril de 2019 (Forma de tratamento e endereçamento na Administração Pública federal)",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/d9758.htm"
   },
   {
    "id": "r7p13_w4d16cor_s1_1",
    "text": "Uma unidade está respondendo a um ofício recebido anteriormente. Segundo o Manual de 2026, qual informação deve aparecer no início do texto?",
    "options": [
     "A titulação acadêmica do signatário",
     "O histórico completo da unidade",
     "Referência ao expediente que motivou a resposta",
     "A transcrição integral do edital de ingresso",
     "A assinatura do destinatário"
    ],
    "answer": 2,
    "hint": "Identifique a comunicação que originou a resposta.",
    "wrongHint": "Identifique a comunicação que originou a resposta.",
    "explain": "A referência inicial permite vincular a resposta ao pedido anterior e facilita o acompanhamento administrativo. Manual, p. 64.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7p13_w4d16cor_s1_2",
    "text": "Segundo a orientação do Manual de 2026, como indicar o cargo exercido em substituição na assinatura de um ofício?",
    "options": [
     "Diretor-Substituto",
     "Diretor, Substituto",
     "DIRETOR SUBSTITUTO",
     "Substituto-Diretor",
     "Diretor substituto"
    ],
    "answer": 4,
    "hint": "Observe a posição do termo e a grafia.",
    "wrongHint": "Observe a posição do termo e a grafia.",
    "explain": "O termo que indica substituição vem depois do cargo, em minúsculas e sem hífen ou vírgula entre ambos. Manual, p. 64.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   }
  ]
 },
 "w4d16cor/s2": {
  "content": [
   "Edital — Divulga regras, condições e procedimentos de uma seleção ou convocação. Permite que o público conheça critérios e prazos. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Exposição de motivos — Apresenta razões e fundamentos de uma proposta ou decisão, permitindo que a autoridade avalie sua necessidade. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Ata — Registra ocorrências, decisões e deliberações de reunião. Não substitui automaticamente ato normativo que deve ser expedido. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Nota técnica (seção 17, pp. 73–75) — Documento de análise e orientação especializada. Ex.: equipe esclarece procedimento administrativo, apresentando contexto, fundamento e recomendação. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Parecer (seção 18, pp. 76–78) — Manifestação fundamentada e consultiva sobre matéria submetida à análise. No colegiado, relator apresenta relatório e voto. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Ata — numeração e aprovação (seção 16, p. 72) — As reuniões ordinárias têm numeração contínua; a ata em si não é numerada. Atas ordinárias e extraordinárias são aprovadas na ordinária seguinte. Fonte: Manual de Atos Oficiais da UFMS, edição de 2026.",
   "Nota técnica e parecer — A análise e os métodos pertencem ao desenvolvimento da nota; o parecer fundamenta a manifestação que subsidia a decisão competente. Consulte o Manual 2026, pp. 73 e 76."
  ],
  "questions": [
   {
    "id": "r7w4_w4d16cor_s2_1",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Qual documento é apropriado para divulgar inscrições, requisitos e critérios de uma seleção pública?",
    "options": [
     "Edital",
     "Certidão de presença",
     "Portaria de designação",
     "Ofício particular",
     "Ata interna"
    ],
    "answer": 0,
    "hint": "As regras precisam ser acessíveis aos interessados.",
    "wrongHint": "As regras precisam ser acessíveis aos interessados.",
    "explain": "Divulga regras, condições e procedimentos de uma seleção ou convocação. Permite que o público conheça critérios e prazos. Resposta: Edital.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d16cor_s2_2",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Qual é a função principal de uma exposição de motivos?",
    "options": [
     "Designar automaticamente uma comissão",
     "Registrar somente votos de reunião",
     "Divulgar resultado de seleção",
     "Justificar uma proposta à autoridade competente",
     "Certificar frequência de um aluno"
    ],
    "answer": 3,
    "hint": "O nome indica explicitação das razões.",
    "wrongHint": "O nome indica explicitação das razões.",
    "explain": "Apresenta razões e fundamentos de uma proposta ou decisão, permitindo que a autoridade avalie sua necessidade. Resposta: Justificar uma proposta à autoridade competente.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d16cor_s2_3",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Uma secretaria precisa registrar as decisões de uma reunião. Qual documento é apropriado?",
    "options": [
     "Instrução normativa",
     "Ofício circular",
     "Edital",
     "Certidão de conclusão",
     "Ata"
    ],
    "answer": 4,
    "hint": "Procure o registro do que aconteceu na reunião.",
    "wrongHint": "Procure o registro do que aconteceu na reunião.",
    "explain": "Registra ocorrências, decisões e deliberações de reunião. Não substitui automaticamente ato normativo que deve ser expedido. Resposta: Ata.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7norm3_09",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: Uma área técnica precisa esclarecer divergências na aplicação de um procedimento, com fundamentos e recomendações. Qual documento melhor atende a esse objetivo?",
    "options": [
     "Portaria de nomeação.",
     "Edital de seleção.",
     "Nota técnica.",
     "Ofício de mero encaminhamento.",
     "Ata de reunião."
    ],
    "answer": 2,
    "hint": "Procure o documento que instrui a decisão por análise especializada.",
    "wrongHint": "Procure o documento que instrui a decisão por análise especializada.",
    "explain": "Documento de análise e orientação especializada. Ex.: equipe esclarece procedimento administrativo, apresentando contexto, fundamento e recomendação. Gabarito: Nota técnica.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7norm3_10",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: Um conselheiro designado relator deve apresentar opinião fundamentada e voto sobre matéria pautada. Qual documento é apropriado?",
    "options": [
     "Ofício circular.",
     "Edital.",
     "Portaria.",
     "Ata.",
     "Parecer."
    ],
    "answer": 4,
    "hint": "A função é subsidiar a decisão do colegiado, não registrar a reunião.",
    "wrongHint": "A função é subsidiar a decisão do colegiado, não registrar a reunião.",
    "explain": "Manifestação fundamentada e consultiva sobre matéria submetida à análise. No colegiado, relator apresenta relatório e voto. Gabarito: Parecer.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7norm3_11",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição de 2026: Ao iniciar novo ano, como deve proceder a secretaria com a numeração das reuniões ordinárias?",
    "options": [
     "Numerar somente as atas, não as reuniões.",
     "Prosseguir a sequência anterior.",
     "Reiniciar a contagem em um.",
     "Numerar apenas reuniões extraordinárias.",
     "Usar a data como número obrigatório da reunião."
    ],
    "answer": 1,
    "hint": "Diferencie o registro da reunião e a numeração do evento.",
    "wrongHint": "Diferencie o registro da reunião e a numeração do evento.",
    "explain": "As reuniões ordinárias têm numeração contínua; a ata em si não é numerada. Atas ordinárias e extraordinárias são aprovadas na ordinária seguinte. Gabarito: Prosseguir a sequência anterior.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição de 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7p13_w4d16cor_s2_1",
    "text": "Em uma nota técnica, em qual parte devem aparecer a análise dos dados e os métodos empregados?",
    "options": [
     "Fecho epistolar",
     "Desenvolvimento",
     "Identificação do destinatário",
     "Conclusão exclusivamente",
     "Cabeçalho institucional"
    ],
    "answer": 1,
    "hint": "Diferencie objetivo, análise e recomendação.",
    "wrongHint": "Diferencie objetivo, análise e recomendação.",
    "explain": "A introdução contextualiza o propósito, o desenvolvimento apresenta a análise e a conclusão sintetiza resultados e recomendações. Manual, p. 73.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7p13_w4d16cor_s2_2",
    "text": "No modelo de parecer de um colegiado, o relator conclui pela rejeição de uma matéria. Qual interpretação é correta?",
    "options": [
     "O relator automaticamente revoga a norma",
     "O parecer dispensa a apreciação pelo colegiado em qualquer situação",
     "A rejeição transforma o parecer em edital",
     "A conclusão fundamentada subsidia a deliberação do colegiado",
     "O relator deve omitir a fundamentação quando discordar"
    ],
    "answer": 3,
    "hint": "Diferencie manifestação do relator e deliberação do órgão.",
    "wrongHint": "Diferencie manifestação do relator e deliberação do órgão.",
    "explain": "O parecer apresenta análise e conclusão fundamentada para apreciação. Não equivale automaticamente à decisão final. Manual, p. 76.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   }
  ]
 },
 "w4d16cor/s3": {
  "content": [
   "Impessoalidade — A redação oficial atende ao interesse institucional; evita manifestações pessoais desnecessárias, mas pode ser clara e direta. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Concisão — Expressa a informação necessária sem redundâncias. Não significa excluir requisitos essenciais. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Clareza e padronização — Use termos precisos, datas inequívocas, identificação das siglas e modelo adequado. Verifique consistência entre assunto e texto. Fonte: Manual de Atos Oficiais da UFMS, edição 2026.",
   "Formalidade — Adequação ao contexto e ao padrão institucional, sem excesso de rebuscamento.",
   "Coesão — Ligação explícita entre informações, por referências e conectores adequados.",
   "Clareza e concisão — Prefira verbos diretos e referências inequívocas. Se um pronome puder remeter a dois substantivos, explicite qual deles é o referente. Consulte o Manual 2026, p. 7."
  ],
  "questions": [
   {
    "id": "r7w4_w4d16cor_s3_1",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Qual formulação é mais apropriada para um aviso institucional?",
    "options": [
     "A gente resolveu fechar isso aí.",
     "As inscrições encerram-se em 20 de dezembro.",
     "Eu acho que o prazo deveria acabar logo.",
     "Por vontade pessoal, não aceitarei inscrições.",
     "Vocês vão ter que se virar com a data."
    ],
    "answer": 1,
    "hint": "Prefira informação objetiva, sem avaliação pessoal.",
    "wrongHint": "Prefira informação objetiva, sem avaliação pessoal.",
    "explain": "A redação oficial atende ao interesse institucional; evita manifestações pessoais desnecessárias, mas pode ser clara e direta. Resposta: As inscrições encerram-se em 20 de dezembro..",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d16cor_s3_2",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Qual revisão mantém o sentido de “informamos por meio deste que o prazo foi prorrogado”?",
    "options": [
     "A prorrogação é desnecessária.",
     "Informamos que o prazo foi prorrogado.",
     "O prazo foi encerrado.",
     "O prazo talvez mude.",
     "Informamos que nada mudou."
    ],
    "answer": 1,
    "hint": "Elimine palavras redundantes, preserve a mensagem.",
    "wrongHint": "Elimine palavras redundantes, preserve a mensagem.",
    "explain": "Expressa a informação necessária sem redundâncias. Não significa excluir requisitos essenciais. Resposta: Informamos que o prazo foi prorrogado..",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7w4_w4d16cor_s3_3",
    "text": "Considerando Manual de Atos Oficiais da UFMS, edição 2026: Qual ação reduz ambiguidade em uma convocação?",
    "options": [
     "Trocar datas por expressões vagas",
     "Usar apenas “compareçam em breve”",
     "Usar siglas desconhecidas sem defini-las",
     "Omitir local e horário",
     "Indicar data, horário, local e público convocado"
    ],
    "answer": 4,
    "hint": "Imagine o que o destinatário precisa para agir.",
    "wrongHint": "Imagine o que o destinatário precisa para agir.",
    "explain": "Use termos precisos, datas inequívocas, identificação das siglas e modelo adequado. Verifique consistência entre assunto e texto. Resposta: Indicar data, horário, local e público convocado.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/manual-de-atos-e-correspondencias/"
   },
   {
    "id": "r7p13_w4d16cor_s3_1",
    "text": "Um comunicado diz: “A coordenação informou à secretaria que seu prazo terminaria na sexta-feira”. Se o prazo é da secretaria, qual redação elimina a ambiguidade?",
    "options": [
     "A coordenação informou à secretaria que o prazo da secretaria terminaria na sexta-feira.",
     "A coordenação informou-lhe que seu prazo terminaria na sexta-feira.",
     "A coordenação informou à secretaria que o prazo dela terminaria na sexta-feira.",
     "A coordenação informou à secretaria sobre seu prazo.",
     "Foi informado que seu prazo terminaria na sexta-feira."
    ],
    "answer": 0,
    "hint": "Substitua o pronome por uma referência explícita.",
    "wrongHint": "Substitua o pronome por uma referência explícita.",
    "explain": "A repetição do referente específico evita dúvida sobre a titularidade do prazo. É um recurso de clareza, não uma redundância inútil. Manual, p. 7.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   },
   {
    "id": "r7p13_w4d16cor_s3_2",
    "text": "Um servidor reescreve “Solicitamos que o setor proceda à realização do envio dos dados” como “Solicitamos que o setor envie os dados”. Qual qualidade foi aprimorada sem perda do conteúdo?",
    "options": [
     "Sigilo e publicidade",
     "Hierarquia normativa",
     "Concisão e clareza",
     "Competência administrativa",
     "Numeração e endereçamento"
    ],
    "answer": 2,
    "hint": "Compare a quantidade de palavras necessárias à mesma ação.",
    "wrongHint": "Compare a quantidade de palavras necessárias à mesma ação.",
    "explain": "A segunda redação conserva o pedido e emprega um verbo direto em lugar de uma expressão nominal extensa. Manual, p. 7.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Manual de Atos Oficiais da UFMS, edição 2026",
    "sourceUrl": "https://www.ufms.br/wp-content/uploads/2026/07/Manual-de-Atos-Oficiais-2026_Versao_Final.pdf"
   }
  ]
 },
 "w4d17reg/s1": {
  "content": [
   "Art. 2º — Conselho Universitário e calendário — O COUN aprova o calendário acadêmico de graduação e pós-graduação, distinguindo aprovação de elaboração da proposta. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Art. 2º — cursos e políticas — COUN decide sobre criação, suspensão e extinção de cursos após ouvir os conselhos acadêmicos respectivos, e estabelece políticas institucionais. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Art. 3º — Conselho Diretor — O CD exerce competências relativas à administração da instituição, conforme os dispositivos do Regimento Geral. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Art. 2 — PDI e PPI — O COUN aprova o Plano de Desenvolvimento Institucional integrado ao Projeto Pedagógico Institucional.",
   "Art. 2 — Estatuto e Regimento — O Conselho Universitário aprova os dois instrumentos gerais de organização institucional.",
   "Art. 2º, XV e art. 3º, V — criação e alteração de unidades — O Conselho Diretor manifesta-se sobre mudanças nas unidades administrativas; o Conselho Universitário aprova a medida, observada a disponibilidade de funções e cargos pertinentes. Manifestar-se é emitir posição; aprovar é deliberar. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da UFMS). https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904",
   "Compare as decisões: o COUN estabelece políticas e aprova instrumentos gerais; o CD decide matérias de gestão, inclusive relatório anual, critérios de distribuição financeira e operações imobiliárias (arts. 2º e 3º). Alienar é transferir a propriedade de um bem; permutar é trocá-lo."
  ],
  "questions": [
   {"id": "r7w4_w4d17reg_s1_1", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Qual órgão tem competência para aprovar o calendário acadêmico conforme art. 2º?", "options": ["Cograd isoladamente", "COUN", "Conselho de curso isoladamente", "CD", "Copp isoladamente"], "answer": 1, "hint": "O artigo trata da competência do Conselho Universitário.", "wrongHint": "O artigo trata da competência do Conselho Universitário.", "explain": "Art. 2º, II: aprovação final do calendário é do Coun; Cograd e Copp encaminham propostas das respectivas áreas (arts. 4º, I, e 5º, I).", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7w4_w4d17reg_s1_2", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Para aprovar a extinção de curso de graduação, qual órgão atua após ouvir o Cograd?", "options": ["Secretaria Acadêmica", "Coex", "COUN", "Copp", "CD"], "answer": 2, "hint": "O órgão ouvido não é necessariamente o que aprova.", "wrongHint": "O órgão ouvido não é necessariamente o que aprova.", "explain": "Art. 2º, V: o Coun decide a extinção; o Cograd emite manifestação acadêmica prévia. O mesmo fluxo se aplica à criação e à suspensão.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7w4_w4d17reg_s1_3", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Qual conselho tem atuação central nas matérias administrativas e de gestão de recursos?", "options": ["Cograd", "Coex", "CD", "Copp", "Colegiado de curso"], "answer": 2, "hint": "Diferencie gestão institucional de gestão acadêmica de área.", "wrongHint": "Diferencie gestão institucional de gestão acadêmica de área.", "explain": "Art. 3º: o CD atua na gestão, incluindo orçamento, patrimônio, infraestrutura e pessoas. Não confundir o Plano de Gestão Anual (CD) com o PDI integrado ao PPI (Coun).", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7legal2_004", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da UFMS): Uma proposta de alteração de unidade administrativa foi examinada pelo Conselho Diretor. Qual órgão aprova a medida conforme o art. 2º, XV?", "options": ["Conselho Diretor, sem outra deliberação", "Conselho de Graduação", "Colegiado de Curso", "Conselho Universitário", "Pró-Reitoria de Graduação"], "answer": 3, "hint": "Separe a manifestação prévia da decisão de aprovação.", "wrongHint": "Separe a manifestação prévia da decisão de aprovação.", "explain": "Arts. 2º, XV, e 3º, V: o CD manifesta-se sobre a alteração; a decisão de aprovação é do Coun, respeitada a disponibilidade de cargos e funções.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da UFMS)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s1_1", "text": "A instituição pretende conceder uma distinção universitária. Qual conselho deve aprovar a outorga?", "options": ["Coex", "Copp", "CD", "COUN", "Cograd"], "answer": 3, "hint": "Distinções são matéria institucional geral.", "wrongHint": "Distinções são matéria institucional geral.", "explain": "Arts. 2º, VI, e 64: compete ao Coun aprovar a distinção; para títulos honoríficos, a norma exige dois terços dos membros.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s1_2", "text": "Qual colegiado aprova o Relatório Integrado de Gestão Anual?", "options": ["CD", "COUN", "Copp", "Coex", "Cograd"], "answer": 0, "hint": "É uma matéria de prestação de contas da gestão.", "wrongHint": "É uma matéria de prestação de contas da gestão.", "explain": "Art. 3º, I–II: o CD aprova tanto o Plano de Gestão Anual quanto o Relatório Integrado de Gestão Anual. Um planeja; o outro evidencia resultados.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s1_3", "text": "A UFMS precisa definir os critérios de distribuição financeira para suas unidades setoriais. Quem os aprova?", "options": ["CD", "Coex", "COUN", "Cograd", "Copp"], "answer": 0, "hint": "Observe a natureza financeira da decisão.", "wrongHint": "Observe a natureza financeira da decisão.", "explain": "Art. 3º, VI: a definição dos critérios de distribuição financeira às unidades setoriais é deliberada pelo CD, não por cada unidade isoladamente.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s1_4", "text": "Qual órgão autoriza a aquisição ou alienação de imóveis da UFMS?", "options": ["COUN", "Copp", "CD", "Coex", "Cograd"], "answer": 2, "hint": "Alienação significa transferência da propriedade de um bem.", "wrongHint": "Alienação significa transferência da propriedade de um bem.", "explain": "Art. 3º, VIII: o CD autoriza operações imobiliárias e a aceitação de legados e doações. A execução administrativa não substitui essa autorização.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"}
  ]
 },
 "w4d17reg/s2": {
  "content": [
   "Art. 4º — Cograd — O Cograd delibera sobre matérias acadêmicas da graduação dentro de sua competência, inclusive PPCs e regulamentação das atividades. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Copp — pesquisa e pós-graduação — O Conselho de Pesquisa e Pós-Graduação tem atribuições próprias nessa área, distintas das de graduação e extensão. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Coece — extensão, cultura e esporte — A área do Coece compreende extensão, cultura e esporte; competências específicas devem ser lidas no Regimento. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Proposição versus aprovação — Propor encaminha uma matéria; aprovar é decidir dentro da competência definida.",
   "Art. 4º, IV–VI — competências específicas do Cograd — O Cograd aprova projetos pedagógicos da graduação, manifesta-se sobre criação ou extinção de cursos e aprova alterações como turno, modalidade e vagas. A aprovação de criação de curso é do Coun, conforme art. 2º, V. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da UFMS). https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904",
   "Atenção às competências: o Copp encaminha a proposta de calendário da pós-graduação ao COUN e aprova currículos de stricto sensu e residência (art. 5º). O Coece aprova currículos de especialização e cursos de extensão e aperfeiçoamento (art. 6º). Não confunda especialização com mestrado."
  ],
  "questions": [
   {"id": "r7w4_w4d17reg_s2_1", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Qual conselho aprova projetos pedagógicos de graduação segundo art. 4º?", "options": ["Cograd", "Coex", "CD", "Copp", "Assembleia Universitária"], "answer": 0, "hint": "Identifique o nível de ensino.", "wrongHint": "Identifique o nível de ensino.", "explain": "Art. 4º, IV: o Cograd aprova o PPC de graduação. O colegiado do curso manifesta-se sobre alterações do PPC, conforme art. 16, III.", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7w4_w4d17reg_s2_2", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Qual conselho é tematicamente competente para pesquisa e pós-graduação?", "options": ["Coex", "CD", "Copp", "Conselho de unidade de graduação", "Cograd"], "answer": 2, "hint": "A sigla indica os dois campos.", "wrongHint": "A sigla indica os dois campos.", "explain": "Art. 5º: o Copp regula pesquisa e pós-graduação, aprova currículo stricto sensu e de residência e aprecia alterações acadêmicas dessa área.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7w4_w4d17reg_s2_3", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Qual órgão colegiado superior está associado a atividades de extensão, cultura e esporte?", "options": ["Cograd", "Conselho fiscal externo", "Copp", "Coex", "CD"], "answer": 3, "hint": "Reconheça a área na denominação.", "wrongHint": "Reconheça a área na denominação.", "explain": "Art. 6º: trata-se do Conselho de Extensão, Cultura e Esporte, cuja sigla institucional utilizada no portal da UFMS é Coex.", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7legal2_005", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da UFMS): A graduação pretende alterar o turno de funcionamento de um curso existente. Qual conselho possui a competência expressa para aprovar essa alteração?", "options": ["Conselho Diretor", "Conselho Universitário, nos termos do art. 4º, VI", "Conselho de Pesquisa e Pós-Graduação", "Conselho de Extensão, Cultura e Esporte", "Conselho de Graduação"], "answer": 4, "hint": "A alteração de turno não equivale à criação de um novo curso.", "wrongHint": "A alteração de turno não equivale à criação de um novo curso.", "explain": "Art. 4º, VI: alterações de turno, nomenclatura, modalidade, habilitação, vagas e integralização são do Cograd. A criação ou extinção do curso compete ao Coun.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da UFMS)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s2_1", "text": "A proposta de calendário da pós-graduação deve ser encaminhada ao COUN por qual conselho?", "options": ["Conselho de Unidade", "CD", "Cograd", "Coex", "Copp"], "answer": 4, "hint": "O nível de ensino define o conselho proponente.", "wrongHint": "O nível de ensino define o conselho proponente.", "explain": "Arts. 5º, I, e 2º, II: o Copp encaminha a proposta de calendário de pós-graduação; o Coun aprova.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s2_2", "text": "Quem aprova o regulamento e o currículo de um mestrado stricto sensu?", "options": ["Coex", "Copp", "Cograd", "COUN", "CD"], "answer": 1, "hint": "Mestrado é pós-graduação stricto sensu.", "wrongHint": "Mestrado é pós-graduação stricto sensu.", "explain": "Art. 5º, IV: o Copp aprova regulamentos e currículos de mestrados, doutorados e residências. Especialização tem tratamento distinto no art. 6º, IV.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s2_3", "text": "Uma especialização lato sensu precisa ter seu currículo aprovado. Qual conselho tem essa competência no Regimento?", "options": ["CD", "Coex", "Cograd", "Conselho Diretor e Cograd conjuntamente", "Copp"], "answer": 1, "hint": "Não confunda especialização com mestrado.", "wrongHint": "Não confunda especialização com mestrado.", "explain": "Art. 6º, IV: os currículos de especialização são competência do Conselho de Extensão, Cultura e Esporte (Coex). Não confundir com o stricto sensu e a residência, do Copp.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s2_4", "text": "Um programa de doutorado pretende alterar sua linha de pesquisa. Qual conselho aprova essa alteração?", "options": ["CD", "Cograd", "COUN exclusivamente", "Coex", "Copp"], "answer": 4, "hint": "A linha de pesquisa está ligada à pós-graduação stricto sensu.", "wrongHint": "A linha de pesquisa está ligada à pós-graduação stricto sensu.", "explain": "Art. 5º, VII: alterações de linha de pesquisa, área de concentração, vagas e nomenclatura de cursos stricto sensu são aprovadas pelo Copp.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"}
  ]
 },
 "w4d17reg/s3": {
  "content": [
   "Maioria absoluta — É o primeiro inteiro superior à metade de todos os integrantes. Para 17 membros, são 9, independentemente de quantos estejam presentes. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Maioria simples — Em uma deliberação por maioria simples entre 13 votos válidos, sem quórum especial, 7 votos favoráveis superam 6 contrários. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Competência e quórum especial — Exigências específicas de votação não são substituídas por uma regra geral. Instalação e deliberação também são conceitos distintos. Fonte: Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul).",
   "Quórum de instalação é o mínimo de pessoas para abrir uma reunião; quórum de deliberação é o mínimo de votos exigido para a decisão. Em exemplos hipotéticos, maioria absoluta de 20 membros = 11; dois terços = 14, arredondando para cima. Consulte sempre a regra específica."
  ],
  "questions": [
   {"id": "r7w4_w4d17reg_s3_1", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Um colegiado de 17 membros exige maioria absoluta para instalação. Quantos membros devem comparecer no mínimo?", "options": ["8", "9", "17", "10", "12"], "answer": 1, "hint": "Calcule metade do total e arredonde para cima.", "wrongHint": "Calcule metade do total e arredonde para cima.", "explain": "Maioria absoluta é o menor inteiro superior à metade do total. 17 ÷ 2 = 8,5; são necessários 9 presentes. Regra geral de instalação: art. 70.", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7w4_w4d17reg_s3_2", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Dos 13 votos válidos, 7 são favoráveis e 6 contrários. Sem regra especial, qual resultado corresponde à maioria simples?", "options": ["São necessários dois terços dos membros", "Há empate", "São necessários 13 votos favoráveis", "A proposta foi rejeitada por falta de unanimidade", "A proposta foi aprovada"], "answer": 4, "hint": "Compare os votos favoráveis e contrários.", "wrongHint": "Compare os votos favoráveis e contrários.", "explain": "Sete votos favoráveis superam seis contrários. Com 13 votos válidos e sem quórum especial, a maioria simples foi alcançada (art. 70).", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7w4_w4d17reg_s3_3", "text": "Considerando Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul): Um dispositivo exige dois terços dos 24 membros para determinada aprovação. Qual número mínimo de votos atende ao requisito?", "options": ["12", "18", "13", "15", "16"], "answer": 4, "hint": "Use a fração exigida sobre o total.", "wrongHint": "Use a fração exigida sobre o total.", "explain": "Dois terços de 24 = 24 × 2/3 = 16. O quórum é calculado sobre o total indicado no enunciado, não sobre os presentes.", "difficulty": "easy", "kind": "application", "type": "single_select", "sourceLabel": "Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021 (Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul)", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"},
   {"id": "r7p14_w4d17reg_s3_1", "text": "Em um exemplo hipotético, a instalação exige maioria absoluta de 20 membros e a deliberação exige dois terços de todos eles. Compare os mínimos.", "options": ["14 presentes e 11 votos favoráveis", "10 presentes e 13 votos favoráveis", "11 presentes e 13 votos favoráveis", "11 presentes e 14 votos favoráveis", "10 presentes e 14 votos favoráveis"], "answer": 3, "hint": "Calcule cada requisito separadamente e arredonde para cima quando necessário.", "wrongHint": "Calcule cada requisito separadamente e arredonde para cima quando necessário.", "explain": "Maioria absoluta de 20 = 11. Dois terços de 20 = 13,33..., arredondados para cima: 14. Instalar a sessão não significa reunir votos suficientes para aprovar a matéria.", "difficulty": "medium", "kind": "application", "type": "single_select", "sourceLabel": "Resolução 137-COUN/UFMS/2021 — Regimento Geral", "sourceUrl": "https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904"}
  ]
 },
 "w4d17ind/s1": {
  "content": [
   "Páginas-pai — Elementos comuns podem ser definidos em páginas-pai (antigas páginas-mestre), permitindo repetição e consistência.",
   "Grid e margens — Margens delimitam área útil; colunas e guias organizam alinhamentos, ritmo e relações entre elementos.",
   "Quadros encadeados — Quadros de texto podem ser ligados para o texto continuar em outra página. Texto excedente permanece sem espaço disponível.",
   "Página dupla (spread) — Conjunto de páginas visualizadas lado a lado, útil para composição editorial.",
   "Guias — Linhas auxiliares de alinhamento que não aparecem na saída final comum.",
   "Prática: use páginas-pai distintas para abertura e miolo, marcadores automáticos de página, grade de linha de base e contorno de texto. Objeto ancorado acompanha o texto. Preencher quadro proporcionalmente preserva a proporção, mas pode recortar a imagem. Margem interna fica junto à lombada."
  ],
  "questions": [
   {
    "id": "r7w4_w4d17ind_s1_1",
    "text": "Para repetir cabeçalhos em dezenas de páginas de uma revista, use:",
    "options": [
     "Páginas-pai",
     "Estilos de parágrafo sem quadros recorrentes",
     "Biblioteca de objetos inseridos manualmente em cada página",
     "Duplicação independente do cabeçalho em cada página",
     "Estilos de objeto sem estrutura recorrente de página"
    ],
    "answer": 0,
    "hint": "Procure um modelo aplicado a várias páginas.",
    "wrongHint": "Procure um modelo aplicado a várias páginas.",
    "explain": "Páginas-pai (antigas páginas-mestre) distribuem elementos recorrentes nas páginas associadas. Objetos substituídos localmente ou desvinculados podem deixar de acompanhar certas alterações da página-pai.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d17ind_s1_2",
    "text": "Qual recurso facilita manter alinhamento entre textos e fotografias em uma publicação?",
    "options": [
     "Estilos de caractere sem referências espaciais",
     "Ajuste isolado do tamanho de cada foto",
     "Alinhamento dos textos apenas dentro dos próprios quadros",
     "Grade de transparência para visualizar fundos",
     "Grid de colunas e guias"
    ],
    "answer": 4,
    "hint": "Pense na estrutura geométrica da página.",
    "wrongHint": "Pense na estrutura geométrica da página.",
    "explain": "Margens, colunas e guias oferecem referências compartilhadas de posicionamento. A grade de linha de base pode complementar esse sistema para alinhar linhas de texto.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d17ind_s1_3",
    "text": "Um texto ultrapassa o último quadro e parte não aparece. Qual solução preserva a edição?",
    "options": [
     "Exportar sem conferir",
     "Apagar automaticamente todo o texto excedente",
     "Alterar o perfil de cor",
     "Encadear outro quadro ou ajustar o espaço",
     "Converter o texto em fotografia"
    ],
    "answer": 3,
    "hint": "O problema é capacidade do quadro.",
    "wrongHint": "O problema é capacidade do quadro.",
    "explain": "Quadros de texto podem ser ligados para o texto continuar em outra página. Texto excedente permanece sem espaço disponível. Resposta: Encadear outro quadro ou ajustar o espaço.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s1_1",
    "text": "Em um catálogo, a numeração das páginas deve acompanhar automaticamente a inserção de novas páginas. Qual recurso usar?",
    "options": [
     "Número digitado manualmente em cada página",
     "Numeração incorporada em imagem",
     "Marcador de número da página atual na página-pai",
     "Estilo de caractere com dígitos fixos",
     "Nome do arquivo no painel de vínculos"
    ],
    "answer": 2,
    "hint": "Busque um marcador dinâmico, e não texto fixo.",
    "wrongHint": "Busque um marcador dinâmico, e não texto fixo.",
    "explain": "O marcador da página atual, colocado na página-pai, exibe a numeração correspondente em cada página do documento.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s1_2",
    "text": "Uma página de abertura deve ter um cabeçalho diferente das páginas comuns. Qual solução permite manter a padronização do restante?",
    "options": [
     "Remover a numeração de todas as páginas",
     "Desvincular todos os elementos de todas as páginas",
     "Editar a única página-pai para todo o catálogo",
     "Aplicar uma página-pai alternativa à abertura",
     "Transformar todo o documento em imagem"
    ],
    "answer": 3,
    "hint": "Crie uma variante reutilizável apenas onde ela é necessária.",
    "wrongHint": "Crie uma variante reutilizável apenas onde ela é necessária.",
    "explain": "Páginas-pai diferentes podem ser atribuídas a tipos de página distintos, sem mudar o padrão das demais.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s1_3",
    "text": "O texto de uma reportagem deve contornar uma fotografia irregular. Qual configuração controla essa relação?",
    "options": [
     "Contorno de texto (Text Wrap)",
     "Perfil de saída CMYK",
     "Sangria do documento",
     "Estilo de tabela",
     "Empacotamento"
    ],
    "answer": 0,
    "hint": "O recurso altera o fluxo do texto ao redor do objeto.",
    "wrongHint": "O recurso altera o fluxo do texto ao redor do objeto.",
    "explain": "O contorno de texto define a área que o texto evita em torno de um objeto, inclusive com opções de contorno.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s1_4",
    "text": "Uma legenda e sua fotografia, reunidas em um grupo, devem acompanhar um trecho da reportagem quando o texto anterior crescer. Qual recurso é adequado?",
    "options": [
     "Marcador de seção",
     "Guia de margem",
     "Imagem fixa na área de trabalho",
     "Página-pai sem vínculo com o texto",
     "Objeto ancorado ao texto"
    ],
    "answer": 4,
    "hint": "A posição precisa acompanhar o fluxo da história.",
    "wrongHint": "A posição precisa acompanhar o fluxo da história.",
    "explain": "Ancore o grupo ao ponto pertinente do texto. O objeto acompanha o deslocamento da âncora durante o refluxo; agrupar elementos sem ancorar não garante que sigam o texto.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s1_5",
    "text": "Uma revista tem colunas em que as linhas de texto precisam ficar na mesma altura. Qual recurso ajuda a alinhar as linhas de base?",
    "options": [
     "Grade de linha de base",
     "Ajuste de resolução",
     "Marcador de sangria",
     "Grade de transparência",
     "Painel de amostras"
    ],
    "answer": 0,
    "hint": "Pense no alinhamento vertical das linhas tipográficas.",
    "wrongHint": "Pense no alinhamento vertical das linhas tipográficas.",
    "explain": "A grade de linha de base define um ritmo vertical; estilos de parágrafo podem alinhar as linhas a essa grade.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s1_6",
    "text": "Uma foto tem proporção diferente da moldura. É preciso preencher toda a moldura sem deformar a imagem, aceitando recorte. Qual ajuste usar?",
    "options": [
     "Converter a imagem em texto",
     "Preencher quadro proporcionalmente",
     "Ajustar quadro ao conteúdo",
     "Ajustar conteúdo ao quadro sem manter proporção",
     "Esticar a imagem horizontalmente"
    ],
    "answer": 1,
    "hint": "Preserve a proporção e aceite excedente cortado.",
    "wrongHint": "Preserve a proporção e aceite excedente cortado.",
    "explain": "Preencher quadro proporcionalmente escala a foto para cobrir todo o quadro sem deformação, podendo recortar conteúdo. Ajustar conteúdo proporcionalmente pode deixar áreas vazias para preservar a imagem inteira.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s1_7",
    "text": "Em um livro com páginas opostas, o designer deve distinguir a margem interna da externa. Qual é a margem interna?",
    "options": [
     "A margem junto ao corte externo",
     "A margem no topo da página",
     "A margem junto à lombada",
     "A área de sangria",
     "A distância entre duas colunas"
    ],
    "answer": 2,
    "hint": "Pense no ponto em que as folhas se unem.",
    "wrongHint": "Pense no ponto em que as folhas se unem.",
    "explain": "A margem interna é a que fica junto à encadernação; pode precisar de espaço adicional conforme o acabamento.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d17ind/s2": {
  "content": [
   "Estilos de parágrafo — Controlam características de parágrafos, como fonte, espaçamento e recuos. Estilos de caractere afetam trechos selecionados.",
   "Vínculos externos — Imagens colocadas podem apontar para arquivos externos. Mudança de caminho ou conteúdo deve ser resolvida no painel de vínculos.",
   "Preflight e empacotamento — Preflight detecta problemas conforme perfil. Empacotamento reúne arquivos necessários respeitando licenças; são etapas diferentes.",
   "Estilo de caractere — Aplica formatação consistente a trecho de texto, sem substituir todo o estilo de parágrafo.",
   "Empacotamento — Reúne documento e recursos vinculados para transferência, observadas licenças de fontes.",
   "Estilos de objeto padronizam quadros; estilos de caractere formatam trechos. Opções de manutenção evitam subtítulos isolados. Sumário pode ser gerado por estilos; o recurso Livro sincroniza documentos. Exporte a sangria conforme a gráfica; para PDF digital, revise tags, ordem de leitura e textos alternativos."
  ],
  "questions": [
   {
    "id": "r7w4_w4d17ind_s2_1",
    "text": "Para alterar todos os títulos de mesmo nível de uma revista, o método mais consistente é:",
    "options": [
     "Alterar o perfil ICC",
     "Rasterizar o texto",
     "Redigitar todos os títulos",
     "Modificar o estilo de parágrafo aplicado aos títulos",
     "Editar uma única página sem aplicar estilos"
    ],
    "answer": 3,
    "hint": "Procure formatação centralizada e reutilizável.",
    "wrongHint": "Procure formatação centralizada e reutilizável.",
    "explain": "Controlam características de parágrafos, como fonte, espaçamento e recuos. Estilos de caractere afetam trechos selecionados. Resposta: Modificar o estilo de parágrafo aplicado aos títulos.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d17ind_s2_2",
    "text": "Uma foto foi movida de pasta e o aplicativo indica vínculo ausente. Qual ação é apropriada?",
    "options": [
     "Atualizar somente a miniatura sem localizar o original",
     "Relocalizar o arquivo e atualizar o vínculo",
     "Empacotar o documento deixando o vínculo ausente",
     "Substituir o arquivo por uma captura da prévia",
     "Exportar o PDF sem resolver a origem do vínculo"
    ],
    "answer": 1,
    "hint": "A referência ao arquivo precisa ser restaurada.",
    "wrongHint": "A referência ao arquivo precisa ser restaurada.",
    "explain": "No painel Vínculos, localize novamente o arquivo original quando ele tiver sido movido. Atualizar um vínculo modificado e revincular um arquivo ausente são situações distintas.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d17ind_s2_3",
    "text": "Antes da saída gráfica, qual recurso ajuda a detectar fontes ausentes e texto excedente?",
    "options": [
     "Painel Vínculos isoladamente",
     "Comando Empacotar sem análise dos avisos",
     "Preflight",
     "Prévia de separações de tinta",
     "Painel de amostras"
    ],
    "answer": 2,
    "hint": "Procure inspeção técnica prévia.",
    "wrongHint": "Procure inspeção técnica prévia.",
    "explain": "O Preflight verifica erros segundo um perfil ativo, que pode incluir fontes ausentes e texto excedente. Empacotamento reúne dependências; prévia de separações avalia tintas. Não substituem a verificação configurada.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s2_1",
    "text": "Uma palavra precisa ficar em itálico em vários parágrafos sem mudar o estilo do corpo. Qual recurso é o mais adequado?",
    "options": [
     "Estilo de tabela",
     "Configuração de sangria",
     "Página-pai",
     "Estilo de caractere",
     "Estilo de objeto"
    ],
    "answer": 3,
    "hint": "A alteração afeta somente um trecho textual.",
    "wrongHint": "A alteração afeta somente um trecho textual.",
    "explain": "O estilo de caractere define atributos de trechos, preservando a estrutura e os demais atributos do parágrafo.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s2_2",
    "text": "Um subtítulo não deve ficar isolado no fim de uma coluna. Qual configuração do estilo de parágrafo ajuda?",
    "options": [
     "Aumentar a sangria",
     "Manter com o próximo parágrafo",
     "Fixar o quadro na página-pai",
     "Remover a hifenização de todo o documento",
     "Converter todos os títulos em curvas"
    ],
    "answer": 1,
    "hint": "Procure uma regra de permanência entre parágrafos.",
    "wrongHint": "Procure uma regra de permanência entre parágrafos.",
    "explain": "As opções de manutenção (Keep Options) podem manter um título junto ao parágrafo seguinte.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s2_3",
    "text": "O sumário precisa ser recriado após a mudança de títulos e páginas. Qual estratégia permite automatizar a atualização?",
    "options": [
     "Digitar os números como parte do título",
     "Exportar todas as páginas em JPEG",
     "Gerar o sumário a partir de estilos de parágrafo",
     "Usar apenas estilos de objeto",
     "Criar um quadro de imagem para cada entrada"
    ],
    "answer": 2,
    "hint": "Os títulos precisam ter uma marcação consistente.",
    "wrongHint": "Os títulos precisam ter uma marcação consistente.",
    "explain": "O recurso de sumário coleta entradas de estilos de parágrafo selecionados e permite atualizar a lista e os números.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s2_4",
    "text": "É necessário aplicar os mesmos atributos de preenchimento, contorno e ajustes de quadro a diversas caixas. Qual recurso favorece a consistência?",
    "options": [
     "Estilo de caractere",
     "Estilo de objeto",
     "Perfil de hifenização",
     "Marcador de página atual",
     "Estilo de parágrafo"
    ],
    "answer": 1,
    "hint": "O alvo é o quadro, não seu texto.",
    "wrongHint": "O alvo é o quadro, não seu texto.",
    "explain": "Estilos de objeto reúnem atributos de quadros e outros objetos para reutilização e atualização consistente.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s2_5",
    "text": "Ao exportar um PDF para impressão com fundo até a borda, o que deve ser conferido além do tamanho final da página?",
    "options": [
     "A inclusão da sangria configurada na exportação",
     "A desativação de todos os vínculos antes da exportação",
     "A conversão do texto em JPEG de baixa resolução",
     "A substituição da sangria por margem interna",
     "A inclusão de guias internas em todas as páginas"
    ],
    "answer": 0,
    "hint": "O corte final pode ter pequena variação.",
    "wrongHint": "O corte final pode ter pequena variação.",
    "explain": "A sangria precisa existir no layout e ser incluída na exportação segundo a especificação da gráfica.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s2_6",
    "text": "Um livro dividido em vários documentos INDD precisa manter estilos e numeração coordenados. Qual recurso do InDesign foi concebido para isso?",
    "options": [
     "Arquivo de imagem TIFF",
     "Perfil ICC",
     "Painel de caracteres especiais",
     "Arquivo de livro (Book/INDB)",
     "Arquivo de amostra ASE"
    ],
    "answer": 3,
    "hint": "Pense em um contêiner de documentos independentes.",
    "wrongHint": "Pense em um contêiner de documentos independentes.",
    "explain": "O recurso Book permite organizar documentos e sincronizar estilos, além de gerenciar numeração conforme as opções escolhidas.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p14_w4d17ind_s2_7",
    "text": "Na preparação de um PDF digital acessível, qual ação contribui para a estrutura semântica do documento?",
    "options": [
     "Aplicar o mesmo nível de título a todos os parágrafos",
     "Ordenar a leitura apenas pela cor das caixas",
     "Transformar títulos em imagens sem texto alternativo",
     "Excluir as tags do PDF",
     "Associar os estilos de títulos às tags adequadas na exportação"
    ],
    "answer": 4,
    "hint": "A estrutura precisa ser interpretável por tecnologias assistivas.",
    "wrongHint": "A estrutura precisa ser interpretável por tecnologias assistivas.",
    "explain": "Mapeie estilos de títulos para níveis semânticos adequados, exporte com tags e confira a estrutura e a ordem de leitura no PDF resultante. Texto alternativo, idioma e outros requisitos também precisam ser avaliados.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d17cond/s1": {
  "content": [
   "Art. 2º — abrangência — O regulamento alcança diferentes vínculos estudantis, inclusive modalidades não presenciais e participantes definidos no dispositivo. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Art. 4º — responsabilidade — A sanção disciplinar não impede, por si só, eventual responsabilização civil ou penal, quando cabível. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Art. 5º — princípios — Os princípios do regulamento incluem respeito à dignidade, equidade, pluralismo e não discriminação. Equidade leva em conta diferenças pertinentes. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Art. 1 — finalidade — O regulamento orienta condutas para convivência organizada e respeitosa.",
   "Art. 3 — aplicação de sanções — As sanções seguem o regulamento e as demais normas institucionais pertinentes.",
   "Art. 5 — dignidade — Tratar a pessoa como titular de direitos, sem humilhação.",
   "Art. 5 — equidade — Considerar diferenças relevantes para promover tratamento justo.",
   "Art. 5 — solidariedade — Cooperar com os demais integrantes da comunidade.",
   "Art. 5 — não discriminação — Não excluir ou inferiorizar pessoas por preconceito.",
   "Art. 5 — integração social — Promover participação e convivência na comunidade.",
   "Art. 5 — paz — Priorizar resolução respeitosa e não violenta de conflitos.",
   "Art. 5 — responsabilidade — Responder por condutas e cumprir deveres.",
   "Art. 5 — democratização da educação — Favorecer participação e acesso educacional.",
   "Art. 5 — pluralismo — Respeitar diversidade de ideias e crenças, dentro das normas.",
   "O art. 2º inclui pessoas inscritas em ações institucionais, inclusive a distância e sem duração mínima. Diferencie equidade (tratamento justo considerando necessidades), pluralismo (diversidade de ideias), solidariedade (apoio mútuo) e defesa da paz (resolução não violenta)."
  ],
  "questions": [
   {
    "id": "r7w4_w4d17cond_s1_1",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Um estudante em mobilidade acadêmica está necessariamente excluído do regulamento por não ser aluno regular de graduação?",
    "options": [
     "Sim, apenas estudantes de mestrado estão abrangidos",
     "Sim, apenas pós-graduandos estão abrangidos",
     "Sim, apenas calouros estão abrangidos",
     "Sim, todo vínculo temporário está excluído",
     "Não, a mobilidade está abrangida"
    ],
    "answer": 4,
    "hint": "Observe a abrangência do art. 2º.",
    "wrongHint": "Observe a abrangência do art. 2º.",
    "explain": "O regulamento alcança diferentes vínculos estudantis, inclusive modalidades não presenciais e participantes definidos no dispositivo. Resposta: Não, a mobilidade está abrangida.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7w4_w4d17cond_s1_2",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Uma sanção acadêmica elimina automaticamente eventual responsabilidade civil pelos mesmos fatos?",
    "options": [
     "Sim, qualquer sanção extingue a responsabilidade civil",
     "Sim, desde que haja suspensão",
     "Sim, se o estudante for de graduação",
     "Sim, desde que seja advertência",
     "Não, são esferas distintas"
    ],
    "answer": 4,
    "hint": "Diferencie esferas de responsabilidade.",
    "wrongHint": "Diferencie esferas de responsabilidade.",
    "explain": "A sanção disciplinar não impede, por si só, eventual responsabilização civil ou penal, quando cabível. Resposta: Não, são esferas distintas.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7w4_w4d17cond_s1_3",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Qual atitude corresponde ao princípio de não discriminação?",
    "options": [
     "Excluir grupos por opinião legítima",
     "Restringir acesso com base em preconceitos",
     "Tratar estudantes sem distinções discriminatórias",
     "Impedir participação por origem",
     "Aplicar regras diferentes por favoritismo"
    ],
    "answer": 2,
    "hint": "O princípio protege o respeito à diversidade.",
    "wrongHint": "O princípio protege o respeito à diversidade.",
    "explain": "Os princípios do regulamento incluem respeito à dignidade, equidade, pluralismo e não discriminação. Equidade leva em conta diferenças pertinentes. Resposta: Tratar estudantes sem distinções discriminatórias.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s1_1",
    "text": "Um usuário externo inscrito em uma atividade de extensão on-line afirma que a duração de dois dias o isenta do regulamento. Qual análise está correta?",
    "options": [
     "Somente cursos de graduação presenciais são abrangidos",
     "A modalidade a distância exclui qualquer usuário externo",
     "A norma só alcança atividades com duração superior a um semestre",
     "A inscrição na atividade o inclui na abrangência da norma, independentemente da duração",
     "A regra exige matrícula em doutorado"
    ],
    "answer": 3,
    "hint": "Verifique os critérios de abrangência do art. 2º.",
    "wrongHint": "Verifique os critérios de abrangência do art. 2º.",
    "explain": "O art. 2º alcança usuários externos inscritos em ações da UFMS, inclusive a distância, sem exigir duração mínima.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s1_2",
    "text": "Em uma discussão acadêmica, participantes defendem concepções diferentes sem violar direitos. Qual princípio protege a diversidade de posições?",
    "options": [
     "Responsabilidade patrimonial",
     "Uniformidade de opiniões",
     "Hierarquia administrativa",
     "Sigilo processual",
     "Pluralismo"
    ],
    "answer": 4,
    "hint": "O conceito se relaciona à multiplicidade de ideias.",
    "wrongHint": "O conceito se relaciona à multiplicidade de ideias.",
    "explain": "Art. 5º, IX: o pluralismo protege a diversidade de concepções e crenças.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s1_3",
    "text": "Uma atividade é reorganizada para reduzir barreiras de participação de estudantes com necessidades diferentes. Qual princípio é mais diretamente exemplificado?",
    "options": [
     "Competência administrativa",
     "Equidade",
     "Hierarquia disciplinar",
     "Impessoalidade cadastral",
     "Unicidade de métodos"
    ],
    "answer": 1,
    "hint": "Tratamento justo pode exigir considerar necessidades distintas.",
    "wrongHint": "Tratamento justo pode exigir considerar necessidades distintas.",
    "explain": "Art. 5º, II: equidade orienta a busca de condições justas, considerando diferenças pertinentes.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s1_4",
    "text": "Durante um conflito entre colegas, a busca por diálogo e solução não violenta exemplifica especialmente qual princípio?",
    "options": [
     "Autonomia patrimonial",
     "Uniformidade de crenças",
     "Publicidade processual",
     "Defesa da paz",
     "Eficiência financeira"
    ],
    "answer": 3,
    "hint": "Considere a forma de resolver o conflito.",
    "wrongHint": "Considere a forma de resolver o conflito.",
    "explain": "Art. 5º, VI: a defesa da paz fundamenta uma convivência não violenta.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s1_5",
    "text": "Uma turma organiza ajuda voluntária a colegas que enfrentam dificuldades acadêmicas. Qual princípio é mais diretamente representado?",
    "options": [
     "Legalidade tributária",
     "Solidariedade",
     "Hierarquia funcional",
     "Competência recursal",
     "Sigilo acadêmico"
    ],
    "answer": 1,
    "hint": "Observe a cooperação em benefício de outras pessoas.",
    "wrongHint": "Observe a cooperação em benefício de outras pessoas.",
    "explain": "Art. 5º, III: a solidariedade orienta o apoio mútuo na comunidade.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s1_6",
    "text": "Qual alternativa descreve corretamente a relação entre o regulamento de conduta e outros normativos institucionais na aplicação de sanções?",
    "options": [
     "Devem ser observados conjuntamente quando pertinentes",
     "O estudante escolhe qual norma será aplicada",
     "A aplicação depende exclusivamente da opinião do docente",
     "O regulamento substitui toda a legislação brasileira",
     "Os demais normativos nunca podem ser considerados"
    ],
    "answer": 0,
    "hint": "Leia o art. 3º como uma regra de articulação normativa.",
    "wrongHint": "Leia o art. 3º como uma regra de articulação normativa.",
    "explain": "O art. 3º determina que as sanções sejam aplicadas segundo o regulamento e os demais normativos da UFMS.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   }
  ]
 },
 "w4d17cond/s2": {
  "content": [
   "Art. 6º — urbanidade — Urbanidade é tratamento respeitoso no convívio, inclusive na comunicação virtual institucional. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Art. 6º — dados cadastrais — Manter dados atualizados permite comunicação acadêmica e administrativa adequada. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Art. 6º — patrimônio — Zelar pelos bens institucionais e responder por danos a que der causa são deveres previstos na norma. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Art. 6, I — cumprimento de normas — Conhecer e observar regras e determinações legítimas no exercício das competências.",
   "Art. 6, II — ambientes físicos e virtuais — Respeitar as regras jurídicas e institucionais também na comunicação online e atividades externas.",
   "Art. 6º, V–IX: o estudante deve observar as restrições de consumo previstas, inclusive em transporte a serviço da UFMS; comparecer quando convocado; respeitar regras de uso e segurança dos espaços; guardar os próprios pertences e reparar danos que causar; utilizar vestimentas e proteção adequadas à atividade. Os incisos I e II abrangem atividades externas e comunicação institucional virtual nos termos da norma."
  ],
  "questions": [
   {
    "id": "r7w4_w4d17cond_s2_1",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Qual comportamento atende ao dever de urbanidade?",
    "options": [
     "Humilhar um servidor",
     "Responder a uma dúvida com agressões pessoais",
     "Manifestar discordância sem ofender o interlocutor",
     "Insultar colegas para impor opinião",
     "Divulgar ameaças em grupo institucional"
    ],
    "answer": 2,
    "hint": "Discordar não exige desrespeitar.",
    "wrongHint": "Discordar não exige desrespeitar.",
    "explain": "Urbanidade é tratamento respeitoso no convívio, inclusive na comunicação virtual institucional. Resposta: Manifestar discordância sem ofender o interlocutor.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7w4_w4d17cond_s2_2",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Um estudante alterou seu contato. Qual conduta é coerente com seu dever cadastral?",
    "options": [
     "Criar dados falsos para substituir os antigos",
     "Transferir a obrigação a outro estudante",
     "Manter deliberadamente o telefone desatualizado",
     "Atualizar os dados pelos meios institucionais",
     "Aguardar desligamento para informar"
    ],
    "answer": 3,
    "hint": "Pense na possibilidade de receber comunicações oficiais.",
    "wrongHint": "Pense na possibilidade de receber comunicações oficiais.",
    "explain": "Manter dados atualizados permite comunicação acadêmica e administrativa adequada. Resposta: Atualizar os dados pelos meios institucionais.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7w4_w4d17cond_s2_3",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Durante atividade acadêmica, qual atitude atende à conservação do patrimônio?",
    "options": [
     "Impedir registro de dano causado",
     "Utilizar os equipamentos conforme orientações e comunicar defeitos",
     "Descartar equipamento institucional sem autorização",
     "Ignorar avarias deliberadamente",
     "Retirar bens sem permissão"
    ],
    "answer": 1,
    "hint": "Preservação do bem comum orienta a resposta.",
    "wrongHint": "Preservação do bem comum orienta a resposta.",
    "explain": "Zelar pelos bens institucionais e responder por danos a que der causa são deveres previstos na norma. Resposta: Utilizar os equipamentos conforme orientações e comunicar defeitos.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s2_1",
    "text": "Um estudante é convocado formalmente para reunião de uma comissão da UFMS. Qual dever está relacionado à situação?",
    "options": [
     "Comparecer somente se a reunião for de seu curso",
     "Comparecer quando convocado",
     "Decidir unilateralmente que a convocação é facultativa",
     "Aguardar uma convocação judicial para qualquer reunião",
     "Enviar um colega sem comunicar a comissão"
    ],
    "answer": 1,
    "hint": "O art. 6º prevê comparecimento a determinados órgãos.",
    "wrongHint": "O art. 6º prevê comparecimento a determinados órgãos.",
    "explain": "Art. 6º, VI: o dever abrange o comparecimento, quando convocado, a reuniões dos órgãos indicados, inclusive comissões.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s2_2",
    "text": "Uma atividade de campo utiliza veículo a serviço da UFMS. O dever de não consumir bebidas alcoólicas previsto no art. 6º, V, abrange esse veículo?",
    "options": [
     "Sim, o dispositivo inclui veículos a serviço da UFMS",
     "Somente se o estudante for condutor",
     "Não, o dever restringe-se a salas de aula",
     "Não, transporte é sempre atividade particular",
     "Somente se o veículo estiver estacionado no campus"
    ],
    "answer": 0,
    "hint": "O local da atividade não se limita ao campus.",
    "wrongHint": "O local da atividade não se limita ao campus.",
    "explain": "O art. 6º, V, inclui veículos a serviço da instituição e localidades de atividades acadêmicas.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s2_3",
    "text": "Um estudante trabalha em laboratório que exige equipamentos de proteção individual. Qual conduta atende ao art. 6º, IX?",
    "options": [
     "Aplicar regras de vestimenta de outro laboratório sem consultar as locais",
     "Escolher qualquer vestimenta mesmo contrariando regras de segurança",
     "Usar vestimenta e proteção compatíveis com a atividade e suas regras de segurança",
     "Usar proteção apenas se houver avaliação naquele dia",
     "Substituir equipamento obrigatório por adereço pessoal"
    ],
    "answer": 2,
    "hint": "O dever diz respeito às normas do espaço e à proteção.",
    "wrongHint": "O dever diz respeito às normas do espaço e à proteção.",
    "explain": "Art. 6º, IX: a vestimenta deve respeitar as condições de uso, segurança e saúde adequadas às atividades.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s2_4",
    "text": "Em uma atividade da UFMS fora do campus, um aluno afirma que instruções legítimas da equipe não se aplicam porque a atividade é externa. Qual interpretação é correta?",
    "options": [
     "A equipe pode impor qualquer ordem desvinculada de suas funções",
     "Somente instruções de outros estudantes são vinculantes",
     "A norma vale somente no interior de prédio próprio",
     "O dever de observar instruções no exercício regular das funções alcança atividades externas",
     "Atividades externas estão fora de todas as normas"
    ],
    "answer": 3,
    "hint": "Considere o alcance e o limite da competência de quem orienta.",
    "wrongHint": "Considere o alcance e o limite da competência de quem orienta.",
    "explain": "Art. 6º, I: o dever alcança atividades internas e externas, limitado ao exercício estatutário e regimental das funções.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s2_5",
    "text": "Um estudante utiliza uma sala de uso coletivo. Qual comportamento atende especificamente ao dever de colaboração na conservação do ambiente?",
    "options": [
     "Deixar o espaço organizado e respeitar as normas de utilização",
     "Modificar instalações sem observar regras",
     "Transferir toda responsabilidade de limpeza aos demais usuários",
     "Bloquear o acesso aos materiais de uso coletivo",
     "Ignorar orientações de segurança se não houver dano visível"
    ],
    "answer": 0,
    "hint": "O inciso VII trata da manutenção e uso dos ambientes.",
    "wrongHint": "O inciso VII trata da manutenção e uso dos ambientes.",
    "explain": "Art. 6º, VII: o estudante deve observar as normas de segurança e uso e colaborar na conservação dos espaços e materiais coletivos.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s2_6",
    "text": "Sobre a guarda de pertences pessoais nas dependências da UFMS, qual responsabilidade é prevista no art. 6º, VIII?",
    "options": [
     "O estudante deve deixar objetos sem vigilância",
     "A responsabilidade é automaticamente transferida ao colega mais próximo",
     "O estudante responde pela guarda de seus pertences",
     "A norma prevê guarda obrigatória pela biblioteca",
     "A guarda é sempre integralmente atribuída à coordenação"
    ],
    "answer": 2,
    "hint": "Diferencie bens pessoais de patrimônio institucional.",
    "wrongHint": "Diferencie bens pessoais de patrimônio institucional.",
    "explain": "O inciso VIII atribui ao estudante a responsabilidade pela guarda de seus pertences, sem afastar outras responsabilidades que possam existir em situações específicas.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s2_7",
    "text": "Um estudante causa dano comprovado ao patrimônio institucional. Além de zelar pela conservação, qual dever está expressamente previsto?",
    "options": [
     "Pagar qualquer dano anterior de terceiros",
     "Transferir automaticamente o custo a toda a turma",
     "Apenas registrar o ocorrido, excluindo qualquer ressarcimento",
     "Ressarcir o dano a que deu causa",
     "Substituir o bem por outro de sua preferência sem procedimento"
    ],
    "answer": 3,
    "hint": "A norma vincula o ressarcimento ao dano causado.",
    "wrongHint": "A norma vincula o ressarcimento ao dano causado.",
    "explain": "Art. 6º, VIII: prevê ressarcimento dos danos causados pelo estudante ao patrimônio da instituição.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p14_w4d17cond_s2_8",
    "text": "Um aluno publica mensagem em ambiente virtual institucional e alega que normas jurídicas e institucionais só valem presencialmente. Qual conclusão se aplica?",
    "options": [
     "As normas também devem ser respeitadas na expressão em ambientes virtuais da UFMS",
     "A regra só se aplica a mensagens impressas",
     "A comunicação virtual exclui qualquer dever",
     "A instituição não pode estabelecer normas para ambientes virtuais",
     "Somente a identificação por nome completo torna a norma aplicável"
    ],
    "answer": 0,
    "hint": "O inciso II menciona tanto ambientes físicos quanto virtuais.",
    "wrongHint": "O inciso II menciona tanto ambientes físicos quanto virtuais.",
    "explain": "Art. 6º, II: a expressão nos ambientes virtuais da UFMS também está sujeita às normas jurídicas e institucionais aplicáveis.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   }
  ]
 },
 "w4d18log/s1": {
  "content": [
   "Tabela de restrições — Uma tabela cruza pessoas e atributos. Marque impossibilidades e confirmações sem acrescentar condições inexistentes.",
   "Exclusividade — Em associação biunívoca, cada item tem um único par e não se repete. Uma confirmação elimina alternativas correspondentes.",
   "Necessidade lógica — Conclusão necessária vale em todas as soluções compatíveis com as pistas. Uma solução possível não é necessariamente a única.",
   "Método de resolução: faça uma tabela de candidatos por atributo e risque apenas impossibilidades. Propague cada confirmação. Se duas distribuições satisfazem as pistas, não há solução única. Em uma implicação X → Y, de não Y conclui-se não X (contrapositiva), mas de Y não se conclui necessariamente X."
  ],
  "questions": [
   {"id": "r7w4_w4d18log_s1_1", "text": "Ana, Bia e Caio ocupam salas 1, 2 e 3, uma pessoa por sala. Bia está na 2 e Ana não está na 1. Onde está Caio?", "options": ["Sala 3", "Sala 2", "Não é possível concluir", "Sala 1 ou 3", "Sala 1"], "answer": 4, "hint": "Elimine primeiro a sala já ocupada.", "wrongHint": "Elimine primeiro a sala já ocupada.", "explain": "Bia ocupa a sala 2. Sobram as salas 1 e 3 para Ana e Caio. Como Ana não ocupa a 1, ela ocupa a 3 e Caio necessariamente ocupa a 1.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d18log_s1_2", "text": "Três servidores usam veículos A, B e C, sem repetição. João usa B e Maria usa A. Qual veículo resta para Rui?", "options": ["A ou B", "A", "B", "C", "Não há informação suficiente"], "answer": 3, "hint": "Retire os veículos confirmados.", "wrongHint": "Retire os veículos confirmados.", "explain": "João usa B e Maria usa A. Como os três veículos são distintos e não há repetição, sobra somente C para Rui.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d18log_s1_3", "text": "Lia e Leo escolheram cores diferentes entre azul e verde. Não há outra pista. O que se pode afirmar necessariamente?", "options": ["Lia escolheu azul", "Ambos escolheram verde", "Leo escolheu azul", "Nenhum escolheu azul", "Um escolheu azul e o outro verde"], "answer": 4, "hint": "Teste as duas atribuições possíveis.", "wrongHint": "Teste as duas atribuições possíveis.", "explain": "Há duas atribuições possíveis: Lia azul e Leo verde, ou Lia verde e Leo azul. Em ambas, um escolhe azul e o outro verde; não é possível determinar quem escolheu cada cor.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {
    "id": "r7p15_w4d18log_s1_1",
    "text": "Quatro técnicos, Ana, Beto, Célia e Davi, usam salas 1 a 4, uma por pessoa. Davi ocupa a 4, Ana ocupa a 2 e Célia não ocupa a 1. Onde está Beto?",
    "options": [
     "Sala 1",
     "Não é possível determinar",
     "Sala 3",
     "Sala 4",
     "Sala 2"
    ],
    "answer": 0,
    "hint": "Elimine as salas ocupadas e aplique a restrição de Célia.",
    "wrongHint": "Elimine as salas ocupadas e aplique a restrição de Célia.",
    "explain": "Restam 1 e 3. Célia não está na 1, então está na 3 e Beto ocupa a 1.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18log_s1_2",
    "text": "Três equipes A, B e C recebem uma tarefa distinta: revisar, diagramar ou fotografar. A não fotografa, B revisa e C não diagrama. Quem diagrama?",
    "options": [
     "Indeterminado",
     "Equipes A e C",
     "Equipe C",
     "Equipe A",
     "Equipe B"
    ],
    "answer": 3,
    "hint": "A revisão já tem responsável.",
    "wrongHint": "A revisão já tem responsável.",
    "explain": "B revisa. C só pode fotografar; portanto A diagrama.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18log_s1_3",
    "text": "Em uma associação exclusiva entre três pessoas e três crachás, Ana não tem o vermelho e Bia não tem o azul. Sem outras pistas, qual conclusão é correta?",
    "options": [
     "Há mais de uma distribuição possível.",
     "As pistas são incompatíveis.",
     "Bia necessariamente tem o vermelho.",
     "A terceira pessoa tem o verde.",
     "Ana necessariamente tem o azul."
    ],
    "answer": 0,
    "hint": "Construa duas distribuições válidas.",
    "wrongHint": "Construa duas distribuições válidas.",
    "explain": "Ana azul, Bia vermelho, terceira verde é possível; Ana verde, Bia vermelho, terceira azul também. Não há solução única.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18log_s1_4",
    "text": "Quatro caixas distintas A, B, C e D recebem números 1 a 4, sem repetição. A e B recebem pares; A recebe número maior que B; C recebe 1. Qual é o número de D?",
    "options": [
     "Indeterminado",
     "4",
     "3",
     "1",
     "2"
    ],
    "answer": 2,
    "hint": "Há apenas dois números pares.",
    "wrongHint": "Há apenas dois números pares.",
    "explain": "A recebe 4 e B recebe 2. C recebe 1, então D recebe 3.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {"id": "r7p15_w4d18log_s1_5", "text": "Cada um dos três alunos escolhe um único tema diferente: arte, história e ciência. A frase 'se Lia escolheu arte, então Rui escolheu ciência' é uma pista. Sabe-se que Rui escolheu história. O que se conclui?", "options": ["Rui escolheu ciência.", "Lia necessariamente escolheu história.", "A pista é falsa.", "Lia não escolheu arte.", "Lia escolheu arte."], "answer": 3, "hint": "Use a contrapositiva da implicação.", "wrongHint": "Use a contrapositiva da implicação.", "explain": "Defina X = Lia escolheu arte e Y = Rui escolheu ciência. A pista é X→Y. Rui escolheu história e cada aluno só escolhe um tema, portanto ¬Y. Por modus tollens, ¬X.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {
    "id": "r7p15_w4d18log_s1_6",
    "text": "Três pessoas têm cartões diferentes, numerados de 1 a 3. Joana tem número menor que Luís, e Luís não tem o 3. Qual a atribuição correta?",
    "options": [
     "Joana 2, Luís 3, terceira pessoa 1",
     "Joana 1, Luís 3, terceira pessoa 2",
     "Joana 1, Luís 2, terceira pessoa 3",
     "Joana 3, Luís 2, terceira pessoa 1",
     "Joana 2, Luís 1, terceira pessoa 3"
    ],
    "answer": 2,
    "hint": "Luís precisa ter um número maior que o de Joana.",
    "wrongHint": "Luís precisa ter um número maior que o de Joana.",
    "explain": "Luís não pode ter 1 nem 3. Logo tem 2; Joana tem 1 e resta 3.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18log_s1_7",
    "text": "Uma questão informa apenas que todo fotógrafo da equipe usa crachá. Qual afirmação decorre dessa regra?",
    "options": [
     "Nenhum fotógrafo usa crachá.",
     "Quem não usa crachá não é fotógrafo da equipe.",
     "Quem não é fotógrafo não usa crachá.",
     "Todos os membros da equipe são fotógrafos.",
     "Todo usuário de crachá é fotógrafo."
    ],
    "answer": 1,
    "hint": "Não inverta uma condição suficiente.",
    "wrongHint": "Não inverta uma condição suficiente.",
    "explain": "A contrapositiva é válida. Usar crachá não garante que a pessoa seja fotógrafa.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d18log/s2": {
  "content": [
   "Relação de ordem — Se A vem antes de B e B antes de C, A vem antes de C. Isso não implica que sejam vizinhos.",
   "Posição na fila — O total é posição a partir do início + posição a partir do fim − 1, pois a mesma pessoa foi contada duas vezes.",
   "Relação familiar — Desenhe ligações de parentesco e distinga geração e relação. Não atribua parentescos que as pistas não permitem.",
   "Adjacência — Dois elementos são vizinhos imediatos; precedência não implica adjacência.",
   "Em uma fila com N pessoas, a posição pelo fim é N − posição pela frente + 1. Se há k pessoas entre A e B, a diferença entre suas posições é k + 1. Desenhe setas para precedência e use uma sequência de lugares para vizinhança imediata. Em parentesco, identifique primeiro se a relação passa pelo pai ou pela mãe."
  ],
  "questions": [
   {"id": "r7w4_w4d18log_s2_1", "text": "Num ranking, D vem antes de E, e E antes de F. O que é necessariamente verdadeiro?", "options": ["D é necessariamente o primeiro", "E ocupa necessariamente a segunda posição", "D vem antes de F", "F vem antes de D", "D é imediatamente anterior a F"], "answer": 2, "hint": "A ordem é transitiva; vizinhança não é dada.", "wrongHint": "A ordem é transitiva; vizinhança não é dada.", "explain": "A relação “vem antes de” é transitiva: D precede E e E precede F, logo D precede F. Não se deduz que D seja o primeiro nem que E seja o segundo, pois pode haver outros participantes.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d18log_s2_2", "text": "Uma pessoa é a 7ª da frente e a 5ª do final. Quantas pessoas há na fila?", "options": ["10", "11", "13", "12", "6"], "answer": 1, "hint": "Some as posições e retire a duplicação.", "wrongHint": "Some as posições e retire a duplicação.", "explain": "Há seis pessoas à frente e quatro atrás da pessoa em questão. Incluindo-a, 6+1+4=11. Equivalentemente, 7+5−1=11, descontando a dupla contagem.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {"id": "r7w4_w4d18log_s2_3", "text": "Paulo é pai de Ana. Ana é mãe de Lucas. Qual relação Paulo tem com Lucas?", "options": ["Avô materno", "Pai", "Tio", "Irmão", "Primo"], "answer": 0, "hint": "Percorra duas gerações pelo lado da mãe.", "wrongHint": "Percorra duas gerações pelo lado da mãe.", "explain": "Paulo é pai de Ana, que é mãe de Lucas. Portanto é avô de Lucas pelo lado materno. O avô paterno seria o pai do pai de Lucas.", "difficulty": "easy", "kind": "application", "type": "single_select"},
   {
    "id": "r7p15_w4d18log_s2_1",
    "text": "Uma fila tem 19 pessoas. Clara está na 8ª posição a partir da frente. Qual sua posição a partir do final?",
    "options": [
     "13ª",
     "8ª",
     "11ª",
     "10ª",
     "12ª"
    ],
    "answer": 4,
    "hint": "Conte Clara dos dois lados.",
    "wrongHint": "Conte Clara dos dois lados.",
    "explain": "19 − 8 + 1 = 12.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18log_s2_2",
    "text": "A está antes de B, C está depois de B e D está antes de A. Qual ordem respeita todas as pistas?",
    "options": [
     "D, B, A, C",
     "D, A, C, B",
     "C, B, A, D",
     "A, D, B, C",
     "D, A, B, C"
    ],
    "answer": 4,
    "hint": "Monte uma cadeia de precedência.",
    "wrongHint": "Monte uma cadeia de precedência.",
    "explain": "D precede A, que precede B, que precede C.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18log_s2_3",
    "text": "Cinco objetos ocupam posições de 1 a 5. O objeto X está na posição 2 e Y imediatamente depois de X. Z está na posição 5. Qual posição Y ocupa?",
    "options": [
     "5",
     "2",
     "1",
     "3",
     "4"
    ],
    "answer": 3,
    "hint": "Imediatamente depois significa a posição seguinte.",
    "wrongHint": "Imediatamente depois significa a posição seguinte.",
    "explain": "Y ocupa a posição 2 + 1 = 3.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18log_s2_4",
    "text": "Em uma fila, há quatro pessoas entre Ana e Bia. Ana ocupa a 3ª posição e Bia está atrás dela. Qual é a posição de Bia?",
    "options": [
     "9ª",
     "7ª",
     "6ª",
     "5ª",
     "8ª"
    ],
    "answer": 4,
    "hint": "Não conte Ana nem Bia entre as quatro pessoas.",
    "wrongHint": "Não conte Ana nem Bia entre as quatro pessoas.",
    "explain": "As posições intermediárias são 4, 5, 6 e 7. Bia é a 8ª.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18log_s2_5",
    "text": "Marta é mãe de Pedro e de Júlia. Pedro é pai de Eva. Qual é o parentesco de Júlia com Eva?",
    "options": [
     "Irmã",
     "Tia paterna",
     "Tia materna",
     "Prima",
     "Avó paterna"
    ],
    "answer": 1,
    "hint": "Identifique a irmã do pai.",
    "wrongHint": "Identifique a irmã do pai.",
    "explain": "Júlia é irmã de Pedro, pai de Eva. Portanto é tia paterna.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {"id": "r7p15_w4d18log_s2_6", "text": "Em uma classificação de quatro concorrentes, A ficou à frente de B; C ficou à frente de D. Sem outras informações, qual ordem é impossível?", "options": ["B, A, C, D", "A, C, D, B", "C, A, B, D", "A, B, C, D", "C, D, A, B"], "answer": 0, "hint": "Cada ordem deve respeitar as duas precedências.", "wrongHint": "Cada ordem deve respeitar as duas precedências.", "explain": "A deve preceder B, e C deve preceder D. A ordem B, A, C, D viola a primeira condição. As outras quatro alternativas satisfazem as duas condições.", "difficulty": "medium", "kind": "application", "type": "single_select"},
   {
    "id": "r7p15_w4d18log_s2_7",
    "text": "Um livro vermelho está imediatamente à esquerda do azul. O verde está imediatamente à direita do azul. Qual relação vale necessariamente?",
    "options": [
     "O verde está à esquerda do vermelho.",
     "O vermelho está à direita do azul.",
     "O azul fica entre o vermelho e o verde.",
     "O verde está imediatamente à esquerda do azul.",
     "O azul está imediatamente à direita do verde."
    ],
    "answer": 2,
    "hint": "Represente a sequência da esquerda para a direita.",
    "wrongHint": "Represente a sequência da esquerda para a direita.",
    "explain": "A sequência obrigatória é vermelho, azul, verde.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d18port/s1": {
  "content": [
   "Haver e existir — Haver existencial é impessoal e fica no singular; existir concorda com sujeito. Em locução, a impessoalidade de haver atinge o auxiliar.",
   "Fazer impessoal — Fazer indicando tempo decorrido não tem sujeito e fica no singular, inclusive em locução verbal.",
   "Partícula se — Com verbo transitivo direto e se apassivador, o verbo concorda com sujeito paciente. Com verbo transitivo indireto e se indeterminador, fica no singular.",
   "Sujeito composto anteposto — Em regra exige plural: “O diretor e a secretária assinaram”.",
   "Verbo existir — Concorda com seu sujeito: “Existem vagas”.",
   "Concordância verbal: identifique o sujeito mesmo depois do verbo (faltam duas assinaturas). Com o relativo que, o verbo concorda com o antecedente. Pronomes de tratamento exigem terceira pessoa. Mais de um normalmente exige singular, com exceções como reciprocidade. Fazer indicando tempo decorrido mantém singular também no auxiliar; com se indeterminador e verbo transitivo indireto, use singular."
  ],
  "questions": [
   {
    "id": "r7w4_w4d18port_s1_1",
    "text": "Assinale a frase correta segundo a norma-padrão.",
    "options": [
     "Haviam vagas disponíveis.",
     "Podem haver vagas.",
     "Devem haver vagas.",
     "Devem existir vagas.",
     "Existia muitas vagas."
    ],
    "answer": 3,
    "hint": "Identifique qual verbo possui sujeito.",
    "wrongHint": "Identifique qual verbo possui sujeito.",
    "explain": "Haver existencial é impessoal e fica no singular; existir concorda com sujeito. Em locução, a impessoalidade de haver atinge o auxiliar.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d18port_s1_2",
    "text": "Qual frase emprega corretamente o verbo fazer indicando tempo decorrido?",
    "options": [
     "Fizeram três anos desde a mudança.",
     "Fazem três anos que o setor mudou.",
     "Vão fazer três anos que o setor mudou.",
     "Devem fazer três anos que o setor mudou.",
     "Faz três anos que o setor mudou."
    ],
    "answer": 4,
    "hint": "Tempo decorrido torna fazer impessoal.",
    "wrongHint": "Tempo decorrido torna fazer impessoal.",
    "explain": "Fazer indicando tempo decorrido não tem sujeito e fica no singular, inclusive em locução verbal.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d18port_s1_3",
    "text": "Assinale a concordância correta.",
    "options": [
     "Publicou-se os editais.",
     "Publicaram-se os editais.",
     "Necessitam-se de técnicos.",
     "Precisam-se de servidores.",
     "Tratam-se de assuntos urgentes."
    ],
    "answer": 1,
    "hint": "Diferencie passiva sintética de sujeito indeterminado.",
    "wrongHint": "Diferencie passiva sintética de sujeito indeterminado.",
    "explain": "Com verbo transitivo direto e se apassivador, o verbo concorda com sujeito paciente. Com verbo transitivo indireto e se indeterminador, fica no singular.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s1_1",
    "text": "Assinale a frase em que a concordância com o pronome relativo 'que' está correta.",
    "options": [
     "Foi ela que organizamos a exposição.",
     "Fui eu que organizaram a exposição.",
     "Foram eles que organizou a exposição.",
     "Fomos nós que organizamos a exposição.",
     "Fomos nós que organizou a exposição."
    ],
    "answer": 3,
    "hint": "Com 'que', identifique o antecedente.",
    "wrongHint": "Com 'que', identifique o antecedente.",
    "explain": "O verbo concorda com nós: organizamos.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s1_2",
    "text": "Qual frase respeita a concordância verbal na norma-padrão?",
    "options": [
     "Mais de um candidato solicitou revisão.",
     "Cada um dos técnicos apresentaram o relatório.",
     "Nenhum dos estudantes compareceram à reunião.",
     "Qualquer dos responsáveis assinaram a ata.",
     "Mais de um candidato solicitaram revisão."
    ],
    "answer": 0,
    "hint": "Observe o núcleo singular e a construção mais de um.",
    "wrongHint": "Observe o núcleo singular e a construção mais de um.",
    "explain": "Em uso ordinário, mais de um leva o verbo ao singular; exceções como reciprocidade não aparecem aqui.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s1_3",
    "text": "Assinale a construção adequada.",
    "options": [
     "Falta duas assinaturas no documento.",
     "Faltam duas assinaturas no documento.",
     "Ocorreu duas falhas no sistema.",
     "Chegou novos arquivos ontem.",
     "Restou três vagas no setor."
    ],
    "answer": 1,
    "hint": "Encontre o sujeito, mesmo após o verbo.",
    "wrongHint": "Encontre o sujeito, mesmo após o verbo.",
    "explain": "Duas assinaturas é sujeito plural de faltar; o verbo deve ir ao plural.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s1_4",
    "text": "Qual alternativa apresenta concordância correta com um pronome de tratamento?",
    "options": [
     "Vossa Senhoria poderá encaminhar o parecer.",
     "Vossa Senhoria podereis encaminhar o parecer.",
     "Vossa Senhoria poderei encaminhar o parecer.",
     "Vossa Senhoria poderemos encaminhar o parecer.",
     "Vossa Senhoria poderás encaminhar o parecer."
    ],
    "answer": 0,
    "hint": "Pronomes de tratamento exigem terceira pessoa.",
    "wrongHint": "Pronomes de tratamento exigem terceira pessoa.",
    "explain": "Embora se dirijam ao interlocutor, os pronomes de tratamento exigem verbo na terceira pessoa. Vossa Senhoria, no singular, exige poderá; Vossas Senhorias, no plural, exigiria poderão.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s1_5",
    "text": "Em 'Os arquivos e a planilha foram enviados', por que o verbo está no plural?",
    "options": [
     "O verbo enviar é impessoal.",
     "O objeto direto determina a flexão.",
     "A voz passiva sempre exige plural.",
     "A palavra planilha é plural.",
     "O sujeito é composto e antecede a locução verbal."
    ],
    "answer": 4,
    "hint": "Identifique os dois núcleos do sujeito.",
    "wrongHint": "Identifique os dois núcleos do sujeito.",
    "explain": "Arquivos e planilha formam sujeito composto anteposto; a locução concorda no plural.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s1_6",
    "text": "Assinale a forma adequada para indicar que estão prestes a completar-se dois meses desde a publicação, empregando a locução ir + fazer.",
    "options": [
     "Vão fazer dois meses desde a publicação.",
     "Iremos fazer dois meses desde a publicação.",
     "Vai fazer dois meses desde a publicação.",
     "Vais fazer dois meses desde a publicação.",
     "Ireis fazer dois meses desde a publicação."
    ],
    "answer": 2,
    "hint": "Fazer temporal é impessoal.",
    "wrongHint": "Fazer temporal é impessoal.",
    "explain": "Fazer, indicando tempo decorrido, é impessoal. Na locução ir + fazer, a impessoalidade alcança o auxiliar, que fica na terceira pessoa do singular: vai fazer dois meses.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s1_7",
    "text": "Em 'Precisa-se de revisores', qual análise justifica o singular?",
    "options": [
     "Revisores é sujeito paciente no plural.",
     "O se torna todo verbo impessoal.",
     "O se indetermina o sujeito de um verbo transitivo indireto.",
     "A preposição transforma revisores em sujeito composto.",
     "O verbo concorda com o objeto direto."
    ],
    "answer": 2,
    "hint": "O verbo precisar exige a preposição de nesse contexto.",
    "wrongHint": "O verbo precisar exige a preposição de nesse contexto.",
    "explain": "Com verbo transitivo indireto e se indeterminador, usa-se terceira pessoa do singular.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d18port/s2": {
  "content": [
   "Meio e meia — Meio como advérbio de intensidade é invariável; como numeral fracionário concorda com substantivo.",
   "Anexo — Anexo como adjetivo concorda com o nome; em anexo é locução invariável.",
   "Bastante — Bastante é invariável quando advérbio; pode variar como quantificador de substantivo.",
   "Adjetivo e substantivo — Concordam em gênero e número: “relatórios completos”, “fichas completas”.",
   "É proibido e é proibida — Na construção tradicional, “É proibida a entrada” tem determinante; “É proibido entrada” pode ficar invariável.",
   "Concordância nominal: quite e mesmo (equivalente a próprio) variam com o referente. Menos é invariável. Só como advérbio é invariável, mas como adjetivo varia. No agradecimento, obrigado/obrigada concorda com quem agradece; muito intensificador não varia. Com artigo definido, necessária concorda com autorização. Compare o mais precisas possível e as mais precisas possíveis."
  ],
  "questions": [
   {
    "id": "r7w4_w4d18port_s2_1",
    "text": "Assinale o emprego correto.",
    "options": [
     "A espera durou meio hora.",
     "As candidatas ficaram meias nervosas.",
     "A equipe estava meia preocupada.",
     "As servidoras estavam meio cansadas.",
     "As servidoras estavam meias cansadas."
    ],
    "answer": 3,
    "hint": "Veja se indica metade ou intensidade.",
    "wrongHint": "Veja se indica metade ou intensidade.",
    "explain": "Meio como advérbio de intensidade é invariável; como numeral fracionário concorda com substantivo.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d18port_s2_2",
    "text": "Qual frase respeita a concordância nominal?",
    "options": [
     "Seguem anexo as declarações.",
     "Seguem anexas as declarações.",
     "Seguem em anexas as declarações.",
     "Segue anexas as declarações.",
     "As declarações estão anexo."
    ],
    "answer": 1,
    "hint": "Identifique o substantivo feminino plural.",
    "wrongHint": "Identifique o substantivo feminino plural.",
    "explain": "Anexo como adjetivo concorda com o nome; em anexo é locução invariável.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d18port_s2_3",
    "text": "Qual frase emprega corretamente bastante?",
    "options": [
     "Os técnicos ficaram bastantes satisfeitos.",
     "As informações eram bastantes precisas.",
     "Foram recebidos bastantes pedidos.",
     "Os pedidos estavam bastantes claros.",
     "A equipe estava bastantes atenta."
    ],
    "answer": 2,
    "hint": "Distinga quantidade de pedidos de intensidade de qualidade.",
    "wrongHint": "Distinga quantidade de pedidos de intensidade de qualidade.",
    "explain": "Bastante é invariável quando advérbio; pode variar como quantificador de substantivo.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s2_1",
    "text": "Qual frase apresenta concordância correta de 'quite'?",
    "options": [
     "A pesquisadora está quites com a biblioteca.",
     "O pesquisador está quites com a biblioteca.",
     "Os pesquisadores está quite com a biblioteca.",
     "As pesquisadoras estão quites com a biblioteca.",
     "As pesquisadoras estão quite com a biblioteca."
    ],
    "answer": 3,
    "hint": "Quite é adjetivo variável em número.",
    "wrongHint": "Quite é adjetivo variável em número.",
    "explain": "O plural de quite é quites; concorda com pesquisadoras.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s2_2",
    "text": "Em “Havia menos dúvidas após a aula”, por que menos permanece invariável?",
    "options": [
     "Porque concorda com o verbo haver, que está no singular.",
     "Porque menos é uma palavra invariável, mesmo diante de substantivo feminino plural.",
     "Porque dúvidas é um substantivo abstrato.",
     "Porque menos está no masculino singular e concorda com aula.",
     "Porque a concordância nominal é sempre facultativa com quantificadores."
    ],
    "answer": 1,
    "hint": "A palavra menos não varia em gênero.",
    "wrongHint": "A palavra menos não varia em gênero.",
    "explain": "Menos é invariável. O gênero e o número do substantivo não autorizam a forma menas. A impessoalidade de haver não determina a forma de menos.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s2_3",
    "text": "Em qual frase só funciona como advérbio de exclusão, equivalente a somente, incidindo sobre quem participou?",
    "options": [
     "As servidoras ficaram sós na sala.",
     "O servidor ficou só na sala, sem companhia.",
     "Só as servidoras participaram da reunião.",
     "Os servidores permaneceram sós durante o intervalo.",
     "A servidora estava só, sem ninguém por perto."
    ],
    "answer": 2,
    "hint": "Distingua advérbio de adjetivo.",
    "wrongHint": "Distingua advérbio de adjetivo.",
    "explain": "Em “Só as servidoras participaram da reunião”, só restringe o grupo de participantes e equivale a somente. Nas demais frases, só ou sós significa desacompanhado(s) e funciona como adjetivo.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s2_4",
    "text": "Assinale a construção correta, considerando que 'obrigada' é dita por uma mulher.",
    "options": [
     "Muito obrigados pela orientação.",
     "Muita obrigada pela orientação.",
     "Muito obrigada pela orientação.",
     "Muita obrigado pela orientação.",
     "Muito obrigadas pela orientação, dita por uma única mulher."
    ],
    "answer": 2,
    "hint": "Agradecimento concorda com quem fala; muito intensifica.",
    "wrongHint": "Agradecimento concorda com quem fala; muito intensifica.",
    "explain": "Obrigada concorda com a falante feminina singular; muito é advérbio invariável.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s2_5",
    "text": "Em 'As alunas mesmas conferiram os dados', qual é a função de 'mesmas'?",
    "options": [
     "É adjetivo que modifica dados, apesar de aparecer antes do verbo.",
     "É advérbio de intensidade que modifica conferiram.",
     "Reforça o sujeito e concorda com ele.",
     "É pronome demonstrativo que retoma os dados.",
     "É elemento de reforço invariável, sem concordância com alunas."
    ],
    "answer": 2,
    "hint": "Mesmo equivale a próprias nesse contexto.",
    "wrongHint": "Mesmo equivale a próprias nesse contexto.",
    "explain": "Mesmas equivale a próprias e reforça o sujeito as alunas. Nesse emprego, concorda em gênero e número; não se confunde com mesmo usado como advérbio em “elas chegaram mesmo”.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s2_6",
    "text": "Qual alternativa está correta na norma-padrão?",
    "options": [
     "É necessária a autorização da chefia.",
     "É necessárias a autorização da chefia.",
     "É necessária os documentos da chefia.",
     "É necessários a autorização da chefia.",
     "É necessário a autorização da chefia."
    ],
    "answer": 0,
    "hint": "Há artigo definido antes de autorização.",
    "wrongHint": "Há artigo definido antes de autorização.",
    "explain": "Com sujeito determinado, o predicativo necessária concorda com autorização.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18port_s2_7",
    "text": "Assinale a frase correta, em que 'possível' acompanha a expressão superlativa com artigo singular.",
    "options": [
     "Reunimos informações o mais precisa possível.",
     "Reunimos informações o mais precisa possíveis.",
     "Reunimos informações o mais precisos possível.",
     "Reunimos informações o mais precisas possível.",
     "Reunimos informações o mais precisas possíveis."
    ],
    "answer": 3,
    "hint": "Observe o artigo de o mais e a concordância de precisas.",
    "wrongHint": "Observe o artigo de o mais e a concordância de precisas.",
    "explain": "Precisas concorda com informações. Com a construção o mais ... possível, possível permanece singular. Outra construção admitida é “as mais precisas possíveis”, com o artigo e possível no plural.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d18cond/s1": {
  "content": [
   "Art. 7º — gradação das sanções — A norma estabelece gradação de sanções conforme gravidade. Advertência, suspensão e desligamento são modalidades distintas, sujeitas aos requisitos legais. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Arts. 9–11 — classificação — A classificação depende da conduta descrita no regulamento. Não se deve presumir que toda infração tenha mesma gravidade. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Agravantes e atenuantes — São circunstâncias previstas que influenciam a avaliação da sanção. Agravante não equivale a uma nova espécie de infração. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Advertência — Sanção em regra ligada a infração leve, respeitadas as regras de gradação.",
   "Suspensão — Restrição temporária prevista como resposta a infrações médias ou graves segundo os limites normativos.",
   "Desligamento — Sanção que encerra vínculo acadêmico nas hipóteses previstas para infrações graves.",
   "Art. 8º — âmbito da responsabilização — O regulamento alcança atividades institucionais internas e externas e eventos em que a pessoa participe como estudante da UFMS. Condutas externas sem vínculo direto podem ensejar apuração nas hipóteses do parágrafo único. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS). https://boletimoficial.ufms.br/publicacao?id=593988",
   "Art. 11, II–III — autoria e plágio — Entregar trabalho alheio em nome próprio e plagiar obras para fins acadêmicos são infrações graves. Citar corretamente uma fonte não se confunde com plágio. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS). https://boletimoficial.ufms.br/publicacao?id=593988",
   "Resolução 497/2026, art. 7º: advertência para infração leve; suspensão de até 30 dias para média; suspensão acima de 30 e até 90 dias ou desligamento para grave. Agravantes podem elevar a sanção e atenuantes podem reduzi-la; quando coexistem, admite-se compensação. Retirada de documento sem autorização é infração média (art. 10, V)."
  ],
  "questions": [
   {
    "id": "r7w4_w4d18cond_s1_1",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Qual espécie de sanção corresponde, em regra, à infração leve na gradação do art. 7º?",
    "options": [
     "Advertência",
     "Anulação do diploma automática",
     "Desligamento obrigatório",
     "Suspensão superior a 30 dias obrigatória",
     "Multa penal automática"
    ],
    "answer": 0,
    "hint": "Identifique a sanção menos gravosa prevista.",
    "wrongHint": "Identifique a sanção menos gravosa prevista.",
    "explain": "A norma estabelece gradação de sanções conforme gravidade. Advertência, suspensão e desligamento são modalidades distintas, sujeitas aos requisitos legais. Resposta: Advertência.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7w4_w4d18cond_s1_2",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Para classificar a gravidade de uma conduta, qual é a providência adequada?",
    "options": [
     "Ignorar as circunstâncias previstas",
     "Verificar o enquadramento previsto nos arts. 9 a 11",
     "Decidir apenas pela preferência pessoal",
     "Classificar toda conduta como grave",
     "Aplicar sempre advertência"
    ],
    "answer": 1,
    "hint": "A tipificação deve ser consultada na norma.",
    "wrongHint": "A tipificação deve ser consultada na norma.",
    "explain": "A classificação depende da conduta descrita no regulamento. Não se deve presumir que toda infração tenha mesma gravidade. Resposta: Verificar o enquadramento previsto nos arts. 9 a 11.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7w4_w4d18cond_s1_3",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Qual é a função de circunstâncias atenuantes na avaliação disciplinar?",
    "options": [
     "Aumentam sempre a sanção",
     "Eliminam automaticamente toda responsabilidade",
     "Podem favorecer a redução da sanção nos termos da norma",
     "Criam automaticamente infração penal",
     "Substituem o contraditório"
    ],
    "answer": 2,
    "hint": "Atenuar é reduzir, não agravar.",
    "wrongHint": "Atenuar é reduzir, não agravar.",
    "explain": "São circunstâncias previstas que influenciam a avaliação da sanção. Agravante não equivale a uma nova espécie de infração. Resposta: Podem favorecer a redução da sanção nos termos da norma.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7legal2_013",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Uma infração ocorre em evento externo no qual o estudante representa a UFMS. A localização externa exclui a responsabilização disciplinar?",
    "options": [
     "Sim, sempre que o evento ocorrer fora do campus.",
     "Sim, salvo se houver dano patrimonial.",
     "Não; o art. 8º inclui essa hipótese.",
     "Sim, se o evento tiver organização privada.",
     "Não, mas apenas se o estudante estiver em estágio obrigatório."
    ],
    "answer": 2,
    "hint": "O vínculo com a atividade, e não só o local, importa.",
    "wrongHint": "O vínculo com a atividade, e não só o local, importa.",
    "explain": "O regulamento alcança atividades institucionais internas e externas e eventos em que a pessoa participe como estudante da UFMS. Condutas externas sem vínculo direto podem ensejar apuração nas hipóteses do parágrafo único. Gabarito: Não; o art. 8º inclui essa hipótese.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7legal2_014",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Um estudante apresenta como seu um trabalho integralmente elaborado por outra pessoa. Qual classificação o art. 11 estabelece?",
    "options": [
     "Infração leve.",
     "Infração média.",
     "Conduta não prevista na norma.",
     "Infração grave.",
     "Apenas irregularidade formal sem consequência disciplinar."
    ],
    "answer": 3,
    "hint": "Procure a regra específica de autoria, não a regra genérica sobre fraude.",
    "wrongHint": "Procure a regra específica de autoria, não a regra genérica sobre fraude.",
    "explain": "Entregar trabalho alheio em nome próprio e plagiar obras para fins acadêmicos são infrações graves. Citar corretamente uma fonte não se confunde com plágio. Gabarito: Infração grave.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s1_1",
    "text": "Pela regra geral do art. 7º, qual é a faixa de suspensão para infração média, sem agravantes ou atenuantes?",
    "options": [
     "De dois a três anos.",
     "De 31 a 90 dias.",
     "De 91 a 180 dias.",
     "Até 30 dias.",
     "Exatamente 90 dias."
    ],
    "answer": 3,
    "hint": "Diferencie a faixa da infração grave.",
    "wrongHint": "Diferencie a faixa da infração grave.",
    "explain": "O art. 7º, II, limita a suspensão da infração média a 30 dias.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s1_2",
    "text": "Uma infração foi praticada sob nome fictício. Qual efeito essa circunstância pode ter na gradação da sanção?",
    "options": [
     "Impede a apuração.",
     "Impõe necessariamente advertência.",
     "Elimina a responsabilidade disciplinar.",
     "Gera automaticamente desligamento.",
     "Pode autorizar sanção mais grave quando cabível."
    ],
    "answer": 4,
    "hint": "Consulte o art. 7º, §§ 1º e 2º.",
    "wrongHint": "Consulte o art. 7º, §§ 1º e 2º.",
    "explain": "O uso de nome fictício é agravante. Pode justificar elevação da sanção nos casos de advertência ou suspensão, sem automatismo.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s1_3",
    "text": "Uma apuração identifica simultaneamente circunstâncias agravantes e atenuantes. O que o regulamento admite?",
    "options": [
     "O desligamento automático.",
     "A desconsideração obrigatória das atenuantes.",
     "A substituição da apuração por avaliação acadêmica.",
     "A extinção obrigatória do procedimento.",
     "A compensação de uma circunstância pela outra."
    ],
    "answer": 4,
    "hint": "O art. 7º prevê a coexistência das duas circunstâncias.",
    "wrongHint": "O art. 7º prevê a coexistência das duas circunstâncias.",
    "explain": "O § 5º admite compensação, não determina cancelamento automático da responsabilidade.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s1_4",
    "text": "Um estudante retira documento da UFMS sem autorização, sem outras circunstâncias especiais. Como a conduta é classificada especificamente no art. 10?",
    "options": [
     "Ato sem previsão disciplinar.",
     "Infração média.",
     "Medida educativa, não infração.",
     "Infração grave em todos os casos.",
     "Infração leve."
    ],
    "answer": 1,
    "hint": "Procure a retirada sem anuência da autoridade.",
    "wrongHint": "Procure a retirada sem anuência da autoridade.",
    "explain": "O art. 10, V, enquadra a retirada não autorizada como infração média.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   }
  ]
 },
 "w4d18cond/s2": {
  "content": [
   "Art. 14 — garantias processuais — A aplicação de sanção exige devido processo, contraditório e ampla defesa. A pessoa deve poder conhecer e contestar imputações. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Art. 12 — trancamento e PADE — O trancamento de matrícula não paralisa o procedimento disciplinar estudantil, conforme a regra do dispositivo. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Art. 20 — prescrição — A norma estabelece prazos prescricionais diferentes conforme sanção; o marco de conhecimento do fato e causas interruptivas ou suspensivas devem ser considerados. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS).",
   "Contraditório — Direito de conhecer e contestar elementos da apuração.",
   "Ampla defesa — Possibilidade de utilizar meios legítimos de defesa.",
   "Art. 15 — portaria — Forma prevista para aplicação da sanção disciplinar.",
   "Art. 21 — fluxo procedimental — O regulamento remete procedimentos e ritos a norma específica; não deduza etapas sem consultá-la.",
   "Art. 16 — assentamentos e histórico escolar — A sanção integra os registros administrativos do estudante, não o histórico escolar. Mudança de curso ou novo ingresso não elimina o registro da penalidade. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS). https://boletimoficial.ufms.br/publicacao?id=593988",
   "Art. 20 — prescrição e marco inicial — O prazo é de três anos para desligamento, dois para suspensão e 180 dias para advertência; começa com o conhecimento do fato. Há regra penal específica para crimes, interrupção pelo PADE e suspensão durante cumprimento do TAC. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS). https://boletimoficial.ufms.br/publicacao?id=593988",
   "Arts. 12–16 — Processo disciplinar e registro — O trancamento pode ocorrer nas condições regulamentares, com compromisso de colaboração, sem paralisar o PADE. A escolha de sanção observa os critérios legais e as garantias de defesa. Registros disciplinares não integram o histórico escolar. Fonte: Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil). https://boletimoficial.ufms.br/publicacao?id=593988",
   "Arts. 15 e 18–20: a sanção é formalizada por portaria. O desligamento impede nova matrícula por cinco anos após decisão administrativa definitiva, ressalvada a exceção do art. 18. O PADE interrompe a prescrição, que reinicia após cessar a interrupção; o cumprimento do TAC suspende a contagem. Encaminhamentos de apoio do art. 19 são educativos e preventivos, distintos de sanções."
  ],
  "questions": [
   {
    "id": "r7w4_w4d18cond_s2_1",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Uma sanção é aplicada sem oportunidade de defesa. Qual garantia fica comprometida?",
    "options": [
     "Autonomia tipográfica",
     "Independência editorial",
     "Contraditório e ampla defesa",
     "Publicidade gráfica",
     "Padronização de arquivos"
    ],
    "answer": 2,
    "hint": "Pense no direito de contestar a acusação.",
    "wrongHint": "Pense no direito de contestar a acusação.",
    "explain": "A aplicação de sanção exige devido processo, contraditório e ampla defesa. A pessoa deve poder conhecer e contestar imputações. Resposta: Contraditório e ampla defesa.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7w4_w4d18cond_s2_2",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Um estudante tranca a matrícula enquanto responde a procedimento disciplinar. Qual é o efeito sobre o procedimento?",
    "options": [
     "A defesa deixa de existir",
     "O procedimento é sempre arquivado",
     "O trancamento não o paralisa por si só",
     "A sanção é automaticamente anulada",
     "O processo vira seleção acadêmica"
    ],
    "answer": 2,
    "hint": "O vínculo acadêmico e a apuração têm efeitos distintos.",
    "wrongHint": "O vínculo acadêmico e a apuração têm efeitos distintos.",
    "explain": "O trancamento de matrícula não paralisa o procedimento disciplinar estudantil, conforme a regra do dispositivo. Resposta: O trancamento não o paralisa por si só.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7w4_w4d18cond_s2_3",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Qual conceito designa a perda da pretensão punitiva pelo decurso do prazo aplicável?",
    "options": [
     "Prescrição",
     "Vigência",
     "Publicação",
     "Convalidação",
     "Homologação"
    ],
    "answer": 0,
    "hint": "O conceito está ligado ao transcurso do tempo.",
    "wrongHint": "O conceito está ligado ao transcurso do tempo.",
    "explain": "A norma estabelece prazos prescricionais diferentes conforme sanção; o marco de conhecimento do fato e causas interruptivas ou suspensivas devem ser considerados. Resposta: Prescrição.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7legal2_015",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Em qual documento a sanção disciplinar não deve ser mencionada, segundo o art. 16?",
    "options": [
     "Assentamentos do estudante",
     "Portaria de aplicação",
     "Registro administrativo da penalidade",
     "Autos do procedimento disciplinar",
     "Histórico escolar"
    ],
    "answer": 4,
    "hint": "Diferencie documentação acadêmica curricular dos registros administrativos.",
    "wrongHint": "Diferencie documentação acadêmica curricular dos registros administrativos.",
    "explain": "A sanção integra os registros administrativos do estudante, não o histórico escolar. Mudança de curso ou novo ingresso não elimina o registro da penalidade. Gabarito: Histórico escolar",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7legal2_016",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS): Sem incidência da regra penal ou causas modificadoras, qual é o prazo de prescrição de infração punível com suspensão?",
    "options": [
     "Dois anos.",
     "180 dias",
     "Um ano",
     "Três anos",
     "Cinco anos"
    ],
    "answer": 0,
    "hint": "Associe o prazo intermediário à sanção intermediária.",
    "wrongHint": "Associe o prazo intermediário à sanção intermediária.",
    "explain": "O prazo é de três anos para desligamento, dois para suspensão e 180 dias para advertência; começa com o conhecimento do fato. Há regra penal específica para crimes, interrupção pelo PADE e suspensão durante cumprimento do TAC. Gabarito: Dois anos.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil da UFMS)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7norm4_026",
    "text": "Considerando Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil): O trancamento do estudante, admitido durante o processo disciplinar, encerra automaticamente o PADE?",
    "options": [
     "O trancamento é sempre proibido durante o processo.",
     "Não; o processo não é paralisado pelo trancamento.",
     "Sim, automaticamente.",
     "Sim, e elimina toda responsabilidade.",
     "Sim, desde que haja matrícula anterior."
    ],
    "answer": 1,
    "hint": "Diferencie vínculo acadêmico e procedimento disciplinar.",
    "wrongHint": "Diferencie vínculo acadêmico e procedimento disciplinar.",
    "explain": "O trancamento pode ocorrer nas condições regulamentares, com compromisso de colaboração, sem paralisar o PADE. A escolha de sanção observa os critérios legais e as garantias de defesa. Registros disciplinares não integram o histórico escolar.",
    "kind": "application",
    "difficulty": "medium",
    "type": "single_select",
    "sourceLabel": "Resolução nº 497-COUN/UFMS, de 1º de abril de 2026 (Regulamento de Conduta Estudantil)",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s2_1",
    "text": "Qual é o ato formal pelo qual deve ser aplicada a sanção disciplinar estudantil?",
    "options": [
     "Ofício circular.",
     "Ata de aula.",
     "Portaria.",
     "Edital.",
     "Nota técnica."
    ],
    "answer": 2,
    "hint": "A forma de aplicação está no art. 15.",
    "wrongHint": "A forma de aplicação está no art. 15.",
    "explain": "O art. 15 determina a aplicação da sanção por portaria.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s2_2",
    "text": "Após o trânsito em julgado administrativo do desligamento, qual é o prazo geral de impedimento de nova matrícula, ressalvada a exceção do art. 18?",
    "options": [
     "Dez anos.",
     "Dois anos.",
     "Cinco anos.",
     "Um ano.",
     "Três anos."
    ],
    "answer": 2,
    "hint": "Não confunda impedimento de matrícula com prescrição.",
    "wrongHint": "Não confunda impedimento de matrícula com prescrição.",
    "explain": "O art. 18 prevê cinco anos, ressalvada a superação das causas e demonstração do cumprimento das obrigações aplicáveis.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s2_3",
    "text": "Qual é o efeito da instauração do PADE sobre a prescrição, segundo o art. 20?",
    "options": [
     "Interrompe o prazo até a decisão final da autoridade competente.",
     "Suspende o prazo somente por 30 dias.",
     "Reduz o prazo pela metade.",
     "Não altera a contagem em nenhuma hipótese.",
     "Extingue definitivamente a pretensão punitiva."
    ],
    "answer": 0,
    "hint": "Interrupção difere de suspensão.",
    "wrongHint": "Interrupção difere de suspensão.",
    "explain": "O § 3º estabelece interrupção; o § 4º prevê reinício da contagem quando ela cessa.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s2_4",
    "text": "Durante o prazo de cumprimento de um Termo de Ajustamento de Conduta, o que acontece com a prescrição?",
    "options": [
     "Continua necessariamente sem alteração.",
     "Fica suspensa.",
     "É extinta em caráter definitivo.",
     "É reiniciada imediatamente.",
     "É automaticamente duplicada."
    ],
    "answer": 1,
    "hint": "O TAC possui regra diferente da instauração do PADE.",
    "wrongHint": "O TAC possui regra diferente da instauração do PADE.",
    "explain": "O art. 20, § 5º, determina suspensão da prescrição no período de cumprimento do TAC.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   },
   {
    "id": "r7p15_w4d18cond_s2_5",
    "text": "Um encaminhamento para atendimento pedagógico nos termos do art. 19 possui qual natureza?",
    "options": [
     "Substituição automática de qualquer sanção.",
     "Suspensão disciplinar obrigatória.",
     "Desligamento temporário.",
     "Preventiva e educativa, distinta das sanções.",
     "Advertência registrada no histórico escolar."
    ],
    "answer": 3,
    "hint": "Diferencie apoio institucional e punição.",
    "wrongHint": "Diferencie apoio institucional e punição.",
    "explain": "O art. 19 permite encaminhamentos independentemente do resultado disciplinar e lhes atribui caráter preventivo e educativo.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select",
    "sourceLabel": "Resolução 497-COUN/UFMS/2026 — Conduta Estudantil",
    "sourceUrl": "https://boletimoficial.ufms.br/publicacao?id=593988"
   }
  ]
 },
 "w4d18foto/s1": {
  "content": [
   "Abertura e número f — Menor número f significa abertura relativa maior, mais luz em condições comparáveis e tendência a menor profundidade de campo.",
   "Tempo de exposição — Tempo curto registra menos deslocamento do assunto. Para exposição equivalente, outros parâmetros podem precisar de compensação.",
   "ISO — Aumentar ISO eleva o nível de sinal no fluxo de captura, podendo aumentar ruído aparente; não aumenta a luz que chega ao sensor.",
   "Profundidade de campo — Faixa de distâncias que parece aceitavelmente nítida, influenciada pela abertura, distância e enquadramento.",
   "Distância focal — Característica óptica que, junto com o sensor, determina ângulo de visão.",
   "Compensação de exposição — Ajusta a referência de exposição automática para clarear ou escurecer o resultado.",
   "Autofoco, distância focal e captura — Autofoco escolhe a distância de foco; profundidade de campo é a região de nitidez aceitável; distância focal influencia ângulo de visão. Para pessoas em movimento, velocidade de obturador adequada e foco contínuo podem ser úteis.",
   "Exposição: abrir de f/8 para f/5,6 aumenta a luz em cerca de um ponto; reduzir o tempo de 1/125 para 1/250 s compensa aproximadamente. ISO não modifica a luz incidente quando tempo e abertura ficam fixos. Distância focal longa estreita o ângulo de visão no mesmo sensor; perspectiva depende da posição. Autofoco contínuo acompanha assuntos móveis. Histograma ajuda a identificar recortes de altas luzes."
  ],
  "questions": [
   {
    "id": "r7w4_w4d18foto_s1_1",
    "text": "Qual ajuste aumenta a abertura da lente, mantendo os demais parâmetros?",
    "options": [
     "De ISO 100 para ISO 400",
     "De 5000 K para 6000 K",
     "De f/8 para f/4",
     "De 1/250 s para 1/500 s",
     "De f/4 para f/8"
    ],
    "answer": 2,
    "hint": "O número f funciona como razão inversa da abertura relativa.",
    "wrongHint": "O número f funciona como razão inversa da abertura relativa.",
    "explain": "O número f é a razão entre distância focal e diâmetro da pupila de entrada. De f/8 para f/4, o diâmetro relativo dobra e a área aumenta aproximadamente quatro vezes (dois pontos), mantidos os demais fatores.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d18foto_s1_2",
    "text": "Para reduzir borrão de um corredor, qual tempo é mais adequado em condições comparáveis?",
    "options": [
     "1/15 s",
     "1/30 s",
     "1 s",
     "1/8 s",
     "1/1000 s"
    ],
    "answer": 4,
    "hint": "Quanto menor a duração, menor o movimento registrado.",
    "wrongHint": "Quanto menor a duração, menor o movimento registrado.",
    "explain": "Tempo curto registra menos deslocamento do assunto. Para exposição equivalente, outros parâmetros podem precisar de compensação. Resposta: 1/1000 s.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d18foto_s1_3",
    "text": "Qual efeito pode acompanhar o uso de ISO muito alto em pouca luz?",
    "options": [
     "Maior quantidade de fótons com abertura e tempo fixos",
     "Maior ruído na imagem",
     "Maior faixa dinâmica garantida",
     "Redução garantida do ruído de leitura e do ruído de fótons",
     "Maior resolução óptica da lente"
    ],
    "answer": 1,
    "hint": "Considere a relação sinal e ruído.",
    "wrongHint": "Considere a relação sinal e ruído.",
    "explain": "Em pouca luz, poucos fótons são capturados e o ruído relativo pode ser mais perceptível. Elevar o ISO altera ganho ou processamento, não a quantidade de luz capturada com abertura e tempo fixos. O efeito exato depende do sensor e do processamento.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7audit_026",
    "text": "Para fotografar um palestrante em movimento e evitar borrão, qual ajuste é mais diretamente relevante?",
    "options": [
     "Alterar a proporção do arquivo após a captura.",
     "Aplicar perfil CMYK na câmera.",
     "Aumentar o tempo de exposição.",
     "Reduzir apenas a saturação.",
     "Diminuir o tempo de exposição, compensando a exposição se necessário."
    ],
    "answer": 4,
    "hint": "O borrão de movimento depende do intervalo durante o qual a luz é registrada.",
    "wrongHint": "O borrão de movimento depende do intervalo durante o qual a luz é registrada.",
    "explain": "Tempo mais curto congela melhor o movimento, embora exija ajuste de abertura ou ISO conforme a luz.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s1_1",
    "text": "Uma exposição correta usa f/8, 1/125 s e ISO 100. Mantendo ISO, qual combinação conserva aproximadamente a exposição?",
    "options": [
     "f/5,6 e 1/60 s",
     "f/5,6 e 1/250 s",
     "f/11 e 1/250 s",
     "f/8 e 1/500 s",
     "f/4 e 1/125 s"
    ],
    "answer": 1,
    "hint": "Um ponto a mais de abertura exige um ponto a menos de tempo.",
    "wrongHint": "Um ponto a mais de abertura exige um ponto a menos de tempo.",
    "explain": "A abertura de f/8 para f/5,6 aumenta a luz aproximadamente em um ponto (2×). De 1/125 s para 1/250 s, o tempo cai à metade (−1 ponto). Com ISO fixo, a exposição luminosa permanece aproximadamente igual.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s1_2",
    "text": "Qual mudança tende a aumentar a profundidade de campo, mantendo distância de foco, lente e formato do sensor?",
    "options": [
     "Reduzir apenas o tempo de exposição.",
     "Passar de f/2,8 para f/8.",
     "Alterar o balanço de branco.",
     "Aumentar apenas o ISO.",
     "Passar de f/8 para f/2,8."
    ],
    "answer": 1,
    "hint": "Fechar o diafragma aumenta a faixa de nitidez aceitável.",
    "wrongHint": "Fechar o diafragma aumenta a faixa de nitidez aceitável.",
    "explain": "Um número f maior representa abertura menor e normalmente maior profundidade de campo.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s1_3",
    "text": "Em uma câmera com o mesmo sensor, ao trocar uma lente de 24 mm por uma de 85 mm, mantendo a posição da câmera, o que ocorre?",
    "options": [
     "O ângulo de visão fica mais estreito.",
     "O sensor passa a ter maior resolução.",
     "O ISO aumenta automaticamente.",
     "O ângulo de visão fica mais amplo.",
     "A perspectiva geométrica muda exclusivamente pela lente."
    ],
    "answer": 0,
    "hint": "Distância focal e ângulo de visão se relacionam inversamente.",
    "wrongHint": "Distância focal e ângulo de visão se relacionam inversamente.",
    "explain": "A distância focal de 85 mm reduz o ângulo de visão em relação a 24 mm no mesmo sensor. Mantendo o ponto de vista, a perspectiva geométrica permanece a mesma; mudar a posição para recompor o enquadramento é que altera a perspectiva, desconsiderando distorções ópticas.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s1_4",
    "text": "Qual recurso é mais adequado para acompanhar o foco de um atleta que se aproxima da câmera?",
    "options": [
     "Balanço de branco automático.",
     "Foco manual fixo no infinito.",
     "Compensação de exposição negativa.",
     "Autofoco contínuo.",
     "Modo de cor monocromático."
    ],
    "answer": 3,
    "hint": "O assunto muda continuamente de distância.",
    "wrongHint": "O assunto muda continuamente de distância.",
    "explain": "O autofoco contínuo tenta acompanhar a mudança de distância enquanto está ativo.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s1_5",
    "text": "Uma imagem apresenta altas luzes estouradas no histograma, sem detalhe recuperável. Qual ajuste na captura pode ajudar a evitar isso em uma nova foto?",
    "options": [
     "Usar apenas formato JPEG.",
     "Aplicar nitidez máxima.",
     "Reduzir a exposição.",
     "Aumentar exclusivamente a saturação.",
     "Aumentar o ISO e o tempo de exposição."
    ],
    "answer": 2,
    "hint": "Estouro indica que a região atingiu o limite de registro.",
    "wrongHint": "Estouro indica que a região atingiu o limite de registro.",
    "explain": "Reduzir a exposição pode preservar detalhes claros; avalie também a faixa dinâmica da cena.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s1_6",
    "text": "Em modo manual, com ISO automático desativado, a sensibilidade configurada passa de ISO 100 para ISO 400 sem alterar abertura, tempo nem iluminação. Qual afirmação é correta?",
    "options": [
     "A quantidade de luz que atinge o sensor permanece a mesma.",
     "O tempo de captura diminui automaticamente em modo manual.",
     "A distância focal passa a ser quatro vezes maior.",
     "A abertura física da lente quadruplica.",
     "A quantidade de luz que atinge o sensor quadruplica."
    ],
    "answer": 0,
    "hint": "ISO não controla diretamente a entrada de luz.",
    "wrongHint": "ISO não controla diretamente a entrada de luz.",
    "explain": "A quantidade de luz capturada permanece igual. ISO 400 corresponde a dois pontos acima de ISO 100, podendo aumentar o ganho ou modificar o processamento. Isso não significa quadruplicar os fótons incidentes.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s1_7",
    "text": "Uma fotografia noturna exige velocidade baixa por causa da pouca luz. Para evitar trepidação de câmera em um assunto imóvel, qual acessório é especialmente útil?",
    "options": [
     "Cartão com maior capacidade.",
     "Rebatedor sem fonte luminosa.",
     "Lente com tampa colocada.",
     "Tripé.",
     "Filtro de densidade neutra para escurecer ainda mais."
    ],
    "answer": 3,
    "hint": "A câmera precisa permanecer estável.",
    "wrongHint": "A câmera precisa permanecer estável.",
    "explain": "O tripé reduz deslocamentos da câmera durante a exposição. Não substitui o controle de movimento do assunto.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 },
 "w4d18foto/s2": {
  "content": [
   "Balanço de branco — Ajusta reprodução de cores conforme iluminante. Uma referência neutra ajuda a corrigir dominante cromática.",
   "RAW e JPEG — RAW retém dados de captura e oferece flexibilidade de processamento; JPEG é processado e comprimido, com menor margem de ajuste.",
   "Tripé e movimento — Tripé estabiliza a câmera, mas não imobiliza pessoas ou objetos em movimento. O tempo de exposição continua relevante.",
   "Luz frontal — Incide pelo lado da câmera e tende a reduzir sombras visíveis.",
   "Luz lateral — Realça relevo, textura e volume pela direção das sombras.",
   "Contraluz — Fonte atrás do assunto; exige decidir se o assunto será silhueta ou terá detalhes visíveis.",
   "Backup e autoria — Preserve originais, cópias e informações sobre autoria e contexto do registro.",
   "Iluminação: fontes de maior tamanho aparente criam sombras mais suaves; um rebatedor direciona luz para as sombras. Fixar balanço de branco sob luz constante favorece consistência. Para reproduzir documentos, alinhe o sensor paralelamente ao plano do original. Cartão de maior capacidade não muda a qualidade óptica. Verifique duas cópias independentes antes de apagar os originais."
  ],
  "questions": [
   {
    "id": "r7w4_w4d18foto_s2_1",
    "text": "Uma foto sob iluminação artificial apresenta dominante amarelada indesejada. Qual ajuste é diretamente relacionado à correção?",
    "options": [
     "Balanço de branco",
     "Compensação de exposição",
     "Ajuste de nitidez",
     "Ajuste de contraste",
     "Correção de distorção geométrica"
    ],
    "answer": 0,
    "hint": "A questão trata de cor da iluminação.",
    "wrongHint": "A questão trata de cor da iluminação.",
    "explain": "O balanço de branco ajusta a interpretação das cores conforme o iluminante. Uma referência neutra ajuda a definir a correção; exposição, contraste e nitidez não neutralizam seletivamente a dominante.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d18foto_s2_2",
    "text": "Qual formato de captura preserva os dados originais do sensor e costuma oferecer maior flexibilidade de ajuste tonal posterior?",
    "options": [
     "JPEG de alta qualidade processado na câmera",
     "JPEG de baixa qualidade",
     "RAW",
     "HEIF processado na câmera",
     "TIFF produzido a partir de um JPEG"
    ],
    "answer": 2,
    "hint": "Procure os dados de captura menos processados.",
    "wrongHint": "Procure os dados de captura menos processados.",
    "explain": "RAW conserva dados de captura com processamento ainda ajustável, embora seu conteúdo e compressão variem conforme a câmera. JPEG ou HEIF processados já incorporam decisões de tonalidade e cor. Dados saturados no sensor não podem ser garantidamente recuperados.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7w4_w4d18foto_s2_3",
    "text": "Com câmera no tripé e exposição longa, uma pessoa em movimento aparece borrada. Por quê?",
    "options": [
     "O tripé prolonga automaticamente o tempo em todo modo de exposição",
     "A estabilização altera a velocidade do movimento da pessoa",
     "O tripé não congela o movimento do assunto",
     "O foco contínuo aumenta necessariamente a duração do disparo",
     "O tripé impede o uso de um tempo de exposição curto"
    ],
    "answer": 2,
    "hint": "Separe movimento da câmera e do assunto.",
    "wrongHint": "Separe movimento da câmera e do assunto.",
    "explain": "O tripé estabiliza a câmera, mas o movimento do assunto pode produzir borrão ao longo da exposição. Um tempo mais curto reduz esse deslocamento registrado.",
    "difficulty": "easy",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s2_1",
    "text": "Para suavizar sombras duras em um retrato, qual alteração costuma ser mais eficaz?",
    "options": [
     "Aumentar apenas a saturação.",
     "Aumentar o tamanho aparente da fonte de luz em relação ao assunto.",
     "Aumentar a distância focal sem alterar a iluminação.",
     "Diminuir o tamanho aparente da fonte de luz.",
     "Alterar apenas o formato do arquivo."
    ],
    "answer": 1,
    "hint": "A transição das sombras depende do tamanho aparente da fonte.",
    "wrongHint": "A transição das sombras depende do tamanho aparente da fonte.",
    "explain": "Uma fonte relativamente grande produz penumbra mais extensa e transições mais suaves.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s2_2",
    "text": "Em um retrato externo com sol forte atrás do rosto, qual uso do rebatedor é adequado?",
    "options": [
     "Modificar a distância focal da lente.",
     "Aumentar o tempo do obturador mecanicamente.",
     "Bloquear o foco automático.",
     "Diminuir a resolução da câmera.",
     "Redirecionar luz para preencher as sombras do rosto."
    ],
    "answer": 4,
    "hint": "O rebatedor não gera luz própria.",
    "wrongHint": "O rebatedor não gera luz própria.",
    "explain": "Ele devolve parte da luz incidente para as regiões sombreadas, reduzindo o contraste.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s2_3",
    "text": "Qual configuração é mais indicada para uma série de fotografias sob iluminação constante que exige consistência cromática?",
    "options": [
     "Alterar aleatoriamente o balanço a cada foto.",
     "Aumentar a saturação até o máximo.",
     "Usar sempre a temperatura mais fria disponível.",
     "Fixar o balanço de branco apropriado à fonte.",
     "Mudar o modo de foco a cada disparo."
    ],
    "answer": 3,
    "hint": "Consistência requer evitar variações automáticas indesejadas.",
    "wrongHint": "Consistência requer evitar variações automáticas indesejadas.",
    "explain": "Uma configuração fixa adequada mantém a interpretação cromática consistente entre imagens sob a mesma luz.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s2_4",
    "text": "Em fotografia institucional, o que um cartão de memória de maior capacidade altera diretamente?",
    "options": [
     "A distância focal.",
     "A profundidade de campo.",
     "A sensibilidade física do sensor.",
     "A quantidade de arquivos que podem ser armazenados.",
     "O ângulo de visão."
    ],
    "answer": 3,
    "hint": "Capacidade de armazenamento não é qualidade óptica.",
    "wrongHint": "Capacidade de armazenamento não é qualidade óptica.",
    "explain": "Um cartão maior guarda mais dados, mas não modifica por si só as características ópticas ou a qualidade da captura.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s2_5",
    "text": "Qual prática reduz o risco de perda das fotografias após um evento?",
    "options": [
     "Armazenar somente miniaturas.",
     "Manter cópias verificadas em dois meios independentes antes de formatar o cartão.",
     "Formatar o cartão imediatamente após copiar um único arquivo.",
     "Renomear todos os originais sem verificar a cópia.",
     "Apagar os arquivos RAW antes de confirmar a importação."
    ],
    "answer": 1,
    "hint": "Uma única cópia é um ponto único de falha.",
    "wrongHint": "Uma única cópia é um ponto único de falha.",
    "explain": "Cópias independentes e verificadas permitem recuperação se um meio apresentar defeito.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   },
   {
    "id": "r7p15_w4d18foto_s2_6",
    "text": "Ao fotografar um documento plano para reprodução, qual procedimento reduz distorção de perspectiva?",
    "options": [
     "Fotografar de muito perto com grande angular e câmera inclinada.",
     "Manter o plano do sensor paralelo ao documento e alinhar a câmera ao centro.",
     "Alterar apenas o ISO.",
     "Usar iluminação lateral sem alinhar a câmera.",
     "Inclinar fortemente a câmera em relação ao documento."
    ],
    "answer": 1,
    "hint": "Observe a relação geométrica entre câmera e documento.",
    "wrongHint": "Observe a relação geométrica entre câmera e documento.",
    "explain": "Mantenha o plano do sensor paralelo ao documento e o eixo óptico perpendicular a ele, com câmera centralizada. Isso reduz convergências de perspectiva; distorções ópticas da lente podem exigir correção adicional.",
    "difficulty": "medium",
    "kind": "application",
    "type": "single_select"
   }
  ]
 }
};
window.UFMS_R7_W4_REVIEW=["r7w4_w4d14vet_s1_1","r7w4_w4d14vet_s1_2","r7w4_w4d14vet_s2_1","r7w4_w4d14vet_s2_2","r7w4_w4d14vet_s3_1","r7w4_w4d14vet_s3_2","r7w4_w4d14sint_s1_1","r7w4_w4d14sint_s1_2","r7w4_w4d14sint_s2_1","r7w4_w4d14sint_s2_2","r7w4_w4d14est_s1_1","r7w4_w4d14est_s1_2","r7w4_w4d14est_s2_1","r7w4_w4d14est_s2_2","r7w4_w4d15atos_s1_1","r7w4_w4d15atos_s1_2","r7w4_w4d15atos_s2_1","r7w4_w4d15atos_s2_2","r7w4_w4d15atos_s3_1","r7w4_w4d15atos_s3_2","r7w4_w4d15log_s1_1","r7w4_w4d15log_s1_2","r7w4_w4d15log_s2_1","r7w4_w4d15log_s2_2","r7w4_w4d15eng_s1_1","r7w4_w4d15eng_s1_2","r7w4_w4d15eng_s2_1","r7w4_w4d15eng_s2_2","r7w4_w4d16ps_s1_1","r7w4_w4d16ps_s1_2","r7w4_w4d16ps_s2_1","r7w4_w4d16ps_s2_2","r7w4_w4d16ps_s3_1","r7w4_w4d16ps_s3_2","r7w4_w4d16cor_s1_1","r7w4_w4d16cor_s1_2","r7w4_w4d16cor_s2_1","r7w4_w4d16cor_s2_2","r7w4_w4d16cor_s3_1","r7w4_w4d16cor_s3_2","r7w4_w4d17reg_s1_1","r7w4_w4d17reg_s1_2","r7w4_w4d17reg_s2_1","r7w4_w4d17reg_s2_2","r7w4_w4d17reg_s3_1","r7w4_w4d17reg_s3_2","r7w4_w4d17ind_s1_1","r7w4_w4d17ind_s1_2","r7w4_w4d17ind_s2_1","r7w4_w4d17ind_s2_2","r7w4_w4d17cond_s1_1","r7w4_w4d17cond_s1_2","r7w4_w4d17cond_s2_1","r7w4_w4d17cond_s2_2","r7w4_w4d18log_s1_1","r7w4_w4d18log_s1_2","r7w4_w4d18log_s2_1","r7w4_w4d18log_s2_2","r7w4_w4d18port_s1_1","r7w4_w4d18port_s1_2","r7w4_w4d18port_s2_1","r7w4_w4d18port_s2_2","r7w4_w4d18cond_s1_1","r7w4_w4d18cond_s1_2","r7w4_w4d18cond_s2_1","r7w4_w4d18cond_s2_2","r7w4_w4d18foto_s1_1","r7w4_w4d18foto_s1_2","r7w4_w4d18foto_s2_1","r7w4_w4d18foto_s2_2","r7w4_w4d18log_s1_3","r7w4_w4d15eng_s1_3","r7w4_w4d16ps_s2_3","r7w4_w4d17ind_s1_3","r7w4_w4d16cor_s1_3","r7w4_w4d16ps_s3_3","r7w4_w4d17reg_s1_3","r7w4_w4d17reg_s2_3","r7w4_w4d14est_s2_3","r7w4_w4d14vet_s1_3","r7w1_d27grad_s2_2","r7w3_w3d09pg_s2_3","r7w2_d30sem_s2_1","r7w1_d26mat_matricula_1","r7w3_w3d10est_s1_2","r7w2_d30sem_s1_2","r7w2_d02design_s1_3","r7w1_d25grad_ppc_1","r7w3_w3d09digital_s2_3","r7w2_d04gradrev_s1_3","r7w3_w3d11edit_s1_3","r7w1_d25visual_teoria_1","r7w3_w3d07port_s2_1","r7w3_w3d10print_s2_3","r7w2_d30rju_s2_3","r7w2_d02in_s3_2","r7w3_w3d08eng_s2_2","r7w3_w3d11pg_s2_3","r7w1_d24eng_engcog_3","r7w2_d03disc_s1_1"];

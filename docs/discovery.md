# Pesquisa de produto e posicionamento

16 de dezembro de 2026 · Referência de partida em `develop` no commit `7a733e3`. O diagnóstico visual considera a produção, que pode diferir da branch.

## O que a primeira tela precisa resolver

Em [português](https://bellussi.dev/) e [inglês](https://bellussi.dev/en/), a gravura paulistana e o vermelho já identificam o site. O slogan ocupa a posição de maior leitura. Nome, cargo e tecnologias ficam no parágrafo seguinte. O PDF aparece logo na abertura, mas a senioridade depende de procurar a trajetória. A navegação fixa orienta em telas grandes. Em 390 px o menu recolhe e a gravura vem depois das ações. A galeria e as perguntas técnicas do ATLAS já permitem duas velocidades de leitura.

**Decisão editorial sugerida.** Colocar nome e função na posição do slogan. Dar ao nível pleno, à localização e ao vínculo profissional uma linha legível fora do menu. Preservar o PDF e o contato como links diretos. Mostrar uma relação concreta do ATLAS antes da descrição técnica do grafo. Medir a facilidade de encontrar essas informações com pessoas em uma rodada futura. Os dez segundos do briefing são uma meta de usabilidade.

## Caderno de referências

Inspeção com Playwright e Chromium em 1366 × 768 e 390 × 844, com emulação móvel. Comparei capturas da entrada e de duas posições após rolagem com a roda, além de mover o cursor sobre as composições no desktop. Os passos de rolagem foram sintéticos e o deslocamento variou entre sites. As notas descrevem estados observados, sem inferir duração, mecanismo de animação ou desempenho em aparelho físico.

| Referência | Composição e interação observadas | Princípio aproveitável |
| --- | --- | --- |
| [Vasudev Siddh](https://www.siddhvasudev.com/) | Nome condensado em duas linhas sobre azul, dados em coluna separada, barra flutuante. A mudança para fundo claro sinaliza os diagramas de trabalho. O contato escuro retoma as letras em contorno. No celular, as ações precedem os dados sociais. | Repetir uma assinatura no fim. Usar contraste de escala e espaço em branco para separar identificação de evidência. |
| [Debarjun Thakur](https://devtag.fun/) | Régua lateral, pranchas numeradas, desenho dividido entre esboço e produto. O peso das letras do nome mudou durante a passagem do cursor. A faixa com palavras vazadas atravessa o intervalo entre capítulos. No celular a ilustração desce e permanece uma navegação compacta na base. | Numerar capítulos e usar sinais da cidade ou do livro como orientação. Evitar a longa travessia até a próxima informação útil. |
| [Chandan H](https://chandan.studio/) | Abertura central rodeada de figuras que mudam de posição. O movimento continua enquanto o ponteiro se desloca. A rolagem passa da pergunta inicial ao diagrama de agentes, depois a experiências com esquemas de serviços. O diagrama ocupa parte da janela móvel. | Fazer o gráfico explicar o trabalho. Em tela estreita reduzir a quantidade de elementos simultâneos e manter uma legenda textual. |

Dois contrapontos editoriais pesquisados. Em [Pockets, do The Pudding](https://pudding.cool/2018/08/pockets/), o leitor entende as medidas ao compará-las com objetos conhecidos. No [relógio de Bartosz Ciechanowski](https://ciechanow.ski/mechanical-watch/), um controle revela o mecanismo por camadas. Para o ATLAS, a unidade equivalente é uma ligação legível entre dois registros. O leitor escolhe quando aprofundar a arquitetura. Nenhum elemento gráfico alheio precisa entrar no projeto.

### Segunda passagem, da abertura ao rodapé

Percorri cada página em dez posições, incluindo os extremos, nas duas larguras. Desloquei a janela por frações iguais do percurso vertical para examinar as composições intermediárias sem depender da aceleração da roda. Em passagens separadas, testei controles, navegação por teclado e retorno pelo histórico. Consultei estilos computados, classes na raiz, elementos fixos e animações ativas com `document.getAnimations()`. Recarreguei cada início com `prefers-reduced-motion: reduce`. A ausência de animações nessa API em um instante não exclui mudanças feitas por scripts.

#### Vasudev Siddh

1. A primeira tabulação chega à marca. Ao descer, o retângulo azul diminui, ganha margem e cantos visíveis. A folha branca de experiência passa à frente e organiza os trabalhos por período, função e descrição. O menu permanece no topo. Mover o cursor entre as letras e o centro não produziu uma alteração persistente que eu pudesse atribuir ao ponteiro.
2. Entre aproximadamente 44% e 67% do percurso no desktop, o título dos projetos mantém a altura na tela enquanto os diagramas passam da direita para a esquerda. A área de 1366 px recorta uma faixa de 2331 px. No celular o navegador expõe uma faixa de 1755 px com `overflow-x: auto` em 390 px. A próxima peça parcialmente visível sinaliza a continuação. A rolagem vertical segue para o mapa de contribuições e depois para o contato, onde o nome reaparece em contorno.
3. Acionei Projects e About pelo teclado. São rotas próprias, `/projects` e `/about`. Uma captura 160 ms depois de um clique em Projects mostrou uma cortina azul com o destino em branco. Voltar no histórico recuperou a abertura. Na carga com movimento reduzido, a classe `lenis` desapareceu da raiz.

**Aplicação ao portfólio.** Uma gravura pode ceder espaço ao próximo capítulo enquanto o título permanece estável. Em uma galeria horizontal, mostrar o próximo item e oferecer controle de avanço. Não condicionar o acesso ao currículo a uma troca de página animada.

#### Devtag

1. A primeira tabulação revela um atalho para o conteúdo. A régua e a barra inferior acompanham nove capítulos, de `#s00` a `#s08`. Os títulos alternam glifos provisórios até revelar o texto final. A sequência passa por globo, histórico de entregas em paralelo aos cargos, protótipos, teclado de competências, conquistas, interesses, perguntas e correspondência. O mesmo traço técnico aparece nas margens de cada prancha.
2. Acionei o link de projetos, troquei Pry por Cairn e abri Architecture. O índice lateral ficou no lugar enquanto a demonstração cedeu espaço ao diagrama e à explicação. No móvel o índice vira uma linha de opções acima da peça. O último link da barra levou ao envelope de contato nas duas larguras.
3. No desktop, abri a paleta pela barra, digitei FAQ e confirmei com Enter. Ela filtrou os destinos e saltou para a prancha 07. O botão dessa paleta estava oculto em 390 px. Os links diretos continuavam presentes. Na abertura padrão observei ciclos de 1200 a 2000 ms em indicadores e elementos provisórios. Sob movimento reduzido a raiz perdeu `lenis` e a amostra da abertura não registrou animações ativas.

**Aplicação ao portfólio.** Manter o endereço e o contexto do capítulo quando o visitante muda a profundidade da leitura. A demonstração do ATLAS pode oferecer uma relação por vez com os dois registros nomeados. Preservar a escrita imediata do cargo e do nome.

#### Chandan

1. O primeiro Tab seleciona o contador de agentes. Abri a lista lateral de funções e fechei com Escape. Iniciei o tour opcional e acionei Next três vezes. Uma janela clara sobre a página escurecida mudou o foco visual do título para um agente individual. A explicação ficou no rodapé da janela. Escape encerrou o tour na posição corrente, inclusive na emulação móvel.
2. Descendo livremente, o diagrama isométrico liga os agentes à infraestrutura. Cinco experiências alternam ilustração e texto entre esquerda e direita. No celular, o esquema precede o relato. Projetos pessoais menores ocupam uma grade mais densa, seguida da faixa de tecnologias e de contato com duas ações. O contraste entre a área aberta inicial e os esquemas compactos separa apresentação de consulta.
3. As animações CSS observadas incluem ciclos de 600 ms para passos e oscilação, 1800 ms para o indicador no topo e 2800 ms para respiração. Em movimento reduzido ainda apareceu `shadowpulse`. Uma captura estática sozinha não detectaria essa atividade residual.

**Aplicação ao portfólio.** Para explicar uma conexão, realçar apenas os elementos relacionados e manter a saída evidente. Não exigir um tour. O uso de uma agência fictícia de personagens só faria sentido se o próprio produto apresentado operasse assim.

## Mercado e aderência

Amostra qualitativa intencional. Reabri os anúncios abaixo em Chromium e conferi a presença de candidatura em 16/12/2026. Páginas removidas foram descartadas. Os prazos e requisitos podem mudar. As buscas incluíram Front-End Engineer, Frontend Software Engineer, Angular Developer, TypeScript Engineer, Software Engineer, UI Engineer, Design Engineer e Full-Stack com foco em front-end. O recorte de UI e TypeScript usa requisitos transversais porque vários anúncios específicos já haviam saído do ar.

| Anúncio | O que pesa na seleção | Limite de aderência |
| --- | --- | --- |
| [Technomar · Front-End Pleno](https://technomar.gupy.io/jobs/13003800?jobBoardSource=gupy_public_page) | São Paulo híbrido, até 28/12/2026. Mapas, APIs, clareza operacional, Playwright e colaboração com UX e QA. | Melhor proximidade temática. Pede três anos com React e TypeScript. O tempo geral de carreira não comprova esse recorte. |
| [Gelato Borelli · Frontend Pleno](https://gelatoborelli.gupy.io/jobs/11280010) | Ribeirão Preto presencial, até 31/12/2026. Interfaces corporativas, Vue, componentes, Angular e RxJS. | Confirmar disponibilidade geográfica. Não extrapolar experiência web para React Native. |
| [Stefanini · Angular Pleno](https://stefaninilatam.gupy.io/job/eyJqb2JJZCI6MTMwMTYyNjMsInNvdXJjZSI6Imd1cHlfcG9ydGFsIn0%3D?jobBoardSource=gupy_portal) | Bogotá híbrido, até 08/02/2027. REST, formulários reativos, testes, experiência bancária e CI/CD. | Referência técnica internacional. Exige quatro anos de desenvolvimento e três em Angular, além da presença local. |
| [Wellhub · Frontend Software Engineer](https://job-boards.greenhouse.io/gympass/jobs/8939321002) | Brasil remoto. React, TypeScript e desenho de soluções entre serviços e interfaces. | Sênior. Indica uma direção de crescimento em arquitetura. |
| [Agility IO · Full Stack Developer](https://jobs.ashbyhq.com/agility.io/2320547b-218a-4730-8c43-b55a85819c6b/) | LATAM remoto. Responsabilidade pela aplicação completa, TypeScript, React, Node e desempenho. | Sênior. A profundidade de backend precisa de evidência própria. |
| [Ashby · Design Engineer](https://jobs.ashbyhq.com/ashby/fd86edd7-3af0-4977-a61a-215212c296fa) | Relacionar decisões de interface à modelagem e à entrega do produto. | Referência de disciplina. A lista de localidades não confirma contratação no Brasil. |

## Matriz de evidências

Base profissional declarada no [currículo](../cv/curriculo-pt.tex), especialmente nas linhas de responsabilidade por empresa. Projetos públicos permitem examinar decisões sem recorrer a sistemas internos. As formas de apresentação são recomendações editoriais.

| Competência procurada | Evidência profissional | Projeto associado | Forma de apresentação |
| --- | --- | --- | --- |
| Arquitetura e TypeScript | Decisão técnica em SPAs na MarketData | [ATLAS](https://github.com/bellussi1/ATLAS) | Mostrar o caminho entre conteúdo validado, relação tipada e interface. |
| Angular e programação reativa | Angular em produção, RxJS listado entre competências | ATLAS | Separar versão e decisões do projeto das usadas no trabalho. Só atribuir um operador RxJS quando houver exemplo. |
| APIs e modernização | REST, ASP.NET MVC e legado jQuery na MarketData. Vue e microsserviços no estágio no Banco do Brasil | [KOReader Ecosystem](https://github.com/bellussi1/koreader-ecosystem) | Descrever fronteiras de integração e qual parte foi implementada pelo candidato. |
| Design systems e acessibilidade | Componentes multimarcas na MarketData e sistema interno no banco | Portfólio | Oferecer o mesmo caminho por teclado e toque e publicar o método de auditoria. |
| Performance e visualização | Carregamento e compatibilidade no banco | ATLAS | Apresentar mapas e estratégia de distribuição. Evitar percentuais de ganho sem linha de base. |
| Qualidade e CI/CD | Revisões no banco e acompanhamento de pipelines GitLab na MarketData | Portfólio e ATLAS | Vincular testes públicos às falhas que previnem. Preservar a distinção entre acompanhar e criar um pipeline. |
| Autonomia, colaboração e entrega | Arquitetura, suporte em produção e colaboração com produto, design e backend na MarketData | [Acervo USP](https://github.com/bellussi1/acervo-usp) | Conectar necessidade, busca, lista em PDF e período de uso. Distinguir visitas de pessoas únicas. |

**Posicionamento recomendado.** Front-end pleno com base em Angular e TypeScript, experiência em manutenção e entrega corporativa e capacidade demonstrável de modelar produtos autorais. A candidatura internacional deve conferir localidade, stack, comunicação oral e requisitos de tempo por tecnologia. Esta amostra não permite afirmar elegibilidade para uma vaga internacional remota de nível pleno.

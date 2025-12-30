
import React from 'react';
import { Grid, Maximize, Target, Layers, Aperture, LayoutTemplate, Crop, Eye, Brain, History, Heart, BookOpen, MessageCircle, Film, MonitorPlay, Camera, Focus } from 'lucide-react';

const CompositionModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      {/* Header */}
      <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-purple-950 via-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2">
                Módulo 03 • Aula 01
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Composição e Enquadramento: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300">
                    A Engenharia do Olhar
                </span>
            </h1>
            <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-purple-500 pl-6">
                Uma análise aprofundada sobre como a organização visual transcende a estética para se tornar a linguagem fundamental da narrativa cinematográfica.
            </p>
        </div>
      </div>

      {/* 1. Pontos Principais (Grid) */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <BookOpen className="text-purple-400" size={24}/> Pontos Principais
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><MessageCircle size={16}/> Interação com Narrativa</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    Evidências indicam que a composição visual não é mera estética, mas uma ferramenta narrativa que guia o olhar do espectador e reforça temas emocionais, embora haja variações dependendo do estilo do diretor.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><Brain size={16}/> Elementos Psicológicos</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    Parece provável que técnicas como profundidade de campo e linhas guiadoras afetem a percepção subconscious, evocando isolamento ou conexão, mas isso depende de contextos culturais e individuais.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><History size={16}/> Evolução Histórica</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    A pesquisa sugere que o enquadramento evoluiu de experimentos mudos para inovações digitais, expandindo possibilidades simbólicas, embora controvérsias surjam em transições tecnológicas que priorizam espetáculo sobre profundidade.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><Layers size={16}/> Técnicas Avançadas</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    Estudos apontam que o uso de espaço negativo e enquadramento dentro do enquadramento cria camadas narrativas, mas exige equilíbrio para evitar sobrecarga visual, respeitando perspectivas de todos os lados criativos.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors lg:col-span-2">
                <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><Heart size={16}/> Influência Emocional</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    É provável que cores e iluminação na composição evoquem respostas empáticas, como tensão ou empatia, mas isso varia por gênero, incentivando abordagens inclusivas que considerem diversidade de experiências.
                </p>
            </div>
        </div>
      </section>

      {/* 2. Conceitos Fundamentais (Hero Text) */}
      <section className="bg-gradient-to-br from-slate-900 to-purple-900/20 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-4">Conceitos Fundamentais</h2>
            <div className="prose prose-invert prose-lg max-w-none text-white/80 leading-relaxed">
                <p>
                    A composição refere-se ao arranjo intencional de elementos visuais no quadro para transmitir significado, enquanto o enquadramento define o que entra ou sai da imagem, moldando a percepção do espectador. Esses elementos interagem com luz, cor e movimento para criar profundidade emocional, como visto em filmes clássicos onde a simetria simboliza estabilidade ou o desequilíbrio evoca tensão. Para mais, consulte recursos como o StudioBinder.
                </p>
            </div>
        </div>
      </section>

      {/* 3. Deep Dive: Definições e Princípios */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-10">
        
        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3 border-b border-white/10 pb-4">
                <Target className="text-purple-400"/> Definições e Princípios Teóricos Avançados
            </h3>
            <div className="prose prose-invert max-w-none text-white/70 leading-relaxed space-y-4 text-sm md:text-base">
                <p>
                    A composição visual refere-se à organização deliberada de elementos dentro do quadro — incluindo sujeitos, objetos, linhas, formas, texturas, cores e espaços — para criar equilíbrio, tensão ou simbolismo que apoie a narrativa. Diferencia-se do enquadramento, que é a delimitação precisa do que é incluído ou excluído da imagem, definindo perspectivas espaciais e temporais. Juntos, eles formam a base da mise-en-scène visual, influenciando como o espectador processa informações subconsciously.
                </p>
                <p>
                    Princípios chave incluem o <strong>direcionamento do olhar</strong>, onde contrastes de iluminação e centralidade hierarquizam elementos, guiando o foco para pontos narrativos cruciais. O <strong>equilíbrio e desequilíbrio</strong> exploram simetrias formais, aproximadas ou radiais versus assimetrias, para simbolizar harmonia ou conflito; por exemplo, um quadro assimétrico pode representar instabilidade emocional. A <strong>orientação</strong> altera o ponto de vista da câmera para subverter expectativas, enquanto a proporção dimensiona elementos para contrastar poder ou fraqueza. Além disso, a <strong>profundidade de campo</strong> manipula áreas de nitidez para isolar sujeitos ou criar camadas multidimensionais, e o <strong>bokeh</strong> — o desfoque estético — reforça temas de isolamento ao borrar elementos periféricos.
                </p>
                <p>
                    Teorias como a <strong>Gestalt</strong> aplicam-se aqui: leis de proximidade, similaridade e continuidade ajudam a organizar o caos visual em padrões perceptíveis, permitindo que o espectador "complete" a imagem mentalmente. A composição também incorpora o <strong>espaço negativo</strong>, áreas vazias que transmitem vastidão ou ameaça, e o enquadramento dentro do enquadramento, usando estruturas naturais para criar sub-narrativas dentro do quadro principal.
                </p>
            </div>
        </div>

        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3 border-b border-white/10 pb-4">
                <Crop className="text-purple-400"/> Técnicas de Enquadramento e Seus Usos Narrativos
            </h3>
            <div className="prose prose-invert max-w-none text-white/70 leading-relaxed space-y-4 text-sm md:text-base">
                <p>
                    O enquadramento abrange tipos de shots que variam em escala e perspectiva para controlar o fluxo informativo. Um <strong>single shot</strong> isola um sujeito para introspecção emocional, enquanto <strong>two ou three shots</strong> capturam interações dinâmicas, revelando relações interpessoais sem cortes disruptivos. O <strong>over-the-shoulder (OTS)</strong> simula perspectivas subjetivas, fomentando empatia ao colocar o espectador "por trás" de um personagem, e o <strong>over-the-hip (OTH)</strong> enfatiza desequilíbrios de poder através de posicionamentos verticais irregulares.
                </p>
                <p>
                    Shots avançados como <strong>point-of-view (POV)</strong> imergem o público na visão de um personagem, explicando reações e gerando suspense, frequentemente sequenciados com olhares e reações para narrativa fluida. <strong>Insert shots</strong> destacam detalhes cruciais, criando ironia dramática ao revelar elementos ignorados pelos personagens. <strong>Ângulos holandeses</strong> inclinam o horizonte para transmitir desorientação, e lentes wide distorcem espaços para efeitos psicológicos, como em cenas de paranoia, enquanto teleobjetivas comprimem planos para intimidade forçada.
                </p>
                <p>
                    Integração com movimento: travellings suaves ou planos sequências, como em <em>1917</em>, expandem o enquadramento dinamicamente, alterando composições em tempo real para simular continuidade temporal. Quebrar regras intencionalmente — como centralizar um sujeito para monumentalidade — eleva a narrativa, mas exige justificativa temática para evitar clichés.
                </p>
            </div>
        </div>

        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3 border-b border-white/10 pb-4">
                <Brain className="text-purple-400"/> Influências Psicológicas na Composição Visual
            </h3>
            <div className="prose prose-invert max-w-none text-white/70 leading-relaxed space-y-4 text-sm md:text-base">
                <p>
                    A composição explora a psicologia da percepção para manipular respostas emocionais. Baseada em teorias como a de Rudolf Arnheim, que vê a imagem como uma estrutura dinâmica de tensões visuais, técnicas criam suspense ao desequilibrar elementos, forçando o espectador a resolver conflitos perceptuais. Cores evocam respostas instintivas: tons quentes (laranja, vermelho) sugerem energia ou perigo, enquanto frios (azul, verde) transmitem calma ou melancolia, como em <em>Amélie</em>, onde vibrantes reforçam otimismo.
                </p>
                <p>
                    A Gestalt enfatiza como o cérebro organiza formas: proximidade agrupa elementos para narrativas coletivas, e continuidade guia o olhar por linhas implícitas. Espaços psicológicos materializam estados mentais — enquadramentos claustrofóbicos evocam ansiedade, vastos transmitem solidão. Em <em>Taxi Driver</em>, reflexos distorcidos nos espelhos amplificam paranoia, alinhando composição com psique do personagem. Pesquisas indicam que essas técnicas ativam áreas cerebrais ligadas à empatia, tornando o cinema uma ferramenta terapêutica ou manipuladora, mas eticamente sensível em temas controversos.
                </p>
            </div>
        </div>

        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3 border-b border-white/10 pb-4">
                <History className="text-purple-400"/> Evolução Histórica da Composição e Enquadramento
            </h3>
            <div className="prose prose-invert max-w-none text-white/70 leading-relaxed space-y-4 text-sm md:text-base">
                <p>
                    A composição evoluiu paralelamente à tecnologia e movimentos artísticos. No final do século XIX, os Lumière capturavam cenas reais com enquadramentos estáticos, focando em movimento natural. Méliès introduziu composições fantásticas com efeitos em <em>A Viagem à Lua</em> (1902). O Expressionismo Alemão (anos 1920) distorcia enquadramentos para externalizar psique, como sombras angulares em <em>O Gabinete do Dr. Caligari</em>.
                </p>
                <p>
                    O cinema mudo priorizava visualidade: Griffith usava composições épicas em <em>O Nascimento de uma Nação</em> (1915). Com som (1920s), Welles inovou profundidade em <em>Cidadão Kane</em> (1941). Neorrealismo (1940s) adotava enquadramentos autênticos em locações reais, como em <em>Ladrões de Bicicleta</em>. Nouvelle Vague (1950s-60s) quebrava convenções com composições não lineares em <em>Acossado</em>.
                </p>
                <p>
                    A era colorida (1930s) enriqueceu paletas, e digital (século XXI) permitiu composições complexas em <em>A Rede Social</em> (2010). Streaming democratizou, mas debates surgem sobre perda de profundidade em conteúdos rápidos.
                </p>
            </div>
        </div>

        <div className="bg-purple-900/10 p-6 rounded-2xl border border-purple-500/20">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Film size={20} className="text-purple-400"/> Exemplos Profissionais e Análises
            </h3>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
                Roger Deakins (<em>Blade Runner 2049</em>) usa composições meticulosas com paletas frias para distopias melancólicas, integrando espaço negativo para isolamento. Em <em>1917</em>, planos sequências criam enquadramentos dinâmicos que simulam guerra contínua. Rachel Morrison (<em>Black Panther</em>) emprega composições culturais, com linhas guiadoras inspiradas em tradições africanas para empoderamento.
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
                Em <em>Cidadão Kane</em>, profundidade de campo compõe narrativas multifacetadas em um único quadro. Hitchcock em <em>Psicose</em> usa inserts para suspense visual. Wes Anderson (<em>The Grand Budapest Hotel</em>) varia aspect ratios para composições temporais, quebrando simetrias para humor. Esses exemplos mostram como composição reforça temas, guiando profissionais a analisar obras para inovação.
            </p>
        </div>

      </section>

      {/* 4. APLICAÇÕES PRÁTICAS VISUAIS (NEW SECTION) */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 mb-6">
            <MonitorPlay className="text-purple-400" size={32} />
            <h2 className="text-3xl font-bold text-white">Galeria de Aplicações Práticas</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
            
            {/* Visual Example 1: Leading Lines */}
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center group hover:border-purple-500/30 transition-colors">
                <h4 className="text-lg font-bold text-white mb-4">Linhas Guia (Leading Lines)</h4>
                <div className="w-full aspect-square bg-black relative rounded-xl overflow-hidden mb-4 border border-white/20">
                    <div className="absolute inset-0 bg-[conic-gradient(from_225deg_at_50%_50%,rgba(168,85,247,0.2)_0deg,transparent_90deg)]"></div>
                    {/* Perspective Lines */}
                    <div className="absolute top-1/2 left-1/2 w-[200%] h-0.5 bg-purple-500/30 -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
                    <div className="absolute top-1/2 left-1/2 w-[200%] h-0.5 bg-purple-500/30 -translate-x-1/2 -translate-y-1/2 -rotate-45"></div>
                    <div className="absolute top-1/2 left-1/2 w-[200%] h-0.5 bg-purple-500/30 -translate-x-1/2 -translate-y-1/2 rotate-90"></div>
                    
                    {/* Subject */}
                    <div className="absolute top-1/2 left-1/2 w-4 h-8 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_white] z-10"></div>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                    Use arquitetura (corredores, estradas) para criar um funil visual que obriga o olho a pousar no sujeito central.
                </p>
            </div>

            {/* Visual Example 2: Rule of Thirds */}
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center group hover:border-purple-500/30 transition-colors">
                <h4 className="text-lg font-bold text-white mb-4">Regra dos Terços</h4>
                <div className="w-full aspect-square bg-black relative rounded-xl overflow-hidden mb-4 border border-white/20">
                    {/* Grid */}
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
                        <div className="border-r border-b border-white/20"></div>
                        <div className="border-r border-b border-white/20"></div>
                        <div className="border-b border-white/20"></div>
                        <div className="border-r border-b border-white/20"></div>
                        <div className="border-r border-b border-white/20"></div>
                        <div className="border-b border-white/20"></div>
                        <div className="border-r border-white/20"></div>
                        <div className="border-r border-white/20"></div>
                        <div></div>
                    </div>
                    {/* Intersection Point */}
                    <div className="absolute top-1/3 left-2/3 w-3 h-3 bg-purple-500 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse shadow-[0_0_15px_#a855f7]"></div>
                    <div className="absolute top-1/3 left-2/3 -translate-x-1/2 -translate-y-1/2 mt-6 text-[9px] text-purple-300 font-bold uppercase">Olhos Aqui</div>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                    Evite o centro morto. Coloque elementos de interesse nas interseções para criar dinamismo e "Look Room".
                </p>
            </div>

            {/* Visual Example 3: Negative Space */}
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center group hover:border-purple-500/30 transition-colors">
                <h4 className="text-lg font-bold text-white mb-4">Espaço Negativo</h4>
                <div className="w-full aspect-square bg-gradient-to-b from-slate-800 to-black relative rounded-xl overflow-hidden mb-4 border border-white/20">
                    {/* Tiny Subject */}
                    <div className="absolute bottom-4 right-4 w-4 h-8 bg-white/50 rounded-sm"></div>
                    <div className="absolute top-4 left-4 text-left">
                        <span className="text-3xl font-black text-white/10">VAZIO</span>
                    </div>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                    O "Nada" conta história. Deixar grandes áreas vazias transmite solidão, pequenez ou isolamento do personagem.
                </p>
            </div>

        </div>
      </section>

      {/* 5. Tabelas de Referência */}
      <section className="space-y-12">
        <h2 className="text-3xl font-bold text-white mb-6">Tabelas de Referência</h2>

        {/* Tabela de Composição */}
        <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Grid className="text-purple-400" /> Elementos de Composição
            </h3>
            <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                <table className="w-full text-left border-collapse min-w-[900px]">
                    <thead>
                        <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                            <th className="p-4 font-bold w-[20%]">Elemento de Composição</th>
                            <th className="p-4 w-[30%]">Descrição</th>
                            <th className="p-4 w-[20%]">Exemplo em Filme</th>
                            <th className="p-4 w-[30%]">Impacto Narrativo</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Direcionamento do Olhar</td>
                            <td className="p-4 text-xs">Cria hierarquia via contraste e centralidade</td>
                            <td className="p-4 text-xs italic">Cidadão Kane (tela branca destacada)</td>
                            <td className="p-4 text-xs">Guia foco para simbolismo, potencializando diálogos</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Equilíbrio/Desequilíbrio</td>
                            <td className="p-4 text-xs">Simetrias vs. assimetrias para harmonia ou tensão</td>
                            <td className="p-4 text-xs italic">Disco Pigs (berços vazios)</td>
                            <td className="p-4 text-xs">Representa ausência ou resolução emocional</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Profundidade de Campo</td>
                            <td className="p-4 text-xs">Áreas de nitidez para isolamento ou camadas</td>
                            <td className="p-4 text-xs italic">Citizen Kane (planos multifocais)</td>
                            <td className="p-4 text-xs">Revela relações espaciais e emocionais simultâneas</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Espaço Negativo</td>
                            <td className="p-4 text-xs">Áreas vazias para ênfase</td>
                            <td className="p-4 text-xs italic">Nightcrawler (isolamento de Lou)</td>
                            <td className="p-4 text-xs">Evoca solidão ou ameaça iminente</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Linhas Guiadoras</td>
                            <td className="p-4 text-xs">Linhas que direcionam o olhar</td>
                            <td className="p-4 text-xs italic">Nightcrawler (diagonais para acidente)</td>
                            <td className="p-4 text-xs">Conecta elementos para fluxo narrativo</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        {/* Tabela de Enquadramento */}
        <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Maximize className="text-purple-400" /> Tipos de Enquadramento
            </h3>
            <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                <table className="w-full text-left border-collapse min-w-[900px]">
                    <thead>
                        <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                            <th className="p-4 font-bold w-[20%]">Tipo de Enquadramento</th>
                            <th className="p-4 w-[30%]">Características</th>
                            <th className="p-4 w-[25%]">Exemplo</th>
                            <th className="p-4 w-[25%]">Uso Profissional</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Single Shot</td>
                            <td className="p-4 text-xs">Isolamento de um sujeito</td>
                            <td className="p-4 text-xs italic">X-Men: Days of Future Past</td>
                            <td className="p-4 text-xs">Introspecção emocional</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Over-the-Shoulder</td>
                            <td className="p-4 text-xs">Perspectiva subjetiva</td>
                            <td className="p-4 text-xs italic">Westworld</td>
                            <td className="p-4 text-xs">Diálogos imersivos</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Point-of-View</td>
                            <td className="p-4 text-xs">Visão do personagem</td>
                            <td className="p-4 text-xs italic">Kill Bill</td>
                            <td className="p-4 text-xs">Suspense e empatia</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Insert Shot</td>
                            <td className="p-4 text-xs">Detalhe específico</td>
                            <td className="p-4 text-xs italic">Obras dos Coen Brothers</td>
                            <td className="p-4 text-xs">Ironia dramática</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-purple-300">Plano Sequência</td>
                            <td className="p-4 text-xs">Movimento contínuo</td>
                            <td className="p-4 text-xs italic">1917</td>
                            <td className="p-4 text-xs">Continuidade temporal</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
      </section>

      {/* 6. Considerações Avançadas */}
      <section className="bg-white/5 border border-white/10 p-8 rounded-3xl">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Layers className="text-purple-400" /> Considerações Avançadas para Profissionais
        </h3>
        <p className="text-white/70 text-sm leading-relaxed mb-6">
            Para se tornar um grande profissional, integre composição com outros elementos: luz para contrastes simbólicos, cores para psicologia emocional e movimento para dinamismo. Estude teorias como Arnheim para suspense via tensões visuais. Colabore com diretores para alinhar visão, teste em pré-produção e adapte a diversidade cultural para composições inclusivas. Evite rigidez; inove quebrando padrões, mas com intenção narrativa. Recursos como análise de frames de mestres (Deakins, Lubezki) e prática em software de edição aprimoram habilidades, transformando técnicos em artistas que influenciam a sétima arte globalmente.
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <strong className="text-purple-300 text-xs uppercase mb-2 block">Aplicações Práticas</strong>
                <p className="text-white/60 text-xs">Profissionais como Roger Deakins usam composição para simbolismo sutil, posicionando elementos em camadas para narrativas implícitas. Experimente com lentes wide para distorções que representem estados mentais, ou teleobjetivas para isolamento, sempre testando em sets reais para refinar o impacto.</p>
            </div>
            <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <strong className="text-purple-300 text-xs uppercase mb-2 block">Impactos na Profissão</strong>
                <p className="text-white/60 text-xs">Dominar esses conceitos transforma amadores em experts, permitindo que criem visuais que dialogam com o subconsciente, mas lembre-se de colaborar com equipes para perspectivas equilibradas.</p>
            </div>
        </div>
      </section>

    </div>
  );
};

export default CompositionModule;

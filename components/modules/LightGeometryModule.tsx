
import React from 'react';
import { Sun, User, ArrowDown, Move, BookOpen, Layers, Zap, Search, PenTool, Film, GraduationCap, Microscope, LayoutTemplate, Box, Maximize, Frame, Focus, Briefcase, ShoppingBag, Coffee, XCircle, Grid, Monitor, Mic, Anchor, Battery, Smartphone, CheckCircle, AlertTriangle, Play, Settings, DollarSign, Image as ImageIcon, Sliders, Eye, ScanLine, Target, Info, Activity, BarChart2, Scan, Aperture, MoveHorizontal, RotateCcw, RefreshCw, MapPin, Check, Home, UserCheck, Dumbbell, Palette } from 'lucide-react';

const LightGeometryModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
        {/* Header */}
        <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-2">
                    Módulo 02 • Aula 02
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Geometria da Luz: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-300">
                        Óptica e Posicionamento
                    </span>
                </h1>
                <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-indigo-500 pl-6">
                    A geometria da luz na cinematografia representa uma interseção entre princípios físicos da óptica geométrica e a arte narrativa do cinema, permitindo que diretores de fotografia controlem a percepção visual do espectador por meio de raios de luz, ângulos, reflexos e refrações.
                </p>
            </div>
        </div>

        {/* 1. Visão Geral (The Bullet Points) */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <h3 className="text-indigo-300 font-bold mb-3 flex items-center gap-2 text-sm"><Zap size={16}/> Propagação e Raios</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    A luz se propaga em linhas retas em meios homogêneos, formando sombras e penumbras que definem a profundidade e o contraste em cenas; evidências indicam que diretores de fotografia usam isso para guiar o olhar do espectador, criando tensão ou clareza.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <h3 className="text-indigo-300 font-bold mb-3 flex items-center gap-2 text-sm"><RefreshCw size={16}/> Reflexão e Refração</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    Reflexos seguem ângulos iguais de incidência e reflexão, enquanto a refração desvia raios ao mudar de meio, afetando lentes e distorções; pesquisas sugerem que isso é essencial para controlar flares e profundidade de campo, embora haja variações práticas em sets reais.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <h3 className="text-indigo-300 font-bold mb-3 flex items-center gap-2 text-sm"><Box size={16}/> Posições Geométricas</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    Configurações como luz frontal, lateral ou de contraluz moldam silhuetas e texturas; estudos apontam que setups de três pontos (chave, preenchimento e fundo) oferecem versatilidade, mas podem ser adaptados para narrativas específicas, evitando rigidez formulaica.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <h3 className="text-indigo-300 font-bold mb-3 flex items-center gap-2 text-sm"><Frame size={16}/> Influência na Composição</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    Linhas e formas geométricas interagidas pela luz criam simetria ou assimetria; evidências de filmes como <em>The Grand Budapest Hotel</em> mostram que isso realça padrões visuais, embora haja debates sobre o excesso da Regra dos Terços limitar a criatividade.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors lg:col-span-2">
                <h3 className="text-indigo-300 font-bold mb-3 flex items-center gap-2 text-sm"><Sun size={16}/> Qualidade e Impactos Visuais</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    Luz dura gera sombras definidas para drama, enquanto suave reduz contraste para suavidade; parece provável que entender a lei do quadrado inverso ajude a gerenciar intensidade, promovendo imersão emocional sem sobrecarregar a cena.
                </p>
            </div>
        </section>

        {/* 2. Conceitos, Técnicas e Narrativa */}
        <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
            <div className="flex items-center gap-3 mb-2">
                <BookOpen className="text-purple-400" size={28} />
                <h2 className="text-2xl font-bold text-white">Conceitos, Técnicas e Narrativa</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-indigo-500 pl-3">Conceitos Básicos</strong>
                    <p className="text-white/70 text-sm leading-relaxed">
                        A geometria da luz, ou óptica geométrica aplicada à cinematografia, trata a luz como raios que seguem trajetórias lineares, interagindo com superfícies e meios para criar imagens. Diretores de fotografia (DFs) usam isso para manipular sombras, reflexos e refrações, influenciando o humor da cena. Por exemplo, a propagação retilínea explica como luzes posicionadas em ângulos específicos projetam sombras que adicionam dimensionalidade, como em setups onde uma fonte pontual cria penumbras suaves.
                    </p>
                </div>
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-indigo-500 pl-3">Técnicas Práticas</strong>
                    <p className="text-white/70 text-sm leading-relaxed">
                        No set, posições como luz chave (dominante, a 45 graus do sujeito) e preenchimento (oposta, para atenuar sombras) formam o setup clássico de três pontos. Ângulos de incidência afetam reflexos especulares em objetos polidos, exigindo ajustes para evitar glare. Refração em lentes controla o foco, com índices de refração determinando desvios que criam efeitos como bokeh.
                    </p>
                </div>
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-indigo-500 pl-3">Impactos na Narrativa</strong>
                    <p className="text-white/70 text-sm leading-relaxed">
                        Essas propriedades geométricas evocam emoções: luz lateral realça contornos para tensão, enquanto frontal uniformiza para conforto. Em filmes de terror, luz de baixo distorce rostos via sombras ascendentes, guiando a atenção e reforçando temas ideológicos.
                    </p>
                </div>
            </div>
        </section>

        {/* 3. Deep Dive: Fundamentos Físicos */}
        <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
            <div className="flex items-center gap-3 mb-6">
                <Microscope className="text-purple-400" size={32} />
                <h2 className="text-3xl font-bold text-white">Fundamentos Físicos da Geometria da Luz</h2>
            </div>

            <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6">
                <p>
                    Essa abordagem, enraizada em conceitos clássicos como os descritos por Euclides e refinados por Snell e Descartes, ignora aspectos ondulatórios da luz para focar em trajetórias lineares e interações macroscópicas, essenciais para a formação de imagens em lentes, a criação de sombras e a composição de cenas. Na prática, a luz é tratada como um elemento geométrico que molda o espaço tridimensional em um quadro bidimensional, influenciando não apenas a visibilidade, mas também a emoção, o ritmo e a ideologia da narrativa. Por exemplo, em obras como <em>Blade Runner</em>, a interação geométrica da luz com superfícies reflexivas cria camadas de profundidade que simbolizam alienação urbana, enquanto em comédias leves, configurações uniformes evitam contrastes dramáticos para manter um tom acessível.
                </p>
                <p>
                    A luz, como radiação eletromagnética visível propagando-se a aproximadamente 300.000 km/s no vácuo, é modelada como raios retos em meios homogêneos, seguindo três princípios fundamentais: <strong>propagação retilínea</strong> (linhas retas sem desvios curvilíneos), <strong>independência dos raios</strong> (cruzamentos sem interferência) e <strong>reversibilidade</strong> (trajetos idênticos em sentidos opostos). Esses princípios, baseados no de Fermat (caminho de menor tempo), explicam fenômenos cotidianos no set, como a formação de sombras: uma fonte puntiforme cria sombras nítidas, enquanto fontes extensas geram penumbras (transições suaves de luz para escuridão), permitindo que DFs manipulem a dimensionalidade. Em câmeras, raios de objetos iluminados passam por orifícios ou lentes, invertendo imagens no sensor – um conceito derivado de câmeras obscuras primitivas, onde a geometria determina a nitidez e o tamanho da imagem projetada.
                </p>
                <p>
                    A <strong>reflexão</strong> ocorre quando raios incidem em superfícies, desviando-se com ângulo de incidência igual ao de reflexão, mantendo raios, normal e plano coplanares. Em cinematografia, isso se aplica a espelhos em visores DSLR (reflexão para o ocular) ou superfícies especulares em cenas, criando imagens virtuais ou reais que adicionam camadas narrativas, como duplicações simbólicas em filmes psicológicos. Superfícies irregulares causam reflexão difusa, espalhando luz para texturas suaves, enquanto polidas geram especulares, ideais para highlights dramáticos.
                </p>
                <p>
                    A <strong>refração</strong>, governada pela lei de Snell ($n_1 \sin \theta_1 = n_2 \sin \theta_2$), altera velocidades e direções ao mudar de meio (ex.: ar para vidro, com índices como 1,5 para vidro), causando desvios que explicam ilusões ópticas, como objetos "quebrados" em água. Em lentes convergentes (biconvexas), raios paralelos focam em pontos, ampliando intensidade e reduzindo exposição; lentes divergentes espalham, criando efeitos de desfoque. A reflexão interna total, em ângulos críticos, retém luz em prismas ou fibras, útil para redirecionar feixes em equipamentos de iluminação.
                </p>
            </div>
        </section>

        {/* 4. Posições e Configurações Geométricas (The Clock Visual + Text) */}
        <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
             
             {/* Visual Clock Representation */}
             <div className="relative aspect-square md:aspect-video bg-black/20 rounded-3xl border border-white/5 flex items-center justify-center shadow-inner mb-12">
                <span className="absolute top-4 text-white/20 font-bold">12 (Back)</span>
                <span className="absolute bottom-4 text-white/20 font-bold">6 (Front)</span>
                <span className="absolute left-4 text-white/20 font-bold">9</span>
                <span className="absolute right-4 text-white/20 font-bold">3</span>

                {/* Subject */}
                <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center relative shadow-2xl z-20">
                    <User size={60} className="text-white/50" />
                    <span className="absolute -bottom-8 text-xs text-white/30 uppercase tracking-widest font-bold">Sujeito</span>
                </div>

                {/* Camera */}
                <div className="absolute bottom-12 w-10 h-10 bg-white/20 rounded flex items-center justify-center z-20 backdrop-blur-md border border-white/10">
                    <ArrowDown size={20} className="text-white" />
                </div>

                {/* Dynamic Lights */}
                <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <div className="w-4 h-12 bg-yellow-500 rounded-full blur-[10px]"></div>
                    <span className="text-[9px] text-yellow-500 font-bold mt-1 uppercase">Rim Light</span>
                </div>
                <div className="absolute bottom-24 right-1/4 flex flex-col items-center">
                    <div className="w-12 h-12 bg-white rounded-full blur-[20px] opacity-80"></div>
                    <span className="text-[9px] text-white font-bold mt-1 uppercase">Key (45º)</span>
                </div>
                <div className="absolute bottom-24 left-1/4 flex flex-col items-center opacity-50">
                    <div className="w-8 h-8 bg-blue-400 rounded-full blur-[20px]"></div>
                    <span className="text-[9px] text-blue-300 font-bold mt-1 uppercase">Fill</span>
                </div>
            </div>

            <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Move className="text-indigo-400" /> Posições e Configurações Geométricas de Luzes
                </h3>
                <p>
                    Na iluminação cinematográfica, a geometria dita o posicionamento para criar efeitos visuais específicos. O setup de três pontos – luz chave (principal, dominante, projetando sombras intensas), preenchimento (oposta, atenuando sombras) e fundo (separando sujeito do background) – serve como base, mas é adaptável. A chave, frequentemente a 45 graus do sujeito, define qualidade: dura (sombras definidas, realçando texturas) ou suave (difusa, reduzindo contraste). O preenchimento, ajustável em intensidade, varia por gênero: mais para comédias (high-key, baixo contraste), menos para terror (low-key, sombras profundas). A luz de fundo, como hair light, adiciona separação tridimensional, evitando fusão com o fundo. Posições alternativas incluem frontal (uniforme, sem sombras), lateral (contornos destacados), contraluz (silhuetas para mistério), de baixo (distorções para terror) e de cima (realce de feições, como maçãs do rosto).
                </p>
                <div className="bg-indigo-900/20 p-6 rounded-2xl border border-indigo-500/20 my-6">
                    <p className="text-sm italic text-indigo-200">
                        <strong>Lei do Quadrado Inverso:</strong> A lei do quadrado inverso (intensidade ∝ 1/distância²) governa a queda de luz, exigindo posicionamentos precisos para evitar over ou underexposure. Fontes naturais (sol) vs. artificiais (LEDs, HMIs) interagem geometricamente: luz motivada simula origens diegéticas (ex.: janela como chave), enquanto prática (visível no quadro) adiciona realismo. Ferramentas como diffusers (soft boxes) espalham raios para suavidade, gels alteram cor (azul para moonlight), e cookies criam padrões geométricos de sombra.
                    </p>
                </div>
                <p>
                    Em abordagens práticas, comece pelo background, usando luz disponível e minimalismo: observe espaço, sinta atmosfera e replique com ajustes espaciais, priorizando colaboração com designers de produção para integrar arquitetura e luz.
                </p>
            </div>
        </section>

        {/* 5. Composição e Narrativa Visual */}
        <section className="space-y-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Frame className="text-indigo-400" /> Influência na Composição e Narrativa Visual
            </h3>
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
                <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed">
                    <p>
                        A geometria da luz se entrelaça com linhas, formas e padrões na composição, guiando o olhar via simetria (ex.: Wes Anderson em <em>The Grand Budapest Hotel</em>) ou perspectiva de ponto único (Stanley Kubrick em <em>2001</em>). Linhas diagonais ou triângulos dourados dividem o quadro, com luz destacando contrastes para profundidade; a Regra dos Terços é útil, mas excessiva torna imagens monótonas, preferindo métodos como triângulos para dinamismo.
                    </p>
                    <p>
                        Luz interage com essas estruturas: em "smart side" (luz oposta à câmera), cria silhuetas tensas; em "dumb side" (frente à câmera), promove clareza confortável. Efeitos como lens flare (reflexão interna em lentes) ou bokeh (desfoque geométrico) adicionam estética, enquanto chiaroscuro (alto contraste) evoca mistério em noir.
                    </p>
                    <p>
                        Medidas como lumens (fluxo) e Kelvins (temperatura: 3200K quente, 5600K daylight) quantificam impactos, com cores evocando emoções (azul para incerteza). Em pós-produção, gradação ajusta esses elementos geométricos para coesão narrativa. Desafios incluem variabilidade ambiental (umidade afetando difusão) e adaptações para movimento, exigindo testes iterativos: prototipe setups, ajuste ângulos e integre com materiais da cena para realismo tangível.
                    </p>
                </div>
            </div>
        </section>

        {/* 6. Tables Section */}
        <section className="space-y-12">
            
            {/* Tabela de Posições */}
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Grid className="text-indigo-400" /> Tabela de Posições Geométricas e Efeitos
                </h3>
                <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                                <th className="p-4 font-bold w-[15%]">Posição da Luz</th>
                                <th className="p-4 w-[25%]">Descrição Geométrica</th>
                                <th className="p-4 w-[30%]">Efeitos Visuais</th>
                                <th className="p-4 w-[15%]">Exemplos em Filmes</th>
                                <th className="p-4 w-[15%]">Considerações Práticas</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-indigo-300">Frontal</td>
                                <td className="p-4 text-xs">Raios paralelos ao eixo da câmera, incidência normal.</td>
                                <td className="p-4 text-xs">Uniformidade, eliminação de sombras; sensação de conforto.</td>
                                <td className="p-4 text-xs italic">When Harry Met Sally</td>
                                <td className="p-4 text-xs">Evita dimensionalidade; use para clareza em diálogos.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-indigo-300">Lateral</td>
                                <td className="p-4 text-xs">Ângulos de 45-90 graus laterais ao sujeito.</td>
                                <td className="p-4 text-xs">Destaque de contornos e texturas; cria profundidade.</td>
                                <td className="p-4 text-xs italic">Touch of Evil (Noir)</td>
                                <td className="p-4 text-xs">Ajuste intensidade para evitar sombras excessivas; ideal para realçar feições.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-indigo-300">Contraluz</td>
                                <td className="p-4 text-xs">Raios opostos à câmera, criando silhuetas.</td>
                                <td className="p-4 text-xs">Separação do fundo; drama via bordas iluminadas.</td>
                                <td className="p-4 text-xs italic">A Nightmare on Elm Street</td>
                                <td className="p-4 text-xs">Combine com preenchimento para evitar perda de detalhes; use gels para cor.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-indigo-300">De Baixo</td>
                                <td className="p-4 text-xs">Incidência ascendente, ângulos inferiores.</td>
                                <td className="p-4 text-xs">Distorções via sombras ascendentes; efeito sinistro.</td>
                                <td className="p-4 text-xs italic">Cenas de horror com lanternas</td>
                                <td className="p-4 text-xs">Difunda para suavizar; evite em retratos neutros.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-indigo-300">De Cima</td>
                                <td className="p-4 text-xs">Raios descendentes, como holofotes.</td>
                                <td className="p-4 text-xs">Realce de maçãs do rosto; beleza ou opressão.</td>
                                <td className="p-4 text-xs italic">Her</td>
                                <td className="p-4 text-xs">Controle queda com distância; use para simbolizar autoridade.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Tabela de Fenômenos */}
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Activity className="text-purple-400" /> Tabela de Fenômenos Ópticos e Aplicações
                </h3>
                <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                                <th className="p-4 font-bold w-[20%]">Fenômeno</th>
                                <th className="p-4 w-[20%]">Equação/Princípio</th>
                                <th className="p-4 w-[25%]">Aplicação em Cinematografia</th>
                                <th className="p-4 w-[20%]">Impactos Narrativos</th>
                                <th className="p-4 w-[15%]">Limitações</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-purple-300">Propagação Retilínea</td>
                                <td className="p-4 text-xs">Linhas retas em meios homogêneos.</td>
                                <td className="p-4 text-xs">Formação de sombras e imagens invertidas em lentes.</td>
                                <td className="p-4 text-xs">Cria profundidade e foco seletivo.</td>
                                <td className="p-4 text-xs">Ignora difração em escalas pequenas.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-purple-300">Reflexão</td>
                                <td className="p-4 text-xs">$\theta_i = \theta_r$.</td>
                                <td className="p-4 text-xs">Espelhos em visores; highlights em superfícies.</td>
                                <td className="p-4 text-xs">Duplicações simbólicas para psicologia.</td>
                                <td className="p-4 text-xs">Pode causar glare indesejado.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-purple-300">Refração</td>
                                <td className="p-4 text-xs">$n_1 \sin \theta_1 = n_2 \sin \theta_2$.</td>
                                <td className="p-4 text-xs">Foco em lentes; distorções em água.</td>
                                <td className="p-4 text-xs">Efeitos como bokeh para isolamento emocional.</td>
                                <td className="p-4 text-xs">Aberrações cromáticas em lentes baratas.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-purple-300">Difusão</td>
                                <td className="p-4 text-xs">Espalhamento via reflexões parciais.</td>
                                <td className="p-4 text-xs">Luz suave para atmosferas calmas.</td>
                                <td className="p-4 text-xs">Reduz contraste para gêneros leves.</td>
                                <td className="p-4 text-xs">Perde intensidade com distância.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-purple-300">Queda de Intensidade</td>
                                <td className="p-4 text-xs">$I \propto 1/d^2$.</td>
                                <td className="p-4 text-xs">Gerenciamento de exposição em sets.</td>
                                <td className="p-4 text-xs">Cria gradientes para realismo espacial.</td>
                                <td className="p-4 text-xs">Exige mais potência para distâncias longas.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </section>

        {/* 7. Advanced Applications & Conclusion */}
        <section className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Sliders className="text-indigo-400" /> Aplicações Avançadas e Considerações
                </h4>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                    Em cinematografia digital vs. analógica, a geometria permanece central: sensores captam raios refratados, com obturadores controlando exposição sequencial para frames. Técnicas avançadas incluem <strong>motivated lighting</strong> (justificando fontes geometricamente para imersão) e uso de reflectors para redirecionar raios sem adicionar fixtures.
                </p>
                <p className="text-white/70 text-sm leading-relaxed">
                    Limitações surgem em escalas micro (onde óptica física domina com difração), exigindo correções como lentes asféricas para aberrações. Em educação, DFs começam com regras simples (ex.: três pontos), depois as quebram para inovação, como em documentários que aumentam luz disponível para naturalismo.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <GraduationCap className="text-purple-400" /> Conclusão
                </h4>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                    Pesquisas em psicologia visual confirmam que padrões geométricos iluminados desencadeiam respostas emocionais, tornando a luz uma ferramenta narrativa pivotal.
                </p>
                <div className="bg-black/20 p-4 rounded-xl text-xs text-white/60 italic border border-white/5 leading-relaxed">
                    "Dominar isso envolve exploração: analise locações, teste ângulos e adapte para variáveis como movimento, garantindo que a geometria da luz não só ilumine, mas conte a história de forma sensorial e imersiva."
                </div>
            </div>
        </section>

    </div>
  );
};

export default LightGeometryModule;

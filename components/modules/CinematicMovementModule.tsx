
import React from 'react';
import { Film, History, Globe, Brain, Zap, Layers, Video, BookOpen, MonitorPlay, Users, Star, Tv, PenTool } from 'lucide-react';

const CinematicMovementModule: React.FC = () => {
  
  const movementsData = [
    {
      name: "Expressionismo Alemão",
      period: "1919-1930",
      origin: "Alemanha",
      characteristics: "Estética sombria, distorcida e exagerada; uso de sombras, cenários pintados e expressões teatrais para representar angústia interna e pesadelos coletivos; fotografia expressionista com contrastes altos.",
      context: "Resposta à derrota na Primeira Guerra Mundial e instabilidade econômica; influenciado por pinturas expressionistas; interrompido pelo Nazismo, migrando talentos para Hollywood.",
      directors: "F.W. Murnau, Fritz Lang, Robert Wiene, G.W. Pabst.",
      movies: "O Gabinete do Dr. Caligari (1920), Nosferatu (1922), Metrópolis (1927), Fausto (1926), M, o Vampiro de Dusseldorf (1931).",
      icon: <Zap className="text-yellow-400" size={24} />
    },
    {
      name: "Cinema Soviético / Montagem",
      period: "1917-1930",
      origin: "União Soviética",
      characteristics: "Ênfase na montagem como ferramenta ideológica; cortes rápidos para criar tensão e significados novos (efeito Kuleshov); documentários experimentais que reconstroem realidade via edição; foco em propaganda revolucionária.",
      context: "Pós-Revolução de 1917, com incentivos estatais para cinema como ferramenta educativa; rejeição inicial à propaganda sem liberdade criativa; impacto na teoria cinematográfica global.",
      directors: "Sergei Eisenstein, Dziga Vertov.",
      movies: "O Encouraçado Potemkin (1925), Um Homem com uma Câmera (1929), A Greve (1925), O Fim de São Petersburgo (1927).",
      icon: <Layers className="text-red-400" size={24} />
    },
    {
      name: "Neorrealismo Italiano",
      period: "1943-1952",
      origin: "Itália",
      characteristics: "Realismo documental; atores não profissionais, locações reais, narrativas sobre classe trabalhadora sem finais felizes; longos planos-sequência, iluminação natural e crítica social a opressões.",
      context: "Pós-Segunda Guerra Mundial, em uma Itália devastada; reação ao fascismo e ao glamour hollywoodiano; influenciou movimentos globais como Nouvelle Vague e Cinema Novo.",
      directors: "Roberto Rossellini, Vittorio De Sica, Luchino Visconti, Giuseppe De Santis, Michelangelo Antonioni, Federico Fellini.",
      movies: "Roma, Cidade Aberta (1945), Ladrões de Bicicleta (1948), A Terra Treme (1948), Obsessão (1943), Arroz Amargo (1949), Humberto D. (1952), Os Boas Vidas (1953).",
      icon: <Globe className="text-green-400" size={24} />
    },
    {
      name: "Nouvelle Vague",
      period: "1958-1967",
      origin: "França",
      characteristics: "Cinema de autor não comercial; narrativas não lineares, cortes abruptos, filmagens em ruas com baixo orçamento; tom documental, diálogos profundos e mergulho no existencial; rejeição ao sistema de estúdios.",
      context: "Década de 1950, liderado por críticos da Cahiers du Cinéma; influenciado por realismo poético e neorrealismo; atraiu diretores internacionais e revolucionou a estética global.",
      directors: "François Truffaut, Jean-Luc Godard, Claude Chabrol, Éric Rohmer, Jacques Rivette, Louis Malle, Alain Resnais.",
      movies: "Os Incompreendidos (1959), Acossado (1960), Jules e Jim (1962), O Demônio das Onze Horas (1965), Nas Garras do Vício (1958), Hiroshima, Meu Amor (1959), O Signo do Leão (1962), Cléo das 5 às 7 (1962), O Desprezo (1963).",
      icon: <Video className="text-blue-400" size={24} />
    },
    {
      name: "Cinema Novo",
      period: "1960-1970",
      origin: "Brasil",
      characteristics: "Consciência política e social; filmagens fora de estúdios, influenciadas por neorrealismo e nouvelle vague; denúncias sutis à ditadura, foco no presente e resistência cultural.",
      context: "Década de 1960, durante ditadura militar; onda criativa reconhecida internacionalmente; equilíbrio entre autor e nacionalismo.",
      directors: "Glauber Rocha, Ruy Guerra, Cacá Diegues, Joaquim Pedro de Andrade, Nelson Pereira dos Santos, Eduardo Coutinho, Júlio Bressane, Cao Hamburger, Kleber Mendonça Filho.",
      movies: "Deus e o Diabo na Terra do Sol (1964), Terra em Transe (1967), Macunaíma (1969), Vidas Secas (1963), Rio 40 Graus (1955), Os Fuzis (1964), A Grande Cidade (1966), Cabra Marcado para Morrer (1984), Matou a Família e Foi ao Cinema (1969), O Ano em que Meus Pais Saíram de Férias (2006), Bacurau (2019).",
      icon: <Star className="text-yellow-400" size={24} />
    },
    {
      name: "Nova Hollywood",
      period: "1967-1980",
      origin: "EUA",
      characteristics: "Temáticas violentas, anti-heróis, drogas e plot twists; influências de movimentos europeus; rejeição ao sistema clássico de estúdios; filmes cult com imprevisibilidade narrativa.",
      context: "Década de 1960, pós-Guerra do Vietnã e fadiga de narrativas tradicionais; liderado por diretores universitários; transição para blockbusters.",
      directors: "Martin Scorsese, Francis Ford Coppola, Arthur Penn, Roman Polanski, Franklin J. Schaffner, Brian De Palma, Terrence Malick, Mike Nichols, John Cassavetes.",
      movies: "Bonnie e Clyde (1967), O Poderoso Chefão (1972), Taxi Driver (1976), Um Dia de Cão (1975), A Primeira Noite de um Homem (1967), Easy Rider (1969), O Franco Atirador (1978), A Conversação (1974), Perdidos na Noite (1969), Tubarão (1975), Planeta dos Macacos (1968), O Bebê de Rosemary (1968).",
      icon: <Film className="text-purple-400" size={24} />
    },
    {
      name: "Cinema Pós-Moderno",
      period: "1980-presente",
      origin: "Global",
      characteristics: "Hibridismo narrativo; paródia ao senso comum, montagem ágil como videoclipes; equilíbrio entre complexidade e acessibilidade comercial; rompimento com originalidade absoluta.",
      context: "Contexto pós-moderno de paradoxos; visões divididas sobre oposição ou junção ao modernismo; influenciado por tecnologia e globalização.",
      directors: "Yorgos Lanthimos, Alejandro Iñárritu, Spike Jonze.",
      movies: "A Lagosta (2015), Birdman (2014), Ela (2013).",
      icon: <MonitorPlay className="text-pink-400" size={24} />
    },
    {
      name: "Cinema Independente",
      period: "1990-presente",
      origin: "Global",
      characteristics: "Liberdade autoral; produções fora de grandes estúdios, com orçamentos variáveis; complexidade narrativa e originalidade; financiadas por atores ou festivais.",
      context: "Ênfase na independência criativa; mistura de baixo e alto custo; impacto em prêmios como Oscar.",
      directors: "Quentin Tarantino, Selton Mello, Kléber Mendonça Filho, Brad Pitt (produtor).",
      movies: "Cães de Aluguel (1993), O Palhaço (2011), O Som ao Redor (2013), Quem Quer Ser um Milionário? (2008), Spotlight (2015), A Árvore da Vida (2011), O Assassinato de Jesse James pelo Covarde Robert Ford (2007).",
      icon: <PenTool className="text-orange-400" size={24} />
    },
    {
      name: "Cinema e Tecnologia / Expanded Cinema",
      period: "1960-presente",
      origin: "Global",
      characteristics: "Integração de 3D, CGI e mídias para imersão sensorial; composição virtual; sinestesia apelando a múltiplos sentidos; expansão além da tela.",
      context: "Conceito de Gene Youngblood (1960); evolução com digital; debates sobre \"prazer sintético\" vs. perda de essência narrativa.",
      directors: "James Cameron, Christopher Nolan, Alfonso Cuarón.",
      movies: "Avatar (2009), A Origem (2010), Gravidade (2013).",
      icon: <Tv className="text-cyan-400" size={24} />
    }
  ];

  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-2">
                Módulo 03 • Aula 02
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Movimentos Cinematográficos: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    Evolução e Linguagem
                </span>
            </h1>
            <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-blue-500 pl-6">
                Uma jornada profunda pelas correntes artísticas que revolucionaram a linguagem visual, técnica e narrativa do cinema ao longo da história.
            </p>
        </div>
      </div>

      {/* 1. Visão Geral (Grid de Pontos Principais) */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
            <strong className="text-blue-300 block mb-2 text-sm flex items-center gap-2"><History size={16}/> Interpretação Histórica</strong>
            <p className="text-white/70 text-xs leading-relaxed">
                Evidências indicam que os movimentos cinematográficos surgiram como respostas a contextos sociais, políticos e econômicos, moldando a evolução da linguagem visual do cinema, embora haja variações em como diferentes culturas adaptaram essas influências.
            </p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
            <strong className="text-blue-300 block mb-2 text-sm flex items-center gap-2"><Layers size={16}/> Características Comuns</strong>
            <p className="text-white/70 text-xs leading-relaxed">
                Pesquisa sugere que muitos movimentos priorizaram inovações técnicas, como montagem e edição, para transmitir realismo ou subjetividade, mas com controvérias sobre o equilíbrio entre forma artística e conteúdo propagandístico.
            </p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
            <strong className="text-blue-300 block mb-2 text-sm flex items-center gap-2"><Globe size={16}/> Influência Global</strong>
            <p className="text-white/70 text-xs leading-relaxed">
                Parece provável que movimentos europeus e latino-americanos influenciaram o cinema hollywoodiano, promovendo diversidade narrativa, embora haja debates sobre a dominação cultural dos EUA.
            </p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
            <strong className="text-blue-300 block mb-2 text-sm flex items-center gap-2"><Tv size={16}/> Evolução Técnica</strong>
            <p className="text-white/70 text-xs leading-relaxed">
                Estudos apontam que avanços como o som e a cor expandiram expressões, mas exigiram adaptações que nem sempre foram bem recebidas, respeitando perspectivas de cineastas independentes.
            </p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors lg:col-span-2">
            <strong className="text-blue-300 block mb-2 text-sm flex items-center gap-2"><Zap size={16}/> Impacto Atual</strong>
            <p className="text-white/70 text-xs leading-relaxed">
                É provável que esses movimentos inspirem o cinema contemporâneo, evocando empatia por temas sociais, mas variando por gênero e incentivando abordagens inclusivas.
            </p>
        </div>
      </section>

      {/* 2. Conceitos e Aplicações */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
        <div className="flex items-center gap-3 mb-2">
            <BookOpen className="text-blue-400" size={28} />
            <h2 className="text-2xl font-bold text-white">Conceitos e Aplicações Práticas</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Conceitos Básicos</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    Os movimentos cinematográficos são correntes artísticas que definem estilos, temáticas e técnicas em períodos específicos, influenciando a forma como histórias são contadas visualmente. Exemplos incluem o Expressionismo Alemão, com distorções para expressar angústia, e o Neorrealismo Italiano, focado na realidade pós-guerra.
                </p>
            </div>
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Aplicações Práticas</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    Cineastas usam esses movimentos para inovar: adote montagem soviética para tensão rítmica ou Nouvelle Vague para narrativas não lineares. Experimente em sets reais para entender impactos.
                </p>
            </div>
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Impactos na Narrativa</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    Esses movimentos evocam emoções: realismo para empatia social, surrealismo para introspecção. Em gêneros como drama, amplificam temas, guiando o público sem distrações.
                </p>
            </div>
        </div>
      </section>

      {/* 3. Deep Dive: Fundamentos Teóricos */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
        <div className="flex items-center gap-3 mb-6">
            <History className="text-blue-400" size={32} />
            <h2 className="text-3xl font-bold text-white">Fundamentos Teóricos e Evolução Histórica</h2>
        </div>

        <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6">
            <p>
                Os movimentos cinematográficos emergem da interseção entre arte, tecnologia e sociedade. Desde os primórdios, com a invenção do cinematógrafo pelos irmãos Lumière em 1895, o cinema evoluiu de exibições documentais para narrativas complexas, influenciadas por guerras mundiais, revoluções e avanços como o som (década de 1920) e a cor (década de 1930).
            </p>
            <p>
                Teoricamente, esses movimentos seguem princípios como a <strong>Teoria dos Autores</strong> (defendida por André Bazin na revista <em>Cahiers du Cinéma</em>), que enfatiza o diretor como criador autoral, ou a montagem como ferramenta para manipular tempo e emoção, como proposto por Sergei Eisenstein.
            </p>
            <p>
                Historicamente, o cinema silencioso (1895-1927) pavimentou o caminho com experimentos visuais, enquanto a era sonora introduziu diálogos e profundidade psicológica. Movimentos pós-guerra, como o Neorrealismo, reagiram ao fascismo e à devastação econômica, priorizando autenticidade. Na década de 1960, a contracultura impulsionou rupturas como a Nouvelle Vague e o Cinema Novo, questionando narrativas lineares e imperialismo cultural. No pós-modernismo, hibridismos com tecnologia (ex.: 3D e CGI) criaram experiências imersivas, mas geraram debates sobre perda de profundidade em favor do espetáculo. Essa evolução reflete uma dialética: tradição versus inovação, realismo versus abstração, acessibilidade versus experimentalismo.
            </p>
        </div>
      </section>

      {/* 4. Lista Detalhada de Movimentos (Visual Cards) */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-4">
            <Film className="text-blue-400" size={28} />
            <h2 className="text-2xl font-bold text-white">Principais Movimentos Cinematográficos</h2>
        </div>

        <div className="grid gap-6">
            {movementsData.map((mov, index) => (
                <div key={index} className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 hover:bg-white/[0.08] transition-all duration-300 group">
                    <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                        {/* Icon & Title */}
                        <div className="md:w-1/4 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-slate-900 rounded-2xl border border-white/10">
                                    {mov.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white leading-tight">{mov.name}</h3>
                                    <p className="text-xs text-white/40 mt-1 font-mono uppercase tracking-wider">{mov.period} • {mov.origin}</p>
                                </div>
                            </div>
                            <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                                <span className="text-[10px] uppercase font-bold text-blue-300 block mb-2">Contexto Histórico</span>
                                <p className="text-xs text-white/70 leading-relaxed">{mov.context}</p>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="md:w-3/4 space-y-6">
                            <div>
                                <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> Características Principais
                                </h4>
                                <p className="text-sm text-white/70 leading-relaxed">{mov.characteristics}</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                                        <Users size={14} className="text-white/50"/> Diretores Influentes
                                    </h4>
                                    <p className="text-xs text-white/60 leading-relaxed">{mov.directors}</p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                                        <Film size={14} className="text-white/50"/> Filmes Notáveis
                                    </h4>
                                    <p className="text-xs text-white/60 leading-relaxed italic">{mov.movies}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* 5. Influências Psicológicas e Narrativas */}
      <div className="bg-gradient-to-r from-blue-900/20 to-slate-900 border border-blue-500/20 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Brain className="text-blue-400" /> Influências Psicológicas e Narrativas
        </h4>
        <div className="prose prose-invert prose-sm max-w-none text-white/70 leading-relaxed space-y-4">
            <p>
                Os movimentos exploram a psicologia da percepção para evocar respostas emocionais. Inspirados em teorias como a <strong>Gestalt</strong>, usam contrastes para criar tensões visuais, forçando o espectador a resolver conflitos internos.
            </p>
            <ul className="list-disc list-inside space-y-2">
                <li><strong>Cores e Sombras:</strong> No Expressionismo, transmitem ansiedade e angústia.</li>
                <li><strong>Realismo:</strong> No Neorrealismo, fomenta empatia social crua.</li>
                <li><strong>Narrativa:</strong> Quebra de linearidade (Nouvelle Vague) simboliza existencialismo; montagem (Soviético) serve à propaganda ideológica, gerando debates éticos sobre manipulação.</li>
            </ul>
            <p>
                Em contextos pós-coloniais, como o Cinema Novo, denunciam opressões, promovendo consciência coletiva. Pesquisas em psicologia visual indicam que essas técnicas ativam empatia, tornando o cinema uma ferramenta para mudança social, mas sensível a interpretações culturais diversas.
            </p>
        </div>
      </div>

      {/* 6. Aplicações Avançadas e Considerações */}
      <section className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <MonitorPlay size={20} className="text-blue-400" /> Aplicações Avançadas e Considerações para Profissionais
        </h3>
        <p className="text-white/70 text-sm leading-relaxed">
            Em produções modernas, integre elementos históricos para profundidade: use montagem rápida para ação (influência soviética) ou locações reais para autenticidade (neorrealista).
        </p>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <strong className="text-blue-300 text-xs uppercase mb-2 block">Desafios</strong>
                <p className="text-white/60 text-xs">Enfrentar censura (como no Cinema Novo) e adaptar-se a tecnologias disruptivas (pós-moderno) sem perder a essência narrativa.</p>
            </div>
            <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <strong className="text-blue-300 text-xs uppercase mb-2 block">Caminho para Excelência</strong>
                <p className="text-white/60 text-xs">Estude diretores como Eisenstein para teoria de montagem ou Truffaut para autorismo. Teste iterativamente: analise locações, prototipe enquadramentos e adapte a variáveis como orçamento. Essa profundidade garante narrativas tangíveis, conectando visual e sensorial para imersão total.</p>
            </div>
        </div>
      </section>

    </div>
  );
};

export default CinematicMovementModule;

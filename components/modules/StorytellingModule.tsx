import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, Brain, Heart, TrendingUp, Users, Lightbulb, Shield, BarChart, AlertTriangle, Fingerprint, Feather, Anchor, Zap, Map, Sword, HeartHandshake, Play, Pause, FastForward, Sun, Compass, Flame, Palette, Crown, Wand2, Smile, Smartphone, Video, MonitorPlay, Clock, Scissors, Calendar, Share2, Filter, Megaphone, Search, LineChart, MousePointer2, ShoppingBag, Split, ThumbsUp, Layers, Flag, PenTool, CheckSquare, LayoutGrid, X, Activity, Mountain, RefreshCw } from 'lucide-react';
import { contentFrameworks } from '../data/StorytellingData';
import { FrameworkContents } from '../content-frameworks';
import { StructureContents } from '../storytelling-structures';

const StorytellingModule: React.FC = () => {
  const [selectedFramework, setSelectedFramework] = useState<typeof contentFrameworks[0] | null>(null);
  const [selectedStructure, setSelectedStructure] = useState<any | null>(null);
  
  const archetypes = [
    {
      name: "1. O Herói",
      icon: Sword,
      color: "text-red-400",
      bg: "bg-red-500/10",
      border: "border-red-500/20",
      traits: "Corajoso, disciplinado, competitivo.",
      desire: "Provar valor por meio de conquistas difíceis.",
      brand: "Nike, Adidas",
      quote: "Just do it.",
      story: "Protagonista enfrenta obstáculo intransponível e vence com esforço."
    },
    {
      name: "2. O Cuidador",
      icon: HeartHandshake,
      color: "text-teal-400",
      bg: "bg-teal-500/10",
      border: "border-teal-500/20",
      traits: "Empático, protetor, altruísta.",
      desire: "Cuidar dos outros e garantir segurança.",
      brand: "UNICEF, Johnson & Johnson",
      quote: "Estamos aqui por você.",
      story: "A marca aparece como suporte para alguém vulnerável."
    },
    {
      name: "3. O Inocente",
      icon: Sun,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/20",
      traits: "Otimista, puro, simples.",
      desire: "Ser feliz, viver sem culpa.",
      brand: "Dove, Coca-Cola",
      quote: "Abra a felicidade.",
      story: "Mundo simples com final feliz garantido e pouca complexidade."
    },
    {
      name: "4. O Explorador",
      icon: Compass,
      color: "text-green-400",
      bg: "bg-green-500/10",
      border: "border-green-500/20",
      traits: "Independente, curioso, aventureiro.",
      desire: "Liberdade e descoberta.",
      brand: "Jeep, The North Face",
      quote: "Vá além.",
      story: "Personagem foge do comum para a natureza/estrada."
    },
    {
      name: "5. O Rebelde",
      icon: Flame,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      border: "border-orange-500/20",
      traits: "Provocador, disruptivo, anti-sistema.",
      desire: "Quebrar regras e provocar mudança.",
      brand: "Harley-Davidson, Diesel",
      quote: "Quebre as regras.",
      story: "Protagonista quebra padrões de um sistema opressor."
    },
    {
      name: "6. O Criador",
      icon: Palette,
      color: "text-fuchsia-400",
      bg: "bg-fuchsia-500/10",
      border: "border-fuchsia-500/20",
      traits: "Criativo, visionário, expressivo.",
      desire: "Criar algo duradouro e significativo.",
      brand: "Apple, Adobe, LEGO",
      quote: "Crie o que ainda não existe.",
      story: "O processo criativo onde uma ideia nasce do caos."
    },
    {
      name: "7. O Governante",
      icon: Crown,
      color: "text-amber-300",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      traits: "Autoridade, controle, liderança.",
      desire: "Ordem, poder, status.",
      brand: "Rolex, Mercedes-Benz",
      quote: "O melhor ou nada.",
      story: "Marca dita o padrão em um mundo elitizado."
    },
    {
      name: "8. O Mago",
      icon: Wand2,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
      traits: "Visionário, transformador, místico.",
      desire: "Transformar a realidade.",
      brand: "Disney, TED",
      quote: "Imagine o impossível.",
      story: "Um insight revelador causa uma transformação mágica."
    },
    {
      name: "9. O Sábio",
      icon: BookOpen,
      color: "text-blue-300",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      traits: "Racional, analítico, confiável.",
      desire: "Buscar a verdade.",
      brand: "Google, BBC",
      quote: "Conhecimento é poder.",
      story: "Investigação de uma pergunta complexa até a verdade."
    },
    {
      name: "10. Cara Comum",
      icon: Users,
      color: "text-slate-300",
      bg: "bg-slate-500/10",
      border: "border-slate-500/20",
      traits: "Acessível, honesto, realista.",
      desire: "Pertencer.",
      brand: "IKEA, Havaianas",
      quote: "Para todo mundo.",
      story: "Pessoa comum resolve problema cotidiano de forma simples."
    },
    {
      name: "11. O Amante",
      icon: Heart,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
      traits: "Apaixonado, sensorial, emocional.",
      desire: "Conexão, prazer, intimidade.",
      brand: "Chanel, Häagen-Dazs",
      quote: "Sinta cada momento.",
      story: "Experiência sensorial intensa com estética forte."
    },
    {
      name: "12. O Bobo da Corte",
      icon: Smile,
      color: "text-lime-400",
      bg: "bg-lime-500/10",
      border: "border-lime-500/20",
      traits: "Irreverente, espontâneo, humorado.",
      desire: "Viver o momento.",
      brand: "Skol, Netflix (Social)",
      quote: "Aprender pode ser divertido.",
      story: "Situações absurdas e humor cotidiano."
    }
  ];

  const storytellingStructures = [
    {
      title: 'A Estrutura da "Sparkline"',
      subtitle: 'Linha de Tensão',
      icon: Activity,
      color: 'text-yellow-400',
      borderColor: 'border-yellow-500/50',
      origin: 'Nancy Duarte / Steve Jobs',
      usage: 'Vídeos inspiracionais, lançamentos e manifestos.',
      description: 'Oscila entre "O que é" (status quo/tédio) e "O que poderia ser" (visão/solução). Esse contraste mantém o cérebro alerta. Termina com o "Novo Normal" sublime.'
    },
    {
      title: 'O Método P.A.S.',
      subtitle: 'Problema - Agitação - Solução',
      icon: Flame,
      color: 'text-red-400',
      borderColor: 'border-red-500/50',
      origin: 'Copywriting Clássico',
      usage: 'Vendas diretas (Ads), Reels/TikTok e E-mails.',
      description: 'Baseado na psicologia da dor. 1. Identifique a dor. 2. Coloque o dedo na ferida (torne urgente e emocional). 3. Apresente o produto como o único alívio lógico.'
    },
    {
      title: 'A Montanha',
      subtitle: 'Pirâmide de Freytag',
      icon: Mountain,
      color: 'text-indigo-400',
      borderColor: 'border-indigo-500/50',
      origin: 'Dramaturgia Clássica',
      usage: 'Estudos de Caso, Depoimentos e Superação.',
      description: 'Foco no drama humano. Introdução → Incidente Incitante (problema) → Ação Crescente (tentativas falhas) → Clímax (virada) → Queda (solução) → Resolução.'
    },
    {
      title: 'In Media Res',
      subtitle: 'Começar pelo Meio',
      icon: Zap,
      color: 'text-orange-400',
      borderColor: 'border-orange-500/50',
      origin: 'Literatura Épica / TikTok',
      usage: 'Prender a atenção em scroll infinito.',
      description: 'Ignore a introdução. Comece no momento de maior tensão ou ação visual (o "depois"). Só explique o contexto e o "como chegou lá" depois de garantir a atenção.'
    },
    {
      title: 'O Círculo da História',
      subtitle: 'Story Circle',
      icon: RefreshCw,
      color: 'text-green-400',
      borderColor: 'border-green-500/50',
      origin: 'Dan Harmon (Rick & Morty)',
      usage: 'Vlogs, bastidores e tutoriais longos.',
      description: 'Ciclo de 8 passos: Você (conforto) → Precisa (quer algo) → Vai (estranho) → Busca (adaptação) → Encontra (conquista/preço) → Toma → Retorna → Muda (evolução).'
    },
    {
      title: 'A Estrutura StoryBrand',
      subtitle: 'SB7 Framework',
      icon: Compass,
      color: 'text-blue-400',
      borderColor: 'border-blue-500/50',
      origin: 'Donald Miller',
      usage: 'Vídeos Institucionais e Serviços B2B.',
      description: 'Clareza corporativa. Um Personagem (Cliente) tem um Problema e encontra um Guia (Sua empresa) que tem um Plano e o chama para uma Ação que resulta em Sucesso e evita o Fracasso.'
    }
  ];

  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HERO SECTION */}
      <div className="relative overflow-hidden p-8 md:p-16 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-bold uppercase tracking-wider shadow-lg">
                <BookOpen size={14} />
                Módulo 01 • Aula 02
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                Estratégia e Storytelling: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-amber-300">
                    A Ciência da Conexão
                </span>
            </h1>
            
            <p className="text-xl text-white/70 max-w-3xl leading-relaxed border-l-4 border-pink-500 pl-8">
                Transforme dados frios em experiências memoráveis. Descubra como o cérebro humano processa histórias e por que elas são a ferramenta mais poderosa para diferenciar sua marca em um mercado saturado.
            </p>
        </div>
      </div>

      {/* 1. INTRODUÇÃO & CONCEITOS CHAVE */}
      <section className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Lightbulb size={120} /></div>
        <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
            <div className="p-3 bg-pink-500/10 rounded-2xl text-pink-400 border border-pink-500/20">
                <Lightbulb size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">1. O Poder da Narrativa</h2>
                <p className="text-white/50 text-sm">Por que contar histórias não é apenas arte, é sobrevivência de mercado.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 relative z-10">
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                    <TrendingUp className="text-pink-400" size={20} />
                    Ferramenta Estratégica
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                    O storytelling vai além de uma simples narrativa; é uma abordagem intencional para criar conexões emocionais, transformando informações abstratas em relatos envolventes que ressoam com o público.
                </p>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                    <Brain className="text-pink-400" size={20} />
                    Dados em Experiências
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                    Dados isolados são frios e esquecíveis. Quando incorporados em histórias, tornam-se memoráveis. O cérebro humano evoluiu para aprender através de narrativas, não de planilhas.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                    <Heart className="text-pink-400" size={20} />
                    Humanização
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                    Em um mercado saturado, o storytelling humaniza empresas e criadores, fomentando laços duradouros e lealdade, ao invés de mera transação comercial.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                    <AlertTriangle className="text-pink-400" size={20} />
                    Complexidade
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                    Apesar de poderoso, o storytelling deve ser autêntico. Histórias sem base na realidade podem gerar desconfiança. O segredo é equilibrar a emoção da narrativa com a verdade dos dados.
                </p>
            </div>
        </div>
      </section>

      {/* 2. A ESTATÍSTICA DE CHIP HEATH */}
      <section className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="flex-1 space-y-6">
                <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/50 uppercase tracking-widest mb-2">
                    2. Ciência da Retenção
                </div>
                <h2 className="text-3xl font-bold text-white">A Ciência da Memória</h2>
                <p className="text-white/70 text-lg leading-relaxed">
                    Pesquisas da Stanford University indicam uma disparidade brutal na retenção de informações.
                </p>
                <div className="space-y-4">
                    <p className="text-white/60 text-sm">
                        Histórias ativam múltiplas áreas do cérebro, incluindo as responsáveis por emoções e empatia, facilitando a codificação da memória a longo prazo. Estatísticas demandam processamento analítico puro, suscetível ao esquecimento rápido.
                    </p>
                </div>
            </div>

            <div className="flex-1 w-full grid grid-cols-2 gap-4">
                <div className="bg-black/40 p-6 rounded-3xl border border-white/10 text-center flex flex-col justify-center items-center py-12">
                    <span className="text-5xl md:text-7xl font-black text-white/20 mb-2">5%</span>
                    <span className="text-white/40 text-sm font-bold uppercase tracking-widest">Lembram de <br/>Estatísticas</span>
                </div>
                <div className="bg-pink-600 p-6 rounded-3xl border border-pink-400 text-center flex flex-col justify-center items-center py-12 shadow-[0_0_50px_rgba(219,39,119,0.3)] transform scale-105">
                    <span className="text-5xl md:text-7xl font-black text-white mb-2">63%</span>
                    <span className="text-white text-sm font-bold uppercase tracking-widest">Lembram de <br/>Histórias</span>
                </div>
            </div>
        </div>
      </section>

      {/* 3. LEITURA APROFUNDADA */}
      <section className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><BookOpen size={120} /></div>
        <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
            <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-400 border border-purple-500/20">
                <BookOpen size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">3. Leitura Aprofundada</h2>
                <p className="text-white/50 text-sm">A interseção entre arte narrativa e ciência comportamental.</p>
            </div>
        </div>

        <div className="bg-white/5 rounded-3xl p-8 border border-white/5 relative z-10">
            <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6">
                <p>
                    O storytelling representa uma interseção fascinante entre arte narrativa e ciência comportamental, servindo como uma ponte essencial para conexões humanas em contextos modernos. O cerne dessa abordagem reside na capacidade de transcender o mero relato factual, elevando dados áridos e impessoais a experiências vivas e memoráveis que ressoam no nível emocional e cognitivo.
                </p>
                <p>
                    Para compreender essa transformação, considere o processo cognitivo envolvido: dados frios, como estatísticas isoladas, apelam exclusivamente ao hemisfério esquerdo do cérebro, responsável pelo raciocínio lógico e analítico. No entanto, histórias engajam ambos os hemisférios, ativando áreas associadas à empatia, imaginação e memória emocional.
                </p>
                <div className="bg-slate-900/50 border-l-4 border-purple-500 p-6 my-8 rounded-r-xl">
                    <p className="text-white font-medium italic m-0">
                        "O impacto de estatísticas em crenças diminui em 73% ao longo de um dia, enquanto histórias declinam apenas em cerca de um terço." — Quarterly Journal of Economics
                    </p>
                </div>
                <p>
                    Essa "ciência da conexão" estende-se diretamente ao humanizar marcas. Em um mundo onde consumidores são bombardeados por milhares de mensagens diárias, o storytelling emerge como um diferencial competitivo ao infundir personalidade e autenticidade. Marcas não são mais vistas como entidades impessoais; elas se tornam "personagens" com histórias de origem, valores e jornadas que espelham as dos consumidores.
                </p>
            </div>
        </div>
      </section>

      {/* 4. QUADRO DE IMPACTO */}
      <section className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><BarChart size={120} /></div>
        <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
            <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400 border border-amber-500/20">
                <BarChart size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">4. Quadro de Impacto</h2>
                <p className="text-white/50 text-sm">Resumo dos benefícios comprovados por pesquisa.</p>
            </div>
        </div>

        <div className="overflow-x-auto bg-white/5 rounded-3xl border border-white/10 relative z-10">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-black/20">
                        <th className="p-6 border-b border-white/20 text-white font-bold text-sm uppercase tracking-wider w-1/4">Benefício</th>
                        <th className="p-6 border-b border-white/20 text-white font-bold text-sm uppercase tracking-wider w-1/3">Descrição</th>
                        <th className="p-6 border-b border-white/20 text-white font-bold text-sm uppercase tracking-wider">Evidência / Dados</th>
                    </tr>
                </thead>
                <tbody className="text-white/70 text-sm divide-y divide-white/10">
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold text-pink-300">Conexão Emocional</td>
                        <td className="p-6">Evoca empatia e identificação, criando laços profundos.</td>
                        <td className="p-6">Aumento de 25-30% em market share via narrativas emocionais (Forbes).</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold text-pink-300">Memória e Retenção</td>
                        <td className="p-6">Histórias são mais lembradas que estatísticas isoladas.</td>
                        <td className="p-6">63% recordam histórias vs. 5% estatísticas (Chip Heath, Stanford).</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold text-pink-300">Diferenciação</td>
                        <td className="p-6">Humaniza e destaca em mercados saturados.</td>
                        <td className="p-6">Histórias são até 22x mais memoráveis que fatos (Jennifer Aaker).</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold text-pink-300">Confiança</td>
                        <td className="p-6">Revela valores autênticos, fomentando credibilidade.</td>
                        <td className="p-6">Consumidores confiam mais em marcas com narrativas alinhadas (Oxford).</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold text-pink-300">Engajamento</td>
                        <td className="p-6">Motiva ações através de urgência emocional.</td>
                        <td className="p-6">Declínio menor na memória (33%) comparado a estatísticas (73%).</td>
                    </tr>
                </tbody>
            </table>
        </div>
      </section>

      {/* 5. FUNDAMENTOS DA NARRATIVA */}
      <section className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-12 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-8 opacity-5"><Anchor size={120} /></div>
         <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
            <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400 border border-indigo-500/20">
                <Anchor size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">5. Os Fundamentos da Narrativa</h2>
                <p className="text-white/50 text-sm">Técnicas, estrutura e arquétipos para histórias memoráveis.</p>
            </div>
        </div>

        <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6 relative z-10">
            <p>
                No vasto campo da narrativa, os fundamentos representam a essência que transforma meras sequências de eventos em experiências profundas e conectivas, aplicáveis não só à literatura, mas também ao marketing, educação e comunicação corporativa. Esta seção explora os três pilares que sustentam uma boa história – <strong>técnicas narrativas</strong>, <strong>conteúdo envolvente</strong> e <strong>fluidez</strong> –, alinhando-os a conceitos como estrutura clássica, criação de personagens e cenários, e técnicas específicas como a Jornada do Herói e a estrutura Problema-Solução.
            </p>
        </div>

        {/* 5.1 Os Três Pilares */}
        <div className="space-y-6 relative z-10">
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-indigo-300 flex items-center gap-2 mb-6">
                    <Feather size={24} /> 5.1 Os Três Pilares da Narrativa
                </h3>
                
                <div className="overflow-x-auto bg-black/20 border border-white/10 rounded-2xl">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5">
                                <th className="p-6 border-b border-white/20 text-indigo-300 font-bold text-sm uppercase tracking-wider w-1/4">Pilares da Narrativa</th>
                                <th className="p-6 border-b border-white/20 text-indigo-300 font-bold text-sm uppercase tracking-wider w-1/3">Descrição Detalhada</th>
                                <th className="p-6 border-b border-white/20 text-indigo-300 font-bold text-sm uppercase tracking-wider">Contribuição / Aplicação</th>
                            </tr>
                        </thead>
                        <tbody className="text-white/70 text-sm divide-y divide-white/10">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-6 font-semibold">Técnicas Narrativas</td>
                                <td className="p-6">Fornecem estrutura e ferramentas como arcos de enredo e perspectivas.</td>
                                <td className="p-6">Mantém fluxo lógico e ritmo, evitando caos. <br/><span className="text-white/40 italic">Ex: Uso de Pirâmide de Freytag em romances.</span></td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-6 font-semibold">Conteúdo Envolvente</td>
                                <td className="p-6">Inclui ganchos emocionais, conflitos e detalhes sensoriais.</td>
                                <td className="p-6">Cativa por meio de empatia e imersão. <br/><span className="text-white/40 italic">Ex: Personagens com falhas reais.</span></td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-6 font-semibold">Fluidez</td>
                                <td className="p-6">Garante transições suaves, suspense e convergência de ideias.</td>
                                <td className="p-6">Cria experiência seamless e memorável. <br/><span className="text-white/40 italic">Ex: Ritmo em pitches empresariais.</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        {/* 5.2 Estrutura Clássica */}
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6 relative z-10">
            <h3 className="text-2xl font-bold text-white mb-4">5.2 Estrutura Clássica (Pirâmide de Freytag)</h3>
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
                A estrutura clássica é indispensável, exigindo um início, meio e fim claros. O protagonista enfrenta um conflito que testa limites e promove crescimento, garantindo completude. Elementos essenciais incluem a criação de personagens identificáveis com falhas e cenários ricos em detalhes sensoriais (visão, som, cheiro) para imersão.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative">
                {/* Connecting Line */}
                <div className="hidden md:block absolute top-1/2 left-10 right-10 h-1 bg-gradient-to-r from-blue-500/20 via-blue-500/50 to-blue-500/20 -z-0"></div>

                <div className="relative z-10 bg-slate-900 border border-blue-500/30 p-6 rounded-2xl w-full md:w-1/3 flex flex-col items-center text-center gap-3">
                    <div className="p-3 rounded-full bg-blue-500/20 text-blue-300"><Play size={20} /></div>
                    <h4 className="font-bold text-white">1. Início (Exposição)</h4>
                    <p className="text-xs text-white/50">Apresenta o protagonista e o cenário. Estabelece o "mundo comum".</p>
                </div>

                <div className="relative z-10 bg-slate-900 border border-blue-500/60 p-6 rounded-2xl w-full md:w-1/3 flex flex-col items-center text-center gap-3 transform scale-105 shadow-xl shadow-blue-900/20">
                    <div className="p-3 rounded-full bg-blue-500 text-white"><FastForward size={20} /></div>
                    <h4 className="font-bold text-white">2. Meio (Conflito)</h4>
                    <p className="text-xs text-white/50">Onde a tensão cresce. Ação ascendente e clímax que força a mudança.</p>
                </div>

                <div className="relative z-10 bg-slate-900 border border-blue-500/30 p-6 rounded-2xl w-full md:w-1/3 flex flex-col items-center text-center gap-3">
                    <div className="p-3 rounded-full bg-blue-500/20 text-blue-300"><Pause size={20} /></div>
                    <h4 className="font-bold text-white">3. Fim (Resolução)</h4>
                    <p className="text-xs text-white/50">A transformação. Ação descendente e closure do arco narrativo.</p>
                </div>
            </div>
        </div>

        {/* 5.3 Jornada do Herói */}
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6 relative z-10">
             <div className="flex items-center gap-3 mb-4">
                <Map className="text-amber-400" size={24} />
                <h3 className="text-2xl font-bold text-white">5.3 A Jornada do Herói (Joseph Campbell)</h3>
            </div>
            
            <p className="text-white/70 text-sm leading-relaxed mb-4">
                Técnica que transforma o protagonista por meio de superação de desafios. Divide-se em três atos principais que refletem o crescimento universal. Já a estrutura <strong>Problema-Solução</strong> é ideal para estudos de caso e narrativas empresariais.
            </p>
            
            <div className="overflow-x-auto bg-black/20 border border-white/10 rounded-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5">
                            <th className="p-6 border-b border-white/20 text-amber-400 font-bold text-sm uppercase tracking-wider w-1/4">Etapas</th>
                            <th className="p-6 border-b border-white/20 text-amber-400 font-bold text-sm uppercase tracking-wider w-1/3">Descrição</th>
                            <th className="p-6 border-b border-white/20 text-amber-400 font-bold text-sm uppercase tracking-wider">Sub-etapas Chave & Exemplos</th>
                        </tr>
                    </thead>
                    <tbody className="text-white/70 text-sm divide-y divide-white/10">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-semibold">1. Partida</td>
                            <td className="p-6">Herói sai do mundo comum para o desconhecido.</td>
                            <td className="p-6">
                                <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
                                    <li>Chamada à aventura, Recusa, Cruzamento do limiar.</li>
                                    <li>Ex: Êxodo dos israelitas.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-semibold">2. Iniciação</td>
                            <td className="p-6">Enfrenta provas e alcança iluminação.</td>
                            <td className="p-6">
                                <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
                                    <li>Caminho de provas, Encontro com a deusa, Apoteose.</li>
                                    <li>Ex: Busca de Ísis por Osíris.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-semibold">3. Retorno</td>
                            <td className="p-6">Volta transformado com sabedoria.</td>
                            <td className="p-6">
                                <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
                                    <li>Recusa do retorno, Voo mágico, Mestre dos dois mundos.</li>
                                    <li>Ex: Retorno de Ulisses em "Odisseia".</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        {/* 5.4 Arquétipos */}
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-8 relative z-10">
            <h3 className="text-2xl font-bold text-red-300 flex items-center gap-2">
                <Shield size={24} /> 5.4 Arquétipos Junguianos em Branding
            </h3>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
                Baseados no inconsciente coletivo, os arquétipos dão personalidade consistente às marcas, alinhando tom de voz e comunicação para criar lealdade emocional.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {archetypes.map((arch, index) => (
                    <div key={index} className={`relative overflow-hidden group border ${arch.border} bg-white/5 hover:bg-white/10 transition-all duration-300 rounded-3xl p-6 flex flex-col gap-4`}>
                         <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity`}>
                             <arch.icon size={120} />
                         </div>
                         
                         {/* Header */}
                         <div className="flex items-center gap-3 z-10">
                             <div className={`p-3 rounded-xl ${arch.bg} ${arch.color}`}>
                                 <arch.icon size={24} />
                             </div>
                             <h4 className="text-xl font-bold text-white">{arch.name}</h4>
                         </div>

                         {/* Body */}
                         <div className="space-y-4 z-10 flex-1">
                             <div>
                                 <p className="text-xs text-white/40 uppercase font-bold mb-1">Traços & Desejo</p>
                                 <p className="text-white/80 text-sm leading-snug">{arch.traits}</p>
                                 <p className="text-white/60 text-xs mt-1 italic">"{arch.desire}"</p>
                             </div>
                             
                             <div>
                                <p className="text-xs text-white/40 uppercase font-bold mb-1">Storytelling Típico</p>
                                <p className="text-white/70 text-xs leading-relaxed">{arch.story}</p>
                             </div>
                         </div>

                         {/* Footer */}
                         <div className="mt-auto pt-4 border-t border-white/10 z-10">
                             <div className="flex justify-between items-end">
                                 <div>
                                     <span className="text-[10px] text-white/40 uppercase font-bold block mb-0.5">Marcas</span>
                                     <span className="text-white text-sm font-semibold">{arch.brand}</span>
                                 </div>
                                 <div className={`text-xs font-bold italic ${arch.color} opacity-80`}>
                                     "{arch.quote}"
                                 </div>
                             </div>
                         </div>
                    </div>
                ))}
            </div>
        </div>

      </section>

      {/* 6. STORYTELLING EM VÍDEO */}
      <section className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Video size={120} /></div>
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
            <div className="p-3 bg-pink-500/10 rounded-2xl text-pink-400 border border-pink-500/20">
                <Video size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">6. Storytelling em Produção de Vídeo</h2>
                <p className="text-white/50 text-sm">Adaptando narrativas para Reels, TikTok e YouTube.</p>
            </div>
        </div>

        {/* Intro */}
        <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6 relative z-10">
            <p>
                No âmbito da aplicação prática do storytelling na produção de vídeo, esta seção concentra-se exclusivamente em formatos visuais, adaptando narrativas para mídias como Reels, TikTok e YouTube. O storytelling em vídeo transforma mensagens em experiências imersivas, aproveitando elementos visuais, sonoros e emocionais para conectar-se ao público.
            </p>
            <p>
                Estudos indicam que narrativas bem executadas podem elevar o engajamento em até 300% em plataformas sociais, mas demandam equilíbrio para evitar superficialidade ou monotonia.
            </p>
        </div>

        {/* Format Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-8 relative z-10">
            
            {/* Short Form */}
            <div className="bg-gradient-to-br from-pink-900/40 to-slate-900 border border-pink-500/20 p-8 rounded-[2rem] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Smartphone size={120} />
                </div>
                <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-3">
                         <div className="p-3 bg-pink-500/20 rounded-xl text-pink-400"><Smartphone size={24} /></div>
                         <h3 className="text-2xl font-bold text-white">Vídeos Curtos</h3>
                    </div>
                    <p className="text-white/80 text-lg font-medium border-l-4 border-pink-500 pl-4">
                        Reels & TikTok (15-60s)
                    </p>
                    <p className="text-white/60 text-sm leading-relaxed">
                        Priorize ganchos visuais imediatos nos primeiros segundos. A combinação de edição dinâmica com narrativas compactas evoca emoções rápidas e aumenta o engajamento em até 300%.
                    </p>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-pink-500/10 text-pink-300 text-xs rounded-full font-bold">Gancho Imediato</span>
                        <span className="px-3 py-1 bg-pink-500/10 text-pink-300 text-xs rounded-full font-bold">Edição Dinâmica</span>
                    </div>
                </div>
            </div>

            {/* Long Form */}
            <div className="bg-gradient-to-br from-red-900/40 to-slate-900 border border-red-500/20 p-8 rounded-[2rem] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <MonitorPlay size={120} />
                </div>
                 <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-3">
                         <div className="p-3 bg-red-500/20 rounded-xl text-red-400"><MonitorPlay size={24} /></div>
                         <h3 className="text-2xl font-bold text-white">Vídeos Longos</h3>
                    </div>
                    <p className="text-white/80 text-lg font-medium border-l-4 border-red-500 pl-4">
                        YouTube (5min+)
                    </p>
                    <p className="text-white/60 text-sm leading-relaxed">
                        Construa roteiros com estrutura clássica (introdução, conflito e clímax). Focar em personagens identificáveis e desenvolvimento emocional eleva a retenção em 50%.
                    </p>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-red-500/10 text-red-300 text-xs rounded-full font-bold">Arco Narrativo</span>
                        <span className="px-3 py-1 bg-red-500/10 text-red-300 text-xs rounded-full font-bold">Profundidade</span>
                    </div>
                </div>
            </div>

        </div>

        {/* Detailed Strategy: Short Video */}
        <div className="bg-white/5 rounded-3xl p-8 border border-white/10 relative z-10 space-y-6">
            <h3 className="text-xl font-bold text-pink-300 flex items-center gap-2 border-b border-pink-500/20 pb-2">
                <Zap size={20} /> Estratégias para Vídeos Curtos
            </h3>
            
            <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="text-pink-400 font-bold text-lg mb-2">01. Gancho Visual</div>
                    <p className="text-xs text-white/60">
                        Inicie com imagem ou pergunta impactante nos 3 primeiros segundos. Ex: "Antes/Depois" instantâneo.
                    </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="text-pink-400 font-bold text-lg mb-2">02. Narrativa Compacta</div>
                    <p className="text-xs text-white/60">
                        Estrutura Problema-Solução-Twist em sequência rápida. Ex: Dica de vida com final engraçado.
                    </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="text-pink-400 font-bold text-lg mb-2">03. Edição Dinâmica</div>
                    <p className="text-xs text-white/60">
                        Cortes rápidos, música sincronizada e texto overlay. Mantém o ritmo acelerado.
                    </p>
                </div>
                 <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="text-pink-400 font-bold text-lg mb-2">04. CTA Final</div>
                    <p className="text-xs text-white/60">
                        Incentive interação imediata. Ex: "Comente sua experiência!".
                    </p>
                </div>
            </div>

            {/* Table Short Video */}
            <div className="overflow-x-auto bg-black/20 border border-white/10 rounded-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5">
                            <th className="p-4 border-b border-white/20 text-pink-300 font-bold text-sm uppercase tracking-wider w-1/4">Técnica</th>
                            <th className="p-4 border-b border-white/20 text-pink-300 font-bold text-sm uppercase tracking-wider w-1/3">Descrição Passo a Passo</th>
                            <th className="p-4 border-b border-white/20 text-pink-300 font-bold text-sm uppercase tracking-wider">Benefícios e Desafios</th>
                        </tr>
                    </thead>
                    <tbody className="text-white/70 text-sm divide-y divide-white/10">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-semibold">Gancho Visual</td>
                            <td className="p-4">Inicie com imagem ou pergunta impactante nos 3 primeiros segundos.</td>
                            <td className="p-4">Aumenta retenção inicial; risco de clickbait se não entregar valor.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-semibold">Narrativa Compacta</td>
                            <td className="p-4">Problema-solução-twist em sequência rápida.</td>
                            <td className="p-4">Facilita viralização; desafio em transmitir profundidade.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-semibold">Edição Dinâmica</td>
                            <td className="p-4">Cortes, música e texto overlay.</td>
                            <td className="p-4">Mantém dinamismo; pode sobrecarregar se excessivo.</td>
                        </tr>
                         <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-semibold">CTA Final</td>
                            <td className="p-4">Incentive interação imediata ("Comente abaixo!").</td>
                            <td className="p-4">Aumenta engajamento; controvérsia sobre autenticidade vs. venda.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        {/* Detailed Strategy: Long Video */}
        <div className="bg-white/5 rounded-3xl p-8 border border-white/10 relative z-10 space-y-6">
            <h3 className="text-xl font-bold text-red-300 flex items-center gap-2 border-b border-red-500/20 pb-2">
                <Clock size={20} /> Estratégias para Vídeos Longos
            </h3>
            
            <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="text-red-400 font-bold text-lg mb-2">01. Arco Narrativo</div>
                    <p className="text-xs text-white/60">
                        Introdução forte, desenvolvimento escalado e clímax. Ex: Jornada empreendedora.
                    </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="text-red-400 font-bold text-lg mb-2">02. Personagens</div>
                    <p className="text-xs text-white/60">
                        Desenvolva figuras com falhas e motivações reais para empatia. Humanize o conteúdo.
                    </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="text-red-400 font-bold text-lg mb-2">03. Imersão</div>
                    <p className="text-xs text-white/60">
                        Use flashbacks, múltiplos ângulos, B-roll e trilha sonora para variar o estímulo.
                    </p>
                </div>
                 <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="text-red-400 font-bold text-lg mb-2">04. Reflexão</div>
                    <p className="text-xs text-white/60">
                        Ofereça insights pós-resolução e incentive a lealdade ou inscrição no canal.
                    </p>
                </div>
            </div>

            {/* Table Long Video */}
            <div className="overflow-x-auto bg-black/20 border border-white/10 rounded-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5">
                            <th className="p-4 border-b border-white/20 text-red-300 font-bold text-sm uppercase tracking-wider w-1/4">Técnica</th>
                            <th className="p-4 border-b border-white/20 text-red-300 font-bold text-sm uppercase tracking-wider w-1/3">Descrição Passo a Passo</th>
                            <th className="p-4 border-b border-white/20 text-red-300 font-bold text-sm uppercase tracking-wider">Benefícios e Desafios</th>
                        </tr>
                    </thead>
                    <tbody className="text-white/70 text-sm divide-y divide-white/10">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-semibold">Arco Narrativo</td>
                            <td className="p-4">Introdução-conflito-clímax-resolução.</td>
                            <td className="p-4">Aumenta retenção; risco de monotonia sem variedade.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-semibold">Personagens Identificáveis</td>
                            <td className="p-4">Traços reais e arcos de crescimento.</td>
                            <td className="p-4">Fomenta empatia; desafio em representar diversidade.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-semibold">Elementos Visuais/Sonoros</td>
                            <td className="p-4">Flashbacks, animações e música de fundo.</td>
                            <td className="p-4">Eleva imersão; controvérsia sobre custos de produção.</td>
                        </tr>
                         <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-semibold">Reflexão e CTA</td>
                            <td className="p-4">Insights finais e chamadas à ação.</td>
                            <td className="p-4">Estimula lealdade; pode parecer manipulador se forçado.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        {/* 6.3 Estruturas de Storytelling */}
        <div className="bg-white/5 rounded-3xl p-8 border border-white/10 relative z-10 space-y-8">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
                    <Layers size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">6.3 Estruturas de Storytelling Essenciais</h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {storytellingStructures.map((structure, index) => (
                    <button 
                        key={index} 
                        onClick={() => setSelectedStructure(structure)}
                        className={`bg-white/5 border border-white/5 hover:border-white/20 transition-all rounded-2xl p-6 flex flex-col gap-4 group text-left focus:outline-none focus:ring-2 focus:ring-amber-500/50`}
                    >
                        <div className={`border-t-4 ${structure.borderColor} -mt-6 -mx-6 pt-6 px-6 rounded-t-2xl`}>
                            <div className="flex items-center justify-between mb-2">
                                <div className={`p-2 rounded-lg bg-white/5 ${structure.color}`}>
                                    <structure.icon size={20} />
                                </div>
                                <span className="text-[10px] uppercase font-bold text-white/30 tracking-wider">Estrutura {index + 1}</span>
                            </div>
                            <h4 className="text-lg font-bold text-white">{structure.title}</h4>
                            <p className={`text-xs font-bold ${structure.color} opacity-80 uppercase tracking-wide`}>{structure.subtitle}</p>
                        </div>

                        <div className="space-y-3 flex-1">
                            <div className="space-y-1">
                                <p className="text-[10px] text-white/40 font-bold uppercase">Origem</p>
                                <p className="text-xs text-white/70">{structure.origin}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] text-white/40 font-bold uppercase">Para que serve</p>
                                <p className="text-xs text-white/70 italic">{structure.usage}</p>
                            </div>
                            <div className="pt-3 border-t border-white/10">
                                <p className="text-sm text-white/80 leading-relaxed">
                                    {structure.description}
                                </p>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
        
        {/* Advanced Tips */}
        <div className="bg-slate-800/50 border border-white/10 p-8 rounded-3xl space-y-4 relative z-10">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Scissors size={20} className="text-blue-400" />
                Dicas Didáticas Avançadas de Produção
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
                Para ambos os formatos, adote uma mentalidade iterativa: grave, edite, teste e refine. Use IA para geração de roteiros iniciais, mas revise para autenticidade. Passo a passo: 
            </p>
            <ol className="list-decimal list-inside text-sm text-white/60 space-y-2 ml-2">
                <li><strong className="text-white">Pesquisa:</strong> Analise tendências e hashtags virais antes de gravar.</li>
                <li><strong className="text-white">Pré-produção:</strong> Planeje com storyboards simples ou listas de takes.</li>
                <li><strong className="text-white">Empatia:</strong> Foque na conexão humana, evitando narrativas excludentes.</li>
                <li><strong className="text-white">Análise:</strong> Verifique as métricas de retenção pós-lançamento para ajustar o próximo vídeo.</li>
            </ol>
        </div>

      </section>

      {/* 7. ESTRATÉGIA DE CONTEÚDO E DISTRIBUIÇÃO */}
      <section className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5"><LayoutGrid size={120} /></div>
          {/* Header */}
          <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
              <div className="p-3 bg-teal-500/10 rounded-2xl text-teal-400 border border-teal-500/20">
                  <LayoutGrid size={28} />
              </div>
              <div>
                  <h2 className="text-3xl font-bold text-white">7. Estratégia de Conteúdo e Distribuição</h2>
                  <p className="text-white/50 text-sm">Planejamento, constância e o modelo Hero-Hub-Help.</p>
              </div>
          </div>

          {/* NEW: DETAILED CONTENT FRAMEWORKS GRID */}
          <div className="pt-4 space-y-8 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                        <Layers size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Guia Prático: Modelos de Conteúdo</h3>
                </div>
                
                <p className="text-white/70 leading-relaxed max-w-4xl">
                    Cada negócio exige um ritmo diferente. Abaixo, detalhamos os principais frameworks de mercado. Clique em um card para ver os detalhes.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {contentFrameworks.map((fw, index) => (
                        <button 
                            key={index}
                            onClick={() => setSelectedFramework(fw)}
                            className={`relative overflow-hidden group border ${fw.border} bg-white/5 hover:bg-white/10 transition-all duration-300 rounded-3xl p-6 flex flex-col gap-4 text-left focus:outline-none focus:ring-2 focus:ring-blue-500/50`}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between z-10 w-full">
                                <div className={`p-2 rounded-xl ${fw.bg} ${fw.color}`}>
                                    <fw.icon size={20} />
                                </div>
                                <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full border ${fw.border} text-white/50`}>
                                    {fw.focus}
                                </span>
                            </div>

                            {/* Body */}
                            <div className="space-y-3 z-10 flex-1 w-full">
                                <h4 className="text-lg font-bold text-white transition-colors flex items-center justify-between">
                                    {fw.name}
                                </h4>
                                <p className="text-white/60 text-xs leading-relaxed min-h-[40px]">{fw.desc}</p>
                                
                                <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                                    <span className="text-[10px] text-white/40 uppercase font-bold block mb-1">Exemplo Prático</span>
                                    <p className="text-white/80 text-xs leading-snug">"{fw.example}"</p>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="mt-auto pt-4 border-t border-white/10 z-10 space-y-2 w-full">
                                <div className="flex items-center gap-2">
                                    <Filter size={12} className="text-white/40" />
                                    <span className="text-[10px] text-white/60 font-semibold">{fw.funnel}</span>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
          </div>

          {/* STRATEGIC COMPONENTS GRID */}
          <div className="grid md:grid-cols-3 gap-6 relative z-10">
              {/* Calendar */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
                   <div className="flex items-center gap-3 mb-2">
                      <Calendar className="text-teal-400" size={20} />
                      <h4 className="font-bold text-white">Calendário Editorial</h4>
                   </div>
                   <p className="text-sm text-white/60 leading-relaxed">
                      Organiza temas, datas e responsáveis. Garante constância e evita o "efeito yo-yo" de postagens irregulares.
                   </p>
              </div>

              {/* Cross Distribution */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
                   <div className="flex items-center gap-3 mb-2">
                      <Share2 className="text-teal-400" size={20} />
                      <h4 className="font-bold text-white">Distribuição Cruzada</h4>
                   </div>
                   <p className="text-sm text-white/60 leading-relaxed">
                      Transforme um vídeo longo (YouTube) em pílulas (Reels), posts de blog e áudios. Otimiza a produção em até 50%.
                   </p>
              </div>

              {/* Sales Funnel */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
                   <div className="flex items-center gap-3 mb-2">
                      <Filter className="text-teal-400" size={20} />
                      <h4 className="font-bold text-white">Respeito ao Funil</h4>
                   </div>
                   <p className="text-sm text-white/60 leading-relaxed">
                      Alinhe o conteúdo: Educativo no topo para atrair, inspiracional no meio para engajar, e oferta clara no fundo para converter.
                   </p>
              </div>
          </div>

      </section>

      {/* 8. MENSURAÇÃO E OTIMIZAÇÃO (NEW SECTION) */}
      <section className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><LineChart size={120} /></div>
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
            <div className="p-3 bg-lime-500/10 rounded-2xl text-lime-400 border border-lime-500/20">
                <LineChart size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">8. Mensuração e Otimização</h2>
                <p className="text-white/50 text-sm">Transformando narrativas em resultados mensuráveis.</p>
            </div>
        </div>

        {/* Intro */}
        <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6 relative z-10">
            <p>
                No contexto da mensuração e otimização, o storytelling transcende a mera arte narrativa, posicionando-se como uma estratégia mensurável que equilibra emoção com resultados quantitativos e qualitativos. Esta seção explora como transformar histórias em ativos otimizáveis, detalhando métricas de engajamento e conversão.
            </p>
            <p>
                 Evidências sugerem que integrar métricas de engajamento e conversão pode aumentar a retenção de informações em 22 vezes.
            </p>
        </div>

        {/* METRICS GRID */}
        <div className="grid md:grid-cols-3 gap-6 relative z-10">
             {/* Engagement */}
             <div className="bg-slate-800/40 border border-lime-500/20 p-6 rounded-[2rem] hover:border-lime-500/50 transition-colors group">
                 <div className="flex items-center gap-3 mb-4">
                     <div className="p-2 bg-lime-500/10 rounded-lg text-lime-400 group-hover:scale-110 transition-transform"><ThumbsUp size={24} /></div>
                     <h3 className="text-lg font-bold text-white">Engajamento</h3>
                 </div>
                 <p className="text-sm text-white/60 mb-4">
                     Mede o envolvimento inicial. O <strong>Tempo de Visualização</strong> é crucial para plataformas como YouTube e TikTok.
                 </p>
                 <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                     <div className="text-xs text-lime-200 font-bold mb-1">Caso Netflix</div>
                     <p className="text-[10px] text-white/50">Reduziu cancelamentos em 25% otimizando recomendações baseadas em retenção.</p>
                 </div>
             </div>

             {/* Conversion */}
             <div className="bg-slate-800/40 border border-emerald-500/20 p-6 rounded-[2rem] hover:border-emerald-500/50 transition-colors group">
                 <div className="flex items-center gap-3 mb-4">
                     <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 group-hover:scale-110 transition-transform"><ShoppingBag size={24} /></div>
                     <h3 className="text-lg font-bold text-white">Conversão</h3>
                 </div>
                 <p className="text-sm text-white/60 mb-4">
                     Ações tangíveis como <strong>Leads</strong> e <strong>Vendas</strong>. Conecta a emoção da história ao botão de compra.
                 </p>
                 <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                     <div className="text-xs text-emerald-200 font-bold mb-1">Caso Nike</div>
                     <p className="text-[10px] text-white/50">Aumento de 31% nas vendas com a campanha narrativa "Just Do It".</p>
                 </div>
             </div>

             {/* CTR */}
             <div className="bg-slate-800/40 border border-cyan-500/20 p-6 rounded-[2rem] hover:border-cyan-500/50 transition-colors group">
                 <div className="flex items-center gap-3 mb-4">
                     <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400 group-hover:scale-110 transition-transform"><MousePointer2 size={24} /></div>
                     <h3 className="text-lg font-bold text-white">CTR (Cliques)</h3>
                 </div>
                 <p className="text-sm text-white/60 mb-4">
                     A eficácia de Títulos e Thumbnails. Um CTR baixo indica que a história não é atrativa à primeira vista.
                 </p>
                 <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                     <div className="text-xs text-cyan-200 font-bold mb-1">Impacto</div>
                     <p className="text-[10px] text-white/50">Otimizações visuais podem elevar o engajamento inicial em 20-30%.</p>
                 </div>
             </div>
        </div>

        {/* A/B Testing Visualization */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 border border-white/10 p-8 rounded-[2rem] relative overflow-hidden z-10">
            <div className="absolute top-0 right-0 p-6 opacity-5"><Split size={120} /></div>
            
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
                 <span className="bg-lime-500 w-3 h-8 rounded-full"></span>
                 Testes A/B e Feedback
            </h3>
            
            <div className="flex flex-col md:flex-row gap-8 relative z-10">
                <div className="flex-1 space-y-4">
                    <p className="text-white/70 text-sm leading-relaxed">
                        Nunca adivinhe, teste. Testes A/B comparam duas variantes (ex: um vídeo com início rápido vs. um com início lento) para ver qual retém mais. Além disso, o <strong>feedback direto</strong> nos comentários é ouro para ajustes qualitativos.
                    </p>
                    <div className="flex gap-4">
                        <div className="bg-white/5 px-4 py-2 rounded-lg border border-white/10 text-xs text-white/60">
                            <strong>Variável A:</strong> Postagem Manhã
                        </div>
                         <div className="bg-lime-500/10 px-4 py-2 rounded-lg border border-lime-500/30 text-xs text-lime-300">
                            <strong>Variável B:</strong> Postagem Noite (+37% Retenção)
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* METRICS TABLE */}
        <div className="overflow-x-auto bg-black/20 border border-white/10 rounded-2xl relative z-10">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-white/5">
                        <th className="p-6 border-b border-white/20 text-lime-300 font-bold text-sm uppercase tracking-wider w-1/4">Métrica</th>
                        <th className="p-6 border-b border-white/20 text-lime-300 font-bold text-sm uppercase tracking-wider w-1/6">Tipo</th>
                        <th className="p-6 border-b border-white/20 text-lime-300 font-bold text-sm uppercase tracking-wider w-1/3">Descrição e Fórmula</th>
                        <th className="p-6 border-b border-white/20 text-lime-300 font-bold text-sm uppercase tracking-wider">Otimização Sugerida</th>
                    </tr>
                </thead>
                <tbody className="text-white/70 text-sm divide-y divide-white/10">
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold">Curtidas / Shares</td>
                        <td className="p-6 text-xs uppercase text-white/40">Engajamento</td>
                        <td className="p-6">Mede aprovação e disseminação social.</td>
                        <td className="p-6">Testar narrativas emocionais via A/B.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold">Tempo de Visualização</td>
                        <td className="p-6 text-xs uppercase text-white/40">Engajamento</td>
                        <td className="p-6">Indica retenção real do conteúdo.</td>
                        <td className="p-6">Ajustar comprimento e ritmo (cortes).</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold">CTR (Click-Through)</td>
                        <td className="p-6 text-xs uppercase text-white/40">Engajamento</td>
                        <td className="p-6">(Cliques / Impressões) x 100. Atratividade.</td>
                        <td className="p-6">Otimizar Thumbnails e Headlines.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold">Leads Gerados</td>
                        <td className="p-6 text-xs uppercase text-lime-300">Conversão</td>
                        <td className="p-6">Número de contatos ou inscritos.</td>
                        <td className="p-6">Integrar CTAs claros na narrativa.</td>
                    </tr>
                     <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-6 font-semibold">Vendas</td>
                        <td className="p-6 text-xs uppercase text-lime-300">Conversão</td>
                        <td className="p-6">Ações comerciais diretas.</td>
                        <td className="p-6">Atribuir via Google Analytics/Pixel.</td>
                    </tr>
                </tbody>
            </table>
        </div>

      </section>

      {/* 9. CONCLUSÃO E EXERCÍCIO */}
      <section className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Flag size={120} /></div>
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
            <div className="p-3 bg-red-500/10 rounded-2xl text-red-400 border border-red-500/20">
                <Flag size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">9. Conclusão e Exercício</h2>
                <p className="text-white/50 text-sm">A narrativa autêntica como diferencial final.</p>
            </div>
        </div>

        {/* Intro Content */}
        <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6 relative z-10">
            <p>
                No vasto campo do marketing contemporâneo, o <strong>storytelling autêntico</strong> emerge não apenas como uma técnica narrativa, mas como uma estratégia fundamental para forjar conexões emocionais duradouras. De acordo com a Harvard Business Review, 65% das informações são melhor retidas quando apresentadas como narrativas envolventes.
            </p>
            <p>
                A autenticidade serve como o cerne da efetividade. Marcas que adotam storytelling autêntico têm até 22 vezes mais chances de serem lembradas.
            </p>
        </div>

        {/* Impact Cards */}
        <div className="grid md:grid-cols-4 gap-4 relative z-10">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 text-center hover:bg-white/10 transition-colors">
                <span className="text-3xl font-black text-red-400 block mb-2">+77%</span>
                <span className="text-xs text-white/60 uppercase tracking-widest font-bold">Engajamento Emocional</span>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 text-center hover:bg-white/10 transition-colors">
                <span className="text-3xl font-black text-red-400 block mb-2">+30%</span>
                <span className="text-xs text-white/60 uppercase tracking-widest font-bold">Taxa de Conversão</span>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 text-center hover:bg-white/10 transition-colors">
                <span className="text-3xl font-black text-red-400 block mb-2">92%</span>
                <span className="text-xs text-white/60 uppercase tracking-widest font-bold">Preferência por Histórias</span>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 text-center hover:bg-white/10 transition-colors">
                <span className="text-3xl font-black text-red-400 block mb-2">22x</span>
                <span className="text-xs text-white/60 uppercase tracking-widest font-bold">Mais Memorável</span>
            </div>
        </div>

        {/* Case Studies Table */}
        <div className="bg-white/5 rounded-3xl p-8 border border-white/10 relative z-10 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen size={20} className="text-red-400" />
                Estudos de Caso: Problema, Jornada e Solução
            </h3>
            <div className="overflow-x-auto bg-black/20 border border-white/10 rounded-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5">
                            <th className="p-6 border-b border-white/20 text-red-300 font-bold text-sm uppercase tracking-wider w-1/5">Marca</th>
                            <th className="p-6 border-b border-white/20 text-red-300 font-bold text-sm uppercase tracking-wider w-1/5">Problema (Dor)</th>
                            <th className="p-6 border-b border-white/20 text-red-300 font-bold text-sm uppercase tracking-wider w-1/5">Jornada</th>
                            <th className="p-6 border-b border-white/20 text-red-300 font-bold text-sm uppercase tracking-wider w-1/5">Solução (Hero)</th>
                            <th className="p-6 border-b border-white/20 text-red-300 font-bold text-sm uppercase tracking-wider">Impacto</th>
                        </tr>
                    </thead>
                    <tbody className="text-white/70 text-xs divide-y divide-white/10">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-bold text-white">Huggies</td>
                            <td className="p-6">Saúde infantil sem abraços suficientes.</td>
                            <td className="p-6">Importância científica do toque.</td>
                            <td className="p-6">Fraldas que facilitam o abraço.</td>
                            <td className="p-6">+30% vendas (Canadá).</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-bold text-white">Airbnb</td>
                            <td className="p-6">Hospedagens impessoais.</td>
                            <td className="p-6">Descoberta e conexão cultural.</td>
                            <td className="p-6">Plataforma de comunidades.</td>
                            <td className="p-6">Engajamento global.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-bold text-white">Nike</td>
                            <td className="p-6">Obstáculos pessoais.</td>
                            <td className="p-6">Superação de atletas reais.</td>
                            <td className="p-6">Produtos como ferramentas de vitória.</td>
                            <td className="p-6">+1700% menções sociais.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-bold text-white">Patagonia</td>
                            <td className="p-6">Falta de sustentabilidade.</td>
                            <td className="p-6">Histórias de conservação.</td>
                            <td className="p-6">Produtos eco-friendly duráveis.</td>
                            <td className="p-6">Fidelização extrema.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-bold text-white">Apple</td>
                            <td className="p-6">Limitações cotidianas.</td>
                            <td className="p-6">Visões transformadoras (Think Different).</td>
                            <td className="p-6">Inovação que resolve desafios.</td>
                            <td className="p-6">+18% conversões.</td>
                        </tr>
                         <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-6 font-bold text-white">Dollar Shave Club</td>
                            <td className="p-6">Custo alto de barbear.</td>
                            <td className="p-6">Crítica humorística à indústria.</td>
                            <td className="p-6">Assinatura simples e barata.</td>
                            <td className="p-6">Viralidade massiva.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        {/* Practical Exercise Box */}
        <div className="bg-gradient-to-br from-red-900/20 to-slate-900 border border-red-500/30 p-8 rounded-[2.5rem] relative overflow-hidden z-10">
            <div className="absolute top-0 right-0 p-8 opacity-5"><PenTool size={150} /></div>
            
            <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-500 rounded-xl text-white shadow-lg shadow-red-900/50"><CheckSquare size={24} /></div>
                    <h3 className="text-2xl font-bold text-white">Exercício Prático Final</h3>
                </div>
                
                <p className="text-white/80 leading-relaxed max-w-3xl">
                    Para aplicar o aprendido, siga os dois passos abaixo. Escreva em um papel ou bloco de notas digital.
                </p>

                <div className="grid md:grid-cols-2 gap-6 mt-4">
                    <div className="bg-black/30 p-6 rounded-2xl border border-white/10">
                        <span className="text-red-400 font-bold text-sm block mb-2">PASSO 01</span>
                        <h4 className="text-white font-bold text-lg mb-2">Defina seu Arquétipo</h4>
                        <p className="text-xs text-white/60 mb-4">Baseado em Jung (ex: O Herói, O Cuidador). Isso definirá seu tom de voz.</p>
                        <div className="h-10 border-b border-white/20 text-white/40 text-sm flex items-end pb-2">Meu Arquétipo é...</div>
                    </div>

                    <div className="bg-black/30 p-6 rounded-2xl border border-white/10">
                        <span className="text-red-400 font-bold text-sm block mb-2">PASSO 02</span>
                        <h4 className="text-white font-bold text-lg mb-2">Rascunho da História</h4>
                        <p className="text-xs text-white/60 mb-4">Use a estrutura: <strong>Problema (Dor) &rarr; Jornada (Desafio) &rarr; Solução (Seu Produto)</strong>.</p>
                        <div className="space-y-2">
                             <div className="h-8 border-b border-white/20 text-white/40 text-xs flex items-end pb-1">Problema:</div>
                             <div className="h-8 border-b border-white/20 text-white/40 text-xs flex items-end pb-1">Jornada:</div>
                             <div className="h-8 border-b border-white/20 text-white/40 text-xs flex items-end pb-1">Solução:</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </section>

      {/* DICA FINAL */}
      <div className="bg-gradient-to-r from-pink-900/40 to-purple-900/40 border border-pink-500/20 p-8 rounded-3xl flex items-start gap-6">
          <div className="p-4 bg-pink-500/20 rounded-full text-pink-300 shrink-0">
              <Fingerprint size={32} />
          </div>
          <div>
              <h3 className="text-xl font-bold text-white mb-2">Aplicação Prática</h3>
              <p className="text-white/70 leading-relaxed">
                  Para aplicar o storytelling efetivamente, foque em elementos como um <strong>gancho inicial</strong>, <strong>linguagem vívida</strong> e um <strong>chamado à ação</strong>. Isso não só conecta emocionalmente, mas também motiva comportamentos desejados, como compras ou compartilhamentos.
              </p>
          </div>
      </div>

      {/* MODAL LIGHTBOX - FRAMEWORKS */}
      {selectedFramework && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
            onClick={() => setSelectedFramework(null)}
          />
          <div className="relative bg-[#0f172a] border border-white/10 rounded-3xl w-full md:w-[70vw] max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl animate-fadeIn">
            
            <button 
              onClick={() => setSelectedFramework(null)}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white/70 transition-colors z-50"
            >
              <X size={20} />
            </button>

            <div className="p-8">
              {FrameworkContents[selectedFramework.name] ? (
                React.createElement(FrameworkContents[selectedFramework.name])
              ) : (
                <div className="text-center py-20">
                  <p className="text-white/50">Conteúdo em desenvolvimento.</p>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* MODAL LIGHTBOX - STRUCTURES */}
      {selectedStructure && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
            onClick={() => setSelectedStructure(null)}
          />
          <div className="relative bg-[#0f172a] border border-white/10 rounded-3xl w-full md:w-[70vw] max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl animate-fadeIn">
            
            <button 
              onClick={() => setSelectedStructure(null)}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white/70 transition-colors z-50"
            >
              <X size={20} />
            </button>

            <div className="p-8">
              {StructureContents[selectedStructure.title] ? (
                React.createElement(StructureContents[selectedStructure.title])
              ) : (
                <div className="text-center py-20">
                  <p className="text-white/50">Conteúdo em desenvolvimento.</p>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
};

export default StorytellingModule;
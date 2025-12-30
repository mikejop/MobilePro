import React, { useState } from 'react';
import { Smartphone, BookOpen, Target, Brain, Zap, Filter, TrendingUp, MessageCircle, AlertCircle, CheckCircle, Eye, Heart, MousePointerClick, ArrowRight, Lightbulb, Shield, Users, Smile, Star, Package, Layers, Search, BarChart2, FlaskConical, Bot, Magnet, Repeat, DollarSign, Share2, Compass, Activity, Timer, Megaphone, PenTool, Mail } from 'lucide-react';

const FundamentalsModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HEADER HERO */}
      <div className="relative overflow-hidden p-8 md:p-16 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-900/20">
                <Smartphone size={14} />
                Módulo 01 • Aula 01
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                Introdução & Mindset: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    O Profissional Mobile
                </span>
            </h1>
            
            <p className="text-xl text-white/70 max-w-3xl leading-relaxed border-l-4 border-blue-500 pl-8">
                Bem-vindo à base de tudo. Antes de falarmos sobre luzes, câmeras ou edição, precisamos ajustar a lente mais importante: a sua visão estratégica. Esta aula define a diferença entre quem apenas "posta vídeos" e quem constrói um império digital usando o celular.
            </p>
        </div>
      </div>

      {/* 1. OBJETIVOS E VISÃO GERAL */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 border border-emerald-500/20">
                <Target size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">1. Mapa da Aula</h2>
                <p className="text-white/50 text-sm">O que você vai dominar nos próximos minutos</p>
            </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6 hover:bg-white/[0.07] transition-colors duration-300">
                <h3 className="text-xl font-semibold text-emerald-300 flex items-center gap-2">
                    <CheckCircle size={20} />
                    Fundamentos Estratégicos
                </h3>
                <ul className="space-y-6">
                    <li className="flex gap-4 text-white/80 leading-relaxed group">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 group-hover:scale-150 transition-transform" />
                        <div>
                            <strong className="block text-white mb-1">O Pilar do Valor:</strong> 
                            Entender por que o vídeo é hoje a métrica número um para percepção de autoridade e preço.
                        </div>
                    </li>
                    <li className="flex gap-4 text-white/80 leading-relaxed group">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 group-hover:scale-150 transition-transform" />
                        <div>
                            <strong className="block text-white mb-1">Ciência da Atenção:</strong> 
                            Como hackear o Cérebro Trino para impedir que o usuário deslize para o próximo vídeo.
                        </div>
                    </li>
                </ul>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6 hover:bg-white/[0.07] transition-colors duration-300">
                <h3 className="text-xl font-semibold text-emerald-300 flex items-center gap-2">
                    <CheckCircle size={20} />
                    Técnica & Prática
                </h3>
                 <ul className="space-y-6">
                    <li className="flex gap-4 text-white/80 leading-relaxed group">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 group-hover:scale-150 transition-transform" />
                         <div>
                            <strong className="block text-white mb-1">Copywriting Invisível:</strong> 
                            A arte de vender sem parecer um vendedor chato, usando roteiros conversacionais.
                        </div>
                    </li>
                    <li className="flex gap-4 text-white/80 leading-relaxed group">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 group-hover:scale-150 transition-transform" />
                         <div>
                            <strong className="block text-white mb-1">O Funil de Conteúdo:</strong> 
                            Saber exatamente qual tipo de vídeo postar para Atrair, Nutrir e Converter.
                        </div>
                    </li>
                 </ul>
            </div>
        </div>
      </section>

      {/* 2. OS PILARES DO CONTEÚDO (EXPANDED) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-400 border border-cyan-500/20">
                <Layers size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">2. Os Pilares do Conteúdo</h2>
                <p className="text-white/50 text-sm">Estruturas comprovadas para planejar sua linha editorial</p>
            </div>
        </div>

        <div className="prose prose-invert max-w-none text-white/70">
            <p className="text-lg leading-relaxed">
                Antes de ligar a câmera, você precisa definir a espinha dorsal do seu perfil. Abaixo estão as visões gerais dos pilares mais citados por especialistas, variando conforme o contexto (redes sociais, marketing de conteúdo ou liderança digital). Escolha a estrutura que melhor se adapta ao seu objetivo atual.
            </p>
        </div>

        <div className="space-y-12">
            
            {/* Framework 1: Os 3 Essenciais */}
            <div className="bg-slate-800/40 border border-white/5 p-8 rounded-[2rem] hover:bg-slate-800/60 transition-colors">
                <div className="mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                        <span className="bg-cyan-500 w-3 h-8 rounded-full"></span>
                        Os 3 Pilares Essenciais
                    </h3>
                    <p className="text-white/60 text-base max-w-3xl">
                        Focados em criar conteúdo que informe, divirta e construa conexões emocionais. Essa abordagem é ideal para redes sociais, onde o equilíbrio entre informação útil, diversão e interação humana é a chave para a retenção.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-black/20 p-6 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                        <div className="text-cyan-400 mb-4 bg-cyan-900/20 w-12 h-12 rounded-xl flex items-center justify-center"><BookOpen size={24} /></div>
                        <h4 className="font-bold text-white text-lg mb-2">1. Educar</h4>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Conteúdos informativos que resolvem dores. Tutoriais, "como fazer", dicas práticas e insights de mercado. O objetivo é gerar utilidade imediata.
                        </p>
                    </div>
                    <div className="bg-black/20 p-6 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                        <div className="text-cyan-400 mb-4 bg-cyan-900/20 w-12 h-12 rounded-xl flex items-center justify-center"><Smile size={24} /></div>
                        <h4 className="font-bold text-white text-lg mb-2">2. Entreter</h4>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Materiais leves para quebrar o gelo. Memes adaptados ao nicho, vídeos com humor, bastidores engraçados ou histórias divertidas. Retém a atenção pelo prazer.
                        </p>
                    </div>
                    <div className="bg-black/20 p-6 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                        <div className="text-cyan-400 mb-4 bg-cyan-900/20 w-12 h-12 rounded-xl flex items-center justify-center"><Users size={24} /></div>
                        <h4 className="font-bold text-white text-lg mb-2">3. Relacionar</h4>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Posts que incentivam diálogos e comunidade. Perguntas diretas ao público, enquetes, relatos pessoais de superação ou vulnerabilidade.
                        </p>
                    </div>
                </div>
            </div>

            {/* Framework 2: Liderança Digital */}
            <div className="bg-slate-800/40 border border-white/5 p-8 rounded-[2rem] hover:bg-slate-800/60 transition-colors">
                 <div className="mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                        <span className="bg-purple-500 w-3 h-8 rounded-full"></span>
                        Os 4 Pilares para Liderança Digital
                    </h3>
                    <p className="text-white/60 text-base max-w-3xl">
                        Esta estrutura enfatiza a criação de uma narrativa coesa para posicionar a marca como autoridade incontestável. É extremamente útil para negócios e especialistas que buscam vender através da inspiração e aplicação real.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-purple-300 font-bold border-b border-purple-500/20 pb-2">
                            <BookOpen size={18} /> Educativo
                        </div>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Explicações profundas sobre temas complexos. Vai além do "dica rápida" e entra no "aula completa". Constrói a percepção de expert.
                        </p>
                    </div>
                    <div className="space-y-3">
                         <div className="flex items-center gap-3 text-purple-300 font-bold border-b border-purple-500/20 pb-2">
                            <Star size={18} /> Inspiracional
                        </div>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Histórias motivadoras, manifesto da marca ou cases de sucesso de clientes. Mostra o "porquê" você faz o que faz e o resultado final.
                        </p>
                    </div>
                    <div className="space-y-3">
                         <div className="flex items-center gap-3 text-purple-300 font-bold border-b border-purple-500/20 pb-2">
                            <Zap size={18} /> Prático
                        </div>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Guias passo a passo, checklists e ferramentas aplicáveis. É o conteúdo que o usuário salva para consultar enquanto executa uma tarefa.
                        </p>
                    </div>
                     <div className="space-y-3">
                         <div className="flex items-center gap-3 text-purple-300 font-bold border-b border-purple-500/20 pb-2">
                            <Smile size={18} /> Entretenimento
                        </div>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Conteúdo leve para manter o engajamento alto entre os conteúdos densos. Humaniza a figura de autoridade.
                        </p>
                    </div>
                </div>
            </div>

            {/* Framework 3: Foco em Produto */}
            <div className="bg-slate-800/40 border border-white/5 p-8 rounded-[2rem] hover:bg-slate-800/60 transition-colors">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/3 space-y-4">
                        <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                            <span className="bg-green-500 w-3 h-8 rounded-full"></span>
                            3 Pilares (Foco em Produto)
                        </h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Centrado em promover o produto ou serviço enquanto oferece valor agregado. Ajuda a estruturar postagens consistentes que vendem sem parecer panfletagem o tempo todo.
                        </p>
                        <div className="bg-green-900/20 border border-green-500/20 p-4 rounded-xl text-xs text-green-200/80">
                            <strong>Dica:</strong> Use a regra 80/20. 80% Entretenimento/Conhecimento e 20% Produto direto.
                        </div>
                    </div>

                    <div className="md:w-2/3 grid gap-4">
                        <div className="bg-black/20 p-4 rounded-xl flex gap-4 items-start">
                             <div className="p-3 bg-green-500/10 rounded-lg text-green-400 shrink-0"><Package size={20} /></div>
                             <div>
                                <h4 className="font-bold text-white text-base">Produto</h4>
                                <p className="text-sm text-white/60 mt-1">
                                    Conteúdos focados na oferta, benefícios técnicos, funcionalidades exclusivas ou modos de uso do seu produto.
                                </p>
                             </div>
                        </div>
                         <div className="bg-black/20 p-4 rounded-xl flex gap-4 items-start">
                             <div className="p-3 bg-green-500/10 rounded-lg text-green-400 shrink-0"><Smile size={20} /></div>
                             <div>
                                <h4 className="font-bold text-white text-base">Entretenimento</h4>
                                <p className="text-sm text-white/60 mt-1">
                                    Elementos "fun" para atrair a atenção do topo de funil. Associar o produto a situações cotidianas engraçadas.
                                </p>
                             </div>
                        </div>
                         <div className="bg-black/20 p-4 rounded-xl flex gap-4 items-start">
                             <div className="p-3 bg-green-500/10 rounded-lg text-green-400 shrink-0"><Lightbulb size={20} /></div>
                             <div>
                                <h4 className="font-bold text-white text-base">Conhecimento</h4>
                                <p className="text-sm text-white/60 mt-1">
                                    Dicas e insights que posicionam o produto como a solução lógica para um problema que você acabou de ensinar a resolver.
                                </p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Marketing 5 Pillars */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-8 rounded-[2rem] relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 right-0 p-6 opacity-5">
                    <TrendingUp size={150} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
                    <span className="bg-orange-500 w-3 h-8 rounded-full"></span>
                    Os 5 Pilares do Marketing de Conteúdo Eficaz
                </h3>
                <p className="text-white/60 text-base mb-8 max-w-4xl relative z-10">
                    Uma visão mais ampla e operacional. Não basta criar (pilares anteriores), é preciso gerenciar o ecossistema do conteúdo.
                </p>

                <div className="grid md:grid-cols-5 gap-4 relative z-10">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                        <div className="text-orange-400 font-bold text-lg mb-2 group-hover:translate-x-1 transition-transform">01. Audiência</div>
                        <h4 className="text-white font-bold text-sm mb-2">Quem?</h4>
                        <p className="text-xs text-white/50">Entender profundamente e segmentar o público-alvo (Persona).</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                        <div className="text-orange-400 font-bold text-lg mb-2 group-hover:translate-x-1 transition-transform">02. Retorno</div>
                        <h4 className="text-white font-bold text-sm mb-2">Fidelização</h4>
                        <p className="text-xs text-white/50">Mecanismo para visitantes que retornam. Ex: Newsletters, Grupos VIP, Series.</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                        <div className="text-orange-400 font-bold text-lg mb-2 group-hover:translate-x-1 transition-transform">03. Engajamento</div>
                        <h4 className="text-white font-bold text-sm mb-2">Interação</h4>
                        <p className="text-xs text-white/50">Estratégias que incentivam comentários e compartilhamentos (CTAs fortes).</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                         <div className="text-orange-400 font-bold text-lg mb-2 group-hover:translate-x-1 transition-transform">04. Distribuição</div>
                        <h4 className="text-white font-bold text-sm mb-2">Canais</h4>
                        <p className="text-xs text-white/50">Onde o conteúdo vai viver? Instagram, YouTube, TikTok, Email, Blog?</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                         <div className="text-orange-400 font-bold text-lg mb-2 group-hover:translate-x-1 transition-transform">05. Análise</div>
                        <h4 className="text-white font-bold text-sm mb-2">Métricas</h4>
                        <p className="text-xs text-white/50">Ler os dados para ajustar a rota. O que funcionou? O que flopou?</p>
                    </div>
                </div>
            </div>
            
            <div className="bg-white/5 p-6 rounded-xl border-l-4 border-blue-500 flex flex-col md:flex-row gap-6 items-center">
                 <div className="flex-1">
                    <h4 className="text-white font-bold mb-2">Nota Final sobre Pilares</h4>
                    <p className="text-sm text-white/60 leading-relaxed">
                        Outras variações incluem pilares como "composições, comunidades, insights, pesquisa, sites e conteúdo". Para otimizar, <strong>os pilares devem ser escolhidos com base no seu nicho e objetivos</strong>, garantindo que o conteúdo seja relevante e otimizado para buscas (SEO).
                    </p>
                 </div>
            </div>

        </div>
      </section>

      {/* 3. O PILAR DO CRESCIMENTO (UPDATED) */}
      <section className="bg-gradient-to-r from-slate-900 to-indigo-950 border border-indigo-500/20 p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] transition-opacity duration-500 transform scale-150 pointer-events-none">
            <TrendingUp size={200} />
        </div>
        
        <div className="relative z-10 space-y-10">
            <div>
                <h2 className="text-3xl font-bold text-white mb-6">3. O Pilar do Crescimento (Growth Marketing)</h2>
                <div className="prose prose-invert max-w-none text-white/80 leading-relaxed space-y-4">
                    <p>
                        O <strong>Growth Marketing</strong> é uma abordagem <em>data-driven</em> (baseada em dados), experimental e focada no cliente. Diferente do marketing tradicional, ele enfatiza testes rápidos, análise de métricas e iterações para maximizar o ROI em vendas e expansão online.
                    </p>
                    <p>
                        Abaixo, exploramos os 3 principais frameworks utilizados pelas maiores startups e empresas digitais do mundo.
                    </p>
                </div>
            </div>

            {/* Framework 1: Os 5 Pilares Integrados */}
            <div className="space-y-6">
                 <h3 className="text-xl font-bold text-indigo-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    1. Os 5 Pilares do Growth Marketing (Estratégia Integrada)
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <Heart className="text-indigo-400 mb-3" size={24} />
                        <h4 className="font-bold text-white text-sm mb-2">Experiência do Cliente (CX)</h4>
                        <p className="text-xs text-white/60 leading-relaxed">Prioriza a jornada completa, desde atração até fidelização. Personalização e omnicanalidade para aumentar conversões e advocacy.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <Search className="text-indigo-400 mb-3" size={24} />
                        <h4 className="font-bold text-white text-sm mb-2">Conteúdo e SEO</h4>
                        <p className="text-xs text-white/60 leading-relaxed">Criação de conteúdo relevante otimizado para buscas. Atrai tráfego qualificado organicamente, gerando leads sem custo direto de anúncio.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <BarChart2 className="text-indigo-400 mb-3" size={24} />
                        <h4 className="font-bold text-white text-sm mb-2">Marketing de Performance</h4>
                        <p className="text-xs text-white/60 leading-relaxed">Foco em anúncios pagos (Ads) com segmentação precisa e análise em tempo real para maximizar o ROI.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <FlaskConical className="text-indigo-400 mb-3" size={24} />
                        <h4 className="font-bold text-white text-sm mb-2">Growth Hacking</h4>
                        <p className="text-xs text-white/60 leading-relaxed">Experimentação criativa de baixo custo. Testes A/B em landing pages e funis para identificar atalhos de crescimento.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <Bot className="text-indigo-400 mb-3" size={24} />
                        <h4 className="font-bold text-white text-sm mb-2">Automação e Operações</h4>
                        <p className="text-xs text-white/60 leading-relaxed">Uso de ferramentas (chatbots, CRM, e-mail) para escalar vendas e liberar tempo para estratégias de alto impacto.</p>
                    </div>
                </div>
            </div>

            {/* Framework 2: AARRR */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold text-indigo-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    2. Framework AARRR (Métricas Piratas)
                </h3>
                <p className="text-sm text-white/60">O modelo clássico para otimizar o ciclo de vida do cliente e o funil de vendas.</p>
                
                <div className="relative pl-6 border-l-2 border-indigo-500/30 space-y-8">
                    <div className="relative group">
                        <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 group-hover:scale-125 transition-transform"></div>
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400"><Magnet size={20} /></div>
                            <div>
                                <h4 className="text-white font-bold">Aquisição</h4>
                                <p className="text-xs text-white/60 mt-1">Atrair visitantes qualificados via canais digitais. Foco em reduzir custo por lead.</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 group-hover:scale-125 transition-transform"></div>
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400"><MousePointerClick size={20} /></div>
                            <div>
                                <h4 className="text-white font-bold">Ativação</h4>
                                <p className="text-xs text-white/60 mt-1">Primeira experiência positiva (ex: cadastro, primeira aula). Transformar visitante em usuário.</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 group-hover:scale-125 transition-transform"></div>
                         <div className="flex items-start gap-4">
                            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400"><Repeat size={20} /></div>
                            <div>
                                <h4 className="text-white font-bold">Retenção</h4>
                                <p className="text-xs text-white/60 mt-1">Manter clientes engajados para reduzir churn e promover recorrência.</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 group-hover:scale-125 transition-transform"></div>
                         <div className="flex items-start gap-4">
                            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400"><DollarSign size={20} /></div>
                            <div>
                                <h4 className="text-white font-bold">Receita</h4>
                                <p className="text-xs text-white/60 mt-1">Monetização da base. Upsells, Cross-sells e maximização do LTV (Lifetime Value).</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative group">
                         <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 group-hover:scale-125 transition-transform"></div>
                         <div className="flex items-start gap-4">
                            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400"><Share2 size={20} /></div>
                            <div>
                                <h4 className="text-white font-bold">Referência (Referral)</h4>
                                <p className="text-xs text-white/60 mt-1">Transformar clientes em vendedores (boca a boca digital). O crescimento mais barato que existe.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Framework 3: Os 3 Fundamentais */}
            <div className="space-y-6">
                 <h3 className="text-xl font-bold text-indigo-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    3. Os 3 Pilares Fundamentais (Abordagem Ágil)
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-black/20 p-6 rounded-3xl text-center border border-white/5">
                        <TrendingUp className="mx-auto mb-4 text-indigo-400" size={32} />
                        <h4 className="text-white font-bold mb-2">Otimização Contínua</h4>
                        <p className="text-xs text-white/50">Expansão rápida e sustentável. Ajuste de estratégias baseado em dados para escalar sem desperdícios.</p>
                    </div>
                    <div className="bg-black/20 p-6 rounded-3xl text-center border border-white/5">
                        <Compass className="mx-auto mb-4 text-indigo-400" size={32} />
                        <h4 className="text-white font-bold mb-2">Métrica Norte</h4>
                        <p className="text-xs text-white/50">Definição de um KPI principal (North Star Metric) para guiar todas as ações da empresa.</p>
                    </div>
                    <div className="bg-black/20 p-6 rounded-3xl text-center border border-white/5">
                        <FlaskConical className="mx-auto mb-4 text-indigo-400" size={32} />
                        <h4 className="text-white font-bold mb-2">Experimentação</h4>
                        <p className="text-xs text-white/50">Testes contínuos para validar hipóteses. Promove aprendizado ágil e ajustes rápidos.</p>
                    </div>
                </div>
            </div>

            <div className="bg-indigo-900/20 border border-indigo-500/20 p-6 rounded-2xl flex gap-4 items-start">
                <Lightbulb className="shrink-0 text-indigo-400 mt-1" size={20} />
                <div>
                    <h4 className="text-indigo-200 font-bold text-sm mb-1">Dica de Implementação</h4>
                    <p className="text-xs text-white/60">
                        Comece definindo objetivos claros e um funil de vendas otimizado. Ferramentas como <strong>Google Analytics</strong>, <strong>HubSpot</strong> ou <strong>Meta Ads</strong> são essenciais para medir e iterar. O erro mais comum é ignorar os dados ou não testar hipóteses.
                    </p>
                </div>
            </div>

        </div>
      </section>

      {/* 4. A TRÍADE CEREBRAL (Neuromarketing) - UPDATED */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-400 border border-purple-500/20">
                <Brain size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">4. A Tríade Cerebral</h2>
                <p className="text-white/50 text-sm">Neuromarketing aplicado à retenção de vídeos</p>
            </div>
        </div>
        
        <div className="bg-purple-900/10 border border-purple-500/20 p-6 md:p-8 rounded-3xl">
            <p className="text-white/80 leading-relaxed text-lg">
                O <strong>Neuromarketing</strong> usa ferramentas como EEG e eye-tracking para entender reações subconscientes. Em plataformas como TikTok e YouTube, o cérebro decide continuar assistindo em até <strong>8 segundos</strong>. Vídeos são processados 60.000x mais rápido que texto, mas exigem otimização para evitar a "fadiga de atenção".
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            
            {/* 1. Ativação Emocional */}
            <div className="bg-slate-800/40 border border-pink-500/20 p-8 rounded-[2rem] hover:bg-slate-800/60 transition-colors flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400">
                        <Heart size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">1. Ativação Emocional & Storytelling</h3>
                </div>
                
                <p className="text-white/70 text-sm mb-6 flex-1">
                    O cérebro prioriza conteúdos emocionais, liberando dopamina e oxitocina para criar laços. Narrativas com arcos emocionais (problema-solução) mantêm a atenção e evitam o tédio.
                </p>

                <div className="space-y-4">
                    <div className="bg-black/20 p-4 rounded-xl space-y-2">
                        <strong className="text-pink-300 text-xs uppercase tracking-wider block">Técnicas</strong>
                        <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
                            <li>Perguntas provocativas nos primeiros 8 segundos.</li>
                            <li>Metáforas emocionais e expressões faciais congruentes.</li>
                        </ul>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-1 bg-pink-500/10 text-pink-300 text-[10px] rounded border border-pink-500/20">Gatilho: Empatia</span>
                        <span className="px-2 py-1 bg-pink-500/10 text-pink-300 text-[10px] rounded border border-pink-500/20">Gatilho: Antecipação</span>
                    </div>
                     <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-pink-200 text-xs font-semibold">
                        <Activity size={14} /> Impacto: Reduz churn em até 300%
                    </div>
                </div>
            </div>

            {/* 2. Otimização Visual */}
            <div className="bg-slate-800/40 border border-cyan-500/20 p-8 rounded-[2rem] hover:bg-slate-800/60 transition-colors flex flex-col">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
                        <Eye size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">2. Otimização Visual & Sensorial</h3>
                </div>
                
                <p className="text-white/70 text-sm mb-6 flex-1">
                    O eye-tracking revela padrões de leitura (F ou Z). Posicione elementos chave estrategicamente para reduzir a sobrecarga cognitiva. Ative múltiplos sentidos com áudio e cores.
                </p>

                <div className="space-y-4">
                    <div className="bg-black/20 p-4 rounded-xl space-y-2">
                        <strong className="text-cyan-300 text-xs uppercase tracking-wider block">Técnicas</strong>
                        <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
                            <li>Animações ou cortes a cada 30-60 segundos (Reset de Atenção).</li>
                            <li>Legendas para acessibilidade e retenção sem som.</li>
                        </ul>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-1 bg-cyan-500/10 text-cyan-300 text-[10px] rounded border border-cyan-500/20">Gatilho: Novidade</span>
                        <span className="px-2 py-1 bg-cyan-500/10 text-cyan-300 text-[10px] rounded border border-cyan-500/20">Gatilho: Prova Social</span>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-cyan-200 text-xs font-semibold">
                        <Activity size={14} /> Impacto: Evita 95% de esquecimento
                    </div>
                </div>
            </div>

            {/* 3. Urgência e Personalização */}
            <div className="bg-slate-800/40 border border-orange-500/20 p-8 rounded-[2rem] hover:bg-slate-800/60 transition-colors flex flex-col">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">3. Urgência & Personalização</h3>
                </div>
                
                <p className="text-white/70 text-sm mb-6 flex-1">
                    Ativa o cérebro "reptiliano" (instinto de sobrevivência). Use escassez para impulsionar ações imediatas. Personalize o conteúdo para aumentar a relevância percebida.
                </p>

                <div className="space-y-4">
                    <div className="bg-black/20 p-4 rounded-xl space-y-2">
                        <strong className="text-orange-300 text-xs uppercase tracking-wider block">Técnicas</strong>
                        <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
                            <li>Contadores de tempo e ofertas limitadas.</li>
                            <li>CTAs emocionais logo após momentos de pico.</li>
                        </ul>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-1 bg-orange-500/10 text-orange-300 text-[10px] rounded border border-orange-500/20">Gatilho: Escassez</span>
                        <span className="px-2 py-1 bg-orange-500/10 text-orange-300 text-[10px] rounded border border-orange-500/20">Gatilho: Autoridade</span>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-orange-200 text-xs font-semibold">
                        <Activity size={14} /> Impacto: +250% de engajamento
                    </div>
                </div>
            </div>

             {/* 4. Interatividade e Novidade */}
             <div className="bg-slate-800/40 border border-green-500/20 p-8 rounded-[2rem] hover:bg-slate-800/60 transition-colors flex flex-col">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-green-500/10 rounded-xl text-green-400">
                        <MousePointerClick size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">4. Interatividade Ativa</h3>
                </div>
                
                <p className="text-white/70 text-sm mb-6 flex-1">
                    Transforme a visualização passiva em ativa para liberar dopamina e combater a familiaridade. O cérebro adora ser desafiado e recompensado.
                </p>

                <div className="space-y-4">
                    <div className="bg-black/20 p-4 rounded-xl space-y-2">
                        <strong className="text-green-300 text-xs uppercase tracking-wider block">Técnicas</strong>
                        <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
                            <li>Enquetes, escolhas interativas e gamificação.</li>
                            <li>Cliffhangers (ganchos) e surpresas no roteiro.</li>
                        </ul>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-1 bg-green-500/10 text-green-300 text-[10px] rounded border border-green-500/20">Gatilho: Incerteza</span>
                        <span className="px-2 py-1 bg-green-500/10 text-green-300 text-[10px] rounded border border-green-500/20">Gatilho: Recompensa</span>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-green-200 text-xs font-semibold">
                        <Activity size={14} /> Impacto: Reduz drop-offs drásticos
                    </div>
                </div>
            </div>

        </div>
      </section>

      {/* 5. FERRAMENTAS CONCEITUAIS PARA CRESCER AUDIÊNCIA (REPLACED COPYWRITING) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-teal-500/10 rounded-2xl text-teal-400 border border-teal-500/20">
                <TrendingUp size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">5. Ferramentas Conceituais para Crescer Audiência</h2>
                <p className="text-white/50 text-sm">Do planejamento inicial à otimização contínua</p>
            </div>
        </div>
        
        <p className="text-white/70 text-lg max-w-4xl">
            Para crescer de forma sustentável no digital, você precisa de estratégias intangíveis que vão além de softwares. Abaixo, o fluxo lógico de 10 ferramentas essenciais do Growth Marketing.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

            {/* 1. Objetivos */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><Target size={20} /></div>
                        <h4 className="font-bold text-white">1. Definição de Objetivos (SMART)</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">01</span>
                </div>
                <p className="text-sm text-white/60">
                    Definir metas Específicas, Mensuráveis, Alcançáveis, Relevantes e Temporais. Diferencie métricas de vaidade (likes) de impacto (vendas).
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                        <span className="font-bold shrink-0">Impacto:</span> Evita esforços dispersos e foca em ações qualificadas.
                    </div>
                    <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> "Aumentar seguidores em 20% em 3 meses via orgânico."
                    </div>
                </div>
            </div>

            {/* 2. Público-Alvo */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><Users size={20} /></div>
                        <h4 className="font-bold text-white">2. Conhecimento do Público</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">02</span>
                </div>
                <p className="text-sm text-white/60">
                    Criação de personas detalhadas (dados demográficos, dores e objeções) para entender profundamente com quem você fala.
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                        <span className="font-bold shrink-0">Impacto:</span> Permite conteúdo personalizado que ressoa emocionalmente.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> Identificar que seu público prefere vídeos curtos no TikTok.
                    </div>
                </div>
            </div>

            {/* 3. Conteúdo & Storytelling */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><BookOpen size={20} /></div>
                        <h4 className="font-bold text-white">3. Marketing de Conteúdo</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">03</span>
                </div>
                <p className="text-sm text-white/60">
                    Desenvolver narrativas envolventes que educam, entretêm ou inspiram (Storytelling) para criar valor real.
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                         <span className="font-bold shrink-0">Impacto:</span> Atrai tráfego orgânico e constrói autoridade duradoura.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> Usar histórias reais para conectar e aumentar retenção.
                    </div>
                </div>
            </div>

            {/* 4. Copywriting */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><PenTool size={20} /></div>
                        <h4 className="font-bold text-white">4. Copywriting Persuasivo</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">04</span>
                </div>
                <p className="text-sm text-white/60">
                    Uso de gatilhos mentais (urgência, prova social) em headlines e CTAs para capturar atenção imediata.
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                         <span className="font-bold shrink-0">Impacto:</span> Melhora cliques e transforma visitantes em seguidores.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> Headline: "Descubra como dobrar sua audiência em 30 dias".
                    </div>
                </div>
            </div>

            {/* 5. SEO */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><Search size={20} /></div>
                        <h4 className="font-bold text-white">5. SEO (Otimização de Busca)</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">05</span>
                </div>
                <p className="text-sm text-white/60">
                    Otimizar conteúdo com palavras-chave e estrutura técnica para ranquear no Google e buscas sociais.
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                         <span className="font-bold shrink-0">Impacto:</span> Aumenta visibilidade passiva e sustentável sem custo de Ads.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> Pesquisa de keywords para responder dúvidas comuns.
                    </div>
                </div>
            </div>

            {/* 6. Neuromarketing */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><Brain size={20} /></div>
                        <h4 className="font-bold text-white">6. Neuro & UX Writing</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">06</span>
                </div>
                <p className="text-sm text-white/60">
                    Insights neurocientíficos para ativar emoções e melhorar a usabilidade e experiência do usuário.
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                         <span className="font-bold shrink-0">Impacto:</span> Aumenta retenção e reduz abandonos por fricção.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> Textos curtos e empáticos na primeira interação.
                    </div>
                </div>
            </div>

            {/* 7. Tráfego Pago */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><Megaphone size={20} /></div>
                        <h4 className="font-bold text-white">7. Tráfego Pago & Inbound</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">07</span>
                </div>
                <p className="text-sm text-white/60">
                    Estratégias de Ads (Google/Social) e atração via conteúdo magnético (E-books, Aulas).
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                         <span className="font-bold shrink-0">Impacto:</span> Acelera aquisição inicial e testa canais escaláveis.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> Campanhas pagas segmentadas para personas específicas.
                    </div>
                </div>
            </div>

            {/* 8. Automação */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><Mail size={20} /></div>
                        <h4 className="font-bold text-white">8. Automação & CRM</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">08</span>
                </div>
                <p className="text-sm text-white/60">
                    Automatizar fluxos de nutrição e usar CRM para personalizar interações em escala.
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                         <span className="font-bold shrink-0">Impacto:</span> Mantém engajamento e converte leads em fãs leais.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> E-mails automáticos baseados em comportamento.
                    </div>
                </div>
            </div>

             {/* 9. Testes */}
             <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><FlaskConical size={20} /></div>
                        <h4 className="font-bold text-white">9. Experimentação (A/B)</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">09</span>
                </div>
                <p className="text-sm text-white/60">
                    Realizar testes controlados para validar hipóteses e achar "hacks" de crescimento.
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                         <span className="font-bold shrink-0">Impacto:</span> Otimiza o que funciona e elimina ineficiências.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> Testar duas versões de copy em anúncios.
                    </div>
                </div>
            </div>

            {/* 10. Dados */}
             <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-teal-500/30 transition-colors flex flex-col gap-4">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400"><BarChart2 size={20} /></div>
                        <h4 className="font-bold text-white">10. Análise de Dados</h4>
                    </div>
                    <span className="text-white/20 text-xs font-mono">10</span>
                </div>
                <p className="text-sm text-white/60">
                    Monitorar métricas, analisar feedback e ajustar estratégias com base em fatos (Data-Driven).
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-teal-200">
                         <span className="font-bold shrink-0">Impacto:</span> Permite iterações rápidas e crescimento adaptável.
                    </div>
                     <div className="flex items-start gap-2 text-xs text-white/40">
                        <span className="font-bold shrink-0">Exemplo:</span> Analisar churn para melhorar retenção.
                    </div>
                </div>
            </div>

        </div>
      </section>

      {/* 6. FUNIL DE CONTEÚDO (Renumbered) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-orange-500/10 rounded-2xl text-orange-400 border border-orange-500/20">
                <Filter size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">6. O Funil de Conteúdo</h2>
                <p className="text-white/50 text-sm">A jornada do cliente: Do "Quem é você?" até o "Passar o cartão"</p>
            </div>
        </div>

        <p className="text-white/70 text-lg max-w-4xl">
            Não peça em casamento no primeiro encontro. Você precisa criar conteúdos específicos para cada nível de consciência do seu cliente.
        </p>

        <div className="flex flex-col gap-6">
            {/* ToFu */}
            <div className="relative group overflow-hidden bg-gradient-to-r from-orange-900/10 to-transparent border-l-4 border-orange-500 p-8 rounded-r-3xl transition-all hover:bg-orange-900/20">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Eye size={100} />
                </div>
                <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold text-white">TOPO (ToFu): Consciência</h3>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-orange-500/20 rounded-full text-xs font-bold text-orange-200 flex items-center gap-1">Público Frio</span>
                            <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/50 flex items-center gap-1 border border-white/5">Métrica: Visualizações</span>
                        </div>
                    </div>
                    <p className="text-white/80 text-base mb-6 max-w-2xl">
                        O objetivo aqui é viralizar e atrair gente nova. O conteúdo deve ser amplo, fácil de entender e altamente compartilhável.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Trends do Momento</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Memes Adaptados</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Curiosidades Rápidas</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Mitos vs Verdades</div>
                    </div>
                </div>
            </div>

            {/* MoFu */}
            <div className="relative group overflow-hidden bg-gradient-to-r from-yellow-900/10 to-transparent border-l-4 border-yellow-500 p-8 rounded-r-3xl ml-0 md:ml-8 transition-all hover:bg-yellow-900/20">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Smartphone size={100} />
                </div>
                <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold text-white">MEIO (MoFu): Consideração</h3>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-yellow-500/20 rounded-full text-xs font-bold text-yellow-200 flex items-center gap-1">Público Morno</span>
                            <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/50 flex items-center gap-1 border border-white/5">Métrica: Retenção</span>
                        </div>
                    </div>
                    <p className="text-white/80 text-base mb-6 max-w-2xl">
                        Aqui você cria autoridade e conexão. O cliente já te conhece, agora ele precisa confiar que você sabe do que está falando.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Tutoriais "Como Fazer"</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Bastidores (Vlog)</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Análise de Casos</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Tira-Dúvidas</div>
                    </div>
                </div>
            </div>

            {/* BoFu */}
            <div className="relative group overflow-hidden bg-gradient-to-r from-green-900/10 to-transparent border-l-4 border-green-500 p-8 rounded-r-3xl ml-0 md:ml-16 transition-all hover:bg-green-900/20">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <MousePointerClick size={100} />
                </div>
                <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold text-white">FUNDO (BoFu): Conversão</h3>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-green-500/20 rounded-full text-xs font-bold text-green-200 flex items-center gap-1">Público Quente</span>
                            <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/50 flex items-center gap-1 border border-white/5">Métrica: Vendas (ROI)</span>
                        </div>
                    </div>
                    <p className="text-white/80 text-base mb-6 max-w-2xl">
                        A hora da verdade. Quebre objeções finais, mostre prova social e faça uma oferta irresistível.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Depoimentos</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Antes e Depois</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Ofertas Relâmpago</div>
                        <div className="bg-black/30 px-4 py-3 rounded-lg text-sm text-white/70 text-center">Garantia / FAQ</div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 7. MINDSET (Renumbered) */}
      <section className="bg-slate-900 border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay pointer-events-none" />
        
        <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-4 relative z-10">
             <div className="bg-blue-500 p-3 rounded-xl shadow-lg shadow-blue-500/20">
                <Shield className="text-white" size={24} />
             </div>
             7. O Código de Honra MobilePro
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6 relative z-10">
            {/* Prática Consciente */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <h4 className="text-blue-300 font-bold text-xl mb-3 flex items-center gap-2">
                    1. Prática Consciente
                </h4>
                <p className="text-white/70 leading-relaxed mb-4">
                    Não repita erros automaticamente. "Falha é dados". Grave, assista, critique e melhore. O erro analisado é o único caminho real para a excelência técnica.
                </p>
                <div className="text-xs text-white/40 uppercase tracking-widest font-semibold">Kaizen Audiovisual</div>
            </div>

            {/* História > Pixel */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <h4 className="text-blue-300 font-bold text-xl mb-3 flex items-center gap-2">
                    2. História {'>'} Pixel
                </h4>
                <p className="text-white/70 leading-relaxed mb-4">
                    "Venda emoção, não pixels". Um vídeo 4K tecnicamente perfeito mas sem alma será ignorado. Um vídeo tremido em 720p com uma história incrível pode mudar o mundo.
                </p>
                <div className="text-xs text-white/40 uppercase tracking-widest font-semibold">Conteúdo é Rei</div>
            </div>

             {/* Autenticidade (Specific Request) */}
             <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors md:col-span-2 lg:col-span-1">
                <h4 className="text-blue-300 font-bold text-xl mb-3 flex items-center gap-2">
                    3. Autenticidade Estratégica
                </h4>
                <p className="text-white/70 leading-relaxed mb-4">
                    Seja honesto com o seu público. Não tente parecer algo que você e seus produtos não são. Use a estética para criar uma identidade que diferencia o seu produto ou serviço para que o espectador reconheça de forma rápida. Lembre-se que o padrão gera confiança e um padrão próprio gera confiança e identidade.
                </p>
                <div className="text-xs text-white/40 uppercase tracking-widest font-semibold">Branding Pessoal</div>
            </div>

             {/* Estúdio Fixo (Specific Request) */}
             <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors md:col-span-2 lg:col-span-1">
                <h4 className="text-blue-300 font-bold text-xl mb-3 flex items-center gap-2">
                    4. O Protocolo do Estúdio Fixo
                </h4>
                <p className="text-white/70 leading-relaxed mb-4">
                    Separe um local na sua casa ou empresa para gravar os vídeos. Precisa ser um local no qual você possa usar por mais de 8 horas seguidas, para que você possa gravar diversos vídeos sem precisar parar.
                </p>
                <div className="text-xs text-white/40 uppercase tracking-widest font-semibold">Produtividade em Lote</div>
            </div>
        </div>
      </section>

      {/* NEXT LESSON CTA */}
      <div className="pt-8 group cursor-pointer">
          <div className="relative overflow-hidden rounded-[2.5rem] p-[1px] bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 shadow-2xl shadow-blue-900/30 transform transition-transform hover:scale-[1.01]">
            <div className="bg-slate-950 rounded-[2.4rem] p-10 md:p-14 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
                
                {/* Abstract decorative elements */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -mr-32 -mt-32 pointer-events-none mix-blend-screen" />
                
                <div className="relative z-10 text-center md:text-left space-y-4 flex-1">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-bold uppercase tracking-wider mb-2">
                        Próxima Etapa: O Roteiro
                    </div>
                    <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                        Aula 02: <br/>Estratégia e Storytelling
                    </h3>
                    <p className="text-lg text-white/60 max-w-xl leading-relaxed">
                        Agora que você tem o mindset, vamos construir a história. Descubra como usar a <strong>Jornada do Herói</strong> em vídeos de 60 segundos.
                    </p>
                </div>

                <div className="relative z-10 shrink-0">
                    <button className="flex items-center gap-4 bg-white text-slate-950 px-10 py-5 rounded-full font-bold text-xl hover:bg-blue-50 transition-all shadow-xl shadow-white/10 group-hover:scale-105 active:scale-95">
                        Iniciar Aula 02
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

            </div>
          </div>
        </div>

    </div>
  );
};

export default FundamentalsModule;
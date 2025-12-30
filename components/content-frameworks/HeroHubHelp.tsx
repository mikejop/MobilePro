import React from 'react';
import { Megaphone, Users, Search, AlertTriangle, Lightbulb, BarChart, Tv, Rocket, Heart, Repeat, Anchor, Zap, AlertCircle, Video, Mic, FileText, Calendar, Layers, ArrowRight, Clapperboard, Clock, DollarSign, Target } from 'lucide-react';

export const HeroHubHelp = () => (
  <div className="space-y-16 text-white/90 font-sans">
    
    {/* 1. HEADER: VISUAL HERO */}
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 border border-white/10 shadow-2xl p-8 md:p-12">
      <div className="absolute top-0 right-0 p-12 opacity-10">
        <Rocket size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-200 text-xs font-bold uppercase tracking-wider mb-4">
          Google Content Strategy
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
          Hero, Hub <span className="text-purple-400">&</span> Help
        </h3>
        <p className="text-lg text-purple-200/80 max-w-3xl leading-relaxed">
          A metodologia definitiva do Google para construção de audiência. Transforme sua marca de uma produtora de anúncios esporádicos em uma <strong>Emissora de Conteúdo</strong> consistente, cobrindo todas as etapas da jornada do espectador.
        </p>
      </div>
    </div>

    {/* 2. THE CORE TRIAD (DEEP DIVE) */}
    <section>
        <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
            <div>
                <h4 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Zap className="text-yellow-400" size={24}/> A Tríade Estratégica
                </h4>
                <p className="text-white/60 text-sm mt-1">Clique nos cards mentalmente para entender a profundidade de cada pilar.</p>
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            
            {/* HERO CARD - DETAILED */}
            <div className="group relative bg-slate-900 border border-purple-500/30 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-purple-900/20 transition-all duration-300 flex flex-col">
                <div className="h-2 bg-purple-500 w-full"></div>
                <div className="p-8 flex-1 flex flex-col">
                    <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400 mb-6">
                        <Rocket size={32} />
                    </div>
                    
                    <h5 className="text-3xl font-bold text-white mb-1">Hero</h5>
                    <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-6">O Grande Espetáculo</p>
                    
                    <p className="text-sm text-white/70 leading-relaxed mb-6 border-l-2 border-purple-500/30 pl-4">
                        Conteúdo de alto impacto projetado para alcançar massa crítica. É o seu "Comercial do Super Bowl" ou lançamento de produto. Feito para inspirar e emocionar.
                    </p>

                    <div className="space-y-4 mt-auto">
                        <div className="bg-purple-900/20 p-4 rounded-xl space-y-3">
                            <h6 className="text-purple-200 font-bold text-xs flex items-center gap-2"><Clapperboard size={14}/> Formatos Ideais</h6>
                            <ul className="text-xs text-white/60 space-y-1 list-disc list-inside">
                                <li>Documentários de Marca</li>
                                <li>Eventos de Lançamento ao Vivo</li>
                                <li>Colabs com Mega Influenciadores</li>
                                <li>Stunts/Ações Virais</li>
                            </ul>
                        </div>
                        
                        <div className="flex justify-between text-xs border-t border-white/5 pt-4 text-white/50">
                            <span>Frequência: <strong>1-2x / Ano</strong></span>
                            <span>Custo: <strong>$$$$$</strong></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* HUB CARD - DETAILED */}
            <div className="group relative bg-slate-900 border border-blue-500/30 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300 flex flex-col">
                <div className="h-2 bg-blue-500 w-full"></div>
                <div className="p-8 flex-1 flex flex-col">
                    <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400 mb-6">
                        <Users size={32} />
                    </div>
                    
                    <h5 className="text-3xl font-bold text-white mb-1">Hub</h5>
                    <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-6">O Ritmo Cardíaco</p>
                    
                    <p className="text-sm text-white/70 leading-relaxed mb-6 border-l-2 border-blue-500/30 pl-4">
                        Conteúdo episódico e regular. É a razão pela qual alguém se inscreve e volta. Cria hábito, comunidade e profundidade de relacionamento.
                    </p>

                    <div className="space-y-4 mt-auto">
                        <div className="bg-blue-900/20 p-4 rounded-xl space-y-3">
                            <h6 className="text-blue-200 font-bold text-xs flex items-center gap-2"><Mic size={14}/> Formatos Ideais</h6>
                            <ul className="text-xs text-white/60 space-y-1 list-disc list-inside">
                                <li>Séries de Vídeo / Vlogs</li>
                                <li>Podcasts Semanais</li>
                                <li>Newsletters Editoriais</li>
                                <li>Quadros Fixos (ex: "Sexta do Design")</li>
                            </ul>
                        </div>
                        
                        <div className="flex justify-between text-xs border-t border-white/5 pt-4 text-white/50">
                            <span>Frequência: <strong>Semanal</strong></span>
                            <span>Custo: <strong>$$</strong></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* HELP CARD - DETAILED */}
            <div className="group relative bg-slate-900 border border-emerald-500/30 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-emerald-900/20 transition-all duration-300 flex flex-col">
                <div className="h-2 bg-emerald-500 w-full"></div>
                <div className="p-8 flex-1 flex flex-col">
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 mb-6">
                        <Search size={32} />
                    </div>
                    
                    <h5 className="text-3xl font-bold text-white mb-1">Help</h5>
                    <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-6">A Utilidade Diária</p>
                    
                    <p className="text-sm text-white/70 leading-relaxed mb-6 border-l-2 border-emerald-500/30 pl-4">
                        Também chamado de "Hygiene Content". Responde às perguntas que seu público faz no Google. É a porta de entrada via SEO e utilidade.
                    </p>

                    <div className="space-y-4 mt-auto">
                        <div className="bg-emerald-900/20 p-4 rounded-xl space-y-3">
                            <h6 className="text-emerald-200 font-bold text-xs flex items-center gap-2"><FileText size={14}/> Formatos Ideais</h6>
                            <ul className="text-xs text-white/60 space-y-1 list-disc list-inside">
                                <li>Tutoriais "Como Fazer"</li>
                                <li>FAQs em Vídeo</li>
                                <li>Demonstrações de Produto</li>
                                <li>Artigos de Blog Otimizados</li>
                            </ul>
                        </div>
                        
                        <div className="flex justify-between text-xs border-t border-white/5 pt-4 text-white/50">
                            <span>Frequência: <strong>Always-On</strong></span>
                            <span>Custo: <strong>$</strong></span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* 3. THE ECOSYSTEM & PHILOSOPHY */}
    <section className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
            <h4 className="text-xl font-bold text-white flex items-center gap-3">
                <Anchor className="text-blue-400" /> A Lógica do Ecossistema
            </h4>
            <div className="space-y-4 text-sm text-white/70 leading-relaxed">
                <p>
                    O erro comum é tratar os pilares isoladamente. A mágica acontece na <strong>interseção</strong>:
                </p>
                <ul className="space-y-3">
                    <li className="flex gap-3 bg-black/20 p-3 rounded-lg border border-white/5">
                        <ArrowRight className="text-purple-400 shrink-0 mt-1" size={16} />
                        <span><strong>Hero atrai:</strong> Traz volume massivo de tráfego frio.</span>
                    </li>
                    <li className="flex gap-3 bg-black/20 p-3 rounded-lg border border-white/5">
                        <ArrowRight className="text-blue-400 shrink-0 mt-1" size={16} />
                        <span><strong>Hub retém:</strong> Converte esse tráfego em inscritos/fiéis.</span>
                    </li>
                    <li className="flex gap-3 bg-black/20 p-3 rounded-lg border border-white/5">
                        <ArrowRight className="text-emerald-400 shrink-0 mt-1" size={16} />
                        <span><strong>Help serve:</strong> Constrói confiança e autoridade técnica para vender.</span>
                    </li>
                </ul>
            </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 p-8 rounded-3xl relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-4 opacity-5"><Tv size={120}/></div>
            <h4 className="text-xl font-bold text-white flex items-center gap-3 mb-4 relative z-10">
                <Lightbulb className="text-yellow-400" /> Analogia da TV
            </h4>
            <blockquote className="text-white/90 text-lg font-medium italic relative z-10 border-l-4 border-yellow-500 pl-4 mb-4">
                "Uma emissora de TV não vive só de finais de campeonato (Hero) nem só de telejornal (Help). Ela precisa da novela das oito (Hub) para manter a audiência voltando todo dia."
            </blockquote>
            <p className="text-white/50 text-xs relative z-10">
                Se você só faz Hero, sua audiência te esquece entre os lançamentos. Se só faz Help, você é útil, mas chato.
            </p>
        </div>
    </section>

    {/* 4. PRODUCTION MATRIX */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-4">Matriz de Produção</h4>
        <div className="overflow-x-auto bg-slate-900/50 border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50">
                        <th className="p-4 font-bold border-b border-white/10">Pilar</th>
                        <th className="p-4 font-bold border-b border-white/10">Equipe Sugerida</th>
                        <th className="p-4 font-bold border-b border-white/10">Tempo de Produção</th>
                        <th className="p-4 font-bold border-b border-white/10">Métrica Principal</th>
                    </tr>
                </thead>
                <tbody className="text-sm text-white/80 divide-y divide-white/10">
                    <tr className="hover:bg-purple-900/10 transition-colors">
                        <td className="p-4 font-bold text-purple-400 flex items-center gap-2"><Rocket size={16}/> Hero</td>
                        <td className="p-4">Agência Externa / Produtora</td>
                        <td className="p-4">2 a 6 Meses</td>
                        <td className="p-4">Alcance (Reach) & Brand Lift</td>
                    </tr>
                    <tr className="hover:bg-blue-900/10 transition-colors">
                        <td className="p-4 font-bold text-blue-400 flex items-center gap-2"><Users size={16}/> Hub</td>
                        <td className="p-4">In-House (Marketing Team)</td>
                        <td className="p-4">Semanal (Ritmo Industrial)</td>
                        <td className="p-4">Retenção & Engajamento</td>
                    </tr>
                    <tr className="hover:bg-emerald-900/10 transition-colors">
                        <td className="p-4 font-bold text-emerald-400 flex items-center gap-2"><Search size={16}/> Help</td>
                        <td className="p-4">Freelancers / AI / Especialistas</td>
                        <td className="p-4">Sob Demanda (Rápido)</td>
                        <td className="p-4">SEO & Resolução de Dores</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>

    {/* 5. IMPLEMENTATION TIMELINE */}
    <section className="bg-black/20 border border-white/10 rounded-3xl p-8">
        <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
            <Calendar className="text-cyan-400" /> Linha do Tempo Anual (Exemplo)
        </h4>
        
        <div className="relative space-y-8">
            {/* Timeline Line */}
            <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-white/10"></div>

            <div className="relative flex items-start gap-6">
                <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold z-10 shrink-0">JAN</div>
                <div className="flex-1 bg-white/5 p-4 rounded-xl border border-white/5">
                    <h5 className="text-purple-300 font-bold text-sm mb-1">Lançamento Hero (Campanha de Verão)</h5>
                    <p className="text-xs text-white/60">Grande vídeo conceito. Tráfego pago agressivo.</p>
                </div>
            </div>

            <div className="relative flex items-start gap-6">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold z-10 shrink-0">FEV</div>
                <div className="flex-1 bg-white/5 p-4 rounded-xl border border-white/5">
                    <h5 className="text-blue-300 font-bold text-sm mb-1">Início da Série Hub</h5>
                    <p className="text-xs text-white/60">Estreia do Podcast semanal para segurar quem chegou em Jan.</p>
                </div>
            </div>

            <div className="relative flex items-start gap-6">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold z-10 shrink-0">MAR</div>
                <div className="flex-1 bg-white/5 p-4 rounded-xl border border-white/5">
                    <h5 className="text-emerald-300 font-bold text-sm mb-1">Bateria de Conteúdo Help</h5>
                    <p className="text-xs text-white/60">10 tutoriais curtos baseados nas dúvidas surgidas nos comentários do Hub.</p>
                </div>
            </div>

             <div className="relative flex items-start gap-6">
                <div className="w-10 h-10 rounded-full bg-slate-700 text-white flex items-center justify-center font-bold z-10 shrink-0 text-[10px]">...</div>
                <div className="flex-1 py-2">
                    <p className="text-xs text-white/40 italic">Hub continua semanalmente. Help é postado conforme novas dúvidas surgem.</p>
                </div>
            </div>

             <div className="relative flex items-start gap-6">
                <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold z-10 shrink-0">JUL</div>
                <div className="flex-1 bg-white/5 p-4 rounded-xl border border-white/5">
                    <h5 className="text-purple-300 font-bold text-sm mb-1">Hero de Meio de Ano</h5>
                    <p className="text-xs text-white/60">Colaboração com influencer grande para renovar a base de topo de funil.</p>
                </div>
            </div>
        </div>
    </section>

    {/* 6. WARNINGS */}
    <div className="bg-red-900/10 border border-red-500/20 p-6 rounded-3xl flex gap-4 items-start">
        <AlertCircle className="text-red-400 mt-1 shrink-0" size={24}/>
        <div>
            <h4 className="text-lg font-bold text-red-300 mb-2">Erro Fatal: A Síndrome do Blockbuster</h4>
            <p className="text-sm text-white/70 leading-relaxed">
                Muitas marcas gastam todo o orçamento em um vídeo <strong>Hero</strong> incrível, mas não têm nada (Hub) para oferecer a quem clica no perfil depois. Resultado: O vídeo viraliza, mas o perfil não cresce. <br/><br/>
                <strong>Regra:</strong> Só invista em Hero se a casa (Hub e Help) estiver arrumada.
            </p>
        </div>
    </div>

  </div>
);
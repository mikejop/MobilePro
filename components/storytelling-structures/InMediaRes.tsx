
import React from 'react';
import { Zap, Rewind, Play, Clock, AlertTriangle, Film, Briefcase, ShoppingBag, Wrench, Utensils, ArrowRight, MousePointer2, CheckCircle, Scissors } from 'lucide-react';

export const InMediaRes = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-orange-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-orange-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Zap size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-200 text-xs font-bold uppercase tracking-wider mb-4">
          A Técnica do "Cold Open"
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            In Media Res
        </h3>
        <p className="text-xl text-orange-200/80 max-w-2xl font-medium leading-relaxed">
            Começar pelo meio: Capturar a atenção pelo caos antes de explicar o contexto.
        </p>
      </div>
    </div>

    {/* 1. O que é */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Rewind className="text-orange-400" /> Do Latim: "No meio das coisas"
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                É uma técnica narrativa onde você ignora a introdução e joga o espectador diretamente no momento de maior tensão, ação ou emoção. 
            </p>
            <p className="text-white/70 leading-relaxed text-sm">
                Na "Geração TikTok", ninguém tem paciência para "Olá, meu nome é...". O espectador decide em 2 segundos. Se você mostra o incêndio primeiro e explica a causa depois, você ganhou.
            </p>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl flex flex-col justify-center relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><Clock size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10 mb-4">
                <AlertTriangle className="text-yellow-400" /> A Filosofia
            </h4>
            <div className="relative z-10 bg-orange-500/10 border-l-4 border-orange-500 p-4 rounded-r-xl">
                <p className="text-lg text-orange-100 font-black italic">
                    "Primeiro o choque,<br/>depois a explicação."
                </p>
            </div>
        </div>
    </section>

    {/* 2. Anatomia (Timeline Sandwich) */}
    <section className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <h4 className="text-2xl font-bold text-white mb-12 text-center">A Anatomia: O "Sandwich de Tempo"</h4>
        
        {/* Cards Layout */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch justify-center relative mb-8">
            
            {/* Step 1 */}
            <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-2xl relative w-full md:flex-1 flex flex-col hover:bg-red-500/20 transition-colors">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg border-4 border-slate-900">1</div>
                <div className="mb-4 text-red-400 mt-2"><Scissors size={32}/></div>
                <h5 className="font-bold text-white mb-2 text-lg">O Gancho</h5>
                <p className="text-xs text-red-300 font-bold mb-3 uppercase tracking-wider">Pedaço do Vídeo (Futuro)</p>
                <p className="text-sm text-white/70 leading-relaxed flex-1">
                    Um trecho retirado do meio ou fim do vídeo. Algo impactante dito ou mostrado fora de ordem para prender a atenção.
                </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center text-white/10 shrink-0">
                <Rewind className="w-8 h-8" />
            </div>

            {/* Step 2 */}
            <div className="bg-purple-500/10 border border-purple-500/30 p-6 rounded-2xl relative w-full md:flex-1 flex flex-col hover:bg-purple-500/20 transition-colors">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg border-4 border-slate-900">2</div>
                <div className="mb-4 text-purple-400 mt-2"><Rewind size={32}/></div>
                <h5 className="font-bold text-white mb-2 text-lg">A Transição</h5>
                <p className="text-xs text-purple-300 font-bold mb-3 uppercase tracking-wider">Volta ao Início</p>
                <p className="text-sm text-white/70 leading-relaxed flex-1">
                    Levamos o espectador de volta ao começo. "Devem estar se perguntando como vim parar aqui..."
                </p>
            </div>

             {/* Arrow */}
             <div className="hidden md:flex items-center justify-center text-white/10 shrink-0">
                <ArrowRight className="w-8 h-8" />
            </div>

            {/* Step 3 */}
            <div className="bg-blue-500/10 border border-blue-500/30 p-6 rounded-2xl relative w-full md:flex-1 flex flex-col hover:bg-blue-500/20 transition-colors">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg border-4 border-slate-900">3</div>
                <div className="mb-4 text-blue-400 mt-2"><Play size={32}/></div>
                <h5 className="font-bold text-white mb-2 text-lg">O Contexto</h5>
                <p className="text-xs text-blue-300 font-bold mb-3 uppercase tracking-wider">A História Linear</p>
                <p className="text-sm text-white/70 leading-relaxed flex-1">
                    O vídeo começa cronologicamente, contextualizando o que foi falado no gancho e explicando a situação.
                </p>
            </div>
        </div>
        
        {/* Step 4 */}
        <div className="flex justify-center mb-16">
             <div className="bg-emerald-500/20 border border-emerald-500/30 px-8 py-4 rounded-2xl flex items-center gap-4 max-w-2xl w-full justify-center hover:bg-emerald-500/30 transition-colors">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0 shadow-lg">4</div>
                <span className="text-emerald-300 font-bold text-base">Resolução: Entrega o desfecho final, com ou sem CTA.</span>
             </div>
        </div>

        {/* Visualização de Nós (Flowchart) */}
        <div className="mt-8 border-t border-white/10 pt-8">
            <h5 className="text-center text-sm text-white/40 font-mono mb-8 uppercase tracking-widest">Fluxo Visual da Narrativa</h5>
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 relative max-w-5xl mx-auto">
                {/* Line Background for Desktop */}
                <div className="hidden md:block absolute top-1/2 left-10 right-10 h-0.5 bg-gradient-to-r from-red-500/20 via-purple-500/20 to-emerald-500/20 -translate-y-[calc(50%+10px)] z-0"></div>

                {/* Node 1 */}
                <div className="relative z-10 flex flex-col items-center group w-full md:w-auto">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-900 border-2 border-red-500 text-red-500 flex items-center justify-center font-black text-lg md:text-xl shadow-[0_0_15px_rgba(239,68,68,0.3)] group-hover:bg-red-500 group-hover:text-white transition-all">
                        <Zap size={20} />
                    </div>
                    <div className="mt-3 text-center bg-slate-900/80 backdrop-blur px-3 py-1 rounded-lg border border-red-500/20 w-32">
                        <span className="block text-red-400 font-bold text-xs md:text-sm">1. O Gancho</span>
                        <span className="text-[10px] text-white/40">Trecho do Vídeo</span>
                    </div>
                </div>

                {/* Arrow 1 */}
                <div className="md:w-16 h-8 md:h-auto flex items-center justify-center relative z-10 mb-4 md:mb-0">
                    <div className="md:hidden w-0.5 h-full bg-white/10 absolute left-1/2 -translate-x-1/2 top-0"></div>
                    <ArrowRight className="hidden md:block text-white/20" size={20} />
                    <ArrowRight className="md:hidden text-white/20 rotate-90" size={20} />
                </div>

                {/* Node 2 */}
                <div className="relative z-10 flex flex-col items-center group w-full md:w-auto">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-900 border-2 border-purple-500 text-purple-500 flex items-center justify-center font-black text-lg md:text-xl shadow-[0_0_15px_rgba(168,85,247,0.3)] group-hover:bg-purple-500 group-hover:text-white transition-all">
                        <Rewind size={20} />
                    </div>
                    <div className="mt-3 text-center bg-slate-900/80 backdrop-blur px-3 py-1 rounded-lg border border-purple-500/20 w-32">
                        <span className="block text-purple-400 font-bold text-xs md:text-sm">2. Transição</span>
                        <span className="text-[10px] text-white/40">Volta ao Início</span>
                    </div>
                </div>

                {/* Arrow 2 */}
                <div className="md:w-16 h-8 md:h-auto flex items-center justify-center relative z-10 mb-4 md:mb-0">
                    <div className="md:hidden w-0.5 h-full bg-white/10 absolute left-1/2 -translate-x-1/2 top-0"></div>
                    <ArrowRight className="hidden md:block text-white/20" size={20} />
                    <ArrowRight className="md:hidden text-white/20 rotate-90" size={20} />
                </div>

                {/* Node 3 */}
                <div className="relative z-10 flex flex-col items-center group w-full md:w-auto">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-900 border-2 border-blue-500 text-blue-500 flex items-center justify-center font-black text-lg md:text-xl shadow-[0_0_15px_rgba(59,130,246,0.3)] group-hover:bg-blue-500 group-hover:text-white transition-all">
                        <Play size={20} />
                    </div>
                    <div className="mt-3 text-center bg-slate-900/80 backdrop-blur px-3 py-1 rounded-lg border border-blue-500/20 w-32">
                        <span className="block text-blue-400 font-bold text-xs md:text-sm">3. Contexto</span>
                        <span className="text-[10px] text-white/40">História Linear</span>
                    </div>
                </div>

                {/* Arrow 3 */}
                <div className="md:w-16 h-8 md:h-auto flex items-center justify-center relative z-10 mb-4 md:mb-0">
                    <div className="md:hidden w-0.5 h-full bg-white/10 absolute left-1/2 -translate-x-1/2 top-0"></div>
                    <ArrowRight className="hidden md:block text-white/20" size={20} />
                    <ArrowRight className="md:hidden text-white/20 rotate-90" size={20} />
                </div>

                {/* Node 4 */}
                <div className="relative z-10 flex flex-col items-center group w-full md:w-auto">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-900 border-2 border-emerald-500 text-emerald-500 flex items-center justify-center font-black text-lg md:text-xl shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:bg-emerald-500 group-hover:text-white transition-all">
                        <CheckCircle size={20} />
                    </div>
                    <div className="mt-3 text-center bg-slate-900/80 backdrop-blur px-3 py-1 rounded-lg border border-emerald-500/20 w-32">
                        <span className="block text-emerald-400 font-bold text-xs md:text-sm">4. Resolução</span>
                        <span className="text-[10px] text-white/40">Desfecho +/- CTA</span>
                    </div>
                </div>

            </div>
        </div>
    </section>

    {/* 3. Adaptação por Formato */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Film className="text-orange-400"/> Adaptação por Formato
        </h4>
        <div className="grid md:grid-cols-2 gap-6">
            
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white">Vídeos Curtos (Reels/TikTok)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">15-45s</span>
                </div>
                <p className="text-xs text-white/50 mb-4">Obrigatório para tutoriais e "antes e depois".</p>
                <div className="space-y-3 text-sm border-l-2 border-white/10 pl-4">
                    <div className="flex gap-3">
                        <span className="text-orange-400 font-bold w-12 shrink-0 text-xs">0-3s</span>
                        <span className="text-white/70 text-xs">O Choque: Resultado final ou problema crítico.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-purple-400 font-bold w-12 shrink-0 text-xs">3-5s</span>
                        <span className="text-white/70 text-xs">O Rewind: Efeito de rebobinar rápido.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-12 shrink-0 text-xs">5-45s</span>
                        <span className="text-white/70 text-xs">O Processo: Tutorial acelerado.</span>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white">Vídeos Longos (YouTube)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">Vlog/Case</span>
                </div>
                <p className="text-xs text-white/50 mb-4">Chamado de "Cold Open" (Abertura Fria).</p>
                <div className="space-y-3 text-sm border-l-2 border-white/10 pl-4">
                    <div className="flex gap-3">
                        <span className="text-orange-400 font-bold w-16 shrink-0 text-xs">0-1 min</span>
                        <span className="text-white/70 text-xs">O Teaser: O momento mais tenso do vídeo.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-purple-400 font-bold w-16 shrink-0 text-xs">Vinheta</span>
                        <span className="text-white/70 text-xs">Entra a logo ou introdução do apresentador.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-16 shrink-0 text-xs">Resto</span>
                        <span className="text-white/70 text-xs">Narrativa cronológica. Espectador quer saber como resolveu.</span>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* 4. Exemplos Práticos */}
    <section className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
            <Briefcase className="text-white"/> Exemplos Práticos
        </h4>
        
        <div className="grid md:grid-cols-2 gap-8">
            
            {/* Cenário A */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 relative group hover:border-orange-500/30 transition-colors">
                <div className="flex items-center gap-2 text-orange-400 font-bold text-sm uppercase mb-3">
                    <Wrench size={16}/> Mecânica / Oficina
                </div>
                <div className="space-y-2 text-sm">
                    <p className="text-white/90 border-l-2 border-orange-500 pl-2"><strong>0-5s:</strong> Motor deitando fumaça e barulho de metal. "Este barulho acabou de custar R$ 3.000,00."</p>
                    <p className="text-purple-300 text-xs"><strong>Transição:</strong> "Mas podia ter sido evitado com R$ 50,00."</p>
                    <p className="text-white/60"><strong>Início:</strong> Volta 2 semanas. Cliente ignorou luz do óleo.</p>
                </div>
            </div>

            {/* Cenário B */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 relative group hover:border-orange-500/30 transition-colors">
                <div className="flex items-center gap-2 text-pink-400 font-bold text-sm uppercase mb-3">
                    <ShoppingBag size={16}/> Loja de Decoração
                </div>
                <div className="space-y-2 text-sm">
                    <p className="text-white/90 border-l-2 border-pink-500 pl-2"><strong>0-3s:</strong> Closet destruído, roupas no chão, cliente chorando de stress.</p>
                    <p className="text-purple-300 text-xs"><strong>Transição:</strong> Efeito rewind.</p>
                    <p className="text-white/60"><strong>Início:</strong> "Esta era a Maria hoje de manhã. Vamos arrumar." (ASMR).</p>
                </div>
            </div>

            {/* Cenário C */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 relative group hover:border-orange-500/30 transition-colors">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-sm uppercase mb-3">
                    <Briefcase size={16}/> Advocacia / Consultoria
                </div>
                <div className="space-y-2 text-sm">
                    <p className="text-white/90 border-l-2 border-blue-500 pl-2"><strong>0-5s:</strong> Segura carta oficial. "Sua empresa foi multada em R$ 15.000,00. Foi isto que meu cliente recebeu."</p>
                    <p className="text-white/60"><strong>Início:</strong> "Ele achava que a fiscalização não passaria. Veja onde ele errou."</p>
                </div>
            </div>

            {/* Cenário D */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 relative group hover:border-orange-500/30 transition-colors">
                <div className="flex items-center gap-2 text-yellow-400 font-bold text-sm uppercase mb-3">
                    <Utensils size={16}/> Restaurante / Burger
                </div>
                <div className="space-y-2 text-sm">
                    <p className="text-white/90 border-l-2 border-yellow-500 pl-2"><strong>0-3s:</strong> Dentada enorme, queijo escorrendo. "Meu Deus, a melhor coisa que já comi!"</p>
                    <p className="text-purple-300 text-xs"><strong>Transição:</strong> Corte seco para chapa vazia.</p>
                    <p className="text-white/60"><strong>Início:</strong> Carne crua na chapa. Som da fritura. Montagem.</p>
                </div>
            </div>

        </div>
    </section>

    {/* 5. Dica de Ouro */}
    <div className="bg-gradient-to-r from-orange-900/20 to-slate-900 border border-orange-500/20 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <MousePointer2 className="text-orange-400" /> A Dica de Ouro
        </h4>
        <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
                <p className="text-sm text-white/80 leading-relaxed mb-4 font-medium">
                    O "In Media Res" é uma <strong>promessa</strong> (Dívida de Curiosidade).
                </p>
                <div className="bg-orange-500/10 p-4 rounded-xl border border-orange-500/20 text-orange-200 text-xs">
                    Quando começas pelo fim (desastre ou glória), o espectador pensa: "Eu tenho de ver como é que isto aconteceu". <br/><br/>
                    <strong>O segredo:</strong> O início tem de ser INTENSO. Se for morno, a técnica falha. Tem de ser o momento mais visualmente impactante do vídeo.
                </div>
            </div>
            <div className="shrink-0 bg-white/5 p-4 rounded-full border border-white/10">
                <Zap size={48} className="text-orange-500 animate-pulse" />
            </div>
        </div>
    </div>

  </div>
);

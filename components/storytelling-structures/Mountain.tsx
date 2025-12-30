import React from 'react';
import { Mountain, TrendingUp, AlertTriangle, CheckCircle, Smile, Film, User, Heart, ArrowUpRight, ArrowDownRight, Flag } from 'lucide-react';

export const MountainStructure = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-indigo-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Mountain size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-4">
          Pirâmide de Freytag
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            A Montanha
        </h3>
        <p className="text-xl text-indigo-200/80 max-w-2xl font-medium leading-relaxed">
            A Estrutura da Prova Social e da Conexão Emocional.
        </p>
      </div>
    </div>

    {/* 1. O que é */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Heart className="text-indigo-400" /> Emoção vs Lógica
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Enquanto o método P.A.S. foca na lógica da dor, A Montanha foca na <strong>emoção da jornada</strong>. Baseada na dramaturgia clássica (Gustav Freytag), ela desenha um arco de tensão que sobe até um pico e desce para uma resolução.
            </p>
            <div className="bg-indigo-900/20 border-l-4 border-indigo-500 p-4 rounded-r-xl">
                <p className="text-xs text-indigo-200 font-medium italic">
                    "O objetivo não é vender o produto, mas vender a validade da transformação."
                </p>
            </div>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><User size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10">
                <Film className="text-pink-400" /> Onde Usar
            </h4>
            <ul className="space-y-3 text-sm text-white/70 relative z-10">
                <li className="flex gap-2 items-start">
                    <span className="text-pink-400 font-bold">•</span>
                    <span><strong>Estudos de Caso:</strong> Mostrar a jornada real de um cliente.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <span className="text-pink-400 font-bold">•</span>
                    <span><strong>Depoimentos:</strong> Prova social profunda.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <span className="text-pink-400 font-bold">•</span>
                    <span><strong>Bastidores:</strong> A origem da marca ou a criação de um produto.</span>
                </li>
            </ul>
        </div>
    </section>

    {/* 2. Anatomia Visual */}
    <section className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <h4 className="text-2xl font-bold text-white mb-8 text-center">A Anatomia da Estrutura</h4>
        
        {/* The Pyramid Visual */}
        <div className="relative h-64 md:h-80 w-full mb-12">
            {/* SVG Lines */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <path 
                    d="M 50,250 L 200,250 L 500,50 L 800,250 L 950,250" 
                    fill="none" 
                    stroke="url(#gradient)" 
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                />
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#94a3b8" />
                        <stop offset="50%" stopColor="#f43f5e" /> {/* Red at peak */}
                        <stop offset="100%" stopColor="#10b981" /> {/* Green at end */}
                    </linearGradient>
                </defs>
            </svg>

            {/* Points */}
            <div className="absolute left-[5%] bottom-[10%] md:bottom-[15%] flex flex-col items-center">
                <div className="w-4 h-4 bg-slate-400 rounded-full mb-2 shadow-lg ring-4 ring-slate-900"></div>
                <span className="text-[10px] text-white/50 text-center uppercase font-bold w-20">1. Introdução</span>
            </div>

            <div className="absolute left-[20%] bottom-[10%] md:bottom-[15%] flex flex-col items-center">
                <div className="w-4 h-4 bg-orange-400 rounded-full mb-2 shadow-lg ring-4 ring-slate-900"></div>
                <span className="text-[10px] text-white/50 text-center uppercase font-bold w-24">2. Incidente</span>
            </div>

            <div className="absolute left-[35%] top-[40%] flex flex-col items-center">
                <div className="p-2 bg-red-500/20 rounded-lg mb-2 backdrop-blur-sm border border-red-500/30">
                    <span className="text-red-300 text-xs font-bold whitespace-nowrap flex items-center gap-1">
                        <TrendingUp size={12}/> 3. A Escalada (Luta)
                    </span>
                </div>
            </div>

            <div className="absolute left-[50%] top-[5%] -translate-x-1/2 flex flex-col items-center">
                <div className="w-6 h-6 bg-red-600 rounded-full mb-2 shadow-[0_0_20px_rgba(220,38,38,0.8)] ring-4 ring-slate-900 border-2 border-white flex items-center justify-center">
                    <Flag size={12} className="text-white fill-white"/>
                </div>
                <span className="text-xs text-red-400 text-center uppercase font-bold bg-slate-900/80 px-2 py-1 rounded">4. Clímax (Virada)</span>
            </div>

            <div className="absolute right-[20%] bottom-[10%] md:bottom-[15%] flex flex-col items-center">
                <div className="w-4 h-4 bg-emerald-400 rounded-full mb-2 shadow-lg ring-4 ring-slate-900"></div>
                <span className="text-[10px] text-white/50 text-center uppercase font-bold w-24">5. Resolução</span>
            </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-white/70">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <strong className="text-white block text-xs uppercase mb-1">3. A Escalada</strong>
                <p className="text-xs">A parte mais ignorada. O personagem tenta resolver sozinho e falha. Sem luta, a vitória não tem valor.</p>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <strong className="text-white block text-xs uppercase mb-1">4. O Clímax</strong>
                <p className="text-xs">O momento da virada. O personagem encontra seu produto e a tensão é máxima.</p>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <strong className="text-white block text-xs uppercase mb-1">5. Resolução</strong>
                <p className="text-xs">O "Novo Chão". Mostra os números, o sorriso, o sucesso final.</p>
            </div>
        </div>
    </section>

    {/* 3. Adaptação por Formato */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Film className="text-blue-400"/> Adaptação por Formato
        </h4>
        <div className="grid md:grid-cols-2 gap-6">
            
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white">Vídeos Curtos (Reels/TikTok)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">Storytime 60s</span>
                </div>
                <p className="text-xs text-white/50 mb-4">A Montanha é comprimida. Foco no contraste.</p>
                <div className="space-y-3 text-sm border-l-2 border-white/10 pl-4">
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-12 shrink-0 text-xs">0-5s</span>
                        <span className="text-white/70 text-xs">Gancho/Clímax antecipado ("Não vais acreditar...").</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-12 shrink-0 text-xs">5-20s</span>
                        <span className="text-white/70 text-xs">A Luta: Cortes rápidos das falhas.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-12 shrink-0 text-xs">20-40s</span>
                        <span className="text-white/70 text-xs">A Virada: O momento que usou o produto.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-12 shrink-0 text-xs">40-60s</span>
                        <span className="text-white/70 text-xs">Resultado feliz.</span>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white">Vídeos Longos (YouTube)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">Doc 10-20 min</span>
                </div>
                <p className="text-xs text-white/50 mb-4">Estilo documentário ou entrevista.</p>
                <div className="space-y-3 text-sm border-l-2 border-white/10 pl-4">
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-16 shrink-0 text-xs">Intro</span>
                        <span className="text-white/70 text-xs">Entrevista sentada + B-roll da rotina.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-16 shrink-0 text-xs">Escalada</span>
                        <span className="text-white/70 text-xs">Detalha as dificuldades e frustrações (Valida a dor).</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-16 shrink-0 text-xs">Clímax</span>
                        <span className="text-white/70 text-xs">Contratação/Uso em slow motion, música épica.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-white font-bold w-16 shrink-0 text-xs">Final</span>
                        <span className="text-white/70 text-xs">Comparativo Antes/Depois detalhado.</span>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* 4. Exemplos Práticos */}
    <section className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
            <Film className="text-white"/> Exemplos Práticos
        </h4>
        
        <div className="space-y-8">
            
            {/* Cenário A */}
            <div className="relative pl-6 border-l-2 border-pink-500 space-y-2">
                <div className="flex items-center gap-2 text-pink-300 font-bold text-sm uppercase mb-1">
                    Cenário A: Confeitaria (Bastidores)
                </div>
                <p className="text-sm text-white/80"><strong>Intro:</strong> Pedido de bolo de 5 andares para entregar em 48h.</p>
                <p className="text-sm text-white/80"><strong>Escalada:</strong> Umidade alta, pasta não seca. 1º andar desmorona. Mãos tremendo.</p>
                <p className="text-sm text-white/80"><strong>Clímax:</strong> Decide mudar estrutura usando técnica nova. Monta com cuidado cirúrgico.</p>
                <p className="text-sm text-white/80"><strong>Resolução:</strong> Noiva chora de emoção. Moral: "Vendemos segurança".</p>
            </div>

            {/* Cenário B */}
            <div className="relative pl-6 border-l-2 border-blue-500 space-y-2">
                <div className="flex items-center gap-2 text-blue-300 font-bold text-sm uppercase mb-1">
                    Cenário B: Corretor de Imóveis (Case Study)
                </div>
                <p className="text-sm text-white/80"><strong>Intro:</strong> Casal Silva em apto apertado, bebê a caminho.</p>
                <p className="text-sm text-white/80"><strong>Escalada:</strong> Banco recusa financiamento 3x. Casas visitadas são horríveis. Quase desistem.</p>
                <p className="text-sm text-white/80"><strong>Clímax:</strong> Conhecem você. Plano financeiro diferente. Assinam papelada com medo e esperança.</p>
                <p className="text-sm text-white/80"><strong>Resolução:</strong> Bebê gatinhando na sala nova. "Ele fez acontecer".</p>
            </div>

            {/* Cenário C */}
            <div className="relative pl-6 border-l-2 border-indigo-500 space-y-2">
                <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm uppercase mb-1">
                    Cenário C: Loja de Jeans (Produto)
                </div>
                <p className="text-sm text-white/80"><strong>Intro:</strong> Cliente diz: "Odeio comprar calça jeans".</p>
                <p className="text-sm text-white/80"><strong>Escalada:</strong> Montagem provando outras marcas: não fecha, aperta, fica larga. Frustração no espelho.</p>
                <p className="text-sm text-white/80"><strong>Clímax:</strong> Veste a TUA calça. Vira de costas, agacha... não desce. Sorriso imediato.</p>
                <p className="text-sm text-white/80"><strong>Resolução:</strong> Usando a calça num jantar, confiante.</p>
            </div>

        </div>
    </section>

    {/* 5. Dica de Ouro */}
    <div className="bg-gradient-to-r from-red-900/20 to-slate-900 border border-red-500/20 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="text-red-400" /> O Erro Número 1
        </h4>
        <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                    Muitas marcas removem a parte da <strong>LUTA (A Escalada)</strong>. Querem mostrar apenas "Tinha problema" → "Comprei" → "Estou feliz".
                </p>
                <div className="bg-red-500/10 p-4 rounded-xl border border-red-500/20 text-red-200 text-xs font-medium">
                    Isso não é uma história, é um panfleto. É a dificuldade que valoriza a solução.
                </div>
            </div>
            <div className="shrink-0 bg-white/5 p-4 rounded-full border border-white/10">
                <Mountain size={48} className="text-white/20" />
            </div>
        </div>
        <p className="text-center text-white/40 text-xs mt-6 italic">
            "Quanto mais difícil a subida da montanha, mais bonita é a vista lá de cima."
        </p>
    </div>

  </div>
);

import React from 'react';
import { Flame, AlertTriangle, CheckCircle, Clock, Video, Briefcase, ShoppingBag, Home, Shield, ArrowRight, Zap, Target, Thermometer } from 'lucide-react';

export const PAS = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-red-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-red-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Flame size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-200 text-xs font-bold uppercase tracking-wider mb-4">
          A Fórmula da Conversão
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            O Método P.A.S.
        </h3>
        <p className="text-xl text-red-200/80 max-w-2xl font-medium leading-relaxed">
            Problema • Agitação • Solução: Transformando dor em venda através da psicologia comportamental.
        </p>
      </div>
    </div>

    {/* 1. O que é */}
    <section className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
        <h4 className="text-2xl font-bold text-white flex items-center gap-2">
            <Target className="text-red-400" /> O que é o Método P.A.S.?
        </h4>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <p className="text-white/70 leading-relaxed">
                    É a estrutura de storytelling mais antiga e lucrativa do marketing de resposta direta. Ao contrário da "Jornada do Herói", que foca na transformação, o P.A.S. foca exclusivamente na <strong>psicologia da dor e do alívio</strong>.
                </p>
                <div className="bg-red-900/20 border-l-4 border-red-500 p-4 rounded-r-xl">
                    <p className="text-xs text-red-200 font-medium italic">
                        "O ser humano corre mais depressa para fugir da dor do que para alcançar o prazer."
                    </p>
                </div>
            </div>
            <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 flex flex-col justify-center gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center font-bold">P</div>
                    <span className="text-sm text-white/60">Problema (Identificação)</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">A</div>
                    <span className="text-sm text-white/60">Agitação (Urgência Emocional)</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">S</div>
                    <span className="text-sm text-white/60">Solução (Alívio Lógico)</span>
                </div>
            </div>
        </div>
    </section>

    {/* 2. Anatomia Detalhada */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-6">A Anatomia da Estrutura</h4>
        
        <div className="grid gap-6">
            {/* Problema */}
            <div className="bg-slate-900 border border-red-500/20 p-6 rounded-2xl flex gap-6 hover:bg-slate-800 transition-colors group">
                <div className="p-4 bg-red-500/10 rounded-2xl text-red-400 h-fit shrink-0 group-hover:scale-110 transition-transform">
                    <AlertTriangle size={32} />
                </div>
                <div className="space-y-2">
                    <h5 className="text-xl font-bold text-white">P - Problema (O Gancho)</h5>
                    <p className="text-sm text-white/70 leading-relaxed">
                        O objetivo não é ser criativo, é ser específico. Identifique uma dor latente que o espectador já sente. Valide que você compreende a situação.
                    </p>
                    <p className="text-xs text-red-300 bg-red-900/10 p-2 rounded inline-block">
                        <strong>Erro comum:</strong> Ser genérico ("Estás cansado?"). Seja específico ("Tuas costas doem ao acordar?").
                    </p>
                </div>
            </div>

            {/* Agitação */}
            <div className="bg-slate-900 border border-orange-500/20 p-6 rounded-2xl flex gap-6 hover:bg-slate-800 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-20 bg-orange-500/5 blur-3xl rounded-full pointer-events-none"></div>
                <div className="p-4 bg-orange-500/10 rounded-2xl text-orange-400 h-fit shrink-0 group-hover:scale-110 transition-transform relative z-10">
                    <Thermometer size={32} />
                </div>
                <div className="space-y-2 relative z-10">
                    <h5 className="text-xl font-bold text-white">A - Agitação (A Torção da Faca)</h5>
                    <p className="text-sm text-white/70 leading-relaxed">
                        A fase mais importante. Torne o problema insuportável. Explore as consequências emocionais, financeiras e sociais de não resolver a dor agora.
                    </p>
                    <p className="text-xs text-orange-300 bg-orange-900/10 p-2 rounded inline-block">
                        <strong>Técnica:</strong> "Não é só dor nas costas; é não conseguir pegar teu filho no colo."
                    </p>
                </div>
            </div>

            {/* Solução */}
            <div className="bg-slate-900 border border-emerald-500/20 p-6 rounded-2xl flex gap-6 hover:bg-slate-800 transition-colors group">
                <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-400 h-fit shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle size={32} />
                </div>
                <div className="space-y-2">
                    <h5 className="text-xl font-bold text-white">S - Solução (O Alívio)</h5>
                    <p className="text-sm text-white/70 leading-relaxed">
                        Só apresente o produto quando o cliente estiver "desesperado". Aqui, o produto não é uma compra, é o único remédio lógico.
                    </p>
                    <p className="text-xs text-emerald-300 bg-emerald-900/10 p-2 rounded inline-block">
                        <strong>Foco:</strong> Mecanismo único e facilidade. "O colchão X elimina a pressão em 3 noites."
                    </p>
                </div>
            </div>
        </div>
    </section>

    {/* 3. Vídeo Curto vs Longo */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Video className="text-blue-400"/> Adaptação por Formato
        </h4>
        <div className="grid md:grid-cols-2 gap-6">
            
            {/* Curto */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white flex items-center gap-2"><Zap size={16} className="text-yellow-400"/> Vídeos Curtos (Reels/TikTok)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">30-60s</span>
                </div>
                <p className="text-xs text-white/50 mb-4">A Agitação deve ser VISUAL.</p>
                <div className="space-y-3 text-sm">
                    <div className="flex gap-3">
                        <span className="text-red-400 font-bold w-12 shrink-0">0-3s</span>
                        <span className="text-white/70">Mostre o erro/dor visualmente.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-orange-400 font-bold w-12 shrink-0">3-20s</span>
                        <span className="text-white/70">Cortes rápidos do caos. Texto: "Vai continuar perdendo dinheiro?"</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-emerald-400 font-bold w-12 shrink-0">20-60s</span>
                        <span className="text-white/70">Produto funcionando + Sorriso de alívio + CTA.</span>
                    </div>
                </div>
            </div>

            {/* Longo */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white flex items-center gap-2"><Clock size={16} className="text-blue-400"/> Vídeos Longos (YouTube/VSL)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">5-20 min</span>
                </div>
                <p className="text-xs text-white/50 mb-4">A Agitação deve ser LÓGICA e NARRATIVA.</p>
                <div className="space-y-3 text-sm">
                    <div className="flex gap-3">
                        <span className="text-red-400 font-bold w-16 shrink-0">Intro</span>
                        <span className="text-white/70">Comece com história ou dado estatístico alarmante.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-orange-400 font-bold w-16 shrink-0">5-8 min</span>
                        <span className="text-white/70">Eduque sobre o "custo invisível". Histórias de quem ignorou o problema.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-emerald-400 font-bold w-16 shrink-0">Final</span>
                        <span className="text-white/70">Método passo a passo, estudos de caso e garantias.</span>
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
        
        <div className="space-y-8">
            
            {/* Cenário A */}
            <div className="relative pl-6 border-l-2 border-red-500 space-y-2">
                <div className="flex items-center gap-2 text-red-300 font-bold text-sm uppercase mb-1">
                    <ShoppingBag size={14}/> Comércio (Colchões)
                </div>
                <p className="text-sm text-white/80"><strong>P:</strong> "Acordas mais cansado do que quando te deitaste? Sentes aquela pontada na lombar?"</p>
                <p className="text-sm text-white/80"><strong>A:</strong> "Ignorar isso destrói tua coluna por 8h/dia. Imagina daqui a 5 anos: gastando fortunas em fisioterapia e vivendo à base de remédios, sem paciência para a família."</p>
                <p className="text-sm text-white/80"><strong>S:</strong> "Modelo X com pontos de pressão zero. Não é espuma, é tratamento noturno. 100 noites de teste."</p>
            </div>

            {/* Cenário B */}
            <div className="relative pl-6 border-l-2 border-orange-500 space-y-2">
                <div className="flex items-center gap-2 text-orange-300 font-bold text-sm uppercase mb-1">
                    <Briefcase size={14}/> Serviço (Contabilidade)
                </div>
                <p className="text-sm text-white/80"><strong>P:</strong> "Sentes que a empresa fatura bem, mas a conta termina o mês vazia?"</p>
                <p className="text-sm text-white/80"><strong>A:</strong> "É frustrante. Tu corres o risco, trabalhas 12h, e o Estado leva tudo. 90% das empresas pagam impostos indevidos. É dinheiro jogado no lixo que podia ser lucro."</p>
                <p className="text-sm text-white/80"><strong>S:</strong> "Auditoria Fiscal de 3 Pontos. Encontramos fugas em 48h. Se não pouparmos, não pagas nada."</p>
            </div>

            {/* Cenário C */}
            <div className="relative pl-6 border-l-2 border-emerald-500 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm uppercase mb-1">
                    <Home size={14}/> Serviço (Personal Organizer)
                </div>
                <p className="text-sm text-white/80"><strong>P:</strong> "Chegar a casa devia ser paz, mas parece um 'segundo turno' de trabalho?"</p>
                <p className="text-sm text-white/80"><strong>A:</strong> "Olhas a roupa acumulada e a ansiedade sobe. Em vez de brincar com os filhos, perdes o sábado arrumando o que vai bagunçar na segunda. Estás trocando vida por tarefas."</p>
                <p className="text-sm text-white/80"><strong>S:</strong> "Método de Organização Definitiva. Sistemas onde cada coisa tem lugar. A casa se mantém arrumada e tu ganhas o fim de semana."</p>
            </div>

        </div>
    </section>

    {/* 5. Dicas de Ouro */}
    <div className="bg-gradient-to-r from-yellow-900/20 to-slate-900 border border-yellow-500/20 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Shield className="text-yellow-400" /> Dicas de Ouro
        </h4>
        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-950/50 p-5 rounded-2xl border border-white/5">
                <h5 className="font-bold text-white mb-2 text-sm">Toque na Ferida</h5>
                <p className="text-xs text-white/60 leading-relaxed">
                    Não tenha medo de ser negativo na Agitação. O médico precisa tocar onde dói para curar. O marketing moderno evita isso, mas para vender solução, você deve validar a dor.
                </p>
            </div>
            <div className="bg-slate-950/50 p-5 rounded-2xl border border-white/5">
                <h5 className="font-bold text-white mb-2 text-sm">Fale "TU"</h5>
                <p className="text-xs text-white/60 leading-relaxed">
                    É uma conversa direta. Não diga "As pessoas sofrem de dores nas costas". Diga "TU sofres". A conexão é pessoal.
                </p>
            </div>
            <div className="bg-slate-950/50 p-5 rounded-2xl border border-white/5">
                <h5 className="font-bold text-white mb-2 text-sm">Contraste Épico</h5>
                <p className="text-xs text-white/60 leading-relaxed">
                    A Solução deve ser FÁCIL. Se a Agitação mostrou que a vida é difícil, a Solução deve ser apresentada como "simples", "rápida" e "lógica".
                </p>
            </div>
        </div>
    </div>

  </div>
);

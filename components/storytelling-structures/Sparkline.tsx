import React from 'react';
import { Activity, Zap, Clock, MonitorPlay, CheckCircle, Lightbulb, TrendingUp, AlertTriangle, ArrowRight, Video } from 'lucide-react';

export const Sparkline = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-yellow-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-yellow-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Activity size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-200 text-xs font-bold uppercase tracking-wider mb-4">
          Nancy Duarte & Steve Jobs
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            A Estrutura "Sparkline"
        </h3>
        <p className="text-xl text-yellow-200/80 max-w-2xl font-medium leading-relaxed">
            A Linha de Tensão: O segredo para vender a transformação emocional através do contraste.
        </p>
      </div>
    </div>

    {/* Conceito Central */}
    <section className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
        <h4 className="text-2xl font-bold text-white flex items-center gap-2">
            <Zap className="text-yellow-400" /> O Conceito de Oscilação
        </h4>
        <p className="text-white/70 leading-relaxed">
            A Sparkline não é uma linha reta. É uma oscilação constante entre <strong>"O que é"</strong> (o status quo, a dor, o problema) e <strong>"O que poderia ser"</strong> (a visão, a solução, o sonho). Essa tensão mantém o cérebro alerta e cria desejo pela solução.
        </p>
        
        {/* Visualização da Oscilação */}
        <div className="relative h-32 bg-slate-900/50 rounded-xl border border-white/5 flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 400 100" className="w-full h-full text-yellow-500 stroke-current stroke-2 fill-none" preserveAspectRatio="none">
                <path d="M0,80 Q50,80 75,50 T150,20 T225,80 T300,20 T400,50" />
            </svg>
            <div className="absolute top-4 left-4 text-[10px] uppercase font-bold text-white/40">O que poderia ser (Sonho)</div>
            <div className="absolute bottom-4 left-4 text-[10px] uppercase font-bold text-white/40">O que é (Realidade)</div>
        </div>
    </section>

    {/* Exemplo 1: Vídeo Curto */}
    <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400"><Clock size={20}/></div>
            <h4 className="text-xl font-bold text-white">1. Exemplo para Vídeo Curto (Reels/TikTok)</h4>
        </div>
        
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
            <div className="flex flex-wrap gap-4 mb-6 text-xs">
                <span className="bg-white/10 px-3 py-1 rounded-full text-white/60">Nicho: Design de Interiores</span>
                <span className="bg-white/10 px-3 py-1 rounded-full text-white/60">Objetivo: Vender Decoração</span>
                <span className="bg-white/10 px-3 py-1 rounded-full text-white/60">Duração: 45s</span>
            </div>

            <div className="space-y-4">
                <div className="flex gap-4 items-start bg-red-900/10 p-4 rounded-xl border border-red-500/10">
                    <div className="text-xs font-bold text-red-400 w-16 shrink-0 pt-1">00-05s<br/>(A Dor)</div>
                    <div>
                        <strong className="block text-white text-sm mb-1">Visual:</strong>
                        <p className="text-xs text-white/60 mb-2">Sala desarrumada, iluminação fria, sensação de caos.</p>
                        <strong className="block text-white text-sm mb-1">Áudio:</strong>
                        <p className="text-xs text-white/60 italic">"Chegar a casa e sentir que a tua sala te cansa em vez de te acolher..."</p>
                    </div>
                </div>

                <div className="flex gap-4 items-start bg-yellow-900/10 p-4 rounded-xl border border-yellow-500/10">
                    <div className="text-xs font-bold text-yellow-400 w-16 shrink-0 pt-1">05-15s<br/>(O Sonho)</div>
                    <div>
                        <strong className="block text-white text-sm mb-1">Visual:</strong>
                        <p className="text-xs text-white/60 mb-2">Corte brusco para sala impecável, luz quente, velas.</p>
                        <strong className="block text-white text-sm mb-1">Áudio:</strong>
                        <p className="text-xs text-white/60 italic">"Imagina entrares aqui, tirares os sapatos e sentires paz imediata."</p>
                    </div>
                </div>

                <div className="flex gap-4 items-start bg-red-900/10 p-4 rounded-xl border border-red-500/10">
                    <div className="text-xs font-bold text-red-400 w-16 shrink-0 pt-1">15-25s<br/>(Objeção)</div>
                    <div>
                        <strong className="block text-white text-sm mb-1">Visual:</strong>
                        <p className="text-xs text-white/60 mb-2">Volta para imagem cinza ou pessoa falhando na decoração.</p>
                        <strong className="block text-white text-sm mb-1">Áudio:</strong>
                        <p className="text-xs text-white/60 italic">"Mas a realidade é que compras peças soltas e nada parece funcionar junto."</p>
                    </div>
                </div>

                <div className="flex gap-4 items-start bg-green-900/10 p-4 rounded-xl border border-green-500/10">
                    <div className="text-xs font-bold text-green-400 w-16 shrink-0 pt-1">25-45s<br/>(Solução)</div>
                    <div>
                        <strong className="block text-white text-sm mb-1">Visual:</strong>
                        <p className="text-xs text-white/60 mb-2">Produto transformando o espaço. Pessoa feliz lendo livro.</p>
                        <strong className="block text-white text-sm mb-1">Áudio:</strong>
                        <p className="text-xs text-white/60 italic">"Com nosso Kit, transformas caos em refúgio. A tua casa merece ser teu templo. Link na bio."</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Exemplo 2: Vídeo Longo */}
    <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><MonitorPlay size={20} /></div>
            <h4 className="text-xl font-bold text-white">2. Exemplo para Vídeo Longo (YouTube/Vendas)</h4>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
             <div className="flex flex-wrap gap-4 mb-6 text-xs">
                <span className="bg-white/10 px-3 py-1 rounded-full text-white/60">Nicho: Consultoria B2B</span>
                <span className="bg-white/10 px-3 py-1 rounded-full text-white/60">Objetivo: Vender Mentoria</span>
                <span className="bg-white/10 px-3 py-1 rounded-full text-white/60">Duração: 10-15 min</span>
            </div>

            <div className="space-y-6 relative">
                {/* Connecting Line */}
                <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-red-500 via-yellow-500 to-green-500 opacity-30"></div>

                <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center text-red-400 font-bold text-xs border border-red-500/30">1</div>
                    <h5 className="text-white font-bold text-sm mb-1">O Status Quo (Baixo)</h5>
                    <p className="text-xs text-white/60">"Trabalhas 14 horas por dia, és o primeiro a chegar e a conta da empresa está a zero."</p>
                </div>

                <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-400 font-bold text-xs border border-yellow-500/30">2</div>
                    <h5 className="text-white font-bold text-sm mb-1">A Visão (Alto)</h5>
                    <p className="text-xs text-white/60">"Imagina tua empresa funcionando sem ti por 15 dias. Tu na praia e o lucro aumentando."</p>
                </div>

                <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/40 font-bold text-xs border border-white/10">3</div>
                    <h5 className="text-white font-bold text-sm mb-1">Bloco 1: Manual vs Automático</h5>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="bg-red-900/20 p-2 rounded text-[10px] text-red-200 border border-red-500/20">
                            <strong>Hoje:</strong> "3 horas em planilhas. Erro de digitação = Prejuízo."
                        </div>
                        <div className="bg-yellow-900/20 p-2 rounded text-[10px] text-yellow-200 border border-yellow-500/20">
                            <strong>Amanhã:</strong> "Dashboard em tempo real. Decisões em segundos."
                        </div>
                    </div>
                </div>

                <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/40 font-bold text-xs border border-white/10">4</div>
                    <h5 className="text-white font-bold text-sm mb-1">Bloco 2: Bombeiro vs Estrategista</h5>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="bg-red-900/20 p-2 rounded text-[10px] text-red-200 border border-red-500/20">
                            <strong>Hoje:</strong> "Equipe dependente. Você vive apagando fogos."
                        </div>
                        <div className="bg-yellow-900/20 p-2 rounded text-[10px] text-yellow-200 border border-yellow-500/20">
                            <strong>Amanhã:</strong> "Processos claros. Eles resolvem sozinhos."
                        </div>
                    </div>
                </div>

                <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 font-bold text-xs border border-green-500/30">5</div>
                    <h5 className="text-white font-bold text-sm mb-1">O Novo Normal (Conclusão)</h5>
                    <p className="text-xs text-white/60">"O empresário calmo, com dinheiro no bolso. Não é magia, é gestão. Agende agora."</p>
                </div>
            </div>
        </div>
    </section>

    {/* Onde e Como Usar */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><Lightbulb size={18} className="text-yellow-400"/> Onde Usar</h4>
            <ul className="space-y-3 text-sm text-white/70">
                <li className="flex gap-2"><ArrowRight size={14} className="mt-1 text-yellow-400"/> <strong>Lançamentos:</strong> O que você tem hoje é "velho", isso é o futuro.</li>
                <li className="flex gap-2"><ArrowRight size={14} className="mt-1 text-yellow-400"/> <strong>Manifestos:</strong> Lutar contra um status quo (ex: fast fashion).</li>
                <li className="flex gap-2"><ArrowRight size={14} className="mt-1 text-yellow-400"/> <strong>Webinars:</strong> Mantém a audiência acordada pela oscilação.</li>
                <li className="flex gap-2"><ArrowRight size={14} className="mt-1 text-yellow-400"/> <strong>Rebranding:</strong> "Éramos assim, o mundo mudou, agora somos assim."</li>
            </ul>
        </div>

        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><CheckCircle size={18} className="text-emerald-400"/> Dicas Técnicas</h4>
            <ul className="space-y-3 text-sm text-white/70">
                <li className="flex gap-2"><Video size={14} className="mt-1 text-emerald-400"/> <strong>Visual Contrastante:</strong> Mude a cor/luz entre os blocos. Frio para a dor, Quente para a visão.</li>
                <li className="flex gap-2"><AlertTriangle size={14} className="mt-1 text-emerald-400"/> <strong>Linguagem Emocional:</strong> Use palavras de peso (preso, cansado) vs libertação (livre, claro).</li>
                <li className="flex gap-2"><TrendingUp size={14} className="mt-1 text-emerald-400"/> <strong>Não Entregue Cedo:</strong> Faça o espectador desejar a solução antes de mostrá-la.</li>
            </ul>
        </div>
    </section>

  </div>
);

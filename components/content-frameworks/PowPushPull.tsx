import React from 'react';
import { RefreshCw, Zap, Magnet, ArrowRight, AlertTriangle, PieChart, CheckCircle, BookOpen, MessageCircle, DollarSign, Ban, TrendingUp } from 'lucide-react';

export const PowPushPull = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-orange-900 via-red-900 to-slate-900 p-8 md:p-12 rounded-[2.5rem] border border-orange-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <RefreshCw size={200} />
      </div>
      <div className="relative z-10">
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Pow · Push · Pull
        </h3>
        <p className="text-xl text-orange-200/80 max-w-2xl font-medium">
            O modelo de ritmo social para conteúdo que cresce, engaja e vende.
        </p>
      </div>
    </div>

    {/* 1. O que é */}
    <section className="space-y-6">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                <BookOpen className="text-orange-400" size={24} />
            </div>
            <div>
                <h4 className="text-2xl font-bold text-white">1. O que é o modelo</h4>
            </div>
        </div>
        
        <div className="prose prose-invert max-w-none text-white/70 leading-relaxed">
            <p>
                O Pow · Push · Pull é um modelo de estratégia de conteúdo baseado em comportamento humano, não em formatos ou plataformas. Ele organiza o conteúdo a partir de como a mensagem entra na vida da pessoa. O erro comum é pensar que isso é "tipo de post". Na prática, é um modelo de ritmo social, que define quando e por que cada tipo de conteúdo deve existir.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-blue-900/20 border border-blue-500/30 p-6 rounded-2xl">
                <Magnet className="text-blue-400 mb-4" size={32} />
                <h5 className="text-xl font-bold text-white mb-2">Pull</h5>
                <p className="text-blue-200/60 text-sm">Atrai pelo valor.</p>
            </div>
            <div className="bg-yellow-900/20 border border-yellow-500/30 p-6 rounded-2xl">
                <Zap className="text-yellow-400 mb-4" size={32} />
                <h5 className="text-xl font-bold text-white mb-2">Pow</h5>
                <p className="text-yellow-200/60 text-sm">Prende pela emoção e conversa.</p>
            </div>
            <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-2xl">
                <ArrowRight className="text-green-400 mb-4" size={32} />
                <h5 className="text-xl font-bold text-white mb-2">Push</h5>
                <p className="text-green-200/60 text-sm">Direciona para a ação.</p>
            </div>
        </div>
    </section>

    {/* 2. Filosofia & Metáfora */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
             <div className="bg-white/5 p-8 rounded-3xl border border-white/10 h-full">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <AlertTriangle className="text-red-400" size={20}/> O Problema Real
                </h4>
                <p className="text-white/70 leading-relaxed mb-4">
                    Nenhuma marca sustenta crescimento falando apenas de:
                </p>
                <ul className="space-y-2 text-sm text-white/60 mb-6">
                    <li className="flex gap-2 items-center"><Ban size={14} className="text-red-400"/> Produto (Push)</li>
                    <li className="flex gap-2 items-center"><Ban size={14} className="text-red-400"/> Educação técnica chata (Pull)</li>
                    <li className="flex gap-2 items-center"><Ban size={14} className="text-red-400"/> Viralidade vazia (Pow)</li>
                </ul>
                <p className="text-white/80 font-medium border-l-4 border-orange-500 pl-4">
                    O Pow · Push · Pull resolve isso ao equilibrar atenção, valor e conversão.
                </p>
            </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
             <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
                <MessageCircle className="text-orange-400" size={20}/> A Metáfora do Jantar
            </h4>
            
            <div className="space-y-4 relative z-10 text-sm text-white/70">
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                    <strong className="text-yellow-400 block mb-1">POW</strong>
                    É a piada ou comentário inteligente que faz todos olharem para você.
                </div>
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                    <strong className="text-blue-400 block mb-1">PULL</strong>
                    É a conversa interessante que faz as pessoas quererem sentar ao seu lado.
                </div>
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                    <strong className="text-green-400 block mb-1">PUSH</strong>
                    É quando, depois de conexão e conversa, você faz um convite direto.
                </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 text-xs text-white/50 italic relative z-10">
                "Se você começa convidando alguém para sair sem conversa prévia, gera rejeição. Se você só conversa e nunca convida, não avança."
            </div>
        </div>
    </section>

    {/* 3. PULL DEEP DIVE */}
    <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-[2rem] opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
        <div className="relative bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-10 overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5 text-blue-500"><Magnet size={180}/></div>
            
            <div className="flex flex-col md:flex-row gap-8 relative z-10">
                <div className="md:w-1/3 space-y-4">
                     <h3 className="text-3xl font-black text-blue-400 mb-2">PULL</h3>
                     <p className="text-xs font-bold uppercase tracking-widest text-white/40">Atração & Educação</p>
                     <p className="text-white/80 leading-relaxed">
                        Conteúdo que resolve uma dor específica, tira dúvidas e entrega valor prático. A pessoa salva, volta depois e compartilha por utilidade. <br/><br/>
                        <strong>Ele não pede nada em troca imediatamente.</strong>
                     </p>
                </div>

                <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white border-b border-white/10 pb-2">Para que serve</h4>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li className="flex gap-2"><CheckCircle size={14} className="text-blue-500"/> Atrair audiência qualificada</li>
                            <li className="flex gap-2"><CheckCircle size={14} className="text-blue-500"/> Construir autoridade</li>
                            <li className="flex gap-2"><CheckCircle size={14} className="text-blue-500"/> Criar reciprocidade</li>
                            <li className="flex gap-2"><CheckCircle size={14} className="text-blue-500"/> Reduzir objeções futuras</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white border-b border-white/10 pb-2">Exemplos Práticos</h4>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li>• Tutorial passo a passo</li>
                            <li>• Checklist prático</li>
                            <li>• Guia "como fazer"</li>
                            <li>• Comparação de métodos</li>
                            <li>• Erros comuns e como evitar</li>
                        </ul>
                    </div>
                    
                    <div className="col-span-full bg-blue-500/10 p-4 rounded-xl border border-blue-500/20">
                        <strong className="text-blue-300 text-xs block mb-1">Métricas Importantes</strong>
                        <p className="text-white/60 text-xs">Salvamentos, Tempo de retenção, Tráfego orgânico.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    {/* 4. POW DEEP DIVE */}
    <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[2rem] opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
        <div className="relative bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-10 overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5 text-yellow-500"><Zap size={180}/></div>
            
            <div className="flex flex-col md:flex-row gap-8 relative z-10">
                <div className="md:w-1/3 space-y-4">
                     <h3 className="text-3xl font-black text-yellow-400 mb-2">POW</h3>
                     <p className="text-xs font-bold uppercase tracking-widest text-white/40">Impacto & Conversa</p>
                     <p className="text-white/80 leading-relaxed">
                        Conteúdo que gera reação emocional imediata. Não é feito para ensinar profundamente, mas para interromper o scroll e gerar conversa. <br/><br/>
                        <strong>Ele abre a porta e cria presença social.</strong>
                     </p>
                </div>

                <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white border-b border-white/10 pb-2">Para que serve</h4>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li className="flex gap-2"><CheckCircle size={14} className="text-yellow-500"/> Gerar alcance</li>
                            <li className="flex gap-2"><CheckCircle size={14} className="text-yellow-500"/> Humanizar a comunicação</li>
                            <li className="flex gap-2"><CheckCircle size={14} className="text-yellow-500"/> Aumentar distribuição algorítmica</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white border-b border-white/10 pb-2">Exemplos Práticos</h4>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li>• Opinião polêmica sobre o mercado</li>
                            <li>• Meme adaptado ao nicho</li>
                            <li>• Bastidores reais (erros/fracassos)</li>
                            <li>• Antes/depois impactante</li>
                            <li>• "Ninguém fala isso, mas..."</li>
                        </ul>
                    </div>
                    
                    <div className="col-span-full bg-yellow-500/10 p-4 rounded-xl border border-yellow-500/20">
                        <strong className="text-yellow-300 text-xs block mb-1">Métricas Importantes</strong>
                        <p className="text-white/60 text-xs">Compartilhamentos, Comentários, Alcance, Crescimento de seguidores.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    {/* 5. PUSH DEEP DIVE */}
    <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-[2rem] opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
        <div className="relative bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-10 overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5 text-green-500"><DollarSign size={180}/></div>
            
            <div className="flex flex-col md:flex-row gap-8 relative z-10">
                <div className="md:w-1/3 space-y-4">
                     <h3 className="text-3xl font-black text-green-400 mb-2">PUSH</h3>
                     <p className="text-xs font-bold uppercase tracking-widest text-white/40">Conversão & Ação</p>
                     <p className="text-white/80 leading-relaxed">
                        Conteúdo que pede algo claramente: Comprar, Agendar, Cadastrar, Entrar. <br/><br/>
                        <strong>Aqui não há sutileza. Há direção. É onde o conteúdo vira dinheiro.</strong>
                     </p>
                </div>

                <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white border-b border-white/10 pb-2">Para que serve</h4>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li className="flex gap-2"><CheckCircle size={14} className="text-green-500"/> Converter atenção em ação</li>
                            <li className="flex gap-2"><CheckCircle size={14} className="text-green-500"/> Gerar receita</li>
                            <li className="flex gap-2"><CheckCircle size={14} className="text-green-500"/> Direcionar leads</li>
                            <li className="flex gap-2"><CheckCircle size={14} className="text-green-500"/> Sustentar o negócio</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white border-b border-white/10 pb-2">Exemplos Práticos</h4>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li>• Prova social (depoimentos)</li>
                            <li>• Oferta relâmpago</li>
                            <li>• Lançamento de produto</li>
                            <li>• CTA direto no post</li>
                            <li>• "Link na bio" / "Inscreva-se"</li>
                        </ul>
                    </div>
                    
                    <div className="col-span-full bg-green-500/10 p-4 rounded-xl border border-green-500/20">
                        <strong className="text-green-300 text-xs block mb-1">Métricas Importantes</strong>
                        <p className="text-white/60 text-xs">CTR, Conversão, CAC, Receita, ROI.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    {/* 6. Erro Clássico & 7. Proporção */}
    <div className="grid md:grid-cols-2 gap-8">
        
        {/* Erro */}
        <div className="bg-red-900/10 border border-red-500/20 p-8 rounded-3xl">
            <h4 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
                <Ban size={20}/> O "Perfil Panfleto"
            </h4>
            <div className="space-y-4">
                <p className="text-sm text-white/70">
                    Muitas marcas fazem: <br/>
                    <span className="text-red-300 font-bold">80-90% Push</span> (Só venda) <br/>
                    <span className="text-white/40">0 Pow</span> <br/>
                    <span className="text-white/40">Pouco Pull</span>
                </p>
                <div className="bg-red-500/10 p-4 rounded-xl text-xs text-red-200">
                    <strong>Resultado:</strong> Baixo alcance, algoritmo não entrega, audiência ignora e a venda fica cara.
                </div>
            </div>
        </div>

        {/* Proporção */}
        <div className="bg-slate-800 border border-white/10 p-8 rounded-3xl">
            <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <PieChart size={20} className="text-orange-400"/> Proporção Recomendada
            </h4>
            
            <div className="space-y-6">
                <div>
                    <div className="flex justify-between text-xs text-white/60 mb-2">
                        <span>Marca em Crescimento</span>
                    </div>
                    <div className="flex w-full h-4 rounded-full overflow-hidden">
                        <div className="bg-blue-500 w-[50%]"></div>
                        <div className="bg-yellow-500 w-[30%]"></div>
                        <div className="bg-green-500 w-[20%]"></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-white/40 mt-1">
                        <span>50% Pull</span>
                        <span>30% Pow</span>
                        <span>20% Push</span>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between text-xs text-white/60 mb-2">
                        <span>Lançamentos</span>
                    </div>
                    <div className="flex w-full h-4 rounded-full overflow-hidden">
                        <div className="bg-blue-500 w-[30%]"></div>
                        <div className="bg-yellow-500 w-[30%]"></div>
                        <div className="bg-green-500 w-[40%]"></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-white/40 mt-1">
                        <span>30% Pull</span>
                        <span>30% Pow</span>
                        <span>40% Push</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    {/* 8. Resumo & 9. Conclusão */}
    <div className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-4">Resumo Didático</h4>
        
        <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-blue-900/10 border border-blue-500/20 p-6 rounded-2xl text-center">
                <div className="text-3xl font-black text-blue-500 mb-2">PULL</div>
                <p className="text-white text-sm font-bold">Faz a pessoa CONFIAR.</p>
                <p className="text-white/40 text-xs mt-2">Sem Pull, não há autoridade.</p>
            </div>
            <div className="bg-yellow-900/10 border border-yellow-500/20 p-6 rounded-2xl text-center">
                <div className="text-3xl font-black text-yellow-500 mb-2">POW</div>
                <p className="text-white text-sm font-bold">Faz a pessoa LEMBRAR.</p>
                <p className="text-white/40 text-xs mt-2">Sem Pow, ninguém vê.</p>
            </div>
             <div className="bg-green-900/10 border border-green-500/20 p-6 rounded-2xl text-center">
                <div className="text-3xl font-black text-green-500 mb-2">PUSH</div>
                <p className="text-white text-sm font-bold">Faz a pessoa AGIR.</p>
                <p className="text-white/40 text-xs mt-2">Sem Push, não há negócio.</p>
            </div>
        </div>

        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-8 rounded-3xl border border-indigo-500/30 flex items-center gap-6">
            <div className="p-4 bg-indigo-500/20 rounded-full text-indigo-400 shrink-0">
                <TrendingUp size={32} />
            </div>
            <div>
                <h4 className="text-xl font-bold text-white mb-2">Conclusão Final</h4>
                <p className="text-white/70 text-sm leading-relaxed">
                    O modelo Pow · Push · Pull não é sobre postar mais. É sobre postar com intenção. Ele transforma conteúdo de ruído em sistema, de post isolado em jornada. Quando bem aplicado, a venda deixa de parecer venda e passa a ser o próximo passo natural.
                </p>
            </div>
        </div>
    </div>

  </div>
);

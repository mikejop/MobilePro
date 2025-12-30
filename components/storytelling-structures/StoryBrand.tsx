
import React from 'react';
import { Compass, User, AlertTriangle, Map, Flag, CheckCircle, XCircle, Play, Shield, Smile, Heart, Users, Target, ListOrdered, ArrowRight } from 'lucide-react';

export const StoryBrand = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-blue-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Compass size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-200 text-xs font-bold uppercase tracking-wider mb-4">
          Donald Miller (SB7)
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            A Estrutura StoryBrand
        </h3>
        <p className="text-xl text-blue-200/80 max-w-2xl font-medium leading-relaxed">
            O Cliente é o Herói, Você é o Guia.
        </p>
      </div>
    </div>

    {/* 1. O que é */}
    <section className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
        <h4 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users className="text-blue-400" /> Herói vs Guia
        </h4>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <p className="text-white/70 leading-relaxed text-sm">
                    A maioria das marcas falha porque tenta se posicionar como o "Luke Skywalker" da história: "Olha como nós somos incríveis". Donald Miller ensina que o cliente não está procurando outro herói; ele está procurando um <strong>Guia (um Yoda)</strong>.
                </p>
                <p className="text-white/70 leading-relaxed text-sm">
                    A estrutura SB7 organiza a mensagem em 7 etapas para garantir que o cliente entenda instantaneamente: "O que você vende, por que eu preciso disso e o que eu ganho com isso."
                </p>
                <div className="bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-xl">
                    <p className="text-xs text-blue-200 font-medium italic">
                        "Se você confunde, você perde. O cérebro queima calorias para processar informações confusas. Se o seu vídeo for confuso, o cliente desconecta."
                    </p>
                </div>
            </div>
            
            <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-center">
                <div className="flex items-center justify-between mb-4">
                    <div className="text-center">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-2 text-white/50"><User size={24}/></div>
                        <span className="text-xs text-white/50 font-bold uppercase">Cliente</span>
                        <span className="block text-sm text-white font-bold">O Herói</span>
                    </div>
                    <ArrowRight className="text-white/20"/>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-2 text-blue-400"><Compass size={24}/></div>
                        <span className="text-xs text-blue-400/50 font-bold uppercase">Sua Marca</span>
                        <span className="block text-sm text-blue-400 font-bold">O Guia</span>
                    </div>
                </div>
                <p className="text-center text-xs text-white/40 italic">Você deve demonstrar Empatia e Autoridade.</p>
            </div>
        </div>
    </section>

    {/* 2. Anatomia (Os 7 Passos) */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-6">A Anatomia (Os 7 Passos)</h4>
        
        <div className="grid gap-4 md:grid-cols-7">
            {/* Step 1 */}
            <div className="bg-slate-900 border border-white/10 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-blue-500/50 transition-colors">
                <div className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-sm">1</div>
                <User size={20} className="text-white/60"/>
                <p className="text-xs font-bold text-white">Um Personagem</p>
                <p className="text-[10px] text-white/40">O cliente e o que ele quer.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-900 border border-red-500/30 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-red-500 transition-colors relative">
                <div className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center font-bold text-sm">2</div>
                <AlertTriangle size={20} className="text-red-400"/>
                <p className="text-xs font-bold text-white">Tem um Problema</p>
                <p className="text-[10px] text-white/40">Vilão: Externo, Interno, Filosófico.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-900 border border-blue-500/30 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-blue-500 transition-colors">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">3</div>
                <Compass size={20} className="text-blue-400"/>
                <p className="text-xs font-bold text-white">Encontra um Guia</p>
                <p className="text-[10px] text-white/40">Sua marca (Empatia + Autoridade).</p>
            </div>

            {/* Step 4 */}
            <div className="bg-slate-900 border border-yellow-500/30 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-yellow-500 transition-colors">
                <div className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold text-sm">4</div>
                <Map size={20} className="text-yellow-400"/>
                <p className="text-xs font-bold text-white">Que tem um Plano</p>
                <p className="text-[10px] text-white/40">3 ou 4 passos simples.</p>
            </div>

            {/* Step 5 */}
            <div className="bg-slate-900 border border-orange-500/30 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-orange-500 transition-colors">
                <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-sm">5</div>
                <Flag size={20} className="text-orange-400"/>
                <p className="text-xs font-bold text-white">Chama p/ Ação</p>
                <p className="text-[10px] text-white/40">CTA Claro e Direto.</p>
            </div>

            {/* Step 6 */}
            <div className="bg-slate-900 border border-green-500/30 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-green-500 transition-colors">
                <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center font-bold text-sm">6</div>
                <CheckCircle size={20} className="text-green-400"/>
                <p className="text-xs font-bold text-white">Resulta em Sucesso</p>
                <p className="text-[10px] text-white/40">A vida resolvida.</p>
            </div>

            {/* Step 7 */}
            <div className="bg-slate-900 border border-gray-500/30 p-4 rounded-xl flex flex-col items-center text-center gap-2 group hover:border-gray-500 transition-colors">
                <div className="w-8 h-8 rounded-full bg-gray-500/20 text-gray-400 flex items-center justify-center font-bold text-sm">7</div>
                <XCircle size={20} className="text-gray-400"/>
                <p className="text-xs font-bold text-white">Evita o Fracasso</p>
                <p className="text-[10px] text-white/40">O custo de não agir.</p>
            </div>
        </div>

        {/* Os 3 Níveis do Problema */}
        <div className="bg-red-900/10 border border-red-500/20 p-6 rounded-2xl mt-4">
            <h5 className="font-bold text-red-300 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                <AlertTriangle size={16}/> Aprofundando o Problema (Passo 2)
            </h5>
            <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-xl">
                    <strong className="text-white text-sm block mb-1">1. Externo</strong>
                    <p className="text-xs text-white/60">O problema físico óbvio.<br/><em>Ex: Pia entupida.</em></p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-red-500/20">
                    <strong className="text-white text-sm block mb-1">2. Interno (Ouro)</strong>
                    <p className="text-xs text-white/60">Como o cliente se sente.<br/><em>Ex: Frustrado e envergonhado.</em></p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl">
                    <strong className="text-white text-sm block mb-1">3. Filosófico</strong>
                    <p className="text-xs text-white/60">Por que isso é injusto.<br/><em>Ex: "Sua casa devia ser um santuário."</em></p>
                </div>
            </div>
        </div>
    </section>

    {/* 3. Adaptação por Formato */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Play className="text-blue-400"/> Adaptação por Formato
        </h4>
        <div className="grid md:grid-cols-2 gap-6">
            
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white">Vídeos Curtos (Reels/Shorts)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">60s</span>
                </div>
                <p className="text-xs text-white/50 mb-4">Focamos no Problema Interno e no Plano.</p>
                <div className="space-y-3 text-sm border-l-2 border-white/10 pl-4">
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-12 shrink-0 text-xs">0-10s</span>
                        <span className="text-white/70 text-xs">Problema Interno: "Sentes-te sobrecarregado por gerir o marketing sozinho?"</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-12 shrink-0 text-xs">10-30s</span>
                        <span className="text-white/70 text-xs">Guia + Plano: "Na Agência X, criamos um método de 3 passos: Nós criamos, postamos, tu aprovas."</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-12 shrink-0 text-xs">30-45s</span>
                        <span className="text-white/70 text-xs">Sucesso: "Para voltares a focar em vender."</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-12 shrink-0 text-xs">45-60s</span>
                        <span className="text-white/70 text-xs">Ação: "Clica no link."</span>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white">Vídeos Longos (Institucional)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">5-10 min</span>
                </div>
                <p className="text-xs text-white/50 mb-4">Percorre os 7 passos completos.</p>
                <div className="space-y-3 text-sm border-l-2 border-white/10 pl-4">
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-16 shrink-0 text-xs">Abertura</span>
                        <span className="text-white/70 text-xs">Foco total na ambição do cliente e no Vilão (problema externo, interno e filosófico).</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-16 shrink-0 text-xs">Meio</span>
                        <span className="text-white/70 text-xs">Apresenta o Guia (Empatia/Autoridade) e detalha o Plano para matar o medo.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-16 shrink-0 text-xs">Fim</span>
                        <span className="text-white/70 text-xs">Contraste visual entre Sucesso (vida resolvida) e Fracasso.</span>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* 4. Exemplos Práticos */}
    <section className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
            <Target className="text-white"/> Exemplos Práticos
        </h4>
        
        <div className="space-y-12">
            
            {/* Cenário A */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-pink-400 font-bold text-sm uppercase border-b border-white/10 pb-2">
                    <Smile size={18}/> Cenário A: Dentista (Clareamento)
                </div>
                <div className="grid md:grid-cols-3 gap-6 text-sm">
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Início (O Vilão)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Personagem:</strong> Paciente quer ter orgulho do sorriso.</li>
                            <li><strong>Externo:</strong> Dentes amarelados.</li>
                            <li><strong>Interno:</strong> Vergonha de sorrir em fotos, sente-se velho.</li>
                            <li><strong>Filosófico:</strong> "Todo mundo merece se sentir confiante ao sorrir."</li>
                        </ul>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Meio (O Guia e o Plano)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Guia:</strong> "Dra. Ana, especialista há 15 anos. Entendemos que cadeira de dentista dá medo."</li>
                            <li><strong>Plano:</strong> 
                                <br/>1. Agende a avaliação digital. 
                                <br/>2. Personalizamos seu tom. 
                                <br/>3. Saia sorrindo em 2 sessões.
                            </li>
                        </ul>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Fim (Sucesso vs Fracasso)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Ação:</strong> "Agende seu horário."</li>
                            <li><strong>Sucesso:</strong> Rindo confiante em festas.</li>
                            <li><strong>Fracasso:</strong> Continuar escondendo a boca ao rir.</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Cenário B */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-sm uppercase border-b border-white/10 pb-2">
                    <User size={18}/> Cenário B: Alfaiataria (Ternos)
                </div>
                <div className="grid md:grid-cols-3 gap-6 text-sm">
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Início (O Vilão)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Personagem:</strong> Homem que precisa passar credibilidade.</li>
                            <li><strong>Externo:</strong> Ternos largos ou apertados.</li>
                            <li><strong>Interno:</strong> Sente-se desleixado perto de colegas.</li>
                            <li><strong>Filosófico:</strong> "Você não devia ter corpo de manequim para vestir bem."</li>
                        </ul>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Meio (O Guia e o Plano)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Guia:</strong> "Alfaiataria Silva, vestimos homens reais há 3 gerações."</li>
                            <li><strong>Plano:</strong> 
                                <br/>1. Café e medidas. 
                                <br/>2. Escolha o tecido. 
                                <br/>3. Retire ajustado em 10 dias.
                            </li>
                        </ul>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Fim (Sucesso vs Fracasso)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Ação:</strong> "Reserve consultoria."</li>
                            <li><strong>Sucesso:</strong> Fechando negócio, sentindo-se poderoso.</li>
                            <li><strong>Fracasso:</strong> Usar roupas que passam amadorismo.</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Cenário C */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-400 font-bold text-sm uppercase border-b border-white/10 pb-2">
                    <Heart size={18}/> Cenário C: Pet Sitter (Passeador)
                </div>
                <div className="grid md:grid-cols-3 gap-6 text-sm">
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Início (O Vilão)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Personagem:</strong> Dono que ama seu pet.</li>
                            <li><strong>Externo:</strong> Cachorro destrói o sofá.</li>
                            <li><strong>Interno:</strong> Culpa por deixar o cão sozinho.</li>
                            <li><strong>Filosófico:</strong> "Seu melhor amigo não merece tédio."</li>
                        </ul>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Meio (O Guia e o Plano)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Guia:</strong> "Passeio Feliz, treinados em comportamento."</li>
                            <li><strong>Plano:</strong> 
                                <br/>1. Baixe o App. 
                                <br/>2. Escolha o passeador. 
                                <br/>3. Receba fotos em tempo real.
                            </li>
                        </ul>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-white block mb-2 border-b border-white/10 pb-1">Fim (Sucesso vs Fracasso)</strong>
                        <ul className="space-y-2 text-white/70 text-xs">
                            <li><strong>Ação:</strong> "1º passeio grátis."</li>
                            <li><strong>Sucesso:</strong> Chegar e encontrar o cão feliz.</li>
                            <li><strong>Fracasso:</strong> Encontrar chinelo comido e cão ansioso.</li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* 5. Dica de Ouro */}
    <div className="bg-gradient-to-r from-blue-900/20 to-slate-900 border border-blue-500/20 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <ListOrdered className="text-blue-400" /> A Dica de Ouro: "O Plano"
        </h4>
        <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
                <p className="text-sm text-white/80 leading-relaxed mb-4">
                    A maioria dos clientes não compra porque tem medo da complexidade ("Vai demorar?", "É difícil contratar?", "O que acontece depois que eu pagar?"). O segredo do StoryBrand é quebrar esse medo com <strong>3 passos simples</strong>.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-xs">
                    <div className="bg-red-500/10 p-4 rounded-xl border border-red-500/20 text-red-200">
                        <strong>Errado:</strong> "Contrate nossa consultoria completa de engenharia." (Vago e assustador).
                    </div>
                    <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/20 text-green-200">
                        <strong>Certo (O Plano):</strong> "1. Agendamos visita. 2. Entregamos laudo. 3. Obra legalizada."
                    </div>
                </div>
            </div>
            <div className="shrink-0 bg-white/5 p-4 rounded-full border border-white/10">
                <Map size={48} className="text-blue-500 animate-pulse" />
            </div>
        </div>
        <p className="text-center text-white/40 text-xs mt-6 italic">
            "Se você não der um plano simples, o cliente imagina um plano difícil e vai embora."
        </p>
    </div>

  </div>
);

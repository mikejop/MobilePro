import React from 'react';
import { BarChart, Search, Target, Play, TrendingUp, RefreshCw, Microscope, AlertTriangle, CheckCircle, Lightbulb, ArrowRight, Ban, Zap } from 'lucide-react';

export const IDEAL = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-emerald-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <RefreshCw size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-4">
          Data-Driven Marketing
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            IDEAL Framework
        </h3>
        <p className="text-xl text-emerald-200/80 max-w-2xl font-medium leading-relaxed">
            O Ciclo de Otimização Contínua: Transformando Dados em Receita.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Microscope className="text-emerald-400" /> O Laboratório de Marketing
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Um modelo de gestão <strong>100% orientado por dados</strong>. Ao contrário de modelos criativos que dependem da intuição, o IDEAL é um ciclo científico. Você formula uma hipótese, testa, mede e aprende.
            </p>
            <div className="bg-emerald-500/10 border-l-4 border-emerald-500 p-4 rounded-r-xl">
                <p className="text-xs text-emerald-200 font-medium italic">
                    "Se você não pode medir, você não pode melhorar."
                </p>
            </div>
        </div>

        <div className="bg-red-900/10 border border-red-500/20 p-8 rounded-3xl space-y-4">
             <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Ban className="text-red-400" /> O Fim do "Marketing de Esperança"
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
                <li className="flex gap-2 items-start">
                    <AlertTriangle size={16} className="text-red-400 mt-0.5 shrink-0"/>
                    <span><strong>Desperdício:</strong> Gastar orçamento em canais que não convertem.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <AlertTriangle size={16} className="text-red-400 mt-0.5 shrink-0"/>
                    <span><strong>Sorte vs Ciência:</strong> Incapacidade de replicar um sucesso viral.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <AlertTriangle size={16} className="text-red-400 mt-0.5 shrink-0"/>
                    <span><strong>Ego:</strong> Decisões baseadas no gosto pessoal do chefe.</span>
                </li>
            </ul>
        </div>
    </section>

    {/* 2. O Ciclo IDEAL (Structure) */}
    <section className="space-y-8">
         <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 border border-emerald-500/20">
                <RefreshCw size={24} />
            </div>
            <div>
                <h4 className="text-2xl font-bold text-white">As 5 Etapas do Ciclo</h4>
                <p className="text-white/50 text-sm">Um loop infinito de otimização.</p>
            </div>
        </div>

        <div className="space-y-4">
            {[
                { letter: "I", title: "Identify (Identificação)", icon: Search, desc: "O ponto de partida é um dado, não uma ideia.", ex: "Ex: 80% abandonam o vídeo no minuto 3:00." },
                { letter: "D", title: "Define (Definição)", icon: Target, desc: "Estabelecer a meta e a hipótese de correção.", ex: "Ex: Inserir um gancho visual no min 2:50 para aumentar retenção." },
                { letter: "E", title: "Execute (Execução)", icon: Play, desc: "Implementação tática sem improvisos.", ex: "Ex: Reeditar o vídeo conforme planejado." },
                { letter: "A", title: "Analyze (Análise)", icon: BarChart, desc: "Confronto com a realidade nos dashboards.", ex: "Ex: A retenção subiu, mas o CTR caiu. Por quê?" },
                { letter: "L", title: "Learn/Loop (Aprendizado)", icon: RefreshCw, desc: "Documentar e decidir: Escalar ou Pivotar.", ex: "Ex: O ciclo reinicia para corrigir o CTR." },
            ].map((step, i) => (
                <div key={i} className="flex gap-4 items-start bg-slate-900 border border-white/5 p-6 rounded-2xl hover:border-emerald-500/30 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-black text-xl shrink-0 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                        {step.letter}
                    </div>
                    <div>
                        <h4 className="font-bold text-white flex items-center gap-2 mb-1">
                            {step.title}
                        </h4>
                        <p className="text-sm text-white/70 mb-2">{step.desc}</p>
                        <p className="text-xs text-emerald-300 italic bg-emerald-900/20 px-2 py-1 rounded inline-block">
                            {step.ex}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </section>

    {/* 3. Aplicação no Funil & Onde Funciona */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10">
            <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="text-emerald-400" /> Onde Funciona Melhor
            </h4>
            <div className="flex flex-wrap gap-2">
                {["Growth Hacking", "Tráfego Pago", "E-commerce (CRO)", "Cenários com Analytics"].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-950 rounded-lg text-xs text-white/70 border border-white/5">{tag}</span>
                ))}
            </div>
            <p className="mt-4 text-xs text-white/50 italic">
                Exige acesso a dados (Google Analytics, Heatmaps, CRMs).
            </p>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10">
             <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Zap className="text-yellow-400" /> No Funil (Desentupidor)
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
                <li className="border-l-2 border-emerald-500 pl-3">
                    <strong className="text-white block">Topo:</strong> CPC alto? Teste 10 thumbnails novas.
                </li>
                <li className="border-l-2 border-emerald-500 pl-3">
                    <strong className="text-white block">Meio:</strong> Ninguém baixa o ebook? Mude a cor do botão.
                </li>
                <li className="border-l-2 border-emerald-500 pl-3">
                    <strong className="text-white block">Fundo:</strong> Ticket baixo? Teste upsell no checkout.
                </li>
            </ul>
        </div>
    </div>

    {/* 4. Exemplo Prático (Case Study) */}
    <section className="bg-slate-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Lightbulb size={150}/></div>
        <h4 className="text-xl font-bold text-white mb-6 relative z-10 flex items-center gap-2">
            <CheckCircle className="text-emerald-400"/> Exemplo Prático: Landing Page de Curso
        </h4>
        
        <div className="relative z-10 space-y-4 text-sm">
            <div className="flex gap-4 items-start">
                <span className="text-emerald-400 font-bold shrink-0 w-8">1.</span>
                <p className="text-white/80"><strong>Identificação:</strong> Heatmap mostra que ninguém rola até o preço.</p>
            </div>
            <div className="flex gap-4 items-start">
                <span className="text-emerald-400 font-bold shrink-0 w-8">2.</span>
                <p className="text-white/80"><strong>Definição:</strong> Hipótese: Texto longo e chato. Meta: Preço na primeira dobra.</p>
            </div>
            <div className="flex gap-4 items-start">
                <span className="text-emerald-400 font-bold shrink-0 w-8">3.</span>
                <p className="text-white/80"><strong>Execução:</strong> Criar "Versão B" com o preço visível na primeira dobra.</p>
            </div>
            <div className="flex gap-4 items-start">
                <span className="text-emerald-400 font-bold shrink-0 w-8">4.</span>
                <p className="text-white/80"><strong>Análise:</strong> Teste A/B por 7 dias. Versão B vendeu 30% mais.</p>
            </div>
            <div className="flex gap-4 items-start">
                <span className="text-emerald-400 font-bold shrink-0 w-8">5.</span>
                <p className="text-white/80"><strong>Aprendizado:</strong> Versão B vira oficial. Novo ciclo reinicia para cor do botão.</p>
            </div>
        </div>
    </section>

    {/* 5. Métricas vs Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-emerald-900/10 border border-emerald-500/20 p-8 rounded-3xl">
            <h4 className="text-lg font-bold text-emerald-400 mb-4 flex items-center gap-2">
                <BarChart size={20}/> Métricas Reais
            </h4>
            <ul className="space-y-3">
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0"/> Taxa de Conversão (CR)
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0"/> Bounce Rate (Rejeição)
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0"/> ROI (Retorno Real)
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0"/> Tempo de Permanência
                </li>
            </ul>
        </div>

        <div className="bg-red-900/10 border border-red-500/20 p-8 rounded-3xl">
            <h4 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
                <AlertTriangle size={20}/> Erros Comuns
            </h4>
            <ul className="space-y-3">
                <li className="flex gap-2 text-sm text-white/80">
                    <Ban size={16} className="text-red-400 mt-0.5 shrink-0"/> 
                    <span><strong>Sem Ferramentas:</strong> Tentar sem Analytics configurado é impossível.</span>
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <Ban size={16} className="text-red-400 mt-0.5 shrink-0"/> 
                    <span><strong>Variáveis Múltiplas:</strong> Mudar cor e texto ao mesmo tempo (não isola a causa).</span>
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <Ban size={16} className="text-red-400 mt-0.5 shrink-0"/> 
                    <span><strong>Ego:</strong> Ignorar o dado porque "eu gostei mais da outra versão".</span>
                </li>
            </ul>
        </div>
    </div>

    {/* 6. Operacionalização */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {[
                 "Escolha um conteúdo existente (vídeo antigo, post blog).",
                 "Olhe os dados (Insights Instagram/YouTube).",
                 "Encontre um número ruim (ex: poucos salvamentos).",
                 "Crie uma hipótese (ex: pedir para salvar no início vai subir o número).",
                 "Crie o novo conteúdo aplicando essa mudança.",
                 "Compare o novo com o antigo.",
                 "Escreva o que aprendeu."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-colors flex gap-3">
                     <span className="text-xs font-bold text-emerald-500 uppercase block shrink-0 mt-0.5">Passo {idx + 1}</span>
                     <p className="text-sm text-white/80 leading-snug">{text}</p>
                 </div>
             ))}
        </div>
    </section>

    {/* 7. Footer */}
    <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/10 space-y-6">
        <div className="bg-emerald-900/20 p-6 rounded-2xl border border-emerald-500/20 text-center">
            <p className="text-xl font-black text-emerald-200 mb-2">
                "O IDEAL Framework é a diferença entre um artista e um cientista de marketing. O artista supõe, o cientista testa."
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-4">
                Escala Segura • Fim do Achismo • Máquina de Vendas
            </p>
        </div>
        
        <div className="flex flex-col gap-2 text-sm text-white/60 text-center">
            <p>• <strong>Smart Content:</strong> O IDEAL roda dentro da fase de "Análise" do Smart Content.</p>
            <p>• <strong>Growth Model Alignment:</strong> O IDEAL garante que o conteúdo esteja alinhado ao crescimento.</p>
        </div>
    </div>

  </div>
);

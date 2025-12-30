import React from 'react';
import { Brain, Target, Users, MessageCircle, LayoutGrid, ListChecks, Share2, BarChart2, Rocket, AlertTriangle, CheckCircle, TrendingUp, DollarSign, Workflow, Ban, Lightbulb, ArrowRight, Briefcase } from 'lucide-react';

export const SmartContent = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-blue-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Brain size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-200 text-xs font-bold uppercase tracking-wider mb-4">
          Engenharia de Conteúdo
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Smart Content Framework
        </h3>
        <p className="text-xl text-blue-200/80 max-w-2xl font-medium leading-relaxed">
            Do Objetivo de Negócio à Análise de Dados. Pare de "postar por postar" e comece a agir como um diretor de marketing.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Workflow className="text-blue-400" /> O que é?
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Um modelo de planejamento holístico e linear. Diferente de métodos que priorizam a viralização, o Smart Content trata o marketing como um <strong>processo de engenharia</strong>, não de arte.
            </p>
            <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 rounded-r-xl">
                <p className="text-xs text-blue-200 font-medium italic">
                    "Você nunca deve começar a criar um post pensando na imagem. A criação é apenas a etapa 5 de 7."
                </p>
            </div>
        </div>

        <div className="bg-red-900/10 border border-red-500/20 p-8 rounded-3xl space-y-4">
             <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Ban className="text-red-400" /> O Problema Resolvido
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
                <li className="flex gap-2 items-start">
                    <AlertTriangle size={16} className="text-red-400 mt-0.5 shrink-0"/>
                    <span><strong>Criatividade aleatória:</strong> Postar o que dá na telha.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <AlertTriangle size={16} className="text-red-400 mt-0.5 shrink-0"/>
                    <span><strong>Métricas de vaidade:</strong> Muitos likes, nenhuma venda.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <AlertTriangle size={16} className="text-red-400 mt-0.5 shrink-0"/>
                    <span><strong>Desconexão:</strong> Marketing e comercial não se falam.</span>
                </li>
            </ul>
        </div>
    </section>

    {/* 2. As 7 Fases (Timeline) */}
    <section className="space-y-8">
         <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400 border border-blue-500/20">
                <ListChecks size={24} />
            </div>
            <div>
                <h4 className="text-2xl font-bold text-white">As 7 Fases da Engenharia</h4>
                <p className="text-white/50 text-sm">Este framework opera em uma linha do tempo rígida. Você não pode pular etapas.</p>
            </div>
        </div>

        <div className="relative space-y-4">
            {/* Connecting Line */}
            <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 opacity-30"></div>

            {[
                { 
                    id: 1, 
                    title: "Objetivos de Negócio", 
                    icon: Target, 
                    color: "text-blue-400",
                    desc: "Definição clara do ponteiro financeiro que precisa se mover (LTV, CAC, Leads).",
                    question: "O que precisa mudar no caixa da empresa?"
                },
                { 
                    id: 2, 
                    title: "Audiência (Persona)", 
                    icon: Users, 
                    color: "text-blue-400",
                    desc: "Psicografia profunda. Não só 'homem, 30 anos', mas 'o que o mantém acordado à noite?'.",
                    question: "Quem tem o dinheiro ou a necessidade?"
                },
                { 
                    id: 3, 
                    title: "Mensagem (Ethos)", 
                    icon: MessageCircle, 
                    color: "text-blue-300",
                    desc: "Definição do Tom de Voz. Garante que a marca soe consistente mesmo se a equipe mudar.",
                    question: "Somos rebeldes ou conservadores? Técnicos ou acessíveis?"
                },
                { 
                    id: 4, 
                    title: "Plataformas & Formatos", 
                    icon: LayoutGrid, 
                    color: "text-purple-400",
                    desc: "Decisão baseada em contexto. B2B vai pro LinkedIn (PDF), GenZ vai pro TikTok (Vídeo).",
                    question: "Onde a atenção da persona está agora?"
                },
                { 
                    id: 5, 
                    title: "Processo de Produção", 
                    icon: ListChecks, 
                    color: "text-purple-400",
                    desc: "A operacionalização. Finalmente o conteúdo nasce aqui. Definição de workflow.",
                    question: "Quem escreve? Quem aprova? Quem agenda?"
                },
                { 
                    id: 6, 
                    title: "Distribuição", 
                    icon: Share2, 
                    color: "text-emerald-400",
                    desc: "O post orgânico é só a faísca. Amplificação via E-mail, Ads e Influenciadores.",
                    question: "Como o incêndio se espalha?"
                },
                { 
                    id: 7, 
                    title: "Análise (KPIs)", 
                    icon: BarChart2, 
                    color: "text-emerald-400",
                    desc: "Comparação do resultado final com o objetivo da Etapa 1. Se falhou, ajusta.",
                    question: "O ponteiro financeiro se moveu?"
                },
            ].map((phase) => (
                <div key={phase.id} className="relative z-10 flex gap-6 bg-slate-900/50 border border-white/5 p-6 rounded-2xl hover:border-blue-500/20 transition-all">
                    <div className="shrink-0">
                        <div className={`w-14 h-14 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center font-black text-xl shadow-lg ${phase.color}`}>
                            {phase.id}
                        </div>
                    </div>
                    <div>
                        <h5 className={`text-lg font-bold text-white mb-1 flex items-center gap-2`}>
                            {phase.title}
                        </h5>
                        <p className="text-sm text-white/70 mb-2 leading-relaxed">
                            {phase.desc}
                        </p>
                        <p className="text-xs text-white/40 italic">
                            Pergunta chave: "{phase.question}"
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </section>

    {/* 3. O Arquiteto do Funil */}
    <div className="bg-gradient-to-r from-indigo-900/40 to-slate-900 border border-indigo-500/20 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Workflow className="text-indigo-400" /> O Arquiteto do Funil
        </h4>
        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-950/50 p-5 rounded-xl border border-white/5">
                <span className="text-xs font-bold text-indigo-300 uppercase block mb-2">Topo (Consciência)</span>
                <p className="text-sm text-white/60">
                    Na fase de <strong>Plataformas</strong>, define-se o canal de atração. A fase de <strong>Mensagem</strong> garante que a trend não seja boba, mas alinhada.
                </p>
            </div>
            <div className="bg-slate-950/50 p-5 rounded-xl border border-white/5">
                <span className="text-xs font-bold text-purple-300 uppercase block mb-2">Meio (Consideração)</span>
                <p className="text-sm text-white/60">
                    A fase de <strong>Audiência</strong> mapeou as dores. O conteúdo é desenhado especificamente para curar essas dores (tutoriais, comparativos).
                </p>
            </div>
            <div className="bg-slate-950/50 p-5 rounded-xl border border-white/5">
                <span className="text-xs font-bold text-emerald-300 uppercase block mb-2">Fundo (Conversão)</span>
                <p className="text-sm text-white/60">
                    A fase de <strong>Objetivos</strong> dita a meta de venda. A <strong>Distribuição</strong> garante que a oferta chegue para quem já consumiu o conteúdo.
                </p>
            </div>
        </div>
    </div>

    {/* 4. Exemplo Prático (SaaS) */}
    <section className="relative overflow-hidden bg-slate-800 border border-white/10 rounded-3xl p-8 md:p-10">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Rocket size={150}/></div>
        
        <div className="relative z-10">
            <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Briefcase className="text-blue-400" /> Exemplo Prático: Lançamento SaaS
            </h4>
            
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 text-sm">
                <div className="flex gap-4 items-start border-b border-white/5 pb-4">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">1</div>
                    <div>
                        <strong className="block text-white mb-1">Objetivo</strong>
                        <span className="text-white/60">Agendar 100 demonstrações do software.</span>
                    </div>
                </div>

                <div className="flex gap-4 items-start border-b border-white/5 pb-4">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">2</div>
                    <div>
                        <strong className="block text-white mb-1">Persona</strong>
                        <span className="text-white/60">Gerentes de RH estressados e sem tempo.</span>
                    </div>
                </div>

                <div className="flex gap-4 items-start border-b border-white/5 pb-4">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">3</div>
                    <div>
                        <strong className="block text-white mb-1">Mensagem</strong>
                        <span className="text-white/60">"Automatize a burocracia e tenha vida social novamente."</span>
                    </div>
                </div>

                <div className="flex gap-4 items-start border-b border-white/5 pb-4">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">4</div>
                    <div>
                        <strong className="block text-white mb-1">Formato</strong>
                        <span className="text-white/60">LinkedIn Carrossel (Dor) + YouTube (Solução).</span>
                    </div>
                </div>

                <div className="flex gap-4 items-start border-b border-white/5 pb-4">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">5</div>
                    <div>
                        <strong className="block text-white mb-1">Produção</strong>
                        <span className="text-white/60">Copywriter (Roteiro) &rarr; Designer (Telas) &rarr; Diretor (Aprova).</span>
                    </div>
                </div>

                <div className="flex gap-4 items-start border-b border-white/5 pb-4">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">6</div>
                    <div>
                        <strong className="block text-white mb-1">Distribuição</strong>
                        <span className="text-white/60">Tráfego pago direcionado apenas para cargos "Gerente de RH".</span>
                    </div>
                </div>

                <div className="col-span-full flex gap-4 items-start bg-blue-500/10 p-4 rounded-xl border border-blue-500/20">
                    <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold shrink-0">7</div>
                    <div>
                        <strong className="block text-white mb-1">KPI (Análise)</strong>
                        <span className="text-blue-200">Custo por Demo Agendada (não Custo por Like).</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* 5. Métricas vs Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-emerald-900/10 border border-emerald-500/20 p-8 rounded-3xl">
            <h4 className="text-lg font-bold text-emerald-400 mb-4 flex items-center gap-2">
                <TrendingUp size={20}/> Métricas Corretas
            </h4>
            <p className="text-xs text-white/50 mb-4">No Smart Content, métricas de vaidade são ignoradas.</p>
            <ul className="space-y-3">
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0"/> CAC (Custo de Aquisição)
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0"/> LTV (Lifetime Value)
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0"/> Taxa de Conversão da LP
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0"/> ROI (Retorno sobre Investimento)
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
                    <span><strong>Inverter a ordem:</strong> Escolher formato ("Vamos fazer um Podcast!") sem ter o Objetivo.</span>
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <Ban size={16} className="text-red-400 mt-0.5 shrink-0"/> 
                    <span><strong>Ignorar a Distribuição:</strong> Gastar 10h produzindo e 0 reais/minutos distribuindo.</span>
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <Ban size={16} className="text-red-400 mt-0.5 shrink-0"/> 
                    <span><strong>Falta de Documentação:</strong> Pular a fase de Ethos, gerando conteúdo esquizofrênico.</span>
                </li>
            </ul>
        </div>
    </div>

    {/* 6. Passo a Passo Operacional */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Para Alunos)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {[
                 "Abra um doc. Escreva: 'Qual é a meta financeira ou de marketing deste mês?'",
                 "Desenhe a persona. Não use dados genéricos. Use dores reais.",
                 "Escolha uma plataforma principal onde essa persona está.",
                 "Crie a pauta alinhada à dor da persona e à meta do mês.",
                 "Produza o conteúdo.",
                 "Defina a distribuição (grupo de WhatsApp? Mídia Paga?).",
                 "Após 1 semana, olhe os números e compare com o Passo 1."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-colors flex gap-3">
                     <span className="text-xs font-bold text-blue-500 uppercase block shrink-0 mt-0.5">Passo {idx + 1}</span>
                     <p className="text-sm text-white/80 leading-snug">{text}</p>
                 </div>
             ))}
        </div>
    </section>

    {/* 7. Footer: Contexto & Conclusão */}
    <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/10 space-y-8">
        <div>
            <h5 className="font-bold text-white mb-2 flex items-center gap-2"><Lightbulb size={18} className="text-yellow-400"/> Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>IDEAL Framework:</strong> O Smart Content é o planejamento (macro), o IDEAL é a otimização de performance (micro).</p>
                <p>• <strong>GaryVee:</strong> O Smart Content pode usar a tática do GaryVee na fase de "Produção e Distribuição", mas ele vem antes para garantir que o conteúdo pilar faça sentido para o negócio.</p>
            </div>
        </div>

        <div className="bg-blue-900/20 p-6 rounded-2xl border border-blue-500/20 text-center">
            <p className="text-xl font-black text-blue-200 mb-2">
                "Smart Content é parar de brincar de influenciador e começar a agir como diretor de marketing."
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-4">
                Previsibilidade • Consistência • Alinhamento Financeiro
            </p>
        </div>
        
        <p className="text-sm text-white/50 text-center italic">
            Conclusão: O Smart Content tira a ansiedade da criação. Você não acorda pensando "o que vou postar hoje?". Você acorda, olha para o plano feito nas etapas 1-4 e apenas executa a etapa 5.
        </p>
    </div>

  </div>
);

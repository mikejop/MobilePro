import React from 'react';
import { LayoutGrid, Database, Share2, Network, Link, AlertTriangle, BookOpen, GitMerge, Search, Layers, Target, CheckCircle, Ban, Lightbulb, ArrowRight, BarChart, DollarSign, Plane, Code } from 'lucide-react';

export const PillarsClusters = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-indigo-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Network size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-4">
          SEO & Arquitetura
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Pillars & Clusters Framework
        </h3>
        <p className="text-xl text-indigo-200/80 max-w-2xl font-medium leading-relaxed">
            A Arquitetura da Autoridade: Organizando o Caos para Dominar o SEO.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Database className="text-indigo-400" /> A Biblioteca Organizada
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Uma estratégia desenhada especificamente para <strong>SEO</strong> e arquitetura de informação. Em vez de focar em palavras-chave isoladas, foca em dominar um tópico inteiro.
            </p>
            <ul className="space-y-2 text-sm text-white/60 mt-2">
                <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"/> <strong>Pillar Page:</strong> O guia completo (visão geral).</li>
                <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"/> <strong>Cluster Content:</strong> Os posts específicos (subtemas).</li>
                <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"/> <strong>Links Internos:</strong> A "cola" que conecta tudo.</li>
            </ul>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><Ban size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10">
                <AlertTriangle className="text-red-400" /> O Caos Resolvido
            </h4>
            <div className="relative z-10 space-y-3 text-sm text-white/70">
                <p>Antigamente, criava-se conteúdo de forma linear e desorganizada, gerando:</p>
                <ul className="space-y-2">
                    <li className="flex gap-2 items-start">
                        <span className="text-red-400 font-bold">• Canibalização:</span> 5 posts parecidos competindo entre si.
                    </li>
                    <li className="flex gap-2 items-start">
                        <span className="text-red-400 font-bold">• Conteúdo Órfão:</span> Posts esquecidos que o Google não acha.
                    </li>
                    <li className="flex gap-2 items-start">
                        <span className="text-red-400 font-bold">• Falta de Autoridade:</span> Google vê posts soltos, não uma referência.
                    </li>
                </ul>
            </div>
        </div>
    </section>

    {/* 2. Filosofia Central */}
    <div className="bg-indigo-900/20 border border-indigo-500/20 p-8 rounded-3xl text-center relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-2">"Não capture apenas a palavra-chave.<br/>Capture o tópico inteiro."</h3>
            <p className="text-indigo-200/60 text-sm mt-4 max-w-2xl mx-auto">
                O Google evoluiu. Ele busca <strong>Autoridade de Tópico</strong> (Topical Authority). Ele quer enviar o usuário para um lugar onde todas as dúvidas sobre aquele tema possam ser respondidas.
            </p>
        </div>
    </div>

    {/* 3. Estrutura (Roda de Bicicleta) */}
    <section className="space-y-8">
         <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400 border border-indigo-500/20">
                <LayoutGrid size={24} />
            </div>
            <div>
                <h4 className="text-2xl font-bold text-white">A Estrutura da Roda</h4>
                <p className="text-white/50 text-sm">Como os componentes se conectam para gerar força.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-indigo-500/30 p-6 rounded-2xl hover:border-indigo-500/50 transition-colors group text-center">
                <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Database size={32} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">1. O Cubo (Pilar)</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    O centro da roda. Sustenta tudo. Conteúdo amplo (3.000+ palavras) que responde "O que é" e cobre superficialmente tudo.
                </p>
            </div>

            <div className="bg-slate-900 border border-indigo-500/30 p-6 rounded-2xl hover:border-indigo-500/50 transition-colors group text-center">
                <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Share2 size={32} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">2. O Aro (Clusters)</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    Os posts satélites. Específicos e focados em cauda longa ("Como fazer X", "Ferramentas para Y").
                </p>
            </div>

            <div className="bg-slate-900 border border-indigo-500/30 p-6 rounded-2xl hover:border-indigo-500/50 transition-colors group text-center">
                <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Link size={32} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">3. Os Raios (Links)</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    Conectam o centro às pontas. <strong>Regra de Ouro:</strong> O Cluster sempre linka de volta para o Pilar (Link Juice).
                </p>
            </div>
        </div>
    </section>

    {/* 4. No Funil de Conteúdo */}
    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-6">O Modelo no Funil</h4>
        <div className="space-y-4">
            <div className="flex gap-4 items-start">
                <div className="w-24 text-xs font-bold text-indigo-400 uppercase shrink-0 mt-1">Topo</div>
                <div className="flex-1">
                    <strong className="text-white block">Consciência (O Pilar)</strong>
                    <p className="text-sm text-white/60">Usuário pesquisa algo genérico: "Como fazer cinema". Cai na sua Pillar Page ("Guia Completo"). Quer visão geral.</p>
                </div>
            </div>
            <div className="flex gap-4 items-start">
                <div className="w-24 text-xs font-bold text-blue-400 uppercase shrink-0 mt-1">Meio/Fundo</div>
                <div className="flex-1">
                    <strong className="text-white block">Consideração (Os Clusters)</strong>
                    <p className="text-sm text-white/60">Usuário pesquisa algo específico: "Melhor lente 50mm". Cai no Cluster (Review). Está próximo da decisão.</p>
                </div>
            </div>
        </div>
    </div>

    {/* 5. Exemplo Prático */}
    <section className="bg-slate-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Target size={150}/></div>
        <h4 className="text-xl font-bold text-white mb-6 relative z-10 flex items-center gap-2">
            <CheckCircle className="text-indigo-400"/> Exemplo Prático: Autoridade em Nutrição
        </h4>
        
        <div className="relative z-10 grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3 mb-4">
                    <Database className="text-indigo-400" size={20} />
                    <h5 className="font-bold text-white">1. Pillar Page (O Cubo)</h5>
                </div>
                <div className="space-y-2 text-sm text-white/70">
                    <p><strong>Título:</strong> "O Guia Definitivo do Jejum Intermitente"</p>
                    <p><strong>Conteúdo:</strong> O que é, tipos (16/8, 5:2), benefícios para saúde, ciência básica. (Visão geral completa).</p>
                </div>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3 mb-4">
                    <Share2 className="text-indigo-400" size={20} />
                    <h5 className="font-bold text-white">2. Cluster Contents (Satélites)</h5>
                </div>
                <ul className="space-y-2 text-sm text-white/70">
                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> "O que quebra o jejum? Café e chá" (Linka para o Guia)</li>
                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> "Jejum Intermitente 16/8: Como começar" (Linka para o Guia)</li>
                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> "Jejum e exercícios: Pode treinar?" (Linka para o Guia)</li>
                </ul>
            </div>
        </div>
        <div className="mt-6 text-sm text-white/60 italic relative z-10 border-t border-white/10 pt-4">
            Resultado: Se alguém pesquisa "café quebra jejum", acha seu post. O Google vê o link para o "Guia Definitivo" e entende que aquele Guia é importante. Com o tempo, o Guia sobe para o 1º lugar na busca genérica.
        </div>
    </section>

    {/* 6. Métricas & Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><BarChart size={18} className="text-emerald-400"/> Métricas de SEO</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Ranking Orgânico</span>
                    <span className="text-emerald-400">Posição Google</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Páginas por Sessão</span>
                    <span className="text-emerald-400">Navegação</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Tempo na Página</span>
                    <span className="text-emerald-400">Retenção</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Links Internos</span>
                    <span className="text-emerald-400">Conexões</span>
                </li>
            </ul>
        </div>

        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-red-400"/> Erros Comuns</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex gap-2"><span className="text-red-400">•</span> Pilar Raso (500 palavras não é um Guia Definitivo).</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> Esquecer os Links (Sem link, a estratégia falha).</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> Canibalização (Cluster repetindo o Pilar, em vez de expandir).</li>
            </ul>
        </div>
    </div>

    {/* 7. Passo a Passo Operacional */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid md:grid-cols-2 gap-4">
             {[
                 "Escolha o tema central que você quer dominar (ex: 'Roteiro').",
                 "Crie a Pillar Page: Texto longo resumindo tudo (Estrutura, Personagem).",
                 "Pesquise palavras-chave para encontrar dúvidas específicas.",
                 "Escreva um artigo separado para cada dúvida (Clusters).",
                 "Em cada artigo, coloque: 'Este artigo faz parte do nosso [Guia Completo]' com link.",
                 "Volte na Pillar Page e linke para os artigos novos conforme publica."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-sm shrink-0">
                         {idx + 1}
                     </div>
                     <p className="text-sm text-white/80">{text}</p>
                 </div>
             ))}
        </div>
    </section>

    {/* 8. Novos Exemplos por Nicho */}
    <section className="bg-slate-900 border border-white/10 rounded-3xl p-8">
        <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Lightbulb className="text-yellow-400" /> Exemplos de Aplicação por Nicho
        </h4>
        <div className="grid md:grid-cols-3 gap-6">
            
            {/* Finanças */}
            <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-colors group">
                <div className="mb-4 pb-4 border-b border-white/10 flex items-center gap-3">
                    <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400"><DollarSign size={20}/></div>
                    <div>
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">Nicho</span>
                        <h5 className="font-bold text-white text-base">Finanças</h5>
                    </div>
                </div>
                <div className="space-y-4">
                    <div>
                        <span className="text-[10px] text-white/40 uppercase font-bold block mb-1">Pillar Page</span>
                        <p className="text-sm text-white/90 font-medium">"Guia Completo para Investir"</p>
                    </div>
                    <div>
                        <span className="text-[10px] text-white/40 uppercase font-bold block mb-2">Clusters (Satélites)</span>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> O que é Tesouro Direto</li>
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> CDB vs Poupança</li>
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> Comprar primeira ação</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Viagens */}
            <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-colors group">
                <div className="mb-4 pb-4 border-b border-white/10 flex items-center gap-3">
                    <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400"><Plane size={20}/></div>
                    <div>
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">Nicho</span>
                        <h5 className="font-bold text-white text-base">Viagem</h5>
                    </div>
                </div>
                <div className="space-y-4">
                    <div>
                        <span className="text-[10px] text-white/40 uppercase font-bold block mb-1">Pillar Page</span>
                        <p className="text-sm text-white/90 font-medium">"Guia Definitivo de Paris"</p>
                    </div>
                    <div>
                        <span className="text-[10px] text-white/40 uppercase font-bold block mb-2">Clusters (Satélites)</span>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> Melhores hotéis</li>
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> Roteiro 3 dias</li>
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> Transporte público</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Tech */}
            <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-colors group">
                <div className="mb-4 pb-4 border-b border-white/10 flex items-center gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Code size={20}/></div>
                    <div>
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">Nicho</span>
                        <h5 className="font-bold text-white text-base">Tecnologia</h5>
                    </div>
                </div>
                <div className="space-y-4">
                    <div>
                        <span className="text-[10px] text-white/40 uppercase font-bold block mb-1">Pillar Page</span>
                        <p className="text-sm text-white/90 font-medium">"Python para Iniciantes"</p>
                    </div>
                    <div>
                        <span className="text-[10px] text-white/40 uppercase font-bold block mb-2">Clusters (Satélites)</span>
                        <ul className="text-xs text-white/60 space-y-2">
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> Como instalar</li>
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> Variáveis e Tipos</li>
                            <li className="flex gap-2"><ArrowRight size={12} className="mt-0.5 text-indigo-400"/> Pandas vs NumPy</li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* Footer */}
    <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/10 space-y-6">
        <div>
            <h5 className="font-bold text-white mb-2 flex items-center gap-2"><GitMerge size={18} className="text-yellow-400"/> Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>Hub and Spoke:</strong> Conceito similar, mas "Hub & Spoke" foca no usuário, "Pillars" foca no robô do Google.</p>
                <p>• <strong>GaryVee:</strong> Use GaryVee para "fatiar" sua Pillar Page e divulgar os Clusters nas redes.</p>
            </div>
        </div>

        <div className="bg-indigo-900/20 p-6 rounded-2xl border border-indigo-500/20 text-center">
            <p className="text-xl font-black text-indigo-200 mb-2">
                "Pillars & Clusters é como escrever um livro no seu site. A Pillar Page é o sumário; os Clusters são os capítulos. O Google adora livros organizados."
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-4">
                Sobrevivência SEO • Autoridade Técnica • Estrutura Lógica
            </p>
        </div>
        
        <p className="text-sm text-white/50 text-center italic">
            Conclusão: Com a IA gerando conteúdo genérico, o Google prioriza quem demonstra estrutura. Isso garante que seu site seja uma enciclopédia viva, não um deserto de posts aleatórios.
        </p>
    </div>

  </div>
);

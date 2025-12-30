import React from 'react';
import { Layers, Share2, Scissors, Repeat, Database, Film, Mic, Grid, AlertTriangle, CheckCircle, ArrowDown, TrendingUp, Target, Zap, Layout, PlayCircle } from 'lucide-react';

export const GaryVee = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="bg-gradient-to-r from-pink-900/40 to-slate-900 p-8 md:p-12 rounded-[2.5rem] border border-pink-500/20 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-10">
        <Layers size={200} />
      </div>
      <div className="relative z-10">
        <h3 className="text-4xl font-black text-white mb-4 tracking-tight">GaryVee Framework</h3>
        <p className="text-xl text-pink-300 font-medium">A Estratégia da Pirâmide Invertida de Conteúdo.</p>
        <p className="text-white/60 mt-4 max-w-2xl leading-relaxed">
            Não crie do zero o tempo todo. Documente. Um conteúdo denso (Pilar) gera dezenas de derivados (Micros), garantindo onipresença digital sem burnout.
        </p>
      </div>
    </div>

    {/* 1. Estrutura: Pilar vs Micro */}
    <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-pink-500/10 rounded-2xl text-pink-400 border border-pink-500/20">
                <Database size={24} />
            </div>
            <div>
                <h4 className="text-2xl font-bold text-white">A Estrutura Central</h4>
                <p className="text-white/50 text-sm">O Núcleo e as Derivações</p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            
            {/* Conteúdo Pilar */}
            <div className="bg-slate-900 border border-pink-500/30 p-8 rounded-3xl relative overflow-hidden group hover:bg-slate-800 transition-colors">
                <div className="absolute top-0 right-0 p-6 opacity-5"><Database size={100} /></div>
                
                <h5 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                    <span className="bg-pink-500 w-3 h-8 rounded-full"></span>
                    Conteúdo Pilar
                </h5>
                <p className="text-xs font-bold text-pink-400 uppercase tracking-widest mb-6">O Núcleo de Valor</p>

                <p className="text-white/70 mb-6 leading-relaxed">
                    A fonte primária. Contém as ideias principais, argumentos, histórias e posicionamento. Tudo o que vem depois já está dentro dele.
                </p>

                <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <strong className="block text-white text-sm mb-2">Características</strong>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 bg-pink-500/20 text-pink-200 text-xs rounded border border-pink-500/20">Longo</span>
                            <span className="px-2 py-1 bg-pink-500/20 text-pink-200 text-xs rounded border border-pink-500/20">Profundo</span>
                            <span className="px-2 py-1 bg-pink-500/20 text-pink-200 text-xs rounded border border-pink-500/20">Opinativo</span>
                            <span className="px-2 py-1 bg-pink-500/20 text-pink-200 text-xs rounded border border-pink-500/20">Evergreen</span>
                        </div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <strong className="block text-white text-sm mb-2 flex items-center gap-2"><Film size={14}/> Exemplos</strong>
                        <ul className="text-xs text-white/60 space-y-1 list-disc list-inside">
                            <li>Podcast (40-90 min)</li>
                            <li>Webinar / Masterclass</li>
                            <li>Palestra ou Aula gravada</li>
                            <li>Artigo extenso</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Conteúdo Micro */}
            <div className="bg-slate-900 border border-blue-500/30 p-8 rounded-3xl relative overflow-hidden group hover:bg-slate-800 transition-colors">
                <div className="absolute top-0 right-0 p-6 opacity-5"><Share2 size={100} /></div>
                
                <h5 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                    <span className="bg-blue-500 w-3 h-8 rounded-full"></span>
                    Conteúdos Micro
                </h5>
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-6">As Derivações</p>

                <p className="text-white/70 mb-6 leading-relaxed">
                    Recortes estratégicos do pilar. Funcionam sozinhos, mas apontam para algo maior. São adaptados nativamente para cada plataforma.
                </p>

                <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <strong className="block text-white text-sm mb-2">Características</strong>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 bg-blue-500/20 text-blue-200 text-xs rounded border border-blue-500/20">Rápido</span>
                            <span className="px-2 py-1 bg-blue-500/20 text-blue-200 text-xs rounded border border-blue-500/20">Nativo</span>
                            <span className="px-2 py-1 bg-blue-500/20 text-blue-200 text-xs rounded border border-blue-500/20">Porta de Entrada</span>
                        </div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <strong className="block text-white text-sm mb-2 flex items-center gap-2"><Grid size={14}/> Exemplos</strong>
                        <ul className="text-xs text-white/60 space-y-1 list-disc list-inside">
                            <li>Reels, Shorts, TikToks</li>
                            <li>Cortes de Podcast</li>
                            <li>Quotes Visuais / Threads</li>
                            <li>Stories com bastidores</li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* 2. Onde Funciona Melhor */}
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-center">
        <div className="p-4 bg-white/10 rounded-full text-white shrink-0">
            <Target size={32} />
        </div>
        <div className="flex-1">
            <h4 className="text-lg font-bold text-white mb-2">Para quem é este modelo?</h4>
            <div className="flex flex-wrap gap-2 mb-2">
                {["Marcas Pessoais", "Educadores", "B2B", "Startups", "Criadores"].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-800 rounded-lg text-xs text-white/70 border border-white/5">{tag}</span>
                ))}
            </div>
            <p className="text-xs text-white/50 italic">
                Funciona especialmente bem quando o conhecimento vem de experiência real, existe ponto de vista claro e o conteúdo não é superficial.
            </p>
        </div>
    </div>

    {/* 3. O Funil de Conteúdo */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-4">O Framework no Funil</h4>
        
        <div className="space-y-4">
            {/* Topo */}
            <div className="bg-gradient-to-r from-blue-900/20 to-transparent border-l-4 border-blue-500 p-6 rounded-r-2xl">
                <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-white text-lg">Topo: Descoberta</h5>
                    <span className="text-xs font-bold bg-blue-500 text-black px-2 py-1 rounded">Microconteúdos</span>
                </div>
                <p className="text-white/70 text-sm mb-4">
                    O público descobre a marca sem esforço. Um corte de 20s com frase forte interrompe o scroll.
                </p>
                <div className="flex gap-4 text-xs text-white/40">
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Alcance</span>
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Atenção</span>
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Primeira Impressão</span>
                </div>
            </div>

            {/* Meio */}
            <div className="bg-gradient-to-r from-purple-900/20 to-transparent border-l-4 border-purple-500 p-6 rounded-r-2xl ml-4 md:ml-8">
                <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-white text-lg">Meio: Nutrição</h5>
                    <span className="text-xs font-bold bg-purple-500 text-black px-2 py-1 rounded">Consumo Recorrente</span>
                </div>
                <p className="text-white/70 text-sm mb-4">
                    Usuário consome vários micros, reconhece padrão e autoridade. Sequências de carrosséis explicam conceitos.
                </p>
                <div className="flex gap-4 text-xs text-white/40">
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Confiança</span>
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Clareza</span>
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Interesse Qualificado</span>
                </div>
            </div>

            {/* Fundo */}
            <div className="bg-gradient-to-r from-emerald-900/20 to-transparent border-l-4 border-emerald-500 p-6 rounded-r-2xl ml-8 md:ml-16">
                <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-white text-lg">Fundo: Conversão (Indireta)</h5>
                    <span className="text-xs font-bold bg-emerald-500 text-black px-2 py-1 rounded">Conteúdo Pilar</span>
                </div>
                <p className="text-white/70 text-sm mb-4">
                    O Pilar prova profundidade. O CTA aparece com naturalidade para baixar material ou entrar em programa.
                </p>
                <div className="flex gap-4 text-xs text-white/40">
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Oferta</span>
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Lead</span>
                    <span className="flex items-center gap-1"><CheckCircle size={12}/> Venda</span>
                </div>
            </div>
        </div>
    </section>

    {/* 4. Exemplo Prático */}
    <section className="bg-slate-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Zap size={150}/></div>
        <h4 className="text-2xl font-bold text-white mb-6 relative z-10">Exemplo Prático: A Matemática da Escala</h4>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            {/* Input */}
            <div className="bg-pink-600 p-6 rounded-2xl text-center w-full md:w-1/3 shadow-lg shadow-pink-900/50">
                <div className="text-xs uppercase font-bold text-white/70 mb-2">Input (Pilar)</div>
                <div className="text-4xl font-black text-white mb-2">1</div>
                <div className="text-sm text-white font-medium">Aula Gravada (60min)</div>
                <p className="text-[10px] text-white/60 mt-2">"Como vender sem parecer anúncio"</p>
            </div>

            <ArrowDown className="text-white/20 rotate-0 md:-rotate-90 shrink-0" size={32} />

            {/* Output */}
            <div className="flex-1 w-full bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="text-xs uppercase font-bold text-white/40 mb-4">Output (Micros)</div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/20 p-3 rounded-lg flex items-center gap-3">
                        <span className="text-xl font-bold text-pink-400">15</span>
                        <span className="text-xs text-white/70">Cortes (Reels/TikTok)</span>
                    </div>
                    <div className="bg-black/20 p-3 rounded-lg flex items-center gap-3">
                        <span className="text-xl font-bold text-blue-400">08</span>
                        <span className="text-xs text-white/70">Carrosséis Conceituais</span>
                    </div>
                    <div className="bg-black/20 p-3 rounded-lg flex items-center gap-3">
                        <span className="text-xl font-bold text-yellow-400">10</span>
                        <span className="text-xs text-white/70">Frases de Impacto</span>
                    </div>
                    <div className="bg-black/20 p-3 rounded-lg flex items-center gap-3">
                        <span className="text-xl font-bold text-purple-400">05</span>
                        <span className="text-xs text-white/70">Stories Bastidores</span>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 text-center text-xs text-white/40">
                    + 1 Artigo Resumo + 1 Newsletter
                </div>
            </div>
        </div>
    </section>

    {/* 5. Métricas e Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp size={20} className="text-emerald-400"/> Métricas Que Importam
            </h4>
            <ul className="space-y-3">
                <li className="bg-emerald-900/10 border border-emerald-500/20 p-3 rounded-xl text-sm text-white/80 flex gap-3">
                    <CheckCircle className="text-emerald-400 shrink-0" size={16} />
                    Retenção dos micros (Watch time)
                </li>
                <li className="bg-emerald-900/10 border border-emerald-500/20 p-3 rounded-xl text-sm text-white/80 flex gap-3">
                    <CheckCircle className="text-emerald-400 shrink-0" size={16} />
                    Cliques/Tráfego para o Pilar
                </li>
                <li className="bg-emerald-900/10 border border-emerald-500/20 p-3 rounded-xl text-sm text-white/80 flex gap-3">
                    <CheckCircle className="text-emerald-400 shrink-0" size={16} />
                    Crescimento de audiência recorrente
                </li>
            </ul>
        </div>

        <div className="space-y-4">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <AlertTriangle size={20} className="text-red-400"/> Erros Comuns
            </h4>
            <ul className="space-y-3">
                <li className="bg-red-900/10 border border-red-500/20 p-3 rounded-xl text-sm text-white/80 flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    Criar pilar fraco e tentar compensar com volume.
                </li>
                <li className="bg-red-900/10 border border-red-500/20 p-3 rounded-xl text-sm text-white/80 flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    Cortes sem contexto ou sem mensagem clara.
                </li>
                <li className="bg-red-900/10 border border-red-500/20 p-3 rounded-xl text-sm text-white/80 flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    Tratar o framework como "hack de algoritmo" e não de marca.
                </li>
            </ul>
        </div>
    </div>

    {/* 6. Passo a Passo Operacional */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
             {[
                 { step: 1, text: "Defina um tema central que gere valor real." },
                 { step: 2, text: "Crie/Grave o conteúdo pilar robusto." },
                 { step: 3, text: "Mapeie os 10-30 insights-chave dentro dele." },
                 { step: 4, text: "Transforme cada insight em microconteúdo." },
                 { step: 5, text: "Adapte a linguagem e formato por plataforma." },
                 { step: 6, text: "Distribua consistentemente por 30 dias." }
             ].map((item) => (
                 <div key={item.step} className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-colors">
                     <span className="text-xs font-bold text-pink-500 uppercase block mb-2">Passo {item.step}</span>
                     <p className="text-sm text-white/80 leading-snug">{item.text}</p>
                 </div>
             ))}
        </div>
    </section>

    {/* 7. Footer: Contexto & Conclusão */}
    <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/10 space-y-6">
        <div>
            <h5 className="font-bold text-white mb-2">Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>Pow Push Pull:</strong> GaryVee é majoritariamente Pow + Pull, com Push no pilar.</p>
                <p>• <strong>Modular Content:</strong> Cada micro funciona como um módulo reutilizável.</p>
            </div>
        </div>

        <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-1 rounded-2xl">
            <div className="bg-slate-900 rounded-xl p-6 text-center">
                <p className="text-xl md:text-2xl font-black text-white mb-2">
                    "O GaryVee Framework não cria mais conteúdo.<br/>
                    Ele faz um conteúdo trabalhar por você."
                </p>
                <p className="text-xs text-white/40 uppercase tracking-widest mt-4">
                    Transforma profundidade em escala • Constrói autoridade • Reduz desperdício
                </p>
            </div>
        </div>
    </div>

  </div>
);

import React from 'react';
import { LayoutGrid, Eye, FileText, Heart, MousePointer2, AlertTriangle, CheckCircle, Box, Repeat, Layers, Cpu, Database, Zap, Puzzle, ArrowRight, Ban, TrendingUp } from 'lucide-react';

export const ModularContent = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-black p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Box size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-700/50 border border-white/20 text-white/80 text-xs font-bold uppercase tracking-wider mb-4">
          Eficiência & Escala
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Modular Content Framework
        </h3>
        <p className="text-xl text-slate-300 max-w-2xl font-medium leading-relaxed">
            A Estratégia "Lego": Escala, Personalização e Eficiência Operacional.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <LayoutGrid className="text-blue-400" /> O que é?
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Uma abordagem de produção que trata o conteúdo não como peças finais rígidas, mas como um conjunto de blocos intercambiáveis. Imagine uma caixa de Lego: com as mesmas peças, você monta um carro, um castelo ou um robô.
            </p>
            <div className="bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-xl">
                <p className="text-xs text-blue-200 font-medium italic">
                    "Crie componentes, não campanhas finais."
                </p>
            </div>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><Repeat size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10">
                <AlertTriangle className="text-red-400" /> Problemas Resolvidos
            </h4>
            <ul className="space-y-3 text-sm text-white/70 relative z-10">
                <li className="flex gap-2 items-start">
                    <span className="text-red-400 font-bold">• Gargalo de Escala:</span> Criar 3 campanhas do zero para 3 públicos é lento e caro.
                </li>
                <li className="flex gap-2 items-start">
                    <span className="text-red-400 font-bold">• Fadiga de Criativo:</span> Quando a audiência cansa da imagem, você não precisa refazer tudo, só troca o bloco "Imagem".
                </li>
            </ul>
        </div>
    </section>

    {/* 2. Estrutura (Os Átomos) */}
    <section className="space-y-8">
         <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                <Database size={24} className="text-purple-400"/>
            </div>
            <div>
                <h4 className="text-2xl font-bold text-white">4.1 Os Módulos (Átomos)</h4>
                <p className="text-white/50 text-sm">Blocos padronizados prontos para montagem.</p>
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-slate-900 border border-blue-500/30 p-6 rounded-2xl text-center group hover:bg-slate-800 transition-colors">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Eye size={24} />
                </div>
                <h5 className="font-bold text-white mb-1">Visual</h5>
                <p className="text-xs text-white/50">Fotos, vídeos, gráficos de fundo.</p>
            </div>

            <div className="bg-slate-900 border border-yellow-500/30 p-6 rounded-2xl text-center group hover:bg-slate-800 transition-colors">
                <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center text-yellow-400 mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <FileText size={24} />
                </div>
                <h5 className="font-bold text-white mb-1">Texto</h5>
                <p className="text-xs text-white/50">Headlines, benefícios, descrições.</p>
            </div>

            <div className="bg-slate-900 border border-pink-500/30 p-6 rounded-2xl text-center group hover:bg-slate-800 transition-colors">
                <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-400 mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Heart size={24} />
                </div>
                <h5 className="font-bold text-white mb-1">Confiança</h5>
                <p className="text-xs text-white/50">Depoimentos, logos, prêmios.</p>
            </div>

            <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-2xl text-center group hover:bg-slate-800 transition-colors">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <MousePointer2 size={24} />
                </div>
                <h5 className="font-bold text-white mb-1">Ação</h5>
                <p className="text-xs text-white/50">Botões, links, chamadas (CTAs).</p>
            </div>
        </div>
    </section>

    {/* 3. A Montagem & Onde Funciona */}
    <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Layers className="text-blue-400" /> A Montagem & Aplicação
        </h4>
        
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <h5 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/10 pb-2">Regras de Negócio</h5>
                <p className="text-sm text-white/70">
                    A mágica acontece na combinação. Você define regras lógicas:
                </p>
                <div className="bg-black/30 p-4 rounded-xl border border-blue-500/20">
                    <p className="text-sm text-blue-200 leading-relaxed font-medium">
                        "Se o usuário identificado for um <span className="text-white font-bold">Diretor de Marketing</span>, o sistema deve montar o anúncio usando o <span className="text-white font-bold">Texto B (Foco em ROI)</span> e o <span className="text-white font-bold">Visual A (Corporativo)</span>."
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                <h5 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/10 pb-2">Onde Funciona Melhor</h5>
                <ul className="space-y-2 text-sm text-white/70">
                    <li className="flex gap-2"><CheckCircle size={14} className="text-emerald-400 mt-0.5"/> <strong>Automação (CRM):</strong> E-mails dinâmicos.</li>
                    <li className="flex gap-2"><CheckCircle size={14} className="text-emerald-400 mt-0.5"/> <strong>Ads Dinâmicos (DCO):</strong> Meta/Google testando combinações.</li>
                    <li className="flex gap-2"><CheckCircle size={14} className="text-emerald-400 mt-0.5"/> <strong>Landing Pages:</strong> Prova social adaptável à origem do tráfego.</li>
                </ul>
            </div>
        </div>
    </div>

    {/* 4. Exemplo Prático Visual */}
    <section className="bg-slate-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Zap size={150}/></div>
        <h4 className="text-xl font-bold text-white mb-6 relative z-10 flex items-center gap-2">
            <Box className="text-yellow-400"/> Exemplo Prático: Lançamento "A Arte da Cor"
        </h4>
        
        <div className="relative z-10 grid gap-8">
            
            {/* Os Módulos (Input) */}
            <div className="space-y-2">
                <span className="text-xs uppercase font-bold text-white/40">1. Os Módulos Criados (Assets)</span>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
                    <div className="bg-red-500/20 border border-red-500/50 p-2 rounded text-center">
                        <span className="block text-[10px] font-bold text-red-300">GANCHO A</span>
                        <span className="text-[9px] text-white/60">"Erro na pele"</span>
                    </div>
                    <div className="bg-red-500/20 border border-red-500/50 p-2 rounded text-center">
                        <span className="block text-[10px] font-bold text-red-300">GANCHO B</span>
                        <span className="text-[9px] text-white/60">"Estética Hollywood"</span>
                    </div>
                    <div className="bg-blue-500/20 border border-blue-500/50 p-2 rounded text-center">
                        <span className="block text-[10px] font-bold text-blue-300">CONTEÚDO C</span>
                        <span className="text-[9px] text-white/60">Tutorial Técnico</span>
                    </div>
                    <div className="bg-blue-500/20 border border-blue-500/50 p-2 rounded text-center">
                        <span className="block text-[10px] font-bold text-blue-300">CONTEÚDO D</span>
                        <span className="text-[9px] text-white/60">Análise Teórica</span>
                    </div>
                    <div className="bg-green-500/20 border border-green-500/50 p-2 rounded text-center">
                        <span className="block text-[10px] font-bold text-green-300">OFERTA E</span>
                        <span className="text-[9px] text-white/60">Desconto 50%</span>
                    </div>
                    <div className="bg-green-500/20 border border-green-500/50 p-2 rounded text-center">
                        <span className="block text-[10px] font-bold text-green-300">OFERTA F</span>
                        <span className="text-[9px] text-white/60">Bônus LUTs</span>
                    </div>
                </div>
            </div>

            <div className="flex justify-center"><ArrowRight className="rotate-90 text-white/20"/></div>

            {/* A Montagem (Output) */}
            <div className="space-y-2">
                <span className="text-xs uppercase font-bold text-white/40">2. A Montagem Final (Personalização)</span>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                        <div>
                            <strong className="text-white text-sm block">Público: Iniciante (Instagram)</strong>
                            <p className="text-xs text-white/50">Foco em erro comum + prática + bônus fácil.</p>
                        </div>
                        <div className="flex gap-1">
                            <div className="w-6 h-6 bg-red-500 rounded text-[10px] flex items-center justify-center font-bold text-black">A</div>
                            <div className="text-white/20">+</div>
                            <div className="w-6 h-6 bg-blue-500 rounded text-[10px] flex items-center justify-center font-bold text-black">C</div>
                            <div className="text-white/20">+</div>
                            <div className="w-6 h-6 bg-green-500 rounded text-[10px] flex items-center justify-center font-bold text-black">F</div>
                        </div>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                        <div>
                            <strong className="text-white text-sm block">Público: Cinéfilo (YouTube)</strong>
                            <p className="text-xs text-white/50">Foco em desejo + teoria + desconto.</p>
                        </div>
                        <div className="flex gap-1">
                            <div className="w-6 h-6 bg-red-500 rounded text-[10px] flex items-center justify-center font-bold text-black">B</div>
                            <div className="text-white/20">+</div>
                            <div className="w-6 h-6 bg-blue-500 rounded text-[10px] flex items-center justify-center font-bold text-black">D</div>
                            <div className="text-white/20">+</div>
                            <div className="w-6 h-6 bg-green-500 rounded text-[10px] flex items-center justify-center font-bold text-black">E</div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* 5. Métricas & Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-emerald-400"/> Métricas de Eficiência</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Performance por Módulo</span>
                    <span className="text-emerald-400">Qual Headline vence?</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Velocidade de Produção</span>
                    <span className="text-emerald-400">Tempo economizado</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Taxa de Reutilização</span>
                    <span className="text-emerald-400">Asset Recycling</span>
                </li>
            </ul>
        </div>

        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><Puzzle size={18} className="text-red-400"/> Erros Comuns</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Frankenstein:</strong> Módulos que não conversam visualmente.</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Genérico Demais:</strong> Perder a personalidade para "encaixar" em tudo.</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Caos de Arquivos:</strong> Falta de organização de pastas.</li>
            </ul>
        </div>
    </div>

    {/* 6. Passo a Passo Operacional */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
             {[
                 "Crie uma pasta chamada 'Assets'. Não comece pelo post final.",
                 "Escreva 3 variações de texto para o mesmo assunto.",
                 "Separe 3 fundos limpos (vídeo/foto) sem texto em cima.",
                 "Exporte elementos gráficos (botões, setas) em PNG transparente.",
                 "Vá para a edição e monte as combinações.",
                 "Exporte as versões e teste qual combinação vence."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl hover:bg-white/10 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center font-bold text-sm shrink-0 mb-3">
                         {idx + 1}
                     </div>
                     <p className="text-xs text-white/80 leading-relaxed">{text}</p>
                 </div>
             ))}
        </div>
    </section>

    {/* 7. Footer & AI Future */}
    <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/10 space-y-6">
        
        <div>
            <h5 className="font-bold text-white mb-2">Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>GaryVee:</strong> O Modular Content é a "tecnologia" que viabiliza a escala do GaryVee.</p>
                <p>• <strong>Smart Content:</strong> Ajuda na etapa de Distribuição, permitindo testes A/B granulares.</p>
            </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-1 rounded-2xl">
            <div className="bg-slate-900 rounded-xl p-6 text-center">
                <div className="flex justify-center mb-4 text-purple-300"><Cpu size={32} /></div>
                <p className="text-xl font-black text-white mb-2">
                    "Modular Content é parar de cozinhar pratos feitos e começar a preparar ingredientes num buffet."
                </p>
                <p className="text-sm text-white/70 mt-4 leading-relaxed max-w-2xl mx-auto">
                    <strong>Conclusão IA Ready:</strong> Este é o modelo do futuro. A Inteligência Artificial vai pegar os módulos que você criou e montar a versão perfeita para cada usuário individualmente em tempo real. Quem aprende a pensar em "blocos" hoje, liderará amanhã.
                </p>
            </div>
        </div>
    </div>

  </div>
);

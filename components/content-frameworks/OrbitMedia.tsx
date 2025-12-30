import React from 'react';
import { Globe, Handshake, FileText, MousePointer2, Building2, Search, TrendingUp, AlertTriangle, ListOrdered, UserPlus, CheckCircle, ArrowRight, Share2, Lightbulb, Link } from 'lucide-react';

export const OrbitMedia = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-cyan-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-cyan-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Globe size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-200 text-xs font-bold uppercase tracking-wider mb-4">
          B2B & Alta Autoridade
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Orbit Media’s Framework
        </h3>
        <p className="text-xl text-cyan-200/80 max-w-2xl font-medium leading-relaxed">
            Otimização e Influência. Não é sobre entreter massas no TikTok, é sobre ser a "melhor resposta da internet" para um diretor de empresa.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Building2 className="text-cyan-400" /> O Modelo B2B
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Uma estratégia focada no mercado B2B e serviços de alto valor. Diferente do "hype" social, prioriza a <strong>longevidade</strong>, a <strong>autoridade técnica</strong> e a <strong>encontrabilidade (SEO)</strong>. Opera na interseção entre ser encontrado no Google e ser validado por experts.
            </p>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><AlertTriangle size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10">
                <TrendingUp className="text-red-400" /> O Problema Resolvido
            </h4>
            <ul className="space-y-3 text-sm text-white/70 relative z-10">
                <li className="flex gap-2 items-start">
                    <span className="text-red-400 font-bold">•</span>
                    <span><strong>Ciclos longos:</strong> O cliente demora meses para decidir.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <span className="text-red-400 font-bold">•</span>
                    <span><strong>Ceticismo:</strong> O comprador é técnico e não cai em papo de vendedor.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <span className="text-red-400 font-bold">•</span>
                    <span><strong>Tráfego ruim:</strong> Muita gente visita, mas ninguém tem budget.</span>
                </li>
            </ul>
        </div>
    </section>

    {/* 2. Filosofia Central */}
    <div className="bg-cyan-900/20 border border-cyan-500/20 p-8 rounded-3xl text-center relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-2">"Seja a melhor resposta da internet.<br/>E não fale sozinho."</h3>
            <p className="text-cyan-200/60 text-sm mt-4 max-w-2xl mx-auto">
                No B2B, confiança é moeda. Para gerar confiança, você precisa de <strong>Conteúdo Profundo</strong> (mostrar que sabe mais) e <strong>Prova Social</strong> (mostrar que experts te respeitam).
            </p>
        </div>
    </div>

    {/* 3. Estrutura do Framework */}
    <section className="space-y-8">
         <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-400 border border-cyan-500/20">
                <FileText size={24} />
            </div>
            <div>
                <h4 className="text-2xl font-bold text-white">Os 3 Componentes de Densidade</h4>
                <p className="text-white/50 text-sm">Este modelo se baseia em componentes de alta densidade e conversão direta.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            {/* Power Pages */}
            <div className="bg-slate-900 border border-cyan-500/30 p-6 rounded-2xl hover:border-cyan-500/50 transition-colors group">
                <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                    <Handshake size={24} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">1. Power Pages</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    Em vez de 10 posts rasos, cria-se um guia definitivo ou pesquisa original.
                </p>
                <div className="bg-cyan-900/20 p-3 rounded-lg border border-cyan-500/20 text-xs text-cyan-200">
                    <strong>O Pulo do Gato:</strong> Inclua citações de outros especialistas. Eles compartilharão o conteúdo, emprestando autoridade.
                </div>
            </div>

            {/* SEO */}
            <div className="bg-slate-900 border border-blue-500/30 p-6 rounded-2xl hover:border-blue-500/50 transition-colors group">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                    <Search size={24} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">2. Otimização (SEO)</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    Todo conteúdo é construído para durar anos. Foco em palavras-chave de dor técnica.
                </p>
                <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-500/20 text-xs text-blue-200">
                    <strong>Exemplo:</strong> "Melhor software de gestão para indústria têxtil".
                </div>
            </div>

            {/* Conversão */}
            <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-2xl hover:border-emerald-500/50 transition-colors group">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                    <MousePointer2 size={24} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">3. Conversão Direta</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    O conteúdo educativo serve como ponte direta para Páginas de Vendas (Service Pages).
                </p>
                <div className="bg-emerald-900/20 p-3 rounded-lg border border-emerald-500/20 text-xs text-emerald-200">
                    <strong>CTA:</strong> "Nós somos experts nisso. Veja nossos serviços aqui."
                </div>
            </div>
        </div>
    </section>

    {/* 4. O Funil B2B */}
    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-6">O Orbit Media no Funil</h4>
        <div className="space-y-4">
            <div className="flex gap-4 items-start">
                <div className="w-24 text-xs font-bold text-cyan-400 uppercase shrink-0 mt-1">Topo</div>
                <div className="flex-1">
                    <strong className="text-white block">Descoberta via Pesquisa</strong>
                    <p className="text-sm text-white/60">O cliente pesquisa uma dor técnica no Google. Encontra sua "Power Page" otimizada.</p>
                </div>
            </div>
            <div className="flex gap-4 items-start">
                <div className="w-24 text-xs font-bold text-blue-400 uppercase shrink-0 mt-1">Meio</div>
                <div className="flex-1">
                    <strong className="text-white block">Validação via Influência</strong>
                    <p className="text-sm text-white/60">Ele vê gráficos, dados e citações de outros líderes. Pensa: "Essa empresa entende do assunto".</p>
                </div>
            </div>
            <div className="flex gap-4 items-start">
                <div className="w-24 text-xs font-bold text-emerald-400 uppercase shrink-0 mt-1">Fundo</div>
                <div className="flex-1">
                    <strong className="text-white block">Conversão Direta</strong>
                    <p className="text-sm text-white/60">Ligação direta. O artigo termina com um link para orçamento ou "Fale com um consultor".</p>
                </div>
            </div>
        </div>
    </div>

    {/* 5. Exemplo Prático */}
    <section className="bg-slate-900 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><UserPlus size={150}/></div>
        <h4 className="text-xl font-bold text-white mb-6 relative z-10 flex items-center gap-2">
            <CheckCircle className="text-cyan-400"/> Exemplo Prático: Consultoria de Cibersegurança
        </h4>
        
        <div className="relative z-10 grid md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-4">
                <div>
                    <span className="text-xs text-cyan-400 font-bold uppercase">Tática</span>
                    <p className="text-white">Criar o "Relatório Anual de Ameaças Digitais no Varejo".</p>
                </div>
                <div>
                    <span className="text-xs text-cyan-400 font-bold uppercase">Execução (Influência)</span>
                    <p className="text-white">Entrevistar 5 Diretores de TI de grandes varejistas e colocar as aspas deles.</p>
                </div>
                <div>
                    <span className="text-xs text-cyan-400 font-bold uppercase">Otimização</span>
                    <p className="text-white">Focar na palavra-chave "Segurança de dados para e-commerce".</p>
                </div>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <span className="text-xs text-emerald-400 font-bold uppercase mb-2 block">Resultado</span>
                <ul className="space-y-2 text-white/70">
                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> Os 5 diretores compartilham no LinkedIn.</li>
                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> O Google indexa o relatório no topo.</li>
                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> Leads qualificados pedem Pentest (Orçamento).</li>
                </ul>
            </div>
        </div>
    </section>

    {/* 6. Métricas & Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-emerald-400"/> Métricas de Qualidade</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Backlinks (Autoridade)</span>
                    <span className="text-emerald-400">Alta</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Tráfego Orgânico (Google)</span>
                    <span className="text-emerald-400">Constante</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Taxa de Conversão</span>
                    <span className="text-emerald-400">Qualificada</span>
                </li>
            </ul>
        </div>

        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-red-400"/> Erros Comuns</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex gap-2"><span className="text-red-400">•</span> Escrever sozinho (perde distribuição dos experts).</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> Conteúdo Raso (500 palavras não ensinam nada).</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> Esquecer o Link de Venda no final.</li>
            </ul>
        </div>
    </div>

    {/* 7. Passo a Passo Operacional */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid gap-3">
             {[
                 "Pesquise uma dúvida difícil que seu cliente tem e ninguém respondeu bem.",
                 "Liste 3 a 5 especialistas/parceiros que poderiam opinar.",
                 "Mande um e-mail: 'Estou escrevendo sobre X, posso incluir uma frase sua?'",
                 "Escreva o conteúdo mais completo do mercado (dados, gráficos).",
                 "Otimize para a palavra-chave principal.",
                 "Publique e peça para os especialistas compartilharem.",
                 "Linke internamente para sua página de serviço."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold text-sm shrink-0">
                         {idx + 1}
                     </div>
                     <p className="text-sm text-white/80">{text}</p>
                 </div>
             ))}
        </div>
    </section>

    {/* 8. Footer */}
    <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/10 space-y-6">
        <div>
            <h5 className="font-bold text-white mb-2 flex items-center gap-2"><Link size={18} className="text-yellow-400"/> Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>Content Pillars:</strong> Adiciona a camada de "Influência/Colaboração" aos pilares.</p>
                <p>• <strong>Smart Content:</strong> Excelente tática para preencher a estratégia B2B.</p>
            </div>
        </div>

        <div className="bg-cyan-900/20 p-6 rounded-2xl border border-cyan-500/20 text-center">
            <p className="text-xl font-black text-cyan-200 mb-2">
                "Não é sobre gritar mais alto nas redes sociais. É sobre construir a biblioteca onde o seu cliente vai estudar antes de comprar."
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-4">
                Alto ROI • Ativo Proprietário • Vendas Recorrentes
            </p>
        </div>
        
        <p className="text-sm text-white/50 text-center italic">
            Conclusão: Quem domina este framework para de depender do algoritmo do Instagram e constrói um ativo que gera vendas mesmo enquanto a equipe dorme.
        </p>
    </div>

  </div>
);

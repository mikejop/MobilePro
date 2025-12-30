import React from 'react';
import { Minimize2, ArrowRight, AlertTriangle, Zap, CheckCircle, Clock, FileText, ShoppingBag, Briefcase, Mail, TrendingUp, Scissors, Layout, Target } from 'lucide-react';

export const BLUF = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-yellow-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-yellow-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Minimize2 size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-200 text-xs font-bold uppercase tracking-wider mb-4">
          Comunicação Executiva & Vendas
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            BLUF: Bottom Line Up Front
        </h3>
        <p className="text-xl text-yellow-200/80 max-w-2xl font-medium leading-relaxed">
            A Conclusão Primeiro: Comunicação para Quem Não Tem Tempo a Perder.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <FileText className="text-yellow-400" /> O que é?
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Uma técnica de comunicação militar e executiva que se traduz como: <strong>entregue a informação mais valiosa, a conclusão ou a oferta na primeira frase.</strong>
            </p>
            <p className="text-white/70 leading-relaxed text-sm">
                Ao contrário do Storytelling tradicional que constrói suspense, o BLUF mata o suspense imediatamente. É a técnica da "Inversão da Pirâmide".
            </p>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><Clock size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10">
                <AlertTriangle className="text-red-400" /> O Problema: Enterrar a Oferta
            </h4>
            <div className="relative z-10 space-y-3 text-sm text-white/70">
                <p>Combate a "Fadiga de Atenção" e o fenômeno "TL;DR" (Muito longo, não li).</p>
                <div className="bg-red-900/20 p-3 rounded-lg border border-red-500/20 text-red-200 text-xs">
                    <strong>Exemplo de Fracasso:</strong> Começar um e-mail de venda falando sobre "a brisa da primavera" e só avisar da promoção no 5º parágrafo. O cliente fecha antes de ler.
                </div>
            </div>
        </div>
    </section>

    {/* 2. Filosofia Central & Estrutura Visual */}
    <div className="bg-gradient-to-r from-yellow-900/20 to-slate-900 border border-yellow-500/20 p-8 rounded-3xl text-center relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-6">"Clareza vale mais que mistério."</h3>
            
            <div className="space-y-6 max-w-3xl mx-auto mt-8">
                {/* Visual da Pirâmide Invertida */}
                <div className="flex flex-col gap-2">
                    {/* Level 1 */}
                    <div className="bg-yellow-500 text-slate-900 font-bold p-4 rounded-xl shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                        <span className="text-xs uppercase tracking-widest block mb-1 opacity-70">1. The BLUF</span>
                        A Conclusão / Oferta / Decisão Necessária
                    </div>
                    {/* Level 2 */}
                    <div className="bg-yellow-500/20 text-yellow-100 p-3 rounded-xl mx-4 border border-yellow-500/30">
                        <span className="text-[10px] uppercase tracking-widest block mb-1 opacity-50">2. O Contexto (So What?)</span>
                        Por que isso é relevante agora?
                    </div>
                    {/* Level 3 */}
                    <div className="bg-white/5 text-white/50 p-2 rounded-xl mx-8 border border-white/5 text-xs">
                        <span className="text-[9px] uppercase tracking-widest block mb-1 opacity-30">3. Os Detalhes</span>
                        Dados técnicos, regras, evidências.
                    </div>
                </div>
            </div>
        </div>
    </div>

    {/* 3. Onde Funciona Melhor */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white flex items-center gap-2">
            <Zap className="text-yellow-400"/> Onde Funciona Melhor
        </h4>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
                <h5 className="font-bold text-white mb-2 flex items-center gap-2"><Mail size={16} className="text-yellow-400"/> E-mail Marketing de Oferta</h5>
                <p className="text-sm text-white/60">Onde a taxa de abertura é rápida e a decisão precisa ser imediata.</p>
            </div>
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
                <h5 className="font-bold text-white mb-2 flex items-center gap-2"><Layout size={16} className="text-yellow-400"/> Landing Pages</h5>
                <p className="text-sm text-white/60">A "promessa" deve estar no topo da página (Above the Fold).</p>
            </div>
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
                <h5 className="font-bold text-white mb-2 flex items-center gap-2"><Target size={16} className="text-yellow-400"/> Anúncios de Retargeting</h5>
                <p className="text-sm text-white/60">Para pessoas que já conhecem a marca e só precisam de um empurrão.</p>
            </div>
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
                <h5 className="font-bold text-white mb-2 flex items-center gap-2"><Briefcase size={16} className="text-yellow-400"/> Relatórios Consultivos</h5>
                <p className="text-sm text-white/60">Executivos odeiam ler relatórios longos sem saber a conclusão antes.</p>
            </div>
        </div>
    </section>

    {/* 4. Exemplos Práticos Comparativos */}
    <section className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <CheckCircle className="text-yellow-400"/> Exemplos Práticos: Antes e Depois
        </h4>
        
        <div className="space-y-8">
            
            {/* Cenario A */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-pink-400 font-bold border-b border-white/10 pb-2">
                    <ShoppingBag size={18}/> Cenário A: Comércio de Roupas
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-red-900/10 border border-red-500/20 p-4 rounded-xl opacity-70">
                        <strong className="text-red-400 text-xs uppercase block mb-2">Sem BLUF (Errado)</strong>
                        <p className="text-xs text-white/60 italic">"Olá! Nossa, como o ano passou rápido... com a chegada do fim do ano, a gente pensa em renovar as energias... (3 parágrafos depois)... por isso estamos com desconto."</p>
                    </div>
                    <div className="bg-green-900/10 border border-green-500/20 p-4 rounded-xl">
                        <strong className="text-green-400 text-xs uppercase block mb-2">Com BLUF (Certo)</strong>
                        <p className="text-sm text-white font-medium mb-1">Assunto: Tudo com 60% OFF - Só até amanhã.</p>
                        <p className="text-xs text-white/80">"Queima total de estoque. Todas as peças da coleção de inverno pela metade do preço. Link abaixo."</p>
                    </div>
                </div>
            </div>

            {/* Cenario B */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-blue-400 font-bold border-b border-white/10 pb-2">
                    <Briefcase size={18}/> Cenário B: Consultoria Empresarial
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-red-900/10 border border-red-500/20 p-4 rounded-xl opacity-70">
                        <strong className="text-red-400 text-xs uppercase block mb-2">Sem BLUF (Errado)</strong>
                        <p className="text-xs text-white/60 italic">"Prezado Diretor, analisamos diversas métricas do seu fluxo de caixa, olhamos entradas, saídas... (na página 10)... concluímos que você pode economizar."</p>
                    </div>
                    <div className="bg-green-900/10 border border-green-500/20 p-4 rounded-xl">
                        <strong className="text-green-400 text-xs uppercase block mb-2">Com BLUF (Certo)</strong>
                        <p className="text-sm text-white font-medium mb-1">Título: Recomendação: Troca imediata de fornecedor para economia de R$ 15k/mês.</p>
                        <p className="text-xs text-white/80">"Identificamos que o atual cobra 20% acima do mercado. Veja os dados abaixo."</p>
                    </div>
                </div>
            </div>

             {/* Cenario C */}
             <div className="space-y-4">
                <div className="flex items-center gap-2 text-orange-400 font-bold border-b border-white/10 pb-2">
                    <ShoppingBag size={18}/> Cenário C: Delivery (Push Notification)
                </div>
                <div className="bg-green-900/10 border border-green-500/20 p-4 rounded-xl">
                    <strong className="text-green-400 text-xs uppercase block mb-2">Com BLUF (Certo)</strong>
                    <p className="text-sm text-white font-bold">"Fome? Burger Duplo + Refri por R$ 29,90. O motoboy sai em 20 min. Peça agora."</p>
                </div>
            </div>

        </div>
    </section>

    {/* 5. Métricas & Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-yellow-400"/> Métricas de Conversão</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Taxa de Conversão</span>
                    <span className="text-yellow-400">Vendas subiram?</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>CTR (Cliques)</span>
                    <span className="text-yellow-400">Clicaram rápido?</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Tempo de Leitura Baixo</span>
                    <span className="text-emerald-400">Bom sinal (leu, entendeu, comprou)</span>
                </li>
            </ul>
        </div>

        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-red-400"/> Erros Comuns</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Ser Rude:</strong> Confundir ser direto com ser mal-educado.</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Cliente Frio:</strong> Dizer "Compre Agora" para quem não te conhece (fuga).</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Spoilers:</strong> Estragar piadas ou histórias emocionais.</li>
            </ul>
        </div>
    </div>

    {/* 6. Operacionalização */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid md:grid-cols-2 gap-4">
             {[
                 "Escreva seu texto de venda ou e-mail normalmente.",
                 "Identifique a informação mais importante (geralmente está no último parágrafo).",
                 "Recorte esse último parágrafo (A Conclusão).",
                 "Cole ele na primeira linha.",
                 "Ajuste os conectivos ('Sendo assim') para fazer sentido no início.",
                 "Apague as introduções longas ('Espero que você esteja bem...')."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-300 flex items-center justify-center font-bold text-sm shrink-0">
                         {idx + 1}
                     </div>
                     <p className="text-sm text-white/80">{text}</p>
                 </div>
             ))}
        </div>
    </section>

    {/* 7. Footer */}
    <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/10 space-y-6">
        
        <div>
            <h5 className="font-bold text-white mb-2">Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>Pow Push Pull:</strong> O BLUF é a técnica de escrita perfeita para a fase 'Pull' (Venda).</p>
                <p>• <strong>Audience Needs:</strong> Atende à Necessidade Funcional (pressa) e Financeira (oferta clara).</p>
            </div>
        </div>

        <div className="bg-yellow-900/20 p-6 rounded-2xl border border-yellow-500/20 text-center">
            <div className="flex justify-center mb-4"><Scissors className="text-yellow-400" size={32}/></div>
            <p className="text-xl font-black text-yellow-100 mb-2">
                "Se o prédio está pegando fogo, você não começa gritando 'olha a fumaça cinza', você grita 'FOGO!'. Se a oferta é boa, grite a oferta primeiro."
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-4">
                Respeito • Agilidade • Conversão
            </p>
        </div>
        
        <p className="text-sm text-white/50 text-center italic">
            Conclusão: O BLUF é a ferramenta de respeito ao cliente ocupado. Em um mundo com 5.000 anúncios por dia, quem vai direto ao ponto ganha a preferência.
        </p>
    </div>

  </div>
);
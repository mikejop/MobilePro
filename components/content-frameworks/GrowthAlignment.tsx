import React from 'react';
import { Rocket, Users, Target, Filter, BarChart2, AlertTriangle, CheckCircle, DollarSign, MousePointer2, Phone, Briefcase, GitMerge, HelpCircle } from 'lucide-react';

export const GrowthAlignment = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-red-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-red-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Target size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-200 text-xs font-bold uppercase tracking-wider mb-4">
          Estratégia Comercial
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Growth Model Alignment
        </h3>
        <p className="text-xl text-red-200/80 max-w-2xl font-medium leading-relaxed">
            A Sincronia Perfeita: Ajustando o Conteúdo ao Motor de Vendas.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Briefcase className="text-red-400" /> O que é?
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Uma estratégia que dita que o seu conteúdo deve ser subordinado à forma como a sua empresa ganha dinheiro. Ele divide o mundo em dois grandes modelos:
            </p>
            <ul className="space-y-3 text-sm text-white/60 mt-2">
                <li className="flex gap-2 items-start">
                    <Rocket size={16} className="text-purple-400 mt-0.5 shrink-0"/>
                    <span><strong>Product-Led (PLG):</strong> O produto se vende sozinho (ex: Netflix, Canva). Foco no usuário final.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <Users size={16} className="text-blue-400 mt-0.5 shrink-0"/>
                    <span><strong>Sales-Led (SLG):</strong> Exige negociação humana (ex: Agências, Consultoria). Foco no decisor.</span>
                </li>
            </ul>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><AlertTriangle size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10">
                <AlertTriangle className="text-yellow-400" /> O Problema: Dissonância
            </h4>
            <div className="relative z-10 space-y-3 text-sm text-white/70">
                <p>Se você usa o conteúdo errado para o modelo errado, cria atrito e perde a venda.</p>
                <ul className="space-y-2">
                    <li className="flex gap-2 items-start">
                        <span className="text-red-400 font-bold">• Erro no PLG:</span> Forçar "Agendar Reunião" para vender um app de R$ 20,00.
                    </li>
                    <li className="flex gap-2 items-start">
                        <span className="text-red-400 font-bold">• Erro no SLG:</span> Botão "Comprar Agora" para um serviço de R$ 50.000,00.
                    </li>
                </ul>
            </div>
        </div>
    </section>

    {/* 2. Filosofia Central */}
    <div className="bg-red-900/20 border border-red-500/20 p-8 rounded-3xl text-center relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-2">"A forma segue a função.<br/>O conteúdo deve facilitar o próximo passo."</h3>
            <p className="text-red-200/60 text-sm mt-4 max-w-2xl mx-auto">
                Se o produto é fácil (PLG), o conteúdo deve ser técnico e prático ("Como fazer"). Se é complexo (SLG), deve ser persuasivo e focado em valor ("Por que investir").
            </p>
        </div>
    </div>

    {/* 3. Estrutura Comparativa (PLG vs SLG) */}
    <section className="grid md:grid-cols-2 gap-6">
        
        {/* PLG Card */}
        <div className="bg-slate-900 border border-purple-500/30 p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10"><Rocket size={120} /></div>
            <h4 className="text-2xl font-bold text-purple-400 mb-2">Product-Led (PLG)</h4>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-6">Guiado pelo Produto</p>
            
            <div className="space-y-6 relative z-10">
                <div>
                    <span className="text-xs text-purple-300 font-bold uppercase block mb-1">Foco do Conteúdo</span>
                    <p className="text-sm text-white/80">Utilitário, "Self-Service", Tutoriais Rápidos. O produto ensina.</p>
                </div>
                <div>
                    <span className="text-xs text-purple-300 font-bold uppercase block mb-1">Objetivo</span>
                    <p className="text-sm text-white/80">"Time to Value". Fazer o usuário experimentar logo.</p>
                </div>
                <div className="bg-purple-500/10 p-3 rounded-xl border border-purple-500/20">
                    <span className="text-xs text-purple-300 font-bold uppercase block mb-1">Call to Action (CTA)</span>
                    <div className="flex gap-2">
                        <span className="px-2 py-1 bg-purple-500 text-white text-xs font-bold rounded">Comece Grátis</span>
                        <span className="px-2 py-1 bg-purple-500 text-white text-xs font-bold rounded">Baixe Agora</span>
                    </div>
                </div>
            </div>
        </div>

        {/* SLG Card */}
        <div className="bg-slate-900 border border-blue-500/30 p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10"><Users size={120} /></div>
            <h4 className="text-2xl font-bold text-blue-400 mb-2">Sales-Led (SLG)</h4>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-6">Guiado por Vendas</p>
            
            <div className="space-y-6 relative z-10">
                <div>
                    <span className="text-xs text-blue-300 font-bold uppercase block mb-1">Foco do Conteúdo</span>
                    <p className="text-sm text-white/80">Estudos de Caso, ROI, Autoridade, Whitepapers.</p>
                </div>
                <div>
                    <span className="text-xs text-blue-300 font-bold uppercase block mb-1">Objetivo</span>
                    <p className="text-sm text-white/80">Gerar Lead Qualificado (MQL) para humanos abordarem.</p>
                </div>
                <div className="bg-blue-500/10 p-3 rounded-xl border border-blue-500/20">
                    <span className="text-xs text-blue-300 font-bold uppercase block mb-1">Call to Action (CTA)</span>
                    <div className="flex gap-2">
                        <span className="px-2 py-1 bg-blue-500 text-white text-xs font-bold rounded">Fale com Consultor</span>
                        <span className="px-2 py-1 bg-blue-500 text-white text-xs font-bold rounded">Pedir Orçamento</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* 4. O Framework no Funil */}
    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Filter className="text-yellow-400" /> Diferença no Fundo de Funil
        </h4>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
                <strong className="text-purple-400 block border-b border-purple-500/20 pb-2">No PLG (Produto)</strong>
                <p className="text-sm text-white/70">
                    O Fundo de Funil é <strong>o próprio produto</strong>. O conteúdo deve ensinar a usar a ferramenta. Se o usuário aprende, ele assina.
                </p>
            </div>
            <div className="space-y-2">
                <strong className="text-blue-400 block border-b border-blue-500/20 pb-2">No SLG (Vendas)</strong>
                <p className="text-sm text-white/70">
                    O Fundo de Funil é <strong>a confiança</strong>. O conteúdo deve matar objeções para que o cliente se sinta seguro em falar com um vendedor.
                </p>
            </div>
        </div>
    </div>

    {/* 5. Exemplo Prático: Comércio e Serviços */}
    <section className="bg-slate-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><CheckCircle size={150}/></div>
        <h4 className="text-xl font-bold text-white mb-6 relative z-10 flex items-center gap-2">
            <Target className="text-red-400"/> Exemplo Prático: Comércio & Serviços
        </h4>
        
        <div className="relative z-10 grid md:grid-cols-2 gap-8">
            {/* Cenario A */}
            <div className="bg-white/5 p-6 rounded-2xl border border-l-4 border-l-purple-500 border-white/5">
                <div className="flex justify-between items-start mb-4">
                    <h5 className="font-bold text-white">Cenário A: Delivery de Hambúrguer</h5>
                    <span className="text-[10px] font-bold bg-purple-500/20 text-purple-300 px-2 py-1 rounded">PLG</span>
                </div>
                <ul className="space-y-3 text-sm text-white/70">
                    <li className="flex gap-2"><span className="text-purple-400 font-bold">Conteúdo:</span> Vídeo curto do queijo derretendo (Food Porn).</li>
                    <li className="flex gap-2"><span className="text-purple-400 font-bold">Ação:</span> Cliente clica em "Pedir Agora" no app.</li>
                    <li className="bg-red-900/20 p-2 rounded text-red-200 text-xs mt-2 border border-red-500/20">
                        <strong>Erro Fatal:</strong> Exigir "Falar com atendente" para um lanche de R$ 30,00. Gera fricção e desistência.
                    </li>
                </ul>
            </div>

            {/* Cenario B */}
            <div className="bg-white/5 p-6 rounded-2xl border border-l-4 border-l-blue-500 border-white/5">
                <div className="flex justify-between items-start mb-4">
                    <h5 className="font-bold text-white">Cenário B: Assessoria de Casamento</h5>
                    <span className="text-[10px] font-bold bg-blue-500/20 text-blue-300 px-2 py-1 rounded">SLG</span>
                </div>
                <ul className="space-y-3 text-sm text-white/70">
                    <li className="flex gap-2"><span className="text-blue-400 font-bold">Conteúdo:</span> Vídeo emocionante da cerimônia, depoimento dos noivos.</li>
                    <li className="flex gap-2"><span className="text-blue-400 font-bold">Ação:</span> Cliente clica em "Solicitar Orçamento".</li>
                    <li className="bg-red-900/20 p-2 rounded text-red-200 text-xs mt-2 border border-red-500/20">
                        <strong>Erro Fatal:</strong> Botão "Pagar Agora R$ 40.000". Ninguém contrata serviço complexo sem reunião.
                    </li>
                </ul>
            </div>
        </div>
    </section>

    {/* 6. Métricas & Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><BarChart2 size={18} className="text-emerald-400"/> Métricas Corretas</h4>
            <div className="space-y-4">
                <div>
                    <strong className="text-purple-400 text-xs uppercase block mb-1">Para Product-Led</strong>
                    <ul className="text-sm text-white/70 space-y-1">
                        <li>• Sign-ups (Cadastros grátis)</li>
                        <li>• PQLs (Usuários grátis prontos para pagar)</li>
                    </ul>
                </div>
                <div>
                    <strong className="text-blue-400 text-xs uppercase block mb-1">Para Sales-Led</strong>
                    <ul className="text-sm text-white/70 space-y-1">
                        <li>• MQLs (Leads Qualificados por Marketing)</li>
                        <li>• Pipeline Value (Dinheiro potencial gerado)</li>
                    </ul>
                </div>
            </div>
        </div>

        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-red-400"/> Erros Comuns</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex gap-2"><span className="text-red-400">•</span> Misturar os modelos (Vender consultoria como se fosse ebook).</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> CTA Confusa (Texto vende facilidade, botão leva para formulário longo).</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> Esconder preço de produto barato (gera suspeita).</li>
            </ul>
        </div>
    </div>

    {/* 7. Passo a Passo Operacional */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid md:grid-cols-2 gap-4">
             {[
                 "Defina seu produto: Barato/Simples (Self-Service) ou Caro/Complexo (Consultivo)?",
                 "Se Simples (PLG): Remova barreiras. Mostre o preço. Botão: 'Obter Agora'.",
                 "Se Complexo (SLG): Remova o preço (se for sob medida). Adicione prova social. Botão: 'Iniciar Conversa'.",
                 "Verifique se a linguagem do post está alinhada ao botão final."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-red-500/20 text-red-300 flex items-center justify-center font-bold text-sm shrink-0">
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
            <h5 className="font-bold text-white mb-2 flex items-center gap-2"><GitMerge size={18} className="text-yellow-400"/> Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>Smart Content:</strong> O Growth Alignment define a fase de "Objetivos" e "Distribuição".</p>
                <p>• <strong>Orbit Media:</strong> Geralmente usado em estratégias Sales-Led (construção de autoridade).</p>
            </div>
        </div>

        <div className="bg-red-900/20 p-6 rounded-2xl border border-red-500/20 text-center">
            <p className="text-xl font-black text-red-200 mb-2">
                "Não construa um muro (formulário) onde deveria haver uma porta aberta (botão), e não deixe a porta escancarada onde deveria haver um porteiro (venda consultiva)."
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-4">
                Respeito ao Cliente • Fluidez • Conversão Real
            </p>
        </div>
        
        <p className="text-sm text-white/50 text-center italic">
            Conclusão: O conteúdo funciona como um lubrificante: ele faz o cliente deslizar suavemente até o momento da compra, seja ela automática ou assistida por um humano.
        </p>
    </div>

  </div>
);

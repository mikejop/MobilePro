import React from 'react';
import { Heart, Map, LayoutGrid, Users, AlertTriangle, Lightbulb, CheckCircle, Shield, HelpCircle, ArrowRight, MessageCircle, Smile, Ban } from 'lucide-react';

export const AudienceNeeds = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-purple-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Heart size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-200 text-xs font-bold uppercase tracking-wider mb-4">
          Psicologia do Consumidor
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Audience Needs Framework
        </h3>
        <p className="text-xl text-purple-200/80 max-w-2xl font-medium leading-relaxed">
            A Matriz da Empatia: Mapeando a Jornada Emocional e Racional do Cliente.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Users className="text-purple-400" /> O que é?
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Um modelo centrado na psicologia. Ao invés de perguntar "o que minha empresa quer vender?", pergunta-se <strong>"o que meu cliente precisa saber, sentir ou fazer agora?"</strong>. Utiliza uma Matriz Chave para garantir que cada peça de conteúdo preencha uma lacuna mental específica.
            </p>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><Ban size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10">
                <AlertTriangle className="text-red-400" /> O Problema: Marketing Egocêntrico
            </h4>
            <div className="relative z-10 text-sm text-white/70 space-y-3">
                <p>
                    Muitas marcas falam apenas sobre o produto ("Minha câmera tem 4K"), ignorando a necessidade real ("Tenho medo de comprar e não saber usar").
                </p>
                <div className="bg-red-900/20 p-3 rounded-lg border border-red-500/20 text-red-200 text-xs">
                    <strong>Consequência:</strong> Cria-se um "buraco" no funil. O cliente gosta do produto, mas não compra porque ninguém respondeu à sua dúvida interna.
                </div>
            </div>
        </div>
    </section>

    {/* 2. Filosofia Central */}
    <div className="bg-purple-900/20 border border-purple-500/20 p-8 rounded-3xl text-center relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-2">"Conteúdo não é sobre o que você vende.<br/>É sobre o problema que você ajuda a resolver."</h3>
            <p className="text-purple-200/60 text-sm mt-4 max-w-2xl mx-auto">
                A filosofia é a <strong>Empatia Radical</strong>. O conteúdo serve como utilidade pública, guiando o cliente do estado de confusão para o estado de clareza e segurança.
            </p>
        </div>
    </div>

    {/* 3. Estrutura (A Matriz) */}
    <section className="space-y-8">
         <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-400 border border-purple-500/20">
                <LayoutGrid size={24} />
            </div>
            <div>
                <h4 className="text-2xl font-bold text-white">A Matriz de Necessidades</h4>
                <p className="text-white/50 text-sm">Os 3 pilares que você deve cruzar com a jornada do cliente.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-blue-500/30 p-6 rounded-2xl hover:border-blue-500/50 transition-colors group">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                    <Lightbulb size={24} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">1. Informacional (Saber)</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    O cliente precisa de dados, fatos e lógica racional.
                </p>
                <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-500/20 text-xs text-blue-200">
                    Ex: "O que é isso?", "Quanto custa?", "Como funciona?"
                </div>
            </div>

            <div className="bg-slate-900 border border-pink-500/30 p-6 rounded-2xl hover:border-pink-500/50 transition-colors group">
                <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-400 mb-4 group-hover:scale-110 transition-transform">
                    <Heart size={24} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">2. Emocional (Sentir)</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    O cliente precisa de segurança, pertencimento ou alívio.
                </p>
                <div className="bg-pink-900/20 p-3 rounded-lg border border-pink-500/20 text-xs text-pink-200">
                    Ex: "Será que isso é pra mim?", "Posso confiar neles?"
                </div>
            </div>

            <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-2xl hover:border-emerald-500/50 transition-colors group">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                    <CheckCircle size={24} />
                </div>
                <h5 className="font-bold text-white text-lg mb-2">3. Funcional (Fazer)</h5>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                    O cliente precisa de instrução prática e direção.
                </p>
                <div className="bg-emerald-900/20 p-3 rounded-lg border border-emerald-500/20 text-xs text-emerald-200">
                    Ex: "Como eu instalo?", "Como eu contrato?"
                </div>
            </div>
        </div>
    </section>

    {/* 4. Aplicação no Funil */}
    <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Map className="text-purple-400" /> Preenchendo o Quebra-Cabeça Mental
        </h4>
        <div className="space-y-4">
            <div className="flex gap-4 items-start border-b border-white/5 pb-4">
                <div className="w-24 text-xs font-bold text-pink-400 uppercase shrink-0 mt-1">Topo</div>
                <div className="flex-1">
                    <strong className="text-white block mb-1">Validação de Identidade</strong>
                    <p className="text-sm text-white/60">Necessidade: "Quero saber que não estou sozinho". Conteúdo: Memes/Histórias de identificação.</p>
                </div>
            </div>
            <div className="flex gap-4 items-start border-b border-white/5 pb-4">
                <div className="w-24 text-xs font-bold text-blue-400 uppercase shrink-0 mt-1">Meio</div>
                <div className="flex-1">
                    <strong className="text-white block mb-1">Educação e Comparação</strong>
                    <p className="text-sm text-white/60">Necessidade: "Qual a melhor opção técnica?". Conteúdo: Comparativos e tutoriais.</p>
                </div>
            </div>
            <div className="flex gap-4 items-start">
                <div className="w-24 text-xs font-bold text-emerald-400 uppercase shrink-0 mt-1">Fundo</div>
                <div className="flex-1">
                    <strong className="text-white block mb-1">Segurança e Risco</strong>
                    <p className="text-sm text-white/60">Necessidade: "Tenho medo de jogar dinheiro fora". Conteúdo: Garantias e Cases.</p>
                </div>
            </div>
        </div>
    </div>

    {/* 5. Exemplo Prático */}
    <section className="bg-slate-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Lightbulb size={150}/></div>
        <h4 className="text-xl font-bold text-white mb-6 relative z-10 flex items-center gap-2">
            <CheckCircle className="text-purple-400"/> Exemplo Prático: Curso de Direção de Fotografia
        </h4>
        <p className="text-white/60 text-sm mb-6 relative z-10">Persona: João, videomaker iniciante que sonha em fazer cinema, mas se sente intimidado pela técnica.</p>
        
        <div className="relative z-10 grid gap-4">
            <div className="bg-white/5 p-4 rounded-xl border border-pink-500/30 flex gap-4 items-start">
                <div className="bg-pink-500/20 p-2 rounded text-pink-300 text-xs font-bold shrink-0 uppercase">Emocional</div>
                <div>
                    <strong className="text-white block text-sm">Topo: João se sente um impostor.</strong>
                    <p className="text-white/60 text-xs">Post: "Por que todo grande Diretor de Fotografia começou errando o foco (e por que isso é normal)." (Resolve a insegurança)</p>
                </div>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-blue-500/30 flex gap-4 items-start">
                <div className="bg-blue-500/20 p-2 rounded text-blue-300 text-xs font-bold shrink-0 uppercase">Informacional</div>
                <div>
                    <strong className="text-white block text-sm">Meio: João não entende de iluminação.</strong>
                    <p className="text-white/60 text-xs">Post: "A diferença real entre luz dura e luz difusa em 3 exemplos visuais." (Resolve a dúvida técnica)</p>
                </div>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-emerald-500/30 flex gap-4 items-start">
                <div className="bg-emerald-500/20 p-2 rounded text-emerald-300 text-xs font-bold shrink-0 uppercase">Funcional</div>
                <div>
                    <strong className="text-white block text-sm">Fundo: João não sabe se roda no PC dele.</strong>
                    <p className="text-white/60 text-xs">Post: "Tudo o que você precisa ter em casa para acompanhar o curso (Spoiler: não precisa de câmera de cinema)." (Remove barreira)</p>
                </div>
            </div>
        </div>
    </section>

    {/* 6. Métricas vs Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-purple-900/10 border border-purple-500/20 p-8 rounded-3xl">
            <h4 className="text-lg font-bold text-purple-400 mb-4 flex items-center gap-2">
                <MessageCircle size={20}/> Métricas de Qualidade
            </h4>
            <ul className="space-y-3">
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-purple-400 mt-0.5 shrink-0"/> 
                    <span><strong>Sentimento:</strong> Comentários como "Obrigado" ou "Você leu minha mente".</span>
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-purple-400 mt-0.5 shrink-0"/> 
                    <span><strong>Retenção:</strong> Cliente continua consumindo pois se sente compreendido.</span>
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <CheckCircle size={16} className="text-purple-400 mt-0.5 shrink-0"/> 
                    <span><strong>Suporte:</strong> Menos dúvidas básicas se o conteúdo funciona.</span>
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
                    <span><strong>Adivinhar:</strong> "Achar" que sabe o que o cliente quer sem pesquisar.</span>
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <Ban size={16} className="text-red-400 mt-0.5 shrink-0"/> 
                    <span><strong>Só Racional:</strong> Encher de tutorial e esquecer o medo (Emocional).</span>
                </li>
                <li className="flex gap-2 text-sm text-white/80">
                    <Ban size={16} className="text-red-400 mt-0.5 shrink-0"/> 
                    <span><strong>Esquecer a Jornada:</strong> Conteúdo avançado para iniciante (gera frustração).</span>
                </li>
            </ul>
        </div>
    </div>

    {/* 7. Passo a Passo Operacional */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid gap-3">
             {[
                 "Liste as 10 perguntas mais frequentes (Dúvidas Racionais).",
                 "Liste os 5 maiores medos ou inseguranças (Dúvidas Emocionais).",
                 "Desenhe a Matriz (Colunas: Descoberta, Consideração, Decisão).",
                 "Distribua as dúvidas e medos na tabela.",
                 "Crie um conteúdo específico para responder cada célula dessa tabela."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold text-sm shrink-0">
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
            <h5 className="font-bold text-white mb-2 flex items-center gap-2"><LayoutGrid size={18} className="text-yellow-400"/> Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>Pow Push Pull:</strong> O Audience Needs fornece a pauta (o assunto) para preencher o ritmo do Pow Push Pull.</p>
                <p>• <strong>Smart Content:</strong> É a ferramenta usada especificamente na fase 2 (Audiência) do Smart Content.</p>
            </div>
        </div>

        <div className="bg-purple-900/20 p-6 rounded-2xl border border-purple-500/20 text-center">
            <p className="text-xl font-black text-purple-200 mb-2">
                "Venda é a consequência de uma necessidade atendida. Se você atende a necessidade de informação e segurança, a venda acontece naturalmente."
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-4">
                Lealdade • Utilidade • Mentor vs Vendedor
            </p>
        </div>
        
        <p className="text-sm text-white/50 text-center italic">
            Conclusão: Quem usa este modelo para de ser visto como "vendedor" e passa a ser visto como "mentor" ou "parceiro" pelo cliente.
        </p>
    </div>

  </div>
);

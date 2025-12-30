import React from 'react';
import { Share2, Map, Database, Megaphone, Globe, ArrowRight, ShoppingBag, FileText, AlertTriangle, MousePointer2, LogIn, Repeat, Layout, Link } from 'lucide-react';

export const HubSpoke = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-lime-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-lime-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <Share2 size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-500/20 border border-lime-500/30 text-lime-200 text-xs font-bold uppercase tracking-wider mb-4">
          Distribuição & Tráfego
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Hub & Spoke Model
        </h3>
        <p className="text-xl text-lime-200/80 max-w-2xl font-medium leading-relaxed">
            O Aeroporto de Tráfego: Centralizando a Audiência em Terreno Próprio.
        </p>
      </div>
    </div>

    {/* 1. O que é & Problema */}
    <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Globe className="text-lime-400" /> O que é?
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
                Uma estratégia de centralização de tráfego. Imagine uma roda de bicicleta:
            </p>
            <ul className="space-y-3 text-sm text-white/60 mt-2">
                <li className="flex gap-2 items-start">
                    <Database size={16} className="text-lime-400 mt-0.5 shrink-0"/>
                    <span><strong>O Hub (Cubo):</strong> O centro. Sua "casa" digital própria (Site, Blog, Lista de E-mail). Onde você tem controle total.</span>
                </li>
                <li className="flex gap-2 items-start">
                    <Share2 size={16} className="text-blue-400 mt-0.5 shrink-0"/>
                    <span><strong>Os Spokes (Raios):</strong> Canais "alugados" (Instagram, TikTok). Servem apenas para buscar pessoas e trazê-las para o centro.</span>
                </li>
            </ul>
        </div>

        <div className="bg-slate-800 border border-white/5 p-8 rounded-3xl space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><AlertTriangle size={100}/></div>
             <h4 className="text-xl font-bold text-white flex items-center gap-2 relative z-10">
                <AlertTriangle className="text-red-400" /> O Problema: Terreno Alugado
            </h4>
            <div className="relative z-10 space-y-3 text-sm text-white/70">
                <p>Muitas empresas quebram quando o Instagram muda o algoritmo ou bane a conta.</p>
                <div className="bg-red-900/20 p-3 rounded-lg border border-red-500/20 text-red-200 text-xs">
                    <strong>Solução:</strong> O Hub & Spoke garante que você esteja sempre capturando essa audiência para um banco de dados próprio, onde o algoritmo não manda.
                </div>
            </div>
        </div>
    </section>

    {/* 2. Filosofia & Estrutura Visual */}
    <div className="bg-gradient-to-r from-lime-900/20 to-slate-900 border border-lime-500/20 p-8 rounded-3xl text-center relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-6">"Todos os caminhos levam a Roma<br/>(o seu site)."</h3>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mt-8">
                {/* Spokes */}
                <div className="flex flex-col gap-2 items-center">
                    <div className="flex gap-2">
                        <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-xs font-bold">IG</div>
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold">LI</div>
                        <div className="w-10 h-10 bg-black border border-white/20 rounded-full flex items-center justify-center text-xs font-bold">TT</div>
                    </div>
                    <span className="text-xs text-white/50 uppercase tracking-widest">Spokes (Atração)</span>
                </div>

                <div className="hidden md:flex items-center text-lime-400">
                    <span className="text-xs font-bold uppercase mr-2">Tráfego</span>
                    <ArrowRight className="animate-pulse" />
                </div>
                <ArrowRight className="md:hidden text-lime-400 animate-pulse rotate-90 my-2" />

                {/* Hub */}
                <div className="flex flex-col gap-2 items-center">
                    <div className="w-24 h-24 bg-lime-500 rounded-2xl flex items-center justify-center text-slate-900 shadow-[0_0_30px_rgba(132,204,22,0.3)]">
                        <Database size={40} />
                    </div>
                    <span className="text-xs text-lime-400 font-bold uppercase tracking-widest">HUB (Conversão)</span>
                </div>
            </div>
        </div>
    </div>

    {/* 3. Onde Funciona Melhor */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white flex items-center gap-2">
            <Map className="text-lime-400"/> Onde Funciona Melhor
        </h4>
        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl hover:border-lime-500/50 transition-colors">
                <ShoppingBag className="text-lime-400 mb-4" size={24} />
                <h5 className="font-bold text-white mb-2">E-commerce de Moda</h5>
                <p className="text-sm text-white/60">Tirar a pessoa do Instagram (fotos de gatinhos) e jogá-la na loja (botão de comprar).</p>
            </div>
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl hover:border-lime-500/50 transition-colors">
                <FileText className="text-lime-400 mb-4" size={24} />
                <h5 className="font-bold text-white mb-2">Prestadores de Serviço</h5>
                <p className="text-sm text-white/60">Contadores e Advogados demonstram autoridade profunda que não cabe em legenda.</p>
            </div>
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl hover:border-lime-500/50 transition-colors">
                <div className="relative">
                    <ShoppingBag className="text-lime-400 mb-4" size={24} />
                    <div className="absolute -bottom-1 -right-1 bg-lime-500 w-3 h-3 rounded-full"></div>
                </div>
                <h5 className="font-bold text-white mb-2">Restaurantes/Delivery</h5>
                <p className="text-sm text-white/60">Fugir das taxas dos apps de entrega levando o cliente para o app próprio (Hub).</p>
            </div>
        </div>
    </section>

    {/* 4. Exemplos Práticos */}
    <section className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Layout className="text-lime-400"/> Exemplos Práticos: Negócios Reais
        </h4>
        
        <div className="grid md:grid-cols-2 gap-8">
            {/* Cenario A */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                    <ShoppingBag size={18} className="text-pink-400"/>
                    <h5 className="font-bold text-white">Cenário A: Loja de Roupas</h5>
                </div>
                <div className="space-y-3 text-sm">
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-lime-400 block text-xs uppercase mb-1">O Hub (Site)</strong>
                        <p className="text-white/80">Post no blog: "Guia Definitivo: Como combinar Animal Print". Com links diretos para compra.</p>
                    </div>
                    <div className="pl-4 border-l-2 border-white/10 space-y-2">
                        <p className="text-white/60 text-xs"><strong className="text-white">Spoke 1 (Pinterest):</strong> 5 fotos de looks inspiradores linkando para o post.</p>
                        <p className="text-white/60 text-xs"><strong className="text-white">Spoke 2 (Stories):</strong> Dona da loja provando a peça + Link.</p>
                    </div>
                </div>
            </div>

            {/* Cenario B */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                    <FileText size={18} className="text-blue-400"/>
                    <h5 className="font-bold text-white">Cenário B: Contabilidade p/ Médicos</h5>
                </div>
                <div className="space-y-3 text-sm">
                    <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                        <strong className="text-lime-400 block text-xs uppercase mb-1">O Hub (Portal)</strong>
                        <p className="text-white/80">Artigo técnico: "Nova regra do Imposto de Renda para Clínicas 2025".</p>
                    </div>
                    <div className="pl-4 border-l-2 border-white/10 space-y-2">
                        <p className="text-white/60 text-xs"><strong className="text-white">Spoke 1 (LinkedIn):</strong> Texto curto provocativo sobre imposto indevido + Link.</p>
                        <p className="text-white/60 text-xs"><strong className="text-white">Spoke 2 (WhatsApp):</strong> Envio para lista de transmissão.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* 5. Métricas & Erros */}
    <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><MousePointer2 size={18} className="text-lime-400"/> Métricas de Tráfego</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>CTR nos Spokes</span>
                    <span className="text-lime-400">Estão clicando no link?</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Fontes de Tráfego</span>
                    <span className="text-lime-400">Veio do Insta ou LinkedIn?</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                    <span>Bounce Rate (Hub)</span>
                    <span className="text-lime-400">Ficam ou saem na hora?</span>
                </li>
            </ul>
        </div>

        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-red-400"/> Erros Comuns</h4>
            <ul className="space-y-2 text-sm text-white/70">
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Link Quebrado/Bio Confusa:</strong> O usuário não acha o caminho.</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Conteúdo Duplicado:</strong> Dar o "ouro todo" na legenda (ninguém clica).</li>
                <li className="flex gap-2"><span className="text-red-400">•</span> <strong>Site Lento:</strong> O Hub demora a carregar e o cliente desiste.</li>
            </ul>
        </div>
    </div>

    {/* 6. Operacionalização */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white">Operacionalização (Passo a Passo)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {[
                 "Crie o 'Conteúdo Mãe' no seu site (Artigo, Página de Vendas).",
                 "Crie 'Teasers' (prévias) para as redes sociais. Não entregue tudo.",
                 "Publique nos Spokes com CTA de clique ('Leia mais', 'Veja preço').",
                 "Garanta que o cliente encontre exatamente o que foi prometido no site."
             ].map((text, idx) => (
                 <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-colors">
                     <span className="text-xs font-bold text-lime-500 uppercase block mb-2">Passo {idx + 1}</span>
                     <p className="text-sm text-white/80 leading-snug">{text}</p>
                 </div>
             ))}
        </div>
    </section>

    {/* 7. Footer */}
    <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/10 space-y-6">
        
        <div>
            <h5 className="font-bold text-white mb-2">Relação com outros modelos</h5>
            <div className="flex flex-col gap-2 text-sm text-white/60">
                <p>• <strong>Pillars & Clusters:</strong> O Hub & Spoke é a forma de distribuir o conteúdo que você organizou nos Pillars.</p>
                <p>• <strong>GaryVee:</strong> GaryVee foca nos "Spokes" (onipresença). Hub & Spoke foca em trazer essa presença para casa.</p>
            </div>
        </div>

        <div className="bg-lime-900/20 p-6 rounded-2xl border border-lime-500/20 text-center">
            <div className="flex justify-center mb-4"><Megaphone className="text-lime-400" size={32}/></div>
            <p className="text-xl font-black text-lime-100 mb-2">
                "As redes sociais são panfleteiros na rua distribuindo convites. O seu site é a loja física."
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-4">
                Segurança • Margem • Ativo Real
            </p>
        </div>
        
        <p className="text-sm text-white/50 text-center italic">
            Conclusão: Quem só tem Instagram, não tem negócio, tem uma conta. Quem usa o Instagram para alimentar seu próprio site, tem um ativo real.
        </p>
    </div>

  </div>
);

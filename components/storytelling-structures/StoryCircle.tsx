import React from 'react';
import { RefreshCw, MapPin, Search, ArrowRight, CheckCircle, Package, Home, UserCheck, Play, Video, Briefcase, Dumbbell, Palette, DollarSign, AlertCircle } from 'lucide-react';

export const StoryCircle = () => (
  <div className="space-y-12 text-white/90 font-sans">
    
    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-green-900 via-slate-900 to-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-green-500/20 shadow-2xl">
      <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150">
        <RefreshCw size={200} />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-200 text-xs font-bold uppercase tracking-wider mb-4">
          Dan Harmon (Rick & Morty)
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            O Círculo da História
        </h3>
        <p className="text-xl text-green-200/80 max-w-2xl font-medium leading-relaxed">
            A Jornada do Herói simplificada para a vida real: 8 passos para contar qualquer evolução humana.
        </p>
      </div>
    </div>

    {/* 1. O que é */}
    <section className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
        <h4 className="text-2xl font-bold text-white flex items-center gap-2">
            <RefreshCw className="text-green-400" /> O que é o "Story Circle"?
        </h4>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <p className="text-white/70 leading-relaxed text-sm">
                    Criado por Dan Harmon, este modelo é uma simplificação moderna da complexa "Jornada do Herói" de Campbell. Enquanto Campbell tem 17 passos, Harmon reduziu para <strong>8 passos cíclicos</strong>, perfeitos para a agilidade das redes sociais.
                </p>
                <p className="text-white/70 leading-relaxed text-sm">
                    <strong>A filosofia:</strong> Um personagem sai da zona de conforto, quer algo, sofre para conseguir, e volta mudado. Ideal para Vlogs, Bastidores e Histórias de Empreendedorismo.
                </p>
            </div>
            <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 flex flex-col justify-center gap-2 relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 opacity-10">
                    <UserCheck size={120} />
                </div>
                <h5 className="font-bold text-white mb-2">A Estrutura da Evolução</h5>
                <ul className="space-y-2 text-sm text-white/60">
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full bg-green-500"></span> Zona de Conforto (Início)</li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Caos / Adaptação (Meio)</li>
                    <li className="flex gap-2 items-start"><span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></span> Novo Conforto / Mudança (Fim)</li>
                </ul>
            </div>
        </div>
    </section>

    {/* 2. Anatomia (O Relógio) */}
    <section className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
        <h4 className="text-2xl font-bold text-white mb-8 text-center">A Anatomia: O Relógio</h4>
        
        {/* The Cycle Visual */}
        <div className="relative max-w-2xl mx-auto aspect-square md:aspect-[16/9] flex items-center justify-center mb-12">
            
            {/* The Circle Line */}
            <div className="absolute inset-0 md:inset-10 rounded-full border-4 border-dashed border-white/10 hidden md:block"></div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full relative z-10">
                
                {/* 1. YOU */}
                <div className="bg-slate-800 border border-green-500/30 p-4 rounded-xl flex flex-col gap-2 text-center items-center relative group hover:scale-105 transition-transform">
                    <div className="absolute -top-3 bg-green-900 text-green-300 text-[10px] font-bold px-2 py-1 rounded-full border border-green-500/50">12:00</div>
                    <Home className="text-green-400 mb-1" size={24}/>
                    <h5 className="font-bold text-white text-sm">1. Você (You)</h5>
                    <p className="text-[10px] text-white/50">Zona de conforto. O mundo normal.</p>
                </div>

                {/* 2. NEED */}
                <div className="bg-slate-800 border border-green-500/30 p-4 rounded-xl flex flex-col gap-2 text-center items-center relative group hover:scale-105 transition-transform">
                    <div className="absolute -top-3 bg-green-900 text-green-300 text-[10px] font-bold px-2 py-1 rounded-full border border-green-500/50">01:30</div>
                    <AlertCircle className="text-green-400 mb-1" size={24}/>
                    <h5 className="font-bold text-white text-sm">2. Precisa (Need)</h5>
                    <p className="text-[10px] text-white/50">Mas quer algo. Um problema surge.</p>
                </div>

                {/* 3. GO */}
                <div className="bg-slate-800 border border-yellow-500/30 p-4 rounded-xl flex flex-col gap-2 text-center items-center relative group hover:scale-105 transition-transform">
                    <div className="absolute -top-3 bg-yellow-900 text-yellow-300 text-[10px] font-bold px-2 py-1 rounded-full border border-yellow-500/50">03:00</div>
                    <ArrowRight className="text-yellow-400 mb-1" size={24}/>
                    <h5 className="font-bold text-white text-sm">3. Vai (Go)</h5>
                    <p className="text-[10px] text-white/50">Cruza a fronteira para o desconhecido.</p>
                </div>

                {/* 4. SEARCH */}
                <div className="bg-slate-800 border border-yellow-500/30 p-4 rounded-xl flex flex-col gap-2 text-center items-center relative group hover:scale-105 transition-transform">
                    <div className="absolute -top-3 bg-yellow-900 text-yellow-300 text-[10px] font-bold px-2 py-1 rounded-full border border-yellow-500/50">04:30</div>
                    <Search className="text-yellow-400 mb-1" size={24}/>
                    <h5 className="font-bold text-white text-sm">4. Busca (Search)</h5>
                    <p className="text-[10px] text-white/50">Adaptação. Tentativas e erros.</p>
                </div>

                {/* 5. FIND */}
                <div className="bg-slate-800 border border-red-500/30 p-4 rounded-xl flex flex-col gap-2 text-center items-center relative group hover:scale-105 transition-transform">
                    <div className="absolute -top-3 bg-red-900 text-red-300 text-[10px] font-bold px-2 py-1 rounded-full border border-red-500/50">06:00</div>
                    <MapPin className="text-red-400 mb-1" size={24}/>
                    <h5 className="font-bold text-white text-sm">5. Encontra (Find)</h5>
                    <p className="text-[10px] text-white/50">Consegue o que queria (Clímax).</p>
                </div>

                {/* 6. TAKE */}
                <div className="bg-slate-800 border border-red-500/30 p-4 rounded-xl flex flex-col gap-2 text-center items-center relative group hover:scale-105 transition-transform">
                    <div className="absolute -top-3 bg-red-900 text-red-300 text-[10px] font-bold px-2 py-1 rounded-full border border-red-500/50">07:30</div>
                    <DollarSign className="text-red-400 mb-1" size={24}/>
                    <h5 className="font-bold text-white text-sm">6. Toma (Take)</h5>
                    <p className="text-[10px] text-white/50">Paga o preço alto pelo sucesso.</p>
                </div>

                {/* 7. RETURN */}
                <div className="bg-slate-800 border border-blue-500/30 p-4 rounded-xl flex flex-col gap-2 text-center items-center relative group hover:scale-105 transition-transform">
                    <div className="absolute -top-3 bg-blue-900 text-blue-300 text-[10px] font-bold px-2 py-1 rounded-full border border-blue-500/50">09:00</div>
                    <ArrowRight className="text-blue-400 mb-1 rotate-180" size={24}/>
                    <h5 className="font-bold text-white text-sm">7. Retorna (Return)</h5>
                    <p className="text-[10px] text-white/50">Volta à situação familiar.</p>
                </div>

                {/* 8. CHANGE */}
                <div className="bg-slate-800 border border-blue-500/30 p-4 rounded-xl flex flex-col gap-2 text-center items-center relative group hover:scale-105 transition-transform">
                    <div className="absolute -top-3 bg-blue-900 text-blue-300 text-[10px] font-bold px-2 py-1 rounded-full border border-blue-500/50">10:30</div>
                    <UserCheck className="text-blue-400 mb-1" size={24}/>
                    <h5 className="font-bold text-white text-sm">8. Muda (Change)</h5>
                    <p className="text-[10px] text-white/50">Mas agora ele mudou.</p>
                </div>

            </div>
        </div>
    </section>

    {/* 3. Adaptação por Formato */}
    <section className="space-y-6">
        <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Video className="text-green-400"/> Adaptação por Formato
        </h4>
        <div className="grid md:grid-cols-2 gap-6">
            
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white">Vídeos Curtos (Reels/TikTok)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">60s</span>
                </div>
                <p className="text-xs text-white/50 mb-4">Focamos em pequenas vitórias diárias.</p>
                <div className="space-y-3 text-sm border-l-2 border-white/10 pl-4">
                    <div className="flex gap-3">
                        <span className="text-green-400 font-bold w-12 shrink-0 text-xs">1-2</span>
                        <span className="text-white/70 text-xs">O Problema: "Estava tudo bem, até que o pedido impossível chegou."</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-yellow-400 font-bold w-12 shrink-0 text-xs">3-4</span>
                        <span className="text-white/70 text-xs">A Ação: Cortes rápidos da correria, o caos da produção.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-red-400 font-bold w-12 shrink-0 text-xs">5-6</span>
                        <span className="text-white/70 text-xs">Conquista e Custo: Produto pronto, mas "minhas costas doem".</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-12 shrink-0 text-xs">7-8</span>
                        <span className="text-white/70 text-xs">Resultado: "...mas olha a cara do cliente."</span>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold text-white">Vídeos Longos (YouTube)</h5>
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">Vlog 10-20 min</span>
                </div>
                <p className="text-xs text-white/50 mb-4">Perfeito para mostrar a complexidade do serviço.</p>
                <div className="space-y-3 text-sm border-l-2 border-white/10 pl-4">
                    <div className="flex gap-3">
                        <span className="text-green-400 font-bold w-16 shrink-0 text-xs">Você/Precisa</span>
                        <span className="text-white/70 text-xs">Intro calma. Entrevista sobre o desejo do cliente.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-yellow-400 font-bold w-16 shrink-0 text-xs">Vai/Busca</span>
                        <span className="text-white/70 text-xs">A parte longa. Viagem, erros, dúvidas. Gera valor na complexidade.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-red-400 font-bold w-16 shrink-0 text-xs">Encontra/Toma</span>
                        <span className="text-white/70 text-xs">Entrega final. Mostre o suor, hora extra, custo real.</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-blue-400 font-bold w-16 shrink-0 text-xs">Retorna/Muda</span>
                        <span className="text-white/70 text-xs">Reflexão. O que a empresa aprendeu? Como o cliente mudou?</span>
                    </div>
                </div>
            </div>

        </div>
    </section>

    {/* 4. Exemplos Práticos */}
    <section className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
            <Briefcase className="text-white"/> Exemplos Práticos
        </h4>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Cenário A */}
            <div className="bg-slate-900 border border-white/5 p-6 rounded-2xl">
                <div className="flex items-center gap-2 text-pink-400 font-bold text-sm uppercase mb-4">
                    <Package size={16}/> Floricultura
                </div>
                <p className="text-xs text-white/50 mb-2 font-bold uppercase">"Um dia na vida"</p>
                <ul className="space-y-2 text-xs text-white/80">
                    <li><strong>Você:</strong> Abre a loja, café fresco.</li>
                    <li><strong>Precisa:</strong> Pedido urgente de tulipas azuis.</li>
                    <li><strong>Vai:</strong> Sai da loja para o Ceasa.</li>
                    <li><strong>Busca:</strong> Trânsito, calor, "não tenho".</li>
                    <li><strong>Encontra:</strong> Acha o maço perfeito no fundo.</li>
                    <li><strong>Toma:</strong> Cansaço extremo, mãos sujas.</li>
                    <li><strong>Retorna:</strong> Volta para montar o laço.</li>
                    <li><strong>Muda:</strong> Cliente feliz. "Valeu a pena".</li>
                </ul>
            </div>

            {/* Cenário B */}
            <div className="bg-slate-900 border border-white/5 p-6 rounded-2xl">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-sm uppercase mb-4">
                    <Dumbbell size={16}/> Personal Trainer
                </div>
                <p className="text-xs text-white/50 mb-2 font-bold uppercase">"Case de Transformação"</p>
                <ul className="space-y-2 text-xs text-white/80">
                    <li><strong>Você:</strong> Aluno sem energia no sofá.</li>
                    <li><strong>Precisa:</strong> Falta ar na escada. Decide mudar.</li>
                    <li><strong>Vai:</strong> 1º dia na academia (medo).</li>
                    <li><strong>Busca:</strong> Erros, dor muscular, dieta difícil.</li>
                    <li><strong>Encontra:</strong> Corre 5km pela 1ª vez.</li>
                    <li><strong>Toma:</strong> Sacrifício das noitadas/cerveja.</li>
                    <li><strong>Retorna:</strong> Rotina normal de trabalho.</li>
                    <li><strong>Muda:</strong> Sobe escada correndo. Nova pessoa.</li>
                </ul>
            </div>

            {/* Cenário C */}
            <div className="bg-slate-900 border border-white/5 p-6 rounded-2xl">
                <div className="flex items-center gap-2 text-purple-400 font-bold text-sm uppercase mb-4">
                    <Palette size={16}/> Branding / Design
                </div>
                <p className="text-xs text-white/50 mb-2 font-bold uppercase">"Processo Criativo"</p>
                <ul className="space-y-2 text-xs text-white/80">
                    <li><strong>Você:</strong> Tela em branco.</li>
                    <li><strong>Precisa:</strong> Marca "Tradição + Moderno".</li>
                    <li><strong>Vai:</strong> Visita fábrica, biblioteca.</li>
                    <li><strong>Busca:</strong> Lixo cheio, bloqueio, cliente não gosta.</li>
                    <li><strong>Encontra:</strong> Momento "Eureca".</li>
                    <li><strong>Toma:</strong> 40h num projeto de 20h.</li>
                    <li><strong>Retorna:</strong> Apresentação final.</li>
                    <li><strong>Muda:</strong> Marca lançada. Subiu de nível.</li>
                </ul>
            </div>

        </div>
    </section>

    {/* 5. Dica de Ouro */}
    <div className="bg-gradient-to-r from-green-900/20 to-slate-900 border border-green-500/20 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <DollarSign className="text-green-400" /> A Dica de Ouro: "TOMA" (O Preço Pago)
        </h4>
        <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
                <p className="text-sm text-white/80 leading-relaxed mb-4">
                    Em marketing, tendemos a fazer tudo parecer fácil ("Perca peso fácil"). Mas no Storytelling, <strong>o valor está no custo</strong>.
                </p>
                <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/20 text-green-200 text-xs">
                    Se a florista tivesse achado a flor fácil, o vídeo não teria graça. O fato dela ter sujado a mão e pago um preço alto (passo 6) é o que faz o cliente pensar: "Vale cada centavo". <strong>Não esconda o suor.</strong>
                </div>
            </div>
            <div className="shrink-0 bg-white/5 p-4 rounded-full border border-white/10">
                <CheckCircle size={48} className="text-green-500 animate-pulse" />
            </div>
        </div>
    </div>

  </div>
);

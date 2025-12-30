
import React from 'react';
import { Smartphone, Mic, Sun, Battery, Box, Anchor, Wifi, Camera, Film, Layers, CheckSquare, AlertTriangle, Monitor, Scissors, Settings, DollarSign } from 'lucide-react';

const CheapSetupModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HERO SECTION */}
      <div className="relative overflow-hidden p-8 md:p-16 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-green-950 via-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-300 text-xs font-bold uppercase tracking-wider shadow-lg">
                <Box size={14} />
                Módulo 01 • Aula 04
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                Setup Completo: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
                    Do Básico ao Profissional
                </span>
            </h1>
            
            <p className="text-xl text-white/70 max-w-3xl leading-relaxed border-l-4 border-green-500 pl-8">
                Um guia detalhado e prático para montar seu arsenal de produção com smartphone. Entenda onde investir cada centavo para obter o máximo de qualidade cinematográfica.
            </p>
        </div>
      </div>

      {/* 1. OBJETIVO */}
      <section className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Camera className="text-green-400" /> 1. O Objetivo do Setup
        </h2>
        <p className="text-white/70 leading-relaxed">
            Antes de comprar qualquer coisa, defina o destino. Um setup para <strong>TikTok (Vertical)</strong> exige ergonomia diferente de um setup para <strong>YouTube (Horizontal)</strong>. Decida a estética (Vlog natural vs. Cinematic Studio) pois isso dita a iluminação e o áudio.
        </p>
      </section>

      {/* 2. OS KITS (TIERS) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-green-400 border border-green-500/20">
                <Box size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">Escalando o Equipamento</h2>
                <p className="text-white/50 text-sm">Escolha o nível que se adapta ao seu orçamento atual.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            {/* Nível 1 */}
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-white/10 p-6 rounded-2xl flex flex-col hover:border-green-500/30 transition-all">
                <div className="mb-4 pb-4 border-b border-white/10">
                    <span className="text-xs font-bold text-green-400 uppercase tracking-widest block mb-1">Nível 1</span>
                    <h3 className="text-2xl font-bold text-white">Essencial (Bolso)</h3>
                </div>
                <ul className="space-y-3 text-sm text-white/70 flex-1">
                    <li className="flex gap-2"><Smartphone size={16} className="text-white/40 shrink-0"/> Smartphone (Bateria Cheia + Modo Avião)</li>
                    <li className="flex gap-2"><Anchor size={16} className="text-white/40 shrink-0"/> Mini Tripé Compacto</li>
                    <li className="flex gap-2"><Mic size={16} className="text-white/40 shrink-0"/> Microfone Lapela (P2/USB-C)</li>
                    <li className="flex gap-2"><Sun size={16} className="text-white/40 shrink-0"/> Luz LED Portátil</li>
                    <li className="flex gap-2"><Battery size={16} className="text-white/40 shrink-0"/> Powerbank</li>
                </ul>
            </div>

            {/* Nível 2 */}
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-blue-500/30 p-6 rounded-2xl flex flex-col transform md:-translate-y-4 shadow-xl shadow-black/50">
                <div className="mb-4 pb-4 border-b border-white/10">
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-1">Nível 2</span>
                    <h3 className="text-2xl font-bold text-white">Criador Regular</h3>
                </div>
                <ul className="space-y-3 text-sm text-white/70 flex-1">
                    <li className="flex gap-2"><Anchor size={16} className="text-blue-400 shrink-0"/> Tripé Robusto (Cabeça Hidráulica)</li>
                    <li className="flex gap-2"><Camera size={16} className="text-blue-400 shrink-0"/> Gimbal 3 Eixos</li>
                    <li className="flex gap-2"><Mic size={16} className="text-blue-400 shrink-0"/> Mic Shotgun + Lapela Sem Fio</li>
                    <li className="flex gap-2"><Sun size={16} className="text-blue-400 shrink-0"/> Painéis LED RGB Reguláveis</li>
                    <li className="flex gap-2"><Settings size={16} className="text-blue-400 shrink-0"/> Filtro ND (Óculos de sol da lente)</li>
                </ul>
            </div>

            {/* Nível 3 */}
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-purple-500/30 p-6 rounded-2xl flex flex-col hover:border-purple-500/50 transition-all">
                <div className="mb-4 pb-4 border-b border-white/10">
                    <span className="text-xs font-bold text-purple-400 uppercase tracking-widest block mb-1">Nível 3</span>
                    <h3 className="text-2xl font-bold text-white">Pro Mobile</h3>
                </div>
                <ul className="space-y-3 text-sm text-white/70 flex-1">
                    <li className="flex gap-2"><Camera size={16} className="text-purple-400 shrink-0"/> Gimbal Pro + Follow Focus</li>
                    <li className="flex gap-2"><Mic size={16} className="text-purple-400 shrink-0"/> Sistema de Áudio Multicanal</li>
                    <li className="flex gap-2"><Sun size={16} className="text-purple-400 shrink-0"/> Softboxes e Modificadores</li>
                    <li className="flex gap-2"><Monitor size={16} className="text-purple-400 shrink-0"/> Monitor Externo / Gravador HDMI</li>
                    <li className="flex gap-2"><Box size={16} className="text-purple-400 shrink-0"/> Lentes Anamórficas</li>
                    <li className="flex gap-2"><Layers size={16} className="text-purple-400 shrink-0"/> Estação de Backup SSD</li>
                </ul>
            </div>
        </div>
      </section>

      {/* 3. OS TRÊS PILARES TÉCNICOS */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-white border-l-4 border-white pl-4">Os 3 Pilares da Qualidade</h2>
        
        {/* Áudio */}
        <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5"><Mic size={150} /></div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2 relative z-10">
                <Mic className="text-yellow-400"/> Áudio: 50% do Vídeo
            </h3>
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-2">
                    <strong className="text-white block">Regra de Ouro</strong>
                    <p className="text-white/60 text-sm">Priorize o microfone próximo à fonte (boca). Um microfone barato perto é melhor que um caro longe.</p>
                </div>
                <ul className="space-y-2 text-sm text-white/60">
                    <li className="flex gap-2"><CheckSquare size={14} className="text-yellow-400 mt-1"/> Monitorar sempre com fones de ouvido.</li>
                    <li className="flex gap-2"><CheckSquare size={14} className="text-yellow-400 mt-1"/> Níveis de pico entre -12dB e -6dB (Evitar estouro).</li>
                    <li className="flex gap-2"><CheckSquare size={14} className="text-yellow-400 mt-1"/> Bater palma (Clap) no início para sincronizar na edição.</li>
                </ul>
            </div>
        </div>

        {/* Luz */}
        <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5"><Sun size={150} /></div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2 relative z-10">
                <Sun className="text-orange-400"/> Iluminação: Textura e Volume
            </h3>
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-2">
                    <strong className="text-white block">Setup de 3 Pontos</strong>
                    <p className="text-white/60 text-sm">1. Key Light (Principal/Lateral), 2. Fill Light (Preenchimento/Suave), 3. Back Light (Recorte/Cabelo).</p>
                </div>
                <div className="space-y-2">
                    <strong className="text-white block">Dicas Rápidas</strong>
                    <ul className="space-y-2 text-sm text-white/60">
                        <li className="flex gap-2"><CheckSquare size={14} className="text-orange-400 mt-1"/> Entrevista: Luz 45º + Refletor oposto.</li>
                        <li className="flex gap-2"><CheckSquare size={14} className="text-orange-400 mt-1"/> Vlog: Anel de luz frontal (ring light) para uniformidade.</li>
                        <li className="flex gap-2"><CheckSquare size={14} className="text-orange-400 mt-1"/> Exterior: Use rebatedor para preencher sombras do sol.</li>
                    </ul>
                </div>
            </div>
        </div>

        {/* Estabilização e Lentes */}
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <Anchor size={18} className="text-blue-400"/> Estabilização
                </h4>
                <p className="text-sm text-white/60 mb-4">
                    Gimbal é rei para movimento. Sem gimbal? Use a técnica do "T-Rex": Cotovelos colados no corpo, passos suaves, segurando o celular com as duas mãos.
                </p>
                <div className="bg-black/20 p-2 rounded text-xs text-white/50">Dica: Use "Lock Mode" no gimbal para movimentos lineares perfeitos.</div>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <Settings size={18} className="text-purple-400"/> Ótica & Filtros
                </h4>
                <p className="text-sm text-white/60 mb-4">
                    Limpe a lente! Filtro ND é óculos de sol: permite manter o Shutter Speed cinematográfico (1/48) mesmo no sol do meio-dia sem estourar o branco.
                </p>
                <div className="bg-black/20 p-2 rounded text-xs text-white/50">Evite Zoom Digital. Use a teleobjetiva ou aproxime-se fisicamente.</div>
            </div>
        </div>
      </section>

      {/* 4. WORKFLOW (TIMELINE) */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10">
        <h3 className="text-2xl font-bold text-white mb-8">Fluxo de Trabalho Profissional</h3>
        
        <div className="relative border-l-2 border-white/10 ml-4 space-y-8">
            <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-red-500 border-4 border-slate-900"></div>
                <h4 className="text-white font-bold text-lg mb-2">Pré-Gravação (Check)</h4>
                <ul className="text-sm text-white/60 space-y-1">
                    <li>• Formatar cartão / Liberar espaço</li>
                    <li>• Carregar baterias (100%)</li>
                    <li>• Limpar lentes e sensores</li>
                    <li>• Modo Avião (Vital!)</li>
                </ul>
            </div>

            <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-yellow-500 border-4 border-slate-900"></div>
                <h4 className="text-white font-bold text-lg mb-2">Configuração (Setup)</h4>
                <ul className="text-sm text-white/60 space-y-1">
                    <li>• Resolução: 4K (Flexibilidade) ou 1080p (Velocidade)</li>
                    <li>• FPS: 24fps (Cinema), 30fps (Web), 60fps (Slow-mo)</li>
                    <li>• Shutter: O dobro do FPS (Ex: 24fps -> 1/48)</li>
                    <li>• White Balance: Manual (Travado)</li>
                </ul>
            </div>

            <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500 border-4 border-slate-900"></div>
                <h4 className="text-white font-bold text-lg mb-2">Gravação (Action)</h4>
                <ul className="text-sm text-white/60 space-y-1">
                    <li>• Slate (Palma) para sincronia de áudio</li>
                    <li>• Monitorar ondas de áudio</li>
                    <li>• Gravar "Room Tone" (Silêncio do ambiente)</li>
                    <li>• Fazer B-Rolls (Takes de cobertura)</li>
                </ul>
            </div>

            <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-900"></div>
                <h4 className="text-white font-bold text-lg mb-2">Pós (Backup)</h4>
                <ul className="text-sm text-white/60 space-y-1">
                    <li>• Ingest Imediato (Passar para PC/SSD)</li>
                    <li>• Regra 3-2-1 de Backup</li>
                    <li>• Organizar pastas (PROJETO_CENA_TAKE)</li>
                </ul>
            </div>
        </div>
      </section>

      {/* 5. TROUBLESHOOTING & CONCLUSÃO */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-red-900/10 border border-red-500/20 p-6 rounded-2xl">
            <h4 className="text-lg font-bold text-red-300 mb-4 flex items-center gap-2">
                <AlertTriangle size={20}/> Resolução de Problemas
            </h4>
            <div className="space-y-4 text-sm text-white/70">
                <div>
                    <strong className="text-white block">Áudio com Ruído?</strong>
                    Aproxime o microfone. Desligue ar-condicionado. Use espuma (windscreen).
                </div>
                <div>
                    <strong className="text-white block">Imagem Tremida?</strong>
                    Apoie o corpo numa parede. Use strap no pescoço tensionado. Aumente o FPS para 60 (ajuda na estabilização na pós).
                </div>
                <div>
                    <strong className="text-white block">Fundo Estourado (Branco)?</strong>
                    Reduza o ISO. Use Filtro ND. Mova o sujeito para a sombra.
                </div>
            </div>
        </div>

        <div className="bg-gradient-to-br from-green-900/20 to-slate-900 border border-green-500/20 p-6 rounded-2xl flex flex-col justify-center text-center">
            <div className="mb-4 flex justify-center"><DollarSign className="text-green-400" size={32}/></div>
            <h4 className="text-xl font-bold text-white mb-2">Onde colocar o dinheiro primeiro?</h4>
            <p className="text-sm text-white/60 leading-relaxed">
                Se o orçamento é curto: <br/>
                <span className="text-green-300 font-bold">1º Luz</span> &rarr; 
                <span className="text-green-300 font-bold"> 2º Áudio (Lapela)</span> &rarr; 
                <span className="text-green-300 font-bold"> 3º Estabilização</span>.
            </p>
            <p className="text-xs text-white/40 mt-4 italic">
                "Luzes profissionais aumentam a qualidade da imagem, mesmo sendo feita por um celular de porte médio."
            </p>
        </div>
      </section>

    </div>
  );
};

export default CheapSetupModule;

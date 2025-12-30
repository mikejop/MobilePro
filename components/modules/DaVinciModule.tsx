
import React, { useState, useRef, useEffect } from 'react';
import { Wand2, MoveHorizontal, Palette, MonitorPlay, Layers, Gauge, Pipette } from 'lucide-react';

const DaVinciModule: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Handle Drag Logic
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const onMouseDown = () => setIsDragging(true);
  const onMouseUp = () => setIsDragging(false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2">
                Módulo 04 • Aula 03
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                O Toque de Mestre: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300">
                    DaVinci Resolve Free
                </span>
            </h1>
            <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-purple-500 pl-6">
                O software de Hollywood, gratuito. Entenda por que sair do CapCut para o PC é o maior salto de qualidade que você pode dar, especialmente no tratamento de cor (Color Grading).
            </p>
        </div>
      </div>

      {/* Comparison Slider */}
      <section className="space-y-6">
        <div className="flex items-center gap-4 mb-4">
            <Palette className="text-purple-400" size={24}/>
            <h2 className="text-2xl font-bold text-white">Log vs Rec.709</h2>
        </div>
        
        <div 
            className="w-full aspect-[4/5] md:aspect-video relative rounded-3xl overflow-hidden cursor-ew-resize border border-white/20 shadow-2xl select-none"
            ref={containerRef}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
        >
            {/* Image 2 (After - Full Color) - Background Layer */}
            <div 
            className="absolute inset-0 w-full h-full"
            style={{
                backgroundImage: `url('https://picsum.photos/id/64/1200/800')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
            >
                <span className="absolute top-4 right-4 bg-purple-600/80 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 shadow-lg">
                    DA VINCI FINAL
                </span>
            </div>

            {/* Image 1 (Before - Flat Profile) - Overlay Layer (Clipped) */}
            <div 
                className="absolute inset-0 w-full h-full bg-black"
                style={{
                    width: `${sliderPosition}%`,
                    backgroundImage: `url('https://picsum.photos/id/64/1200/800')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    // Simulating LOG/Flat profile with CSS filters
                    filter: 'sepia(20%) saturate(60%) contrast(80%) brightness(110%) grayscale(20%)',
                    borderRight: '2px solid rgba(255,255,255,0.8)'
                }}
            >
                <span className="absolute top-4 left-4 bg-slate-800/80 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 shadow-lg">
                    LOG / FLAT (Original)
                </span>
            </div>

            {/* Handle */}
            <div 
                className="absolute top-0 bottom-0 w-10 -ml-5 flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-slate-900 ring-4 ring-black/20">
                    <MoveHorizontal size={20} />
                </div>
            </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-6 flex gap-4 items-start">
            <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-3 rounded-xl shadow-lg shadow-purple-900/40">
                <MonitorPlay className="w-6 h-6 text-white" />
            </div>
            <div>
                <h3 className="text-white font-semibold mb-1">Por que a imagem fica cinza?</h3>
                <p className="text-sm text-white/60 leading-relaxed">
                    Gravar em <strong>LOG (Flat)</strong> deixa a imagem lavada de propósito para preservar detalhes nas sombras e nas luzes altas. O DaVinci Resolve é a ferramenta ideal para "revelar" essa imagem, trazendo contraste e saturação com precisão matemática, sem destruir a qualidade.
                </p>
            </div>
        </div>
      </section>

      {/* 2. O Poder dos Nodes */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Layers className="text-blue-400"/> Edição baseada em Nodes (Nós)
        </h3>
        <p className="text-white/70 text-sm mb-6">
            Diferente das camadas (layers) do Premiere ou CapCut, o DaVinci usa Nodes. Imagine um fluxograma onde você conecta caixas.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 text-center">
                <div className="w-10 h-10 rounded-full bg-green-500 mx-auto mb-2 flex items-center justify-center text-black font-bold">1</div>
                <strong className="text-white block text-sm">Correção Primária</strong>
                <p className="text-white/50 text-xs">Ajustar exposição e balanço de branco geral.</p>
            </div>
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 text-center">
                <div className="w-10 h-10 rounded-full bg-yellow-500 mx-auto mb-2 flex items-center justify-center text-black font-bold">2</div>
                <strong className="text-white block text-sm">Secundária (Máscaras)</strong>
                <p className="text-white/50 text-xs">Mexer só na pele ou só no céu.</p>
            </div>
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 text-center">
                <div className="w-10 h-10 rounded-full bg-purple-500 mx-auto mb-2 flex items-center justify-center text-black font-bold">3</div>
                <strong className="text-white block text-sm">Look (Estilo)</strong>
                <p className="text-white/50 text-xs">Dar a cara de "cinema" (Teal & Orange).</p>
            </div>
        </div>
      </section>

      {/* 3. Ferramentas Exclusivas */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-white">Ferramentas de Poder</h3>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex gap-4">
                <Gauge className="text-purple-400 shrink-0" size={24}/>
                <div>
                    <strong className="text-white block text-sm mb-1">Color Wheels</strong>
                    <p className="text-white/60 text-xs">Controle separado de sombras (Lift), tons médios (Gamma) e luzes altas (Gain). Muito mais preciso que "Brilho e Contraste".</p>
                </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex gap-4">
                <Pipette className="text-purple-400 shrink-0" size={24}/>
                <div>
                    <strong className="text-white block text-sm mb-1">Qualifiers (Conta-Gotas)</strong>
                    <p className="text-white/60 text-xs">Selecione uma cor específica (ex: a camiseta vermelha) e mude só ela para azul, sem afetar o resto da cena.</p>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};

export default DaVinciModule;

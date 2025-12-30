import React, { useState, useRef, useEffect } from 'react';
import { Eye, MoveHorizontal, Smartphone, Play, Monitor } from 'lucide-react';

const FalseColorDetail = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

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
  <div className="space-y-10 animate-fadeIn">
    
    {/* Header & Intro */}
    <div className="space-y-6">
        <div className="bg-pink-900/20 border border-pink-500/30 p-6 rounded-2xl flex items-start gap-4">
        <div className="p-3 bg-pink-500/20 rounded-xl text-pink-400 shrink-0">
            <Eye size={28} />
        </div>
        <div>
            <h4 className="text-2xl font-bold text-white mb-2">O que é Cor Falsa (False Color)</h4>
            <p className="text-white/80 leading-relaxed text-sm font-medium">
                Se a fotografia é a escrita com a luz, o False Color é a gramática que garante que a frase faz sentido.
            </p>
            <p className="text-white/70 leading-relaxed text-sm mt-2">
                De todas as ferramentas de monitoramento de exposição disponíveis no mundo digital — Histograma, Waveform, Zebras — o False Color é, sem dúvida, a mais intuitiva e espacialmente precisa. Ele é uma ferramenta de diagnóstico que traduz valores de luminância (brilho) em valores de crominância (cor).
            </p>
        </div>
        </div>
    </div>

    {/* Section 1: Theory */}
    <section className="space-y-4">
        <h3 className="text-xl font-bold text-white border-l-4 border-pink-500 pl-4">A Relatividade da Visão Humana</h3>
        <div className="text-white/70 space-y-4 leading-relaxed text-sm">
            <p>
                Para dominar o False Color, é preciso primeiro compreender uma característica fascinante da nossa biologia: <strong>o olho humano foi projetado para adaptação, não para medição.</strong>
            </p>
            <p>
                Nossa visão funciona por comparação relativa. Se você olhar para a tela do celular sob o sol forte, ela parecerá escura; no quarto à noite, a mesma tela parecerá um farol. Em ambas as situações, seu cérebro "corrige" a imagem para que ela pareça agradável. Essa compensação automática é ótima para a sobrevivência, mas arriscada para a filmagem, pois mascara a exposição real do arquivo.
            </p>
            <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                <strong className="text-pink-200 block text-xs uppercase mb-2">A Segurança da Matemática</strong>
                <p className="italic text-white/60">
                    O False Color substitui a interpretação subjetiva pela certeza técnica. Ele ignora a adaptação do seu olho e traduz a luz em valores fixos da escala IRE (0 a 100). É a garantia de que o branco é realmente branco, independente do brilho da tela ou da luz do ambiente.
                </p>
            </div>
        </div>
    </section>

    {/* Section 2: Decifrando o Mapa (Visual Guide) */}
    <section className="space-y-6">
        <h3 className="text-xl font-bold text-white border-l-4 border-pink-500 pl-4">Decifrando o Mapa: A Técnica de Leitura (Blackmagic Base)</h3>
        
        {/* Comparison Slider */}
        <div 
            className="w-full aspect-[1.97/1] relative rounded-xl overflow-hidden cursor-ew-resize border border-white/20 shadow-2xl select-none group touch-none"
            ref={containerRef}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
        >
            {/* Image 2 (False Color) - Background Layer (Base) */}
            <img 
              src="https://i.imgur.com/WKakzaI.png" 
              alt="False Color View"
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            />
             <span className="absolute top-4 right-4 bg-pink-600/80 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 shadow-lg z-10">
                FALSE COLOR
            </span>

            {/* Image 1 (Original) - Top Layer with Clip Path */}
            <div 
                className="absolute inset-0 w-full h-full select-none pointer-events-none"
                style={{
                    clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                }}
            >
                <img 
                    src="https://i.imgur.com/IrDocWt.png" 
                    alt="Original View"
                    className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-slate-800/80 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 shadow-lg">
                    ORIGINAL
                </span>
                {/* Vertical Divider Line */}
                <div 
                    className="absolute top-0 bottom-0 right-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                ></div>
            </div>

            {/* Handle */}
            <div 
                className="absolute top-0 bottom-0 w-10 -ml-5 flex items-center justify-center pointer-events-none z-20"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-slate-900 ring-4 ring-black/20">
                    <MoveHorizontal size={20} />
                </div>
            </div>
        </div>

        <p className="text-white/70 text-sm">
            A leitura acontece dos extremos para o centro. Abaixo, a lógica baseada no padrão <strong>Blackmagic Design</strong>:
        </p>

        {/* Visual Scale Representation */}
        <div className="flex flex-col md:flex-row gap-6">
            
            {/* Scale Image (Left) */}
            <div className="hidden md:block w-32 shrink-0 rounded-xl overflow-hidden border border-white/20 shadow-lg">
                 <img 
                    src="https://i.imgur.com/Q3faA1W.png" 
                    alt="Escala de Cores False Color" 
                    className="w-full h-full object-cover"
                 />
            </div>

            {/* Descriptions (Right) */}
            <div className="flex-1 grid gap-3">
                {/* RED */}
                <div className="flex items-center gap-4 bg-red-900/20 p-4 rounded-xl border border-red-500/50">
                    <div className="w-16 text-center shrink-0">
                        <span className="block text-xl font-black text-red-500">RED</span>
                        <span className="text-[10px] text-red-300">IRE 95-100</span>
                    </div>
                    <div>
                        <strong className="text-red-200 block text-sm">Clipping (Perda Total)</strong>
                        <span className="text-white/60 text-xs">Branco estourado. Nenhuma informação de textura. Evite a todo custo em peles.</span>
                    </div>
                </div>

                {/* YELLOW */}
                <div className="flex items-center gap-4 bg-yellow-900/20 p-4 rounded-xl border border-yellow-500/50">
                    <div className="w-16 text-center shrink-0">
                        <span className="block text-xl font-black text-yellow-400">YEL</span>
                        <span className="text-[10px] text-yellow-300">IRE 80-95</span>
                    </div>
                    <div>
                        <strong className="text-yellow-200 block text-sm">Near White (Luzes Altas)</strong>
                        <span className="text-white/60 text-xs">Zona de perigo. Texturas muito claras, como nuvens brilhantes ou reflexos intensos na pele suada.</span>
                    </div>
                </div>

                {/* PINK */}
                <div className="flex items-center gap-4 bg-pink-900/20 p-4 rounded-xl border border-pink-500/50">
                    <div className="w-16 text-center shrink-0">
                        <span className="block text-xl font-black text-pink-500">PINK</span>
                        <span className="text-[10px] text-pink-300">IRE 50-63</span>
                    </div>
                    <div>
                        <strong className="text-pink-200 block text-sm">Pele Iluminada (Skin Tone)</strong>
                        <span className="text-white/60 text-xs">Highlight da pele. A "Zona da Pele" completa vai de <strong>38 a 63 IRE</strong>. Se a parte iluminada do rosto estiver rosa, está perfeito.</span>
                    </div>
                </div>

                {/* GREEN */}
                <div className="flex items-center gap-4 bg-green-900/20 p-4 rounded-xl border border-green-500/50">
                    <div className="w-16 text-center shrink-0">
                        <span className="block text-xl font-black text-green-500">GREEN</span>
                        <span className="text-[10px] text-green-300">IRE 38-42</span>
                    </div>
                    <div>
                        <strong className="text-green-200 block text-sm">Cinza Médio (Base da Pele)</strong>
                        <span className="text-white/60 text-xs">O famoso 18% Grey (38.4 IRE). Sombras da pele ou pele mais escura devem tocar aqui.</span>
                    </div>
                </div>

                {/* MAGENTA - Using Fuchsia to match the image scale */}
                <div className="flex items-center gap-4 bg-fuchsia-900/40 p-4 rounded-xl border border-fuchsia-500/50">
                    <div className="w-16 text-center shrink-0">
                        <span className="block text-xl font-black text-fuchsia-500">MAG</span>
                        <span className="text-[10px] text-fuchsia-300">IRE 0-10</span>
                    </div>
                    <div>
                        <strong className="text-fuchsia-200 block text-sm">Sombras Profundas (Underexposed)</strong>
                        <span className="text-white/60 text-xs">Pretos esmagados. Se o cabelo ou fundo escuro ficarem magentas/roxos, é normal.</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Final Reference Image */}
    <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl mt-4 relative group">
        <img 
            src="https://rodrigopolo.com/wp-content/uploads/2020/01/p10-scaled.jpg" 
            alt="Exemplo Prático de False Color em Rosto" 
            className="w-full h-auto object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-4 text-xs text-white/70 text-center backdrop-blur-sm">
            Observe como as áreas iluminadas da pele caem no <strong>Rosa</strong> e no <strong>Cinza</strong>, enquanto o fundo permanece escuro (Azul/Roxo). Exposição perfeita.
        </div>
    </div>

    {/* Section 4: Human Skin & Continuity */}
    <section className="bg-gradient-to-r from-pink-900/40 to-slate-900 p-8 rounded-3xl border border-pink-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10"><Monitor size={120} /></div>
        
        <div className="relative z-10 space-y-8">
            {/* Skin Tone Block */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Smartphone className="text-pink-400" size={20}/> Pele Humana na Escala
                </h3>
                <div className="text-white/80 leading-relaxed text-sm space-y-4">
                    <p>
                        A pele humana saudável e bem iluminada orbita fundamentalmente entre a <strong>Zona Verde</strong> e a <strong>Zona Rosa</strong> no False Color.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-white/70 text-xs md:text-sm">
                        <li><strong>Green (Zona IV):</strong> Lar das peles mais escuras ou áreas de sombra na pele. Expor aqui garante riqueza de textura sem ruído.</li>
                        <li><strong>Grey (Zona V):</strong> Ponto de equilíbrio (18% refletância). A transição entre luz e sombra.</li>
                        <li><strong>Pink (Zona VI):</strong> Destinada às peles mais claras ou highlights (pontos de luz) no rosto. Acima disso, a textura dos poros começa a sumir.</li>
                    </ul>
                </div>
            </div>

            {/* Continuity Block */}
            <div className="border-t border-white/10 pt-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Play className="text-pink-400" size={20}/> A Aplicação na Continuidade
                </h3>
                <p className="text-white/80 leading-relaxed text-sm">
                    A maior "mágica" não é apenas expor uma cena corretamente, mas expor <strong>todas as cenas igualmente</strong>. Se a bochecha estava "Rosa" no plano aberto de manhã, ela deve estar "Rosa" no close-up à tarde. Isso garante cortes invisíveis na edição.
                </p>
            </div>
        </div>
    </section>

    {/* Section 3: Workflow */}
    <section className="space-y-6">
        <h3 className="text-xl font-bold text-white border-l-4 border-pink-500 pl-4">Como e Quando Usar no Workflow</h3>
        <p className="text-white/70 text-sm mb-4">
            O False Color não é uma ferramenta para ficar ligada durante a gravação ("REC"), pois as cores psicodélicas distraem a composição. O momento dele é no <strong>Pré-Roll (Configuração)</strong>.
        </p>

        <div className="space-y-4">
            <div className="flex gap-4 items-start bg-white/5 p-4 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center font-bold text-white shrink-0">1</div>
                <div>
                    <strong className="text-white text-sm block mb-1">Diagnóstico Inicial</strong>
                    <p className="text-white/60 text-xs">Enquadre a cena e ligue o False Color. O mundo virará um mapa de calor.</p>
                </div>
            </div>

            <div className="flex gap-4 items-start bg-white/5 p-4 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center font-bold text-white shrink-0">2</div>
                <div>
                    <strong className="text-white text-sm block mb-1">Pele do Talento</strong>
                    <p className="text-white/60 text-xs">Coloque a pele na zona correta (entre Verde e Rosa). Azulado = Subexposto. Amarelo/Vermelho = Superexposto.</p>
                </div>
            </div>

            <div className="flex gap-4 items-start bg-white/5 p-4 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center font-bold text-white shrink-0">3</div>
                <div>
                    <strong className="text-white text-sm block mb-1">Ajuste de Luz</strong>
                    <p className="text-white/60 text-xs">Mexa na iluminação, diafragma ou ISO até que a cor "pouse" onde você quer no mapa.</p>
                </div>
            </div>

            <div className="flex gap-4 items-start bg-white/5 p-4 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center font-bold text-white shrink-0">4</div>
                <div>
                    <strong className="text-white text-sm block mb-1">Verifique o Fundo</strong>
                    <p className="text-white/60 text-xs">Se o fundo está vermelho gritante, ele vai roubar a atenção. Controle aquela janela ou luz antes de gravar.</p>
                </div>
            </div>
        </div>
    </section>

  </div>
  );
};

export default FalseColorDetail;
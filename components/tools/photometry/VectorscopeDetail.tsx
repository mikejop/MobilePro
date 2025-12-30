import React from 'react';
import { Scan, Target, Thermometer, AlertTriangle, ArrowRight, Smartphone, Palette, Layers, CircleDot } from 'lucide-react';

const VectorscopeDetail = () => (
  <div className="space-y-12 animate-fadeIn">
    {/* Header & Intro */}
    <div className="bg-orange-900/20 border border-orange-500/30 p-6 rounded-2xl flex items-start gap-4">
      <div className="p-3 bg-orange-500/20 rounded-xl text-orange-400 shrink-0">
        <Scan size={28} />
      </div>
      <div>
        <h4 className="text-2xl font-bold text-white mb-2">Vectorscope: O Monitor de Crominância</h4>
        <p className="text-white/80 leading-relaxed text-sm font-medium">
            A ferramenta definitiva para análise de sinal de cor. O Vectorscope mapeia a informação de crominância em um gráfico polar, permitindo julgar a matiz e a saturação com precisão matemática, independente da calibração do seu monitor.
        </p>
      </div>
    </div>

    {/* Anatomy Section */}
    <div className="space-y-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Visual Vectorscope */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-black shadow-2xl h-full flex items-center justify-center min-h-[400px]">
                 <img 
                    src="https://i.imgur.com/xQvne1L.png" 
                    alt="Leitura do Vectorscope" 
                    className="w-full h-auto object-contain max-h-[400px]"
                 />
                 <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-3 text-center border-t border-white/10">
                    <span className="text-[10px] text-white/50 uppercase tracking-widest">Interface Padrão DaVinci Resolve</span>
                 </div>
            </div>

            <div className="space-y-6">
                <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Palette className="text-orange-400" size={20}/> A Engenharia do Gráfico
                </h4>
                
                <p className="text-xs text-white/60 leading-relaxed">
                    Diferente de outros escopos que leem a imagem da esquerda para a direita, o Vectorscope projeta todos os pixels da sua imagem em um círculo de coordenadas polares (X-Y).
                </p>

                <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <strong className="text-orange-300 text-sm block mb-1">1. O Centro (Ponto Acromático)</strong>
                        <p className="text-xs text-white/70 leading-relaxed">
                            O centro exato do retículo (graticule) representa saturação zero. Pixels que caem aqui são perfeitamente neutros (pretos, brancos ou cinzas puros).
                        </p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <strong className="text-blue-300 text-sm block mb-1">2. A Amplitude (Saturação)</strong>
                        <p className="text-xs text-white/70 leading-relaxed">
                            A distância do centro para a borda indica a intensidade da cor. Quanto mais longe o traço (trace) se expande, mais saturada é a imagem.
                        </p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <strong className="text-red-300 text-sm block mb-1">3. A Fase (Matiz/Hue)</strong>
                        <p className="text-xs text-white/70 leading-relaxed">
                            O ângulo ao redor do círculo (de 0° a 360°) determina a cor específica. O topo geralmente representa o Vermelho, girando no sentido horário para Magenta, Azul, Ciano, Verde e Amarelo.
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Card 2: Targets */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Target size={18} className="text-yellow-400"/> Os Alvos de Referência (Targets)
            </h4>
            <div className="text-sm text-white/70 leading-relaxed space-y-3">
                <p>
                    Você verá pequenas caixas ou miras marcadas com letras: <strong>[R]</strong> (Red), <strong>[Mg]</strong> (Magenta), <strong>[B]</strong> (Blue), <strong>[Cy]</strong> (Cyan), <strong>[G]</strong> (Green) e <strong>[Yl]</strong> (Yellow). Estes são os "Alvos de Vetor".
                </p>
                <p>
                    Eles representam os pontos exatos onde as cores primárias e secundárias devem cair se você estivesse transmitindo barras de cor padrão (SMPTE Color Bars) a 75% de saturação.
                </p>
                <div className="bg-black/20 p-3 rounded-lg border border-white/5 text-xs">
                    <strong className="text-yellow-200">Uso Profissional:</strong> Se você está colorindo um logo de marca ou um objeto específico que precisa ser "Vermelho Puro", o sinal dessa cor deve apontar diretamente para a caixa [R].
                </div>
            </div>
        </div>

        {/* Full Width Practical Example Image */}
        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
            <img 
                src="https://i.imgur.com/vMjEgUp.png" 
                alt="Exemplo Prático de Vectorscope" 
                className="w-full h-auto object-cover"
            />
        </div>
    </div>

    {/* Card 3: The Flesh Line */}
    <section className="bg-gradient-to-br from-slate-900 to-orange-950/30 border border-orange-500/20 p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5"><Smartphone size={150}/></div>
        
        <div className="relative z-10 space-y-6">
            <h4 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                <span className="bg-orange-500 w-1 h-8 rounded-full"></span>
                A Linha do Tom de Pele (Flesh Line)
            </h4>
            
            <div className="text-white/80 leading-relaxed text-sm max-w-4xl space-y-4">
                <p>
                    No DaVinci Resolve e outros softwares, existe uma linha estática localizada aproximadamente na posição de "10h30" ou "11h" no gráfico. Tecnicamente chamada de <strong>Flesh Line</strong> ou <strong>I-Line</strong>.
                </p>
                <div className="bg-black/40 p-6 rounded-2xl border border-white/10">
                    <strong className="text-orange-200 block text-sm uppercase mb-3 border-b border-white/10 pb-2">O Indicador de Fase da Pele</strong>
                    <p className="text-white/70">
                        A fisiologia humana dita que a pigmentação do sangue sob a pele reflete um espectro de cor específico. Portanto, a "nuvem" de pixels correspondente à pele de um ator deve alinhar-se sobre esta linha vetorial. O ajuste é feito rotacionando a Matiz (Hue) até que o sinal coincida com a linha, garantindo naturalidade para qualquer etnia.
                    </p>
                </div>
            </div>
        </div>
    </section>

    {/* Card 4: Diagnosis */}
    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-blue-500/30 transition-colors">
        <h5 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <CircleDot size={20} className="text-blue-400"/> Diagnóstico de Balanço e Tint
        </h5>
        <div className="space-y-4">
            <p className="text-sm text-white/70 leading-relaxed">
                O Vectorscope é o método mais seguro para ajustar o <strong>Balanço de Branco (White Balance)</strong> e a <strong>Tonalidade (Tint)</strong>. Ao isolar uma área da imagem que deveria ser branca ou cinza, observe a "mancha" de sinal no escopo.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                    <strong className="text-blue-300 text-xs block mb-1 uppercase">Temperatura (Temp)</strong>
                    <p className="text-xs text-white/60">Se a mancha estiver deslocada do centro em direção ao Azul ou Laranja, há uma dominante de temperatura.</p>
                </div>
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                    <strong className="text-green-300 text-xs block mb-1 uppercase">Tonalidade (Tint)</strong>
                    <p className="text-xs text-white/60">Se estiver deslocada para o Verde ou Magenta, há um erro de Tint.</p>
                </div>
            </div>
            <p className="text-sm text-white/80 font-medium italic mt-2 border-l-2 border-blue-500 pl-3">
                O objetivo técnico é fazer essa massa de sinal "colapsar" exatamente sobre o ponto central do retículo (Saturação Zero).
            </p>
        </div>
    </div>

  </div>
);

export default VectorscopeDetail;
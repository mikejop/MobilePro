import React from 'react';
import { Activity, BarChart2, CheckCircle, Zap, Sliders } from 'lucide-react';

const WaveformDetail = () => (
  <div className="space-y-12 animate-fadeIn">
    
    {/* Header & Intro */}
    <div className="bg-blue-900/20 border border-blue-500/30 p-6 rounded-2xl flex items-start gap-4">
      <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400 shrink-0">
        <Activity size={28} />
      </div>
      <div>
        <h4 className="text-2xl font-bold text-white mb-2">O que é o Waveform (Monitor de Forma de Onda)</h4>
        <p className="text-white/80 leading-relaxed text-sm font-medium">
            Enquanto o Histograma é a ferramenta de exposição mais conhecida pelos fotógrafos, o Waveform é a ferramenta definitiva dos cineastas.
        </p>
        <p className="text-white/70 leading-relaxed text-sm mt-2">
            A distinção é crítica: o Histograma diz <em>quanto</em> brilho existe na imagem, mas não diz <em>onde</em> ele está. O Waveform, por outro lado, mantém a relação espacial da sua imagem, servindo como um <strong>"Raio-X" de luminosidade</strong> que varre o quadro da esquerda para a direita.
        </p>
      </div>
    </div>

    {/* Real Waveform Image - Smaller & Centered */}
    <div className="space-y-3">
        <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black w-full max-w-3xl mx-auto">
           <img 
             src="https://i.imgur.com/LYTi2Fm.png" 
             alt="Waveform Monitor Example"
             className="w-full h-auto object-contain"
           />
        </div>
        <div className="p-2">
            <p className="text-xs text-white/60 text-center font-medium max-w-2xl mx-auto">
                Visualização real de um Waveform no DaVinci Resolve. Note como o gráfico reflete a luminosidade da cena acima dele.
            </p>
        </div>
    </div>

    {/* Comparison Section */}
    <section className="bg-slate-800/50 border border-white/5 p-6 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none"><Sliders size={120} /></div>
        
        <h4 className="text-lg font-bold text-white mb-4 relative z-10">Por que ele é superior ao Histograma?</h4>
        
        <div className="grid md:grid-cols-2 gap-6 relative z-10">
            <div className="bg-black/30 p-4 rounded-xl border border-white/10 opacity-70">
                <div className="flex items-center gap-2 mb-2 text-white/50">
                    <BarChart2 size={16} /> <span className="text-xs font-bold uppercase">O Histograma</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed mb-2">
                    Mostraria uma "montanha" gigante nas sombras se você filmasse alguém num fundo preto. Ele diria "Imagem Escura", mas não saberia dizer se o rosto da pessoa está correto.
                </p>
            </div>

            <div className="bg-blue-900/10 p-4 rounded-xl border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2 text-blue-300">
                    <Activity size={16} /> <span className="text-xs font-bold uppercase">O Waveform</span>
                </div>
                <p className="text-xs text-white/80 leading-relaxed mb-2">
                    Separa as coisas. Você veria uma linha baixa (fundo) e uma <strong>"ilha" flutuando no meio</strong> (o rosto). Você pode ignorar o fundo e focar apenas em posicionar a ilha na altura correta. Precisão cirúrgica.
                </p>
            </div>
        </div>
    </section>

    {/* Practical Application Workflow */}
    <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <CheckCircle className="text-emerald-400" size={20} />
            <h3 className="text-lg font-bold text-white">Aplicação Prática no Workflow</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl hover:border-blue-500/30 transition-colors">
                <strong className="text-blue-300 text-sm block mb-2">1. Proteção dos Extremos</strong>
                <p className="text-xs text-white/60 leading-relaxed mb-3">
                    Garanta que o gráfico não está "batendo no teto" (100 IRE) nem "afundando no chão" (0 IRE).
                </p>
                <div className="bg-black/20 p-2 rounded text-[10px] text-white/50 border border-white/5">
                    <strong>Dica:</strong> Mantenha os brancos em 90-95 e os pretos "beijando" o 0 sem achatar.
                </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl hover:border-blue-500/30 transition-colors">
                <strong className="text-blue-300 text-sm block mb-2">2. Consistência</strong>
                <p className="text-xs text-white/60 leading-relaxed mb-3">
                    O segredo do vídeo profissional. Se no Take 1 o preto estava na linha 0, no Take 2 ele deve estar igual.
                </p>
                <div className="bg-black/20 p-2 rounded text-[10px] text-white/50 border border-white/5">
                    Evita que o vídeo pareça "lavado" ou inconsistente na edição.
                </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl hover:border-blue-500/30 transition-colors">
                <strong className="text-blue-300 text-sm block mb-2">3. Exposição da Pele</strong>
                <p className="text-xs text-white/60 leading-relaxed mb-3">
                    A "ilha" de sinal correspondente ao rosto deve flutuar numa zona específica.
                </p>
                <div className="bg-black/20 p-2 rounded text-[10px] text-white/50 border border-white/5">
                    <strong>Alvo:</strong> Entre 40 e 70 IRE. Acima de 90 parece radioativo; abaixo de 20 parece penumbra.
                </div>
            </div>
        </div>
    </section>

    {/* Advanced Tip: RGB Parade */}
    <div className="bg-gradient-to-r from-purple-900/20 to-slate-900 border border-purple-500/20 p-6 rounded-2xl flex items-start gap-4">
        <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 shrink-0">
            <Zap size={24} />
        </div>
        <div>
            <h4 className="text-sm font-bold text-purple-300 uppercase tracking-wider mb-2">Nível Avançado: Waveform RGB (Parade)</h4>
            <p className="text-xs text-white/70 leading-relaxed">
                Uma variação que separa o gráfico em 3: Vermelho, Verde e Azul. Isso ensina sobre <strong>Balanço de Branco</strong>.
            </p>
            <p className="text-xs text-white/60 leading-relaxed mt-2 italic">
                "Se você aponta para uma parede branca, os três gráficos devem estar na mesma altura. Se o Azul estiver mais alto, a imagem está fria. Se o Vermelho subir, está quente. É a garantia visual de que o branco é realmente branco."
            </p>
        </div>
    </div>

  </div>
);

export default WaveformDetail;
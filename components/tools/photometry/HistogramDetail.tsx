import React from 'react';
import { BarChart2, Info, Ban, Sun, Activity } from 'lucide-react';

const HistogramDetail = () => (
  <div className="space-y-12 animate-fadeIn">
    {/* Header & Intro */}
    <div className="bg-emerald-900/20 border border-emerald-500/30 p-6 rounded-2xl flex items-start gap-4">
      <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400 shrink-0">
        <BarChart2 size={28} />
      </div>
      <div>
        <h4 className="text-2xl font-bold text-white mb-2">O que é o Histograma</h4>
        <p className="text-white/80 leading-relaxed text-sm font-medium">
            Se o Waveform é o raio-X preciso do cineasta, o Histograma é o censo demográfico da sua imagem.
        </p>
        <p className="text-white/70 leading-relaxed text-sm mt-2">
            Ao contrário do que a intuição sugere, o Histograma não mostra onde a luz está (como o Waveform), ele mostra apenas a <strong>quantidade de pixels</strong> que possuem determinada luminosidade. É um gráfico de distribuição estatística, não espacial.
        </p>
      </div>
    </div>

    {/* Anatomy Section */}
    <section className="bg-slate-900/50 border border-white/10 rounded-3xl p-8">
        <h4 className="text-xl font-bold text-white mb-6">A Anatomia do Gráfico: Decifrando as Montanhas</h4>
        
        <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black w-full mb-6 relative group">
           <img 
             src="https://images.blackmagicdesign.com/images/products/davinciresolve/color/five-scopes/histogram.jpg?_v=1642983114" 
             alt="Exemplo Real de Histograma"
             className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
           />
           <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 backdrop-blur-sm flex justify-between px-4 text-[10px] font-mono text-white/70">
                <span>0 (Preto)</span>
                <span>128 (Cinza)</span>
                <span>255 (Branco)</span>
           </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-sm text-white/70">
            <div>
                <strong className="text-white block mb-1">O Eixo Horizontal (O Espectro)</strong>
                A base do gráfico representa a faixa de brilho. A extrema esquerda é o Preto Absoluto (0). A extrema direita é o Branco Puro (255). O meio é a zona dos tons médios.
            </div>
            <div>
                <strong className="text-white block mb-1">O Eixo Vertical (O Volume)</strong>
                A altura das "montanhas" indica a quantidade de pixels naquela tonalidade específica. Montanha na esquerda = Imagem Escura (Low Key). Montanha na direita = Imagem Clara (High Key).
            </div>
        </div>
    </section>

    {/* The Myth */}
    <div className="bg-blue-900/10 border border-blue-500/20 p-6 rounded-2xl flex items-start gap-4">
        <Info className="text-blue-400 mt-1 shrink-0" size={20}/>
        <div>
            <h5 className="font-bold text-blue-300 mb-2">O Mito da "Curva Perfeita"</h5>
            <p className="text-sm text-white/70 leading-relaxed">
                Um dos maiores erros ensinados a iniciantes é que o Histograma "correto" deve parecer um sino perfeito no centro do gráfico. <strong>Isso é falso.</strong> A forma do Histograma depende inteiramente do que você está filmando. Se você filma alguém na neve, o gráfico deve estar na direita. Trazê-lo para o meio deixará a neve cinza e suja.
            </p>
        </div>
    </div>

    {/* Limites Section (Renamed from Clipping) */}
    <section className="space-y-6">
        <h4 className="text-xl font-bold text-white flex items-center gap-2">
            <Ban className="text-red-400" /> Limites
        </h4>

        {/* Added Image */}
        <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg">
            <img 
                src="https://i.imgur.com/ejocsQe.png" 
                alt="Limites do Histograma" 
                className="w-full h-auto object-cover"
            />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 p-6 rounded-2xl border border-l-4 border-l-red-500 border-white/5">
                <strong className="text-white block mb-2">Tocar a Parede Direita</strong>
                <p className="text-xs text-white/60">
                    Significa que os brancos "estouraram". O sensor ficou cego de tanta luz e gravou branco puro. Nenhuma edição trará as nuvens de volta.
                </p>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-l-4 border-l-red-500 border-white/5">
                <strong className="text-white block mb-2">Tocar a Parede Esquerda</strong>
                <p className="text-xs text-white/60">
                    Significa que os pretos foram "esmagados". A sombra virou um borrão preto sem textura.
                </p>
            </div>
        </div>
        <div className="bg-emerald-900/10 p-4 rounded-xl text-center border border-emerald-500/20 text-emerald-200 text-sm">
            <strong>A Meta:</strong> Manter a "montanha" contida dentro do gráfico, tocando o chão antes de bater nas paredes laterais.
        </div>
    </section>

    {/* ETTR Technique */}
    <section className="bg-gradient-to-r from-yellow-900/20 to-slate-900 border border-yellow-500/20 p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10"><Sun size={80}/></div>
        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2 relative z-10">
            <Sun className="text-yellow-400"/> Técnica Avançada: ETTR
        </h4>
        <p className="text-white/70 text-sm leading-relaxed relative z-10 mb-4">
            Em sensores pequenos de celulares, o ruído (granulação) vive nas sombras (lado esquerdo). Para combater isso, usa-se a técnica <strong>Expose to the Right</strong>.
        </p>
        <div className="bg-black/20 p-4 rounded-xl border border-white/5 relative z-10">
            <p className="text-xs text-white/80 leading-relaxed">
                A ideia é superexpor a imagem propositalmente, empurrando o gráfico o máximo possível para a direita <strong>sem tocar a parede final</strong>. Você captura uma imagem muito clara, mas rica em dados limpos. Na edição, você baixa a exposição. Resultado: sombras limpas e sem chiado.
            </p>
        </div>
    </section>

    <div className="border-t border-white/10 pt-6 text-center">
        <p className="text-xs text-white/40 italic">
            <strong>Limitação Crítica:</strong> O Histograma tem "cegueira espacial". Ele não sabe se o pixel branco está no olho do ator ou numa lâmpada de fundo. Para rostos, use False Color ou Waveform.
        </p>
    </div>
  </div>
);

export default HistogramDetail;
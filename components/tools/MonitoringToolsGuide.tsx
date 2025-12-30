
import React, { useState } from 'react';
import { Activity, Eye, ScanLine, Target, Layers, Info } from 'lucide-react';

const MonitoringToolsGuide: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'FALSE_COLOR' | 'WAVEFORM' | 'ZEBRAS' | 'PEAKING'>('FALSE_COLOR');

  const content = {
    FALSE_COLOR: {
      title: "False Color (Cor Falsa)",
      icon: Eye,
      color: "text-pink-400",
      description: "Mapeia os níveis de luminosidade da imagem para cores específicas. É o mapa de calor da exposição.",
      details: [
        "Vermelho: Superexposição (Perda de detalhes nos brancos).",
        "Azul/Roxo: Subexposição (Perda de detalhes nas sombras).",
        "Rosa/Verde: Geralmente indicam a exposição correta para tons de pele (Skin Tones).",
        "Cinza: Tons médios (18% Grey)."
      ],
      visualClass: "bg-gradient-to-r from-purple-900 via-pink-500 to-red-500" // Simulated gradient
    },
    WAVEFORM: {
      title: "Waveform (Monitor de Onda)",
      icon: Activity,
      color: "text-blue-400",
      description: "Um gráfico que mostra a distribuição de brilho (luminância) correspondente à posição horizontal da imagem.",
      details: [
        "Eixo Vertical (0-100 IRE): Brilho. 0 é preto total, 100 é branco puro.",
        "Eixo Horizontal: Corresponde à imagem da esquerda para a direita.",
        "Detecta 'Clipping': Se o gráfico bate no teto (100) ou no chão (0), você perdeu informação.",
        "Ideal para: Manter consistência de contraste entre cenas."
      ],
      visualClass: "bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/77/Waveform_monitor_SMPTE_color_bars.jpg')] bg-cover bg-center"
    },
    ZEBRAS: {
      title: "Zebra Stripes",
      icon: ScanLine,
      color: "text-yellow-400",
      description: "Listras diagonais que aparecem sobre áreas da imagem que ultrapassam um limite de brilho definido.",
      details: [
        "Configurável: Você define o limite (ex: 70% ou 100%).",
        "Zebra 100%: Avisa onde o branco está estourando.",
        "Zebra 70%: Geralmente usada para expor pele caucasiana (se aparecer no rosto, está no limite).",
        "Vantagem: Aviso visual rápido sem cobrir toda a imagem."
      ],
      visualClass: "bg-[repeating-linear-gradient(45deg,#000,#000_10px,#fff_10px,#fff_20px)] opacity-50"
    },
    PEAKING: {
      title: "Focus Peaking",
      icon: Target,
      color: "text-green-400",
      description: "Realça as bordas de alto contraste da imagem com uma cor brilhante (geralmente verde ou vermelho) para indicar o foco.",
      details: [
        "Foco Manual: Essencial quando se usa foco manual em telas pequenas.",
        "Profundidade de Campo: Mostra exatamente qual plano está nítido.",
        "Não afeta a gravação: É apenas uma sobreposição na tela do operador.",
      ],
      visualClass: "border-2 border-green-500 bg-slate-800"
    }
  };

  const ActiveContent = content[activeTool];

  return (
    <div className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-white/5 p-4 border-b border-white/10 flex items-center gap-2">
            <Layers size={20} className="text-white/60"/>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">Laboratório de Monitoramento</h3>
        </div>

        <div className="grid md:grid-cols-12">
            {/* Sidebar Navigation */}
            <div className="md:col-span-4 bg-slate-950/50 border-r border-white/5 p-2 flex flex-col gap-1">
                {Object.entries(content).map(([key, data]) => (
                    <button
                        key={key}
                        onClick={() => setActiveTool(key as any)}
                        className={`text-left px-4 py-4 rounded-xl flex items-center gap-3 transition-all ${
                            activeTool === key 
                            ? 'bg-white/10 border border-white/10 shadow-lg' 
                            : 'hover:bg-white/5 text-white/50'
                        }`}
                    >
                        <div className={`p-2 rounded-lg ${activeTool === key ? 'bg-white/10 ' + data.color : 'bg-transparent'}`}>
                            <data.icon size={20} />
                        </div>
                        <div>
                            <span className={`block font-bold text-sm ${activeTool === key ? 'text-white' : 'text-white/70'}`}>
                                {data.title}
                            </span>
                        </div>
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="md:col-span-8 p-8 flex flex-col h-full">
                
                {/* Visual Simulator Area */}
                <div className="w-full h-48 bg-black rounded-2xl border border-white/10 mb-6 relative overflow-hidden flex items-center justify-center group">
                    <div className={`absolute inset-0 ${ActiveContent.visualClass}`}></div>
                    <div className="relative z-10 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                        <span className={`font-bold ${ActiveContent.color} flex items-center gap-2`}>
                            <ActiveContent.icon size={18}/> Visualização Simulada
                        </span>
                    </div>
                </div>

                <div className="flex-1 space-y-6">
                    <div>
                        <h4 className={`text-2xl font-bold ${ActiveContent.color} mb-2`}>{ActiveContent.title}</h4>
                        <p className="text-white/80 leading-relaxed text-sm">
                            {ActiveContent.description}
                        </p>
                    </div>

                    <div className="bg-white/5 rounded-xl p-5 border border-white/5">
                        <h5 className="text-white/50 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Info size={14}/> Detalhes Técnicos
                        </h5>
                        <ul className="space-y-2">
                            {ActiveContent.details.map((item, idx) => (
                                <li key={idx} className="flex gap-3 text-sm text-white/70">
                                    <div className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${ActiveContent.color.replace('text-', 'bg-')}`}></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    </div>
  );
};

export default MonitoringToolsGuide;

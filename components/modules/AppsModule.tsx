
import React from 'react';
import { Smartphone, Aperture, DollarSign, CheckCircle, XCircle, Star, Cpu, Layers, Monitor, Sliders, Download, Apple, Play, BarChart2, AlertTriangle, Settings, Camera, Video } from 'lucide-react';
import MonitoringToolsGuide from '../tools/MonitoringToolsGuide';

const AppsModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HERO SECTION */}
      <div className="relative overflow-hidden p-8 md:p-16 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider shadow-lg">
                <Smartphone size={14} />
                Módulo 01 • Aula 06
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                Aplicativos Profissionais: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-300">
                    O Software Define o Hardware
                </span>
            </h1>
            
            <p className="text-xl text-white/70 max-w-3xl leading-relaxed border-l-4 border-indigo-500 pl-8">
                A câmera nativa do seu celular é feita para facilitar, não para controlar. Para obter resultados de cinema, você precisa de apps que ofereçam ferramentas de monitoramento como <strong>Waveform</strong>, <strong>False Color</strong> e <strong>Zebras</strong>.
            </p>
        </div>
      </div>

      {/* 1. MONITORING TOOLS EDUCATIONAL COMPONENT */}
      <section className="space-y-6">
        <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400 border border-indigo-500/20">
                <BarChart2 size={24} />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-white">Entendendo as Ferramentas</h2>
                <p className="text-white/50 text-sm">Antes de baixar, entenda o que esses apps oferecem que a câmera nativa não tem.</p>
            </div>
        </div>
        
        <MonitoringToolsGuide />
      </section>

      {/* 2. OS GIGANTES CROSS-PLATFORM (Filmic, Blackmagic, Protake) */}
      <section className="space-y-8 pt-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-indigo-400 border border-indigo-500/20">
                <Aperture size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">1. Os Gigantes Cross-Platform</h2>
                <p className="text-white/50 text-sm">Disponíveis para iOS e Android. O padrão da indústria.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* FiLMiC Pro */}
            <div className="bg-slate-900 border border-white/10 p-6 rounded-3xl flex flex-col relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Sliders size={80}/></div>
                
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1">FiLMiC Pro</h3>
                        <div className="flex gap-2 text-[10px] font-bold uppercase">
                            <span className="text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded">iOS/Android</span>
                        </div>
                    </div>
                    <span className="text-red-400 text-xs font-bold border border-red-500/30 px-2 py-1 rounded bg-red-500/10">Assinatura</span>
                </div>

                <p className="text-xs text-white/70 mb-4 leading-relaxed min-h-[60px]">
                    O "Padrão Ouro". Integração com gimbals (DJI), suporte a LogV2/V3 e ProRes. False color preciso para tons de pele.
                </p>

                <div className="space-y-2 mb-6 flex-1">
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>Log Gamma & ProRes</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>Integração Hardware</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>False Color & Waveform</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                    <a href="https://apps.apple.com/us/app/filmic-pro-video-camera/id436577167" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 py-2 rounded-lg flex justify-center text-white transition-colors"><Apple size={16}/></a>
                    <a href="https://play.google.com/store/apps/details?id=com.filmic.filmicpro" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 py-2 rounded-lg flex justify-center text-white transition-colors"><Play size={16}/></a>
                </div>
            </div>

            {/* Blackmagic Camera */}
            <div className="bg-slate-900 border border-white/10 p-6 rounded-3xl flex flex-col relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Monitor size={80}/></div>
                
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1">Blackmagic</h3>
                        <div className="flex gap-2 text-[10px] font-bold uppercase">
                            <span className="text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded">iOS/Android</span>
                        </div>
                    </div>
                    <span className="text-green-400 text-xs font-bold border border-green-500/30 px-2 py-1 rounded bg-green-500/10">Grátis</span>
                </div>

                <p className="text-xs text-white/70 mb-4 leading-relaxed min-h-[60px]">
                    Interface de cinema. Integração com DaVinci Resolve Cloud. Gravação até 8K (se hardware permitir).
                </p>

                <div className="space-y-2 mb-6 flex-1">
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>False Color Específico</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>Shutter Angle</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>Timecode Sync</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                    <a href="https://apps.apple.com/us/app/blackmagic-camera/id6449580241" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 py-2 rounded-lg flex justify-center text-white transition-colors"><Apple size={16}/></a>
                    <a href="https://play.google.com/store/apps/details?id=com.blackmagicdesign.android.blackmagiccam" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 py-2 rounded-lg flex justify-center text-white transition-colors"><Play size={16}/></a>
                </div>
            </div>

            {/* Protake */}
            <div className="bg-slate-900 border border-white/10 p-6 rounded-3xl flex flex-col relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Video size={80}/></div>
                
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1">Protake</h3>
                        <div className="flex gap-2 text-[10px] font-bold uppercase">
                            <span className="text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded">iOS/Android</span>
                        </div>
                    </div>
                    <span className="text-yellow-400 text-xs font-bold border border-yellow-500/30 px-2 py-1 rounded bg-yellow-500/10">Grátis/Pro</span>
                </div>

                <p className="text-xs text-white/70 mb-4 leading-relaxed min-h-[60px]">
                    Otimizado para lentes anamórficas e workflows móveis. Interface moderna e intuitiva com modos "Auto" e "Pro".
                </p>

                <div className="space-y-2 mb-6 flex-1">
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>Emulação de Filme (Looks)</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>Waveform & Parade</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                        <CheckCircle size={12} className="text-green-400"/> <span>Suporte Apple Log</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                    <a href="https://apps.apple.com/us/app/protake-mobile-cinema-camera/id1498582736" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 py-2 rounded-lg flex justify-center text-white transition-colors"><Apple size={16}/></a>
                    <a href="https://play.google.com/store/apps/details?id=com.blink.academy.protake" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 py-2 rounded-lg flex justify-center text-white transition-colors"><Play size={16}/></a>
                </div>
            </div>

        </div>
      </section>

      {/* 3. ANDROID EXCLUSIVE (McPro24fps) */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-green-500 pl-4">
            A Lenda do Android
        </h2>

        <div className="bg-gradient-to-r from-green-900/20 to-slate-900 border border-green-500/20 p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">McPro24fps</h3>
                    <div className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        Android Only
                    </div>
                </div>
                <p className="text-white/70 leading-relaxed">
                    Possivelmente o aplicativo de vídeo mais robusto já criado para Android. Ele desbloqueia recursos que nem a câmera nativa mostra. Suporta gravação em 24fps reais, bitrate altíssimo e monitoramento profissional.
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/20 p-3 rounded-xl border border-white/5 text-xs text-white/60">
                        <strong className="block text-green-400 mb-1">Ferramentas</strong>
                        False Color, Zebras, Focus Peaking, RGB Parade.
                    </div>
                    <div className="bg-black/20 p-3 rounded-xl border border-white/5 text-xs text-white/60">
                        <strong className="block text-green-400 mb-1">Destaque</strong>
                        Controle total da GPU/Hardware do aparelho.
                    </div>
                </div>
            </div>
            <div className="shrink-0">
                <a href="https://play.google.com/store/apps/details?id=com.cameramax.mcpro24fps" target="_blank" rel="noopener noreferrer" 
                   className="flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-green-900/50">
                    <Play size={20} fill="currentColor"/>
                    <span>Baixar no Google Play</span>
                </a>
                <p className="text-center text-[10px] text-white/30 mt-2">Aprox. $15 USD (Pago)</p>
            </div>
        </div>
      </section>

      {/* 4. iOS SPECIALISTS (MoviePro, Mavis, etc) */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-blue-500 pl-4">
            Especialistas iOS
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
            
            {/* MoviePro */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-white text-lg">MoviePro</h3>
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-1 rounded font-bold">$$ (Único)</span>
                </div>
                <p className="text-xs text-white/60 mb-4">
                    Ideal para setups híbridos. Suporta saída HDMI limpa (para monitores externos) e gravação MultiCam (duas câmeras ao mesmo tempo).
                </p>
                <div className="flex gap-2 flex-wrap">
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-white/40">Vectorscope</span>
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-white/40">Dolby Vision</span>
                </div>
            </div>

            {/* Mavis */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-white text-lg">Mavis Camera</h3>
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-1 rounded font-bold">$$ (Anual)</span>
                </div>
                <p className="text-xs text-white/60 mb-4">
                    Interface técnica com "DOP Mode". Focado em broadcast, com Vectorscope em tempo real e timecode sync via UltraSync BLUE.
                </p>
                <div className="flex gap-2 flex-wrap">
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-white/40">Waveform</span>
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-white/40">False Color</span>
                </div>
            </div>

            {/* Beastcam */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-white text-lg">Beastcam</h3>
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-1 rounded font-bold">$ (Baixo)</span>
                </div>
                <p className="text-xs text-white/60 mb-4">
                    Opção acessível e poderosa. Desenvolvido pela Beastgrip. Ótimo para quem está começando e quer controle manual sem gastar muito.
                </p>
                <div className="flex gap-2 flex-wrap">
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-white/40">Focus Peaking</span>
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-white/40">Hardware Support</span>
                </div>
            </div>

            {/* CinemaP3 */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-white text-lg">CinemaP3</h3>
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-1 rounded font-bold">Gratuito/IAP</span>
                </div>
                <p className="text-xs text-white/60 mb-4">
                    Focado no espaço de cor P3 e workflows Apple Log. Ferramentas de análise robustas e integração com Final Cut.
                </p>
                <div className="flex gap-2 flex-wrap">
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-white/40">Log Profiles</span>
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-white/40">LUT Support</span>
                </div>
            </div>

        </div>
    </section>

    {/* 5. TABELA COMPARATIVA MASTER */}
    <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 overflow-hidden">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Layers className="text-purple-400"/> Tabela Mestra de Ferramentas
        </h3>
        
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                    <tr className="bg-white/5 text-[10px] uppercase tracking-wider text-white/50 border-b border-white/10">
                        <th className="p-4 font-bold">App</th>
                        <th className="p-4 text-center">Plataforma</th>
                        <th className="p-4 text-center text-pink-300">False Color</th>
                        <th className="p-4 text-center text-blue-300">Waveform</th>
                        <th className="p-4 text-center text-yellow-300">Zebras</th>
                        <th className="p-4 text-center text-green-300">Peaking</th>
                        <th className="p-4 text-right">Custo Est.</th>
                    </tr>
                </thead>
                <tbody className="text-xs text-white/80 divide-y divide-white/5 font-medium">
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white text-sm">FiLMiC Pro</td>
                        <td className="p-4 text-center">iOS / Android</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-right text-red-300">Assinatura</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white text-sm">Blackmagic</td>
                        <td className="p-4 text-center">iOS / Android</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center text-white/20">-</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-right text-green-400">Grátis</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white text-sm">Protake</td>
                        <td className="p-4 text-center">iOS / Android</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-right text-yellow-300">Grátis / Pro</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white text-sm">McPro24fps</td>
                        <td className="p-4 text-center text-green-400">Android</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center text-white/20">Histograms</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-right text-blue-300">$15 (Único)</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white text-sm">MoviePro</td>
                        <td className="p-4 text-center text-blue-400">iOS</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-right text-blue-300">$10 (Único)</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white text-sm">Kino</td>
                        <td className="p-4 text-center text-blue-400">iOS</td>
                        <td className="p-4 text-center text-white/20">-</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-center text-white/20">-</td>
                        <td className="p-4 text-center"><CheckCircle size={14} className="text-green-500 mx-auto"/></td>
                        <td className="p-4 text-right text-blue-300">$20 (Único)</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>

    {/* 6. CONSIDERAÇÕES FINAIS (WARNINGS) */}
    <section className="bg-red-900/10 border border-red-500/20 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-start">
        <div className="p-4 bg-red-500/20 rounded-full text-red-400 shrink-0">
            <AlertTriangle size={32} />
        </div>
        <div className="space-y-4">
            <h4 className="text-xl font-bold text-white">Limitações de Hardware & Realidade</h4>
            <p className="text-white/70 text-sm leading-relaxed">
                Ter o app não transforma seu sensor. Recursos como <strong>False Color</strong> dependem da interpretação do software e podem variar entre telas OLED e LCD. Além disso, gravação em Log ou ProRes exige processadores potentes (iPhone 13 Pro ou superior, Galaxy S23 ou superior).
            </p>
            <div className="bg-black/20 p-4 rounded-xl border border-red-500/10 text-xs text-white/60">
                <strong>Dica Profissional:</strong> Sempre teste a versão gratuita ou "trial" antes de comprar para garantir que seu dispositivo suporta todas as ferramentas de monitoramento em tempo real.
            </div>
        </div>
    </section>

    </div>
  );
};

export default AppsModule;

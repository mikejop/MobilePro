import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Camera, Sun, Grid, Aperture, Layers, CheckCircle, Zap, BarChart2, Maximize, Smartphone, Lock, Play, Settings, Image as ImageIcon, X, Radio, Activity, Clock, Eye, Move } from 'lucide-react';
import { photometryTools, zoneSystemTool } from '../data/MachineData';
import { PhotometryContent } from '../tools/PhotometryDetails';

const MachineModule: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<typeof photometryTools[0] | null>(null);
  const [exposureTab, setExposureTab] = useState<'ISO' | 'SHUTTER' | 'APERTURE'>('ISO');

  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HERO SECTION */}
      <div className="relative overflow-hidden p-8 md:p-16 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider shadow-lg">
                <Camera size={14} />
                Módulo 01 • Aula 03
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                Domando a Máquina: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                    Controle Técnico Total
                </span>
            </h1>
            
            <p className="text-xl text-white/70 max-w-3xl leading-relaxed border-l-4 border-emerald-500 pl-8">
                Deixe de "chutar" a exposição olhando para o brilho da tela. Aqui você aprenderá a estrutura matemática da imagem, transformando seu celular em uma câmera de cinema.
            </p>
        </div>
      </div>

      {/* 1. WORKFLOW (PREPARATION) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-emerald-400 border border-emerald-500/20">
                <CheckCircle size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">1. Workflow de Filmagem</h2>
                <p className="text-white/50 text-sm">A disciplina separa o amador do profissional. O ritual antes do REC.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-emerald-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-4 text-emerald-300 font-bold">
                    <Smartphone size={20} /> Limpeza da Lente
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                    <strong>O erro número 1.</strong> A gordura do dedo cria "flares" leitosos e destrói o contraste da imagem. Pano de microfibra é item obrigatório no bolso.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-emerald-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-4 text-emerald-300 font-bold">
                    <Zap size={20} /> Modo Avião
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                    O celular deve deixar de ser telefone e virar câmera. Uma notificação vibrando pode arruinar uma estabilização ou interromper a gravação do arquivo.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-emerald-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-4 text-emerald-300 font-bold">
                    <Lock size={20} /> Travamento (Lock)
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                    Tocar e segurar na tela para travar <strong>Foco e Exposição</strong>. Nunca grave com o celular "caçando" a luz ou o foco automaticamente.
                </p>
            </div>
        </div>

        <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1 space-y-2">
                <h4 className="text-white font-bold flex items-center gap-2"><Play size={16} className="text-emerald-400"/> A Regra dos 5 Segundos (Handles)</h4>
                <p className="text-sm text-white/60">
                    Comece a gravar 5 segundos <strong>antes</strong> da ação e corte 5 segundos <strong>depois</strong>. Isso garante "gordura" para transições na edição e estabiliza o início e fim do clipe.
                </p>
            </div>
            <div className="h-full w-px bg-white/10 hidden md:block"></div>
            <div className="flex-1 space-y-2">
                <h4 className="text-white font-bold flex items-center gap-2"><Layers size={16} className="text-emerald-400"/> Gestão de Mídia</h4>
                <p className="text-sm text-white/60">
                    Não espere o celular encher. Transfira arquivos diariamente. Organize pastas por data ou cena, não jogue tudo num "Rolo da Câmera" infinito.
                </p>
            </div>
        </div>
      </section>

      {/* 2. EXPOSIÇÃO (PHYSICS) - TABBED INTERFACE */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-yellow-400 border border-yellow-500/20">
                <Sun size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">2. A Ciência da Exposição</h2>
                <p className="text-white/50 text-sm">Gerenciamento de fótons. O Triângulo de Exposição.</p>
            </div>
        </div>

        <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-1 rounded-[2rem] border border-white/10">
            
            {/* TABS HEADER */}
            <div className="flex p-2 gap-2 overflow-x-auto custom-scrollbar">
                <button 
                    onClick={() => setExposureTab('ISO')}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm transition-all whitespace-nowrap ${
                        exposureTab === 'ISO' 
                        ? 'bg-yellow-500 text-slate-900 shadow-lg shadow-yellow-500/20' 
                        : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                    }`}
                >
                    <Zap size={18} /> ISO (Ganho)
                </button>
                <button 
                    onClick={() => setExposureTab('SHUTTER')}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm transition-all whitespace-nowrap ${
                        exposureTab === 'SHUTTER' 
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' 
                        : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                    }`}
                >
                    <Clock size={18} /> Shutter Speed
                </button>
                <button 
                    onClick={() => setExposureTab('APERTURE')}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm transition-all whitespace-nowrap ${
                        exposureTab === 'APERTURE' 
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                        : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                    }`}
                >
                    <Aperture size={18} /> Abertura
                </button>
            </div>

            {/* TAB CONTENT: ISO */}
            {exposureTab === 'ISO' && (
                <div className="p-6 md:p-8 space-y-8 animate-fadeIn">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-2xl font-bold text-white">A Anatomia do ISO: Ganho, Ruído e Textura</h4>
                        <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">Sensibilidade</span>
                    </div>

                    <div className="w-full max-w-lg mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-lg mb-6">
                        <img 
                            src="https://photographylife.com/wp-content/uploads/2009/12/ISO-brightness-chart.jpg" 
                            alt="Gráfico de Brilho e Ruído ISO" 
                            className="w-full h-auto object-cover"
                        />
                    </div>

                    <div className="prose prose-invert max-w-none text-white/70 leading-relaxed text-sm">
                        <p>
                            No mundo da direção de fotografia, o ISO é frequentemente o pilar mais mal compreendido do triângulo de exposição. Para o iniciante, ele parece ser apenas um controle de "brilho" da imagem, uma ferramenta mágica para fazer uma cena escura ficar clara. No entanto, para o diretor de fotografia experiente, <strong>o ISO não é luz; o ISO é amplificação.</strong> Entender essa distinção semântica muda completamente a maneira como você opera sua câmera, especialmente em um dispositivo com limitações físicas como o celular.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-black/20 p-6 rounded-2xl border border-white/5">
                            <h5 className="text-yellow-200 font-bold mb-3 flex items-center gap-2"><Radio size={18}/> A Analogia do Rádio</h5>
                            <p className="text-sm text-white/70 leading-relaxed">
                                Para visualizar o funcionamento do ISO, é útil compará-lo ao sistema de som de um rádio. A luz que entra pela lente é como o sinal de música que chega pela antena: é a informação pura e original. O ISO, por sua vez, é o botão de volume. Se o sinal da música for fraco (pouca luz na cena), você pode aumentar o volume (subir o ISO) para ouvir melhor. Contudo, ao fazer isso, você não aumenta apenas a música; você aumenta também o chiado, a estática e as interferências de fundo. Na imagem digital, esse "chiado" visual é o que chamamos de ruído.
                            </p>
                        </div>
                        
                        <div className="bg-black/20 p-6 rounded-2xl border border-white/5">
                            <h5 className="text-yellow-200 font-bold mb-3 flex items-center gap-2"><Activity size={18}/> Relação Sinal-Ruído</h5>
                            <p className="text-sm text-white/70 leading-relaxed">
                                O conceito técnico central aqui é a <strong>Relação Sinal-Ruído (Signal-to-Noise Ratio)</strong>. Todo sensor eletrônico gera uma pequena quantidade de energia estática, mesmo no escuro absoluto. Quando você opera com o ISO baixo (geralmente entre 50 e 100 em celulares), o sinal da luz é muito mais forte que esse ruído de fundo, resultando em uma imagem limpa, "cremosa" e com cores sólidas. À medida que você sobe o ISO para 800, 1600 ou 3200, você está ordenando que o computador da câmera amplifique a voltagem recebida. O resultado é que aquele ruído de fundo, antes invisível, torna-se aparente.
                            </p>
                        </div>
                    </div>

                    <div className="bg-red-900/10 border-l-4 border-red-500 p-6 rounded-r-2xl">
                        <h5 className="text-red-300 font-bold mb-2">O Custo Oculto: Perda de Faixa Dinâmica</h5>
                        <p className="text-sm text-white/70 leading-relaxed">
                            Existe ainda um "custo oculto" no aumento do ISO que muitos ignoram: a perda de Faixa Dinâmica (Dynamic Range). A câmera tem sua melhor performance sempre no seu "ISO Nativo" — o ponto de calibração base do sensor. À medida que você se afasta desse valor base, aumentando a sensibilidade, a capacidade da câmera de registrar detalhes simultâneos nas sombras profundas e nas luzes altas diminui drasticamente.
                        </p>
                    </div>

                    <div>
                        <h5 className="text-white font-bold mb-3 border-b border-white/10 pb-2">A Filosofia de Operação</h5>
                        <p className="text-sm text-white/70 leading-relaxed mb-4">
                            Portanto, a filosofia de operação para quem filma com celular deve ser de encarar o ISO como o último recurso, e não o primeiro.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1 bg-black/40 p-4 rounded-xl text-center border border-white/10">
                                <span className="block text-xs uppercase font-bold text-white/40 mb-1">Passo 1</span>
                                <strong className="text-white text-sm">Luz Física</strong>
                                <p className="text-xs text-white/50 mt-1">Abrir janela, acender abajur.</p>
                            </div>
                            <div className="flex-1 bg-black/40 p-4 rounded-xl text-center border border-white/10">
                                <span className="block text-xs uppercase font-bold text-white/40 mb-1">Passo 2</span>
                                <strong className="text-white text-sm">Obturador</strong>
                                <p className="text-xs text-white/50 mt-1">Ajustar velocidade (limite motion blur).</p>
                            </div>
                            <div className="flex-1 bg-yellow-500/10 p-4 rounded-xl text-center border border-yellow-500/30">
                                <span className="block text-xs uppercase font-bold text-yellow-500/50 mb-1">Passo 3 (Último)</span>
                                <strong className="text-yellow-200 text-sm">ISO</strong>
                                <p className="text-xs text-yellow-200/50 mt-1">Apenas se não houver alternativa.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB CONTENT: SHUTTER SPEED */}
            {exposureTab === 'SHUTTER' && (
                <div className="p-6 md:p-8 space-y-8 animate-fadeIn">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-2xl font-bold text-white">Shutter Speed (Obturador)</h4>
                        <span className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">Movimento</span>
                    </div>

                    <p className="text-white/70 leading-relaxed">
                        Se o ISO é o volume do rádio, o Shutter Speed é o tempo que você deixa a janela aberta. Ele controla duas coisas fundamentais: a quantidade de luz que entra e, mais artisticamente, como o <strong>movimento</strong> é registrado.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-black/20 p-6 rounded-2xl border border-white/5">
                            <h5 className="text-blue-300 font-bold mb-3 flex items-center gap-2"><Move size={18}/> Motion Blur (Borrão de Movimento)</h5>
                            <ul className="space-y-4 text-sm text-white/70">
                                <li>
                                    <strong className="text-white block">Shutter Rápido (1/500, 1/1000):</strong>
                                    Congela o movimento. Cada gota de chuva vira um cristal nítido. Cria uma estética "nervosa", usada em cenas de ação (Estilo "O Resgate do Soldado Ryan").
                                </li>
                                <li>
                                    <strong className="text-white block">Shutter Lento (1/30, 1/10):</strong>
                                    Borra o movimento. Luzes de carros viram riscos. Cria uma estética onírica ou de embriaguez.
                                </li>
                            </ul>
                        </div>

                        <div className="bg-blue-900/10 border border-blue-500/30 p-6 rounded-2xl flex flex-col justify-center">
                            <h5 className="text-blue-200 font-bold mb-4 text-center text-lg">A Regra dos 180 Graus</h5>
                            <div className="text-center space-y-4">
                                <p className="text-sm text-white/80">
                                    Para que o movimento no vídeo pareça natural ao olho humano (cinematográfico), a velocidade do obturador deve ser o dobro da taxa de quadros (frame rate).
                                </p>
                                <div className="bg-black/40 p-4 rounded-xl inline-block border border-white/10">
                                    <div className="text-3xl font-black text-white mb-1">1 / (2 x FPS)</div>
                                    <span className="text-xs text-white/50 uppercase tracking-widest">A Fórmula de Ouro</span>
                                </div>
                                <div className="text-xs text-white/60">
                                    <p>Filma a 24fps? Shutter em <strong>1/48</strong> (ou 1/50).</p>
                                    <p>Filma a 60fps? Shutter em <strong>1/120</strong>.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB CONTENT: APERTURE */}
            {exposureTab === 'APERTURE' && (
                <div className="p-6 md:p-8 space-y-8 animate-fadeIn">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-2xl font-bold text-white">Abertura (Diafragma)</h4>
                        <span className="bg-emerald-500/20 text-emerald-300 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">Profundidade</span>
                    </div>

                    <p className="text-white/70 leading-relaxed">
                        A Abertura é a pupila da sua lente. Ela determina o diâmetro do orifício por onde a luz passa (medido em f-stops). No entanto, sua função artística mais poderosa é o controle da <strong>Profundidade de Campo</strong> (o famoso fundo desfocado).
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-black/20 p-6 rounded-2xl border border-white/5">
                            <h5 className="text-emerald-300 font-bold mb-3 flex items-center gap-2"><Eye size={18}/> F-Stops e Desfoque</h5>
                            <ul className="space-y-4 text-sm text-white/70">
                                <li>
                                    <strong className="text-white block">Abertura Grande (f/1.4, f/1.8):</strong>
                                    A pupila está dilatada. Muita luz entra. A profundidade de campo é rasa (apenas o nariz está em foco, as orelhas já desfocam). Cria o "bokeh".
                                </li>
                                <li>
                                    <strong className="text-white block">Abertura Pequena (f/16, f/22):</strong>
                                    A pupila está contraída. Pouca luz entra. A profundidade de campo é profunda (tudo em foco, do rosto à montanha no fundo).
                                </li>
                            </ul>
                        </div>

                        <div className="bg-emerald-900/10 border border-emerald-500/30 p-6 rounded-2xl">
                            <h5 className="text-emerald-200 font-bold mb-3 flex items-center gap-2"><Smartphone size={18}/> A Realidade Mobile</h5>
                            <div className="space-y-3 text-sm text-white/80">
                                <p>
                                    Diferente das câmeras de cinema, <strong>99% dos celulares possuem abertura fixa</strong> (geralmente f/1.7 ou f/1.8).
                                </p>
                                <p>
                                    Isso significa que você não pode fechar o diafragma para escurecer a imagem fisicamente. Se estiver muito sol, você é obrigado a usar filtros ND (óculos de sol para a lente) ou aumentar o Shutter Speed (quebrando a regra dos 180º).
                                </p>
                                <div className="bg-black/40 p-3 rounded-lg border border-white/10 mt-2 text-xs text-emerald-100/70 italic">
                                    O "Modo Retrato" e o "Modo Cinema" dos celulares simulam a abertura via software (inteligência artificial), criando um mapa de profundidade falso para borrar o fundo.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
      </section>

      {/* 3. FOTOMETRIA AVANÇADA (ANALYSIS) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-purple-400 border border-purple-500/20">
                <BarChart2 size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">3. Ferramentas de Análise (Fotometria)</h2>
                <p className="text-white/50 text-sm">Treine seu olho para ver gráficos onde os outros veem apenas imagem.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            
            {/* Zone System (Custom Layout) */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group md:col-span-2 lg:col-span-2 space-y-8">
                
                {/* Title */}
                <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${zoneSystemTool.styles.iconWrapper}`}>
                        <zoneSystemTool.icon size={24}/>
                    </div>
                    <h4 className="text-2xl font-bold text-white">{zoneSystemTool.title}</h4>
                </div>

                {/* Intro */}
                <p className="text-white/70 text-sm leading-relaxed max-w-4xl">
                    {zoneSystemTool.content.intro}
                </p>

                {/* VISUAL IMAGE RESTORED */}
                <div className="relative w-full h-64 md:h-96 rounded-3xl overflow-hidden border border-white/20 shadow-2xl mt-6 mb-8 group-hover:border-emerald-500/30 transition-all">
                    <img 
                        src={zoneSystemTool.imageUrl} 
                        alt="Zone System Ansel Adams" 
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-90" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-center text-center">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Referência Histórica</span>
                        <p className="text-xs text-white/60 font-mono">"The Tetons and the Snake River" (1942) - Ansel Adams</p>
                    </div>
                </div>

                {/* Concept & Application Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Concept */}
                    <div className="space-y-4">
                        <h5 className="text-emerald-400 font-bold text-lg border-b border-emerald-500/20 pb-2">
                            {zoneSystemTool.content.concept.title}
                        </h5>
                        <p className="text-sm text-white/60">{zoneSystemTool.content.concept.description}</p>
                        <ul className="space-y-3">
                            {zoneSystemTool.content.concept.points.map((pt, i) => (
                                <li key={i} className="text-sm text-white/70">
                                    <strong className="text-white block mb-1">{pt.label}</strong>
                                    {pt.text}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Application */}
                    <div className="space-y-4">
                        <h5 className="text-emerald-400 font-bold text-lg border-b border-emerald-500/20 pb-2">
                            {zoneSystemTool.content.application.title}
                        </h5>
                        <p className="text-sm text-white/60">{zoneSystemTool.content.application.description}</p>
                        <ul className="space-y-3">
                            {zoneSystemTool.content.application.points.map((pt, i) => (
                                <li key={i} className="text-sm text-white/70">
                                    <strong className="text-white block mb-1">{pt.label}</strong>
                                    {pt.text}
                                </li>
                            ))}
                        </ul>
                        <div className="bg-emerald-900/10 p-3 rounded-xl border border-emerald-500/10 text-xs text-emerald-200/80 italic mt-4">
                            {zoneSystemTool.content.application.conclusion}
                        </div>
                    </div>
                </div>

                {/* Skin Tones Section */}
                <div className="space-y-4 border-t border-white/5 pt-6">
                    <h5 className="text-white font-bold text-lg flex items-center gap-2">
                        <Smartphone size={20} className="text-emerald-400" />
                        {zoneSystemTool.skinTones.title}
                    </h5>
                    <div className="prose prose-invert prose-sm max-w-none text-white/70 space-y-4">
                        {zoneSystemTool.skinTones.paragraphs.map((p, i) => (
                            <p key={i} className="leading-relaxed">{p}</p>
                        ))}
                    </div>
                </div>

            </div>

            {/* Clickable Photometry Tools */}
            {photometryTools.map((tool) => (
                <button 
                    key={tool.id} 
                    onClick={() => setSelectedTool(tool)}
                    className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors group text-left focus:outline-none focus:ring-2 focus:ring-emerald-500/50 flex flex-col h-full"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-lg ${tool.styles.iconWrapper}`}>
                            <tool.icon size={20}/>
                        </div>
                        <h4 className="font-bold text-white">{tool.title}</h4>
                    </div>
                    
                    {/* VISUAL PREVIEW IMAGE RESTORED */}
                    <div className="w-full h-48 rounded-xl overflow-hidden mb-6 border border-white/10 relative group-hover:border-white/30 transition-all">
                        <img 
                            src={tool.imageUrl} 
                            alt={tool.title} 
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
                    </div>

                    <p className="text-sm text-white/70 mb-4 leading-relaxed flex-1">
                        {tool.description}
                    </p>
                    <div className={`text-xs font-bold border-t border-white/10 pt-3 mt-auto w-full ${tool.styles.tipText}`}>
                        <strong className="block mb-1 opacity-70 uppercase tracking-wider">Dica Prática:</strong>
                        {tool.tip}
                    </div>
                </button>
            ))}

        </div>
      </section>

      {/* 4. COMPOSIÇÃO (ART) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-cyan-400 border border-cyan-500/20">
                <Grid size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">4. Composição Avançada</h2>
                <p className="text-white/50 text-sm">A Engenharia do Olhar. Esqueça a regra dos terços básica.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
                <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
                    <h4 className="text-xl font-bold text-white mb-3">Equilíbrio de Massas</h4>
                    <p className="text-sm text-white/70 leading-relaxed mb-4">
                        Cada objeto tem um "peso visual". Uma composição equilibrada distribui esses pesos como uma balança.
                    </p>
                    <ul className="space-y-2 text-sm text-white/60">
                        <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-1.5"/> Objetos grandes pesam mais.</li>
                        <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-1.5"/> Áreas claras atraem o olho primeiro (peso maior).</li>
                        <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-1.5"/> Cores quentes avançam, frias recuam.</li>
                    </ul>
                </div>

                <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
                    <h4 className="text-xl font-bold text-white mb-3">Leading Lines (Linhas de Fuga)</h4>
                    <p className="text-sm text-white/70 leading-relaxed">
                        Use arquitetura ou elementos naturais (corrimãos, estradas) para criar um "túnel visual" que obriga o espectador a olhar para o sujeito.
                    </p>
                </div>
                
                <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl">
                    <h4 className="text-xl font-bold text-white mb-3">Espaço Negativo & Ar</h4>
                    <p className="text-sm text-white/70 leading-relaxed">
                        O espaço vazio é tão importante quanto o preenchido. O "Look Room" (espaço para o olhar) dá direção à intenção do personagem. Cortar esse espaço gera claustrofobia proposital.
                    </p>
                </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 p-8 rounded-3xl flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5"><Maximize size={120}/></div>
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2 relative z-10">
                    <Layers className="text-cyan-400" /> Profundidade & Paralaxe
                </h4>
                <p className="text-sm text-white/70 leading-relaxed mb-6 relative z-10">
                    O vídeo é 2D. Para simular 3D, precisamos de camadas e movimento relativo.
                </p>
                <div className="space-y-4 relative z-10">
                    <div className="flex gap-4 items-center bg-black/20 p-4 rounded-xl border border-white/5">
                        <ImageIcon className="text-cyan-400 shrink-0" size={24} />
                        <div>
                            <span className="text-cyan-400 font-bold text-xs uppercase block mb-1">Camadas</span>
                            <span className="text-xs text-white/60">Primeiro plano (Blur) + Sujeito + Fundo.</span>
                        </div>
                    </div>
                    <div className="flex gap-4 items-center bg-black/20 p-4 rounded-xl border border-white/5">
                        <Settings className="text-cyan-400 shrink-0" size={24} />
                        <div>
                            <span className="text-cyan-400 font-bold text-xs uppercase block mb-1">Paralaxe</span>
                            <span className="text-xs text-white/60">Mover a câmera lateralmente faz o primeiro plano passar rápido e o fundo devagar. Isso cria volume instantâneo.</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* MODAL LIGHTBOX - PHOTOMETRY TOOLS */}
      {selectedTool && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
            onClick={() => setSelectedTool(null)}
          />
          <div className="relative bg-[#0f172a] border border-white/10 rounded-3xl w-full md:w-[60vw] max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl animate-fadeIn">
            
            <button 
              onClick={() => setSelectedTool(null)}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white/70 transition-colors z-50"
            >
              <X size={20} />
            </button>

            <div className="p-8">
              <div className="mb-8 border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-lg ${selectedTool.styles.iconWrapper}`}>
                          <selectedTool.icon size={24}/>
                      </div>
                      <h3 className="text-2xl font-bold text-white">{selectedTool.title}</h3>
                  </div>
                  <p className="text-white/60 text-sm">{selectedTool.description}</p>
              </div>

              {PhotometryContent[selectedTool.id] ? (
                React.createElement(PhotometryContent[selectedTool.id])
              ) : (
                <div className="text-center py-20">
                  <p className="text-white/50">Conteúdo em desenvolvimento.</p>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
};

export default MachineModule;
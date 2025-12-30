
import React from 'react';
import { Smartphone, Scissors, Music, Zap, Layers, Instagram, Workflow, Clock, Wand2, Type, Sun, MoveHorizontal, CheckCircle, XCircle, Eye, Film, Volume2, Activity, Split, RefreshCw, Play, Pause, FastForward, Anchor, MousePointer2, BookOpen, Brain, Hammer, EyeOff, Image as ImageIcon, Target, MonitorPlay, TrendingUp, Palette, Sliders, AlertTriangle } from 'lucide-react';
import VerticalCanvasTool from '../tools/VerticalCanvasTool';

const InstagramEditingModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HEADER HERO */}
      <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-900 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-md">
                Módulo 04 • Aula 01
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                A Gramática da Edição: <br />
                <span className="text-pink-200">
                    Cortes, Ritmo e Significado
                </span>
            </h1>
            <p className="text-lg text-white/90 max-w-3xl leading-relaxed border-l-4 border-white pl-6">
                A edição não é apenas remover o que sobrou; é a "terceira escrita" do roteiro. Dominar os tipos de corte é dominar a respiração e o piscar de olhos da sua audiência.
            </p>
        </div>
      </div>

      {/* 1. PONTOS PRINCIPAIS (TEORIA) */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <BookOpen className="text-pink-400" /> Pontos Principais sobre Edição
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-pink-300 block mb-2 text-sm flex items-center gap-2"><Eye size={16}/> Gramática Visual</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    Evidências teóricas indicam que os tipos de cortes não são meras transições técnicas, mas a sintaxe fundamental da linguagem cinematográfica; a escolha entre um corte seco (Hard Cut) e uma dissolução (Dissolve) altera semanticamente a percepção de tempo e espaço.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-pink-300 block mb-2 text-sm flex items-center gap-2"><Activity size={16}/> Continuidade vs. Descontinuidade</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    A pesquisa em cognição visual sugere que o cérebro humano busca continuidade. Técnicas como o "Corte em Ação" exploram essa tendência para tornar a edição invisível, enquanto o Jump Cut rompe deliberadamente essa fluidez para criar urgência.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-pink-300 block mb-2 text-sm flex items-center gap-2"><Volume2 size={16}/> Manipulação Sonora</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    É provável que a fluidez de um diálogo dependa mais do áudio do que da imagem. O uso de J-Cuts e L-Cuts é a ferramenta primária para suavizar transições e manter o fluxo narrativo orgânico.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                <strong className="text-pink-300 block mb-2 text-sm flex items-center gap-2"><RefreshCw size={16}/> Associação Simbólica</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    Estudos sobre o Efeito Kuleshov demonstram que o significado de um plano é alterado pelo plano que o segue. O Match Cut eleva esse conceito criando metáforas visuais instantâneas.
                </p>
            </div>
        </div>
      </section>

      {/* 2. O MINDSET: VELOCIDADE VS PERFEIÇÃO */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl space-y-4">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Zap className="text-yellow-400" /> A Regra de Ouro
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
                No Instagram e TikTok, a perfeição técnica perde para a <strong>autenticidade</strong> e a <strong>velocidade</strong>. Um vídeo "cru" e bem contado engaja mais do que uma superprodução chata.
            </p>
            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 rounded-r-xl">
                <p className="text-xs text-yellow-200 font-medium">
                    "O editor de vídeo mobile não é um técnico, é um DJ. Seu trabalho é manter o ritmo para ninguém sair da pista (rolar o feed)."
                </p>
            </div>
        </div>

        <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl space-y-4">
             <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Scissors className="text-pink-400" /> O Poder do Corte
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
                O maior erro de quem começa é ter "dó" de cortar. Se você respirou, cortou. Se pensou no que ia dizer, cortou. O silêncio é o inimigo da retenção.
            </p>
            <div className="flex gap-4 mt-4">
                <div className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">Dinâmico</div>
                <div className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">Rápido</div>
                <div className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">Direto</div>
            </div>
        </div>
      </section>

      {/* 3. DICIONÁRIO VISUAL DE CORTES COMPLETO */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3 mb-6">
            <Film className="text-purple-400" /> Dicionário Visual de Cortes
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Standard Cut */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden group">
                    <div className="flex w-full h-full">
                        <div className="w-1/2 h-full bg-blue-500/20 flex items-center justify-center border-r border-white/10">Cena A</div>
                        <div className="w-1/2 h-full bg-green-500/20 flex items-center justify-center">Cena B</div>
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-white/10 px-2 py-1 rounded text-white font-bold backdrop-blur-md">STANDARD CUT</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Standard Cut (Corte Seco)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        A transição imediata. Sem efeitos. <br/>
                        <span className="text-blue-300">Uso:</span> 90% do filme. Troca de ângulo ou avanço na história.
                    </p>
                </div>
            </div>

            {/* Jump Cut */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden">
                    <div className="flex gap-1 items-center">
                        <div className="w-8 h-12 bg-white/20 rounded"></div>
                        <div className="text-red-500 font-bold text-xs px-1">X</div>
                        <div className="w-8 h-12 bg-white/20 rounded"></div>
                        <div className="text-red-500 font-bold text-xs px-1">X</div>
                        <div className="w-8 h-12 bg-white/20 rounded"></div>
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-purple-600 px-2 py-1 rounded text-white font-bold">JUMP CUT</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Jump Cut (O Pulo)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        Corte no mesmo eixo, avançando o tempo. <br/>
                        <span className="text-purple-300">Uso:</span> Remover silêncios, criar urgência ou passar tempo rápido.
                    </p>
                </div>
            </div>

            {/* J-Cut */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex flex-col justify-center px-4 overflow-hidden">
                    <div className="w-full h-8 bg-blue-500/20 rounded mb-1 flex items-center px-2 text-[8px] text-blue-200 border border-blue-500/30">Vídeo Cena A</div>
                    <div className="w-full h-8 bg-green-500/20 rounded flex items-center px-2 text-[8px] text-green-200 relative border border-green-500/30">
                        Áudio Cena B (Entra antes)
                        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-green-500/40 border-r border-green-400"></div>
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-blue-600 px-2 py-1 rounded text-white font-bold">J-CUT</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">J-Cut (Áudio Lidera)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        Você ouve a próxima cena <i>antes</i> de vê-la. <br/>
                        <span className="text-blue-300">Uso:</span> Transições suaves. Cria curiosidade auditiva.
                    </p>
                </div>
            </div>

            {/* L-Cut */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex flex-col justify-center px-4 overflow-hidden">
                    <div className="w-full h-8 bg-green-500/20 rounded mb-1 flex items-center px-2 text-[8px] text-green-200 border border-green-500/30">
                        Vídeo Cena B (Entra)
                        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-blue-500/20 border-r border-blue-500/50"></div>
                    </div>
                    <div className="w-full h-8 bg-blue-500/20 rounded flex items-center px-2 text-[8px] text-blue-200 relative border border-blue-500/30">
                        Áudio Cena A (Continua)
                        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-blue-500/40 border-r border-blue-400"></div>
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-green-600 px-2 py-1 rounded text-white font-bold">L-CUT</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">L-Cut (Vídeo Lidera)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        O áudio da cena anterior continua na próxima. <br/>
                        <span className="text-green-300">Uso:</span> Mostrar reação de quem ouve enquanto o outro ainda fala.
                    </p>
                </div>
            </div>

            {/* Cut on Action */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden">
                    <div className="relative w-full h-full flex items-center justify-center">
                        <div className="absolute w-12 h-12 bg-white/10 rounded-full animate-ping"></div>
                        <div className="w-1 h-full bg-yellow-500/50 absolute top-0 left-1/2 transform -translate-x-1/2"></div>
                        <div className="flex items-center gap-4 z-10">
                            <div className="w-8 h-8 rounded bg-white/20">Soco (A)</div>
                            <Zap size={16} className="text-yellow-400"/>
                            <div className="w-8 h-8 rounded bg-white/20">Impacto (B)</div>
                        </div>
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-yellow-600 px-2 py-1 rounded text-white font-bold">CUT ON ACTION</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Cut on Action (Corte em Ação)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        Cortar no meio do movimento. O olho segue a ação e ignora o corte. <br/>
                        <span className="text-yellow-300">Uso:</span> Cenas de luta, abrir portas, sentar. Torna o corte invisível.
                    </p>
                </div>
            </div>

            {/* Match Cut */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden">
                    <div className="w-12 h-12 rounded-full border-4 border-white/30 flex items-center justify-center">
                        <RefreshCw size={16} className="text-white/50 animate-spin-slow"/>
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-orange-600 px-2 py-1 rounded text-white font-bold">MATCH CUT</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Match Cut (A Rima)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        Cortar entre dois objetos parecidos ou movimentos iguais. <br/>
                        <span className="text-orange-300">Uso:</span> Transições criativas (ex: Roda do carro vira um prato de comida).
                    </p>
                </div>
            </div>

            {/* Cross-Cut */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden">
                    <div className="grid grid-cols-2 w-full h-full">
                        <div className="bg-red-500/10 border-r border-white/10 flex items-center justify-center text-[8px] text-red-200">Vilão</div>
                        <div className="bg-blue-500/10 flex items-center justify-center text-[8px] text-blue-200">Herói</div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Split size={24} className="text-white/50" />
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-red-600 px-2 py-1 rounded text-white font-bold">CROSS-CUT</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Cross-Cut (Montagem Paralela)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        Alternar entre duas cenas acontecendo ao mesmo tempo. <br/>
                        <span className="text-red-300">Uso:</span> Gerar tensão. (ex: Bomba contando tempo vs Herói correndo).
                    </p>
                </div>
            </div>

            {/* Smash Cut */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full flex">
                        <div className="w-1/2 bg-blue-900/30 flex items-center justify-center text-[8px] text-blue-200">Silêncio</div>
                        <div className="w-1/2 bg-yellow-500/80 flex items-center justify-center text-[8px] text-black font-bold">CAOS!</div>
                    </div>
                    <div className="absolute w-0.5 h-full bg-white left-1/2 shadow-[0_0_10px_white]"></div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-yellow-600 px-2 py-1 rounded text-white font-bold">SMASH CUT</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Smash Cut (O Choque)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        Transição abrupta entre extremos (Calmo para Barulhento). <br/>
                        <span className="text-yellow-300">Uso:</span> Acordar de pesadelo, comédia ou susto.
                    </p>
                </div>
            </div>

            {/* Invisible Cut */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-r from-slate-800 via-black to-slate-800 flex items-center justify-center">
                        <div className="w-20 h-full bg-black blur-xl transform skew-x-12 translate-x-4"></div>
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-slate-600 px-2 py-1 rounded text-white font-bold">INVISIBLE CUT</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Invisible Cut (Corte Invisível)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        Esconder o corte na escuridão ou num movimento rápido (whip pan). <br/>
                        <span className="text-slate-300">Uso:</span> Criar ilusão de plano-sequência (ex: Birdman, 1917).
                    </p>
                </div>
            </div>

            {/* Cutaway */}
            <div className="space-y-4">
                <div className="aspect-video bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-4 border border-dashed border-white/30 rounded flex items-center justify-center bg-white/5">
                        <span className="text-[8px] text-white/50">Detalhe (B-Roll)</span>
                    </div>
                    <span className="absolute bottom-2 right-2 text-[10px] bg-teal-600 px-2 py-1 rounded text-white font-bold">CUTAWAY</span>
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Cutaway (Insert)</h4>
                    <p className="text-white/60 text-xs mt-1">
                        Cortar para um detalhe e voltar para a cena principal. <br/>
                        <span className="text-teal-300">Uso:</span> Revelar informação (olhar o relógio) ou esconder erro de continuidade.
                    </p>
                </div>
            </div>

        </div>
      </section>

      {/* SEÇÃO PSICOLÓGICA (Walter Murch) */}
      <section className="bg-gradient-to-r from-purple-900/20 to-slate-900 border border-purple-500/20 p-8 rounded-3xl">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Brain className="text-purple-400" /> Influências Psicológicas: O Piscar de Olhos
        </h3>
        <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4 text-white/80 leading-relaxed text-sm">
                <p>
                    O lendário editor <strong>Walter Murch</strong> teoriza em "Num Piscar de Olhos" que o corte cinematográfico funciona porque mimetiza o piscar dos olhos humanos. Nós "cortamos" a realidade visual quando piscamos para processar uma ideia nova ou mudar o foco de atenção.
                </p>
                <div className="bg-purple-500/10 p-4 rounded-xl border border-purple-500/20">
                    <p className="text-purple-200 text-xs font-medium italic">
                        "O lugar certo para cortar é onde o editor sente que o público piscaria mentalmente — no fim de um pensamento ou emoção."
                    </p>
                </div>
                <p>
                    Se o filme não pisca (corta) junto com o público, ele se torna cansativo ou entediante. O domínio dos cortes é a sincronização com a respiração cognitiva da audiência.
                </p>
            </div>
            <div className="shrink-0 bg-white/5 p-6 rounded-full border border-white/10">
                <Eye size={48} className="text-purple-300" />
            </div>
        </div>
      </section>

      {/* APLICAÇÕES AVANÇADAS */}
      <section className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <Hammer className="text-orange-400" size={24} /> Aplicações Práticas e Avançadas
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
                <strong className="text-white block text-sm border-l-2 border-orange-500 pl-3">Quebrando a Regra (180º)</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    Evite o "Dogma da Regra". Embora a regra dos 180 graus (eixo) seja vital para orientação espacial, quebrá-la deliberadamente com um corte seco pode gerar desorientação intencional em filmes de terror ou ação caótica.
                </p>
            </div>
            <div className="space-y-3">
                <strong className="text-white block text-sm border-l-2 border-orange-500 pl-3">O Som como Cola</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    Use o Sound Design como cola. Muitas vezes, um corte visual ruim pode ser salvo por um J-Cut sonoro bem executado, que "vende" a transição antes que o olho a rejeite.
                </p>
            </div>
            <div className="space-y-3 md:col-span-2">
                <strong className="text-white block text-sm border-l-2 border-orange-500 pl-3">Contexto de Gênero</strong>
                <p className="text-white/70 text-xs leading-relaxed">
                    Entenda o gênero: comédias beneficiam-se de cortes secos e rápidos (Smash Cuts) para timing cômico; dramas épicos pedem Dissolves e L-Cuts longos para peso emocional. A ferramenta técnica deve ser sempre serva da intenção narrativa.
                </p>
            </div>
        </div>
      </section>

      {/* 4. ENGENHARIA DE ÁUDIO MOBILE (O SANDWICH) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-green-400 border border-green-500/20">
                <Volume2 size={24} />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-white">Engenharia de Áudio: O "Sandwich"</h2>
                <p className="text-white/50 text-sm">Um vídeo ruim com áudio bom é assistível. Um vídeo lindo com áudio ruim é ignorado.</p>
            </div>
        </div>

        <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
            
            <div className="space-y-6 relative z-10">
                
                {/* Layer 1: Voz */}
                <div className="flex items-center gap-4">
                    <div className="w-24 text-right font-bold text-white text-sm">Camada 1<br/><span className="text-green-400">VOZ</span></div>
                    <div className="flex-1 bg-green-500/20 h-16 rounded-xl border border-green-500/50 flex items-center px-4 relative">
                        <div className="absolute inset-0 flex items-center justify-around opacity-50">
                            {[...Array(10)].map((_,i) => <div key={i} className="w-1 bg-green-400 h-8 rounded-full"></div>)}
                        </div>
                        <span className="relative z-10 text-green-100 font-bold text-xs bg-black/50 px-2 py-1 rounded">Volume: 100% (Principal)</span>
                    </div>
                </div>

                {/* Layer 2: SFX */}
                <div className="flex items-center gap-4">
                    <div className="w-24 text-right font-bold text-white text-sm">Camada 2<br/><span className="text-yellow-400">SFX</span></div>
                    <div className="flex-1 h-12 flex items-center relative">
                        <div className="absolute left-[20%] w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-[8px] text-black font-bold border-2 border-white">Pop</div>
                        <div className="absolute left-[60%] w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-[8px] text-black font-bold border-2 border-white">Swoosh</div>
                        <div className="w-full border-t-2 border-dashed border-white/10"></div>
                        <span className="absolute right-0 text-yellow-100/50 text-xs">Efeitos Sonoros (Pontuação)</span>
                    </div>
                </div>

                {/* Layer 3: Música */}
                <div className="flex items-center gap-4">
                    <div className="w-24 text-right font-bold text-white text-sm">Camada 3<br/><span className="text-blue-400">MÚSICA</span></div>
                    <div className="flex-1 bg-blue-500/10 h-12 rounded-xl border border-blue-500/20 flex items-center px-4">
                        <span className="text-blue-200 font-bold text-xs">Volume: 10-15% (Cama)</span>
                    </div>
                </div>

            </div>
            
            <div className="mt-8 bg-white/5 p-4 rounded-xl text-center border border-white/5">
                <p className="text-white/70 text-sm">
                    <strong>Dica Pro:</strong> Use a função "Ducking" (ou faça manualmente) para baixar a música automaticamente quando você fala.
                </p>
            </div>
        </div>
    </section>

      {/* 5. ANATOMIA DE UM REEL PERFEITO (VISUAL) */}
      <section className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Smartphone size={150}/></div>
        
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 relative z-10">
            <Instagram className="text-pink-500" /> A Estrutura Viral
        </h2>

        <div className="grid md:grid-cols-3 gap-6 relative z-10 mb-12">
            {/* O Gancho */}
            <div className="bg-white/5 border-t-4 border-pink-500 p-6 rounded-2xl flex flex-col h-full">
                <div className="text-pink-400 font-black text-4xl mb-2">0-3s</div>
                <h3 className="text-white font-bold text-lg mb-2">O Gancho (Hook)</h3>
                <p className="text-white/60 text-xs mb-4 flex-1">
                    É a capa do livro. Se não for interessante nos primeiros 3 segundos, ninguém vê o resto.
                </p>
                <div className="bg-black/30 p-3 rounded-lg text-xs text-white/80 border border-white/5">
                    <strong>Visual + Verbal:</strong> Título na tela E frase falada ao mesmo tempo.
                </div>
            </div>

            {/* O Conteúdo */}
            <div className="bg-white/5 border-t-4 border-purple-500 p-6 rounded-2xl flex flex-col h-full">
                <div className="text-purple-400 font-black text-4xl mb-2">3-50s</div>
                <h3 className="text-white font-bold text-lg mb-2">O Valor (Corpo)</h3>
                <p className="text-white/60 text-xs mb-4 flex-1">
                    Entregue o que prometeu. Use cortes a cada 3-5 segundos (mudança de ângulo ou zoom) para "resetar" a atenção do cérebro.
                </p>
                <div className="bg-black/30 p-3 rounded-lg text-xs text-white/80 border border-white/5">
                    <strong>Técnica:</strong> Zoom Digital (Pich-to-zoom) para enfatizar frases importantes.
                </div>
            </div>

            {/* A Chamada */}
            <div className="bg-white/5 border-t-4 border-indigo-500 p-6 rounded-2xl flex flex-col h-full">
                <div className="text-indigo-400 font-black text-4xl mb-2">Final</div>
                <h3 className="text-white font-bold text-lg mb-2">A Chamada (CTA)</h3>
                <p className="text-white/60 text-xs mb-4 flex-1">
                    Diga exatamente o que a pessoa deve fazer. Não assuma que ela sabe.
                </p>
                <div className="bg-black/30 p-3 rounded-lg text-xs text-white/80 border border-white/5">
                    <strong>Exemplo:</strong> "Comente EU QUERO para receber o link."
                </div>
            </div>
        </div>

        {/* EXPANDED VIRAL STRUCTURE CONTENT */}
        <div className="relative z-10 space-y-12 border-t border-white/10 pt-12">
            
            {/* Pontos Principais */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Target className="text-pink-400" size={24} /> Pontos Principais sobre Estruturas de Vídeos Virais
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <strong className="text-pink-300 block mb-2 text-sm">Engenharia de Retenção</strong>
                        <p className="text-white/70 text-xs leading-relaxed">Evidências de análise de dados (analytics) indicam que a viralidade não é acidental, mas estrutural; vídeos de alto desempenho seguem arquiteturas que manipulam a curva de retenção, evitando quedas bruscas de atenção nos primeiros segundos.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <strong className="text-pink-300 block mb-2 text-sm">A Primazia do Gancho (Hook)</strong>
                        <p className="text-white/70 text-xs leading-relaxed">A pesquisa confirma que o intervalo de 0-3 segundos é o filtro definitivo. A estrutura viral exige uma promessa visual e verbal imediata, onde a falha em "parar o scroll" torna irrelevante a qualidade do conteúdo subsequente.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <strong className="text-pink-300 block mb-2 text-sm">Ritmo e Interrupção de Padrão</strong>
                        <p className="text-white/70 text-xs leading-relaxed">É provável que o "corpo" do vídeo (3-50s) dependa de micro-eventos a cada 3-5 segundos (cortes, zooms, mudanças de ângulo) para "resetar" a atenção do cérebro, combatendo a habituação sensorial típica do consumo em telas pequenas.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <strong className="text-pink-300 block mb-2 text-sm">O Loop Narrativo</strong>
                        <p className="text-white/70 text-xs leading-relaxed">Estudos de algoritmos sugerem que estruturas circulares, onde o final do vídeo se conecta imperceptivelmente ao início, duplicam a taxa de reprodução (*replay rate*), sinalizando ao algoritmo que o conteúdo é altamente valioso.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 md:col-span-2 hover:bg-white/10 transition-colors">
                        <strong className="text-pink-300 block mb-2 text-sm">CTA Contextual</strong>
                        <p className="text-white/70 text-xs leading-relaxed">Parece provável que Chamadas para Ação (CTAs) genéricas diminuam o alcance. A estrutura viral moderna integra o CTA como uma conclusão lógica do valor entregue, oferecendo um próximo passo (o "imã") em troca do engajamento, em vez de apenas pedir por pedir.</p>
                    </div>
                </div>
            </div>

            {/* Conceitos / Aplicações / Impactos */}
            <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-pink-500 pl-3">Conceitos Básicos</strong>
                    <p className="text-white/70 text-sm leading-relaxed">
                        As Estruturas de Vídeos Virais são esqueletos narrativos pré-formatados que organizam a informação para maximizar o tempo de tela (*watch time*) e o engajamento. Elas variam desde o modelo clássico HVC (Hook-Value-CTA), apresentado na sua imagem, até formatos mais complexos como o *Storytelling Loop* ou a *Jornada do Herói Comprimida*.
                    </p>
                </div>
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-pink-500 pl-3">Aplicações Práticas</strong>
                    <p className="text-white/70 text-sm leading-relaxed">
                        Para aplicar a estrutura HVC: No <strong>Gancho</strong>, use títulos na tela sincronizados com a fala. No <strong>Corpo</strong>, use a técnica "Pinch-to-zoom" (zoom digital) para enfatizar palavras-chave e manter dinamismo. No <strong>Final</strong>, seja diretivo: "Comente X para ganhar Y", removendo a fricção de decisão do usuário.
                    </p>
                </div>
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-pink-500 pl-3">Impactos na Narrativa</strong>
                    <p className="text-white/70 text-sm leading-relaxed">
                        A estrutura define a emoção. Um formato de "Lista" gera autoridade e ordem. Um formato de "Reviravolta" gera surpresa e compartilhamento. Escolher a estrutura errada (ex: contar uma história longa sem um gancho agressivo) dilui a mensagem e perde o público antes do clímax.
                    </p>
                </div>
            </div>

            {/* Deep Dive Text */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
                <h4 className="text-xl font-bold text-white mb-4">A Ciência da Viralidade</h4>
                <div className="prose prose-invert max-w-none text-white/70 leading-relaxed text-sm space-y-4">
                    <p>
                        A viralidade na internet deixou de ser um fenômeno de sorte ("ser descoberto") para se tornar uma ciência de dados aplicada à narrativa. Historicamente, a estrutura de vídeos curtos descende do modelo AIDA (Atenção, Interesse, Desejo, Ação) da publicidade televisiva, mas foi radicalmente comprimida pela economia da atenção do TikTok e Reels. Onde um comercial de TV tinha 30 segundos para construir um argumento, um vídeo viral tem 3 segundos.
                    </p>
                    <p>
                        Essa compressão forçou a evolução de linguagens visuais agressivas, onde o silêncio é proibido e a estática é punida. A análise das estruturas virais revela que todas compartilham um objetivo comum: a satisfação imediata de uma curiosidade aberta no início. O criador de conteúdo moderno atua como um engenheiro de dopamina, desenhando fluxos que guiam o espectador através de vales de informação e picos de entretenimento, garantindo que a "taxa de conclusão" (completion rate) satisfaça os critérios dos algoritmos de recomendação.
                    </p>
                </div>
            </div>

            {/* Tabela de Estruturas */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Layers className="text-pink-400" size={24} /> Anatomia das Principais Estruturas Virais
                </h3>
                <div className="overflow-x-auto bg-black/20 border border-white/10 rounded-2xl shadow-xl">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                                <th className="p-4 font-bold w-[20%]">Nome da Estrutura</th>
                                <th className="p-4 w-[25%]">Padrão Sequencial</th>
                                <th className="p-4 w-[25%]">Psicologia e Mecânica</th>
                                <th className="p-4 w-[15%]">Melhor Aplicação</th>
                                <th className="p-4 w-[15%]">Exemplo Prático</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-pink-300">A Clássica (HVC)</td>
                                <td className="p-4 text-xs">1. Gancho (0-3s)<br/>2. Entrega de Valor<br/>3. CTA</td>
                                <td className="p-4 text-xs leading-relaxed">Baseada na reciprocidade. "Eu te dei uma informação rápida, agora você me dá um like/comentário".</td>
                                <td className="p-4 text-xs">Educação, Tutoriais, Dicas Rápidas.</td>
                                <td className="p-4 text-xs italic">"Como editar 2x mais rápido... [Dica]... Comente 'Edição' para o preset."</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-pink-300">O Loop Infinito</td>
                                <td className="p-4 text-xs">1. Gancho (Resposta)<br/>2. Contexto<br/>3. Conexão Final</td>
                                <td className="p-4 text-xs leading-relaxed">Explora o Replay Value. O cérebro não percebe onde termina e começa de novo.</td>
                                <td className="p-4 text-xs">Curiosidades, Fatos Rápidos.</td>
                                <td className="p-4 text-xs italic">Final: "...e é por isso que..."<br/>Início: "...você nunca deve usar Comic Sans."</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-pink-300">A Lista Invertida</td>
                                <td className="p-4 text-xs">1. Gancho (Top 3)<br/>2. Itens 3 e 2<br/>3. Item 1 (Surpresa)</td>
                                <td className="p-4 text-xs leading-relaxed">Cria antecipação crescente. O espectador fica até o final para ver o "número 1".</td>
                                <td className="p-4 text-xs">Reviews, Viagens, Gastronomia.</td>
                                <td className="p-4 text-xs italic">"3 lentes que todo filmmaker precisa. A número 1 vai te surpreender."</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-pink-300">A Polarização</td>
                                <td className="p-4 text-xs">1. Opinião Polêmica<br/>2. Justificativa<br/>3. Debate</td>
                                <td className="p-4 text-xs leading-relaxed">Aciona o viés de confirmação ou defesa tribal. Gera muitos comentários.</td>
                                <td className="p-4 text-xs">Opinião, Crítica, Análise.</td>
                                <td className="p-4 text-xs italic">"Por que a Sony FX3 é pior que o iPhone... [Argumento]... Você concorda?"</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-pink-300">Tensão (Storytelling)</td>
                                <td className="p-4 text-xs">1. Clímax (Flashforward)<br/>2. Contexto<br/>3. Resolução</td>
                                <td className="p-4 text-xs leading-relaxed">Começa pelo fim (In Media Res) para garantir interesse imediato.</td>
                                <td className="p-4 text-xs">Vlogs, Bastidores, Superação.</td>
                                <td className="p-4 text-xs italic">Mostra a câmera quebrada no chão (0s) -> Corta para o início do dia feliz.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-pink-300">Isso vs. Aquilo</td>
                                <td className="p-4 text-xs">1. Comparação<br/>2. Erro vs Acerto<br/>3. Resultado</td>
                                <td className="p-4 text-xs leading-relaxed">Prova visual imediata. O contraste ensina mais rápido que a fala.</td>
                                <td className="p-4 text-xs">Tutorial, Color Grading, Makeover.</td>
                                <td className="p-4 text-xs italic">Lado esquerdo: Sem color grading. Lado direito: Finalizado.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-pink-300">Resposta Visual</td>
                                <td className="p-4 text-xs">1. Pergunta na Tela<br/>2. Resposta Direta<br/>3. Aprofundamento</td>
                                <td className="p-4 text-xs leading-relaxed">Validação da comunidade. Incentiva outros a comentarem.</td>
                                <td className="p-4 text-xs">Q&A, Consultoria, Tira-dúvidas.</td>
                                <td className="p-4 text-xs italic">"O @João perguntou qual a melhor luz... Aqui está minha configuração."</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Psychology & Advanced */}
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-pink-900/20 to-slate-900 border border-pink-500/20 p-6 rounded-2xl">
                    <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Brain className="text-pink-400" size={20}/> Influências Psicológicas e a Dinâmica de Retenção
                    </h4>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                        A eficácia dessas estruturas reside no <em>Pacing</em> (ritmo). Psicologicamente, o cérebro moderno entra em estado de tédio muito rapidamente. A menção de "cortes a cada 3-5 segundos" na sua imagem de referência é baseada na necessidade de fornecer nova informação visual constantemente.
                    </p>
                    <p className="text-white/70 text-sm leading-relaxed">
                        O uso de legendas dinâmicas (que aparecem palavra por palavra) mantém o olho em movimento, impedindo a fixação estática que leva ao desinteresse. Além disso, o CTA final explora o gatilho mental do "Compromisso e Coerência": se a pessoa assistiu até o fim (investiu tempo), ela está psicologicamente mais propensa a realizar uma pequena ação (comentar) para justificar esse investimento.
                    </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                    <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <MonitorPlay className="text-pink-400" size={20}/> Aplicações Avançadas para Profissionais
                    </h4>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                        Para elevar a estrutura viral, combine técnicas: use um <strong>Gancho Polarizante</strong> dentro de uma estrutura de <strong>Lista</strong>. Exemplo: "3 Motivos pelos quais eu odeio a câmera que todos amam".
                    </p>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                        Atenção ao "Falso Fim": muitos criadores perdem retenção nos segundos finais porque o tom de voz "cai", sinalizando que o vídeo acabou antes do CTA. Mantenha a energia alta até o último frame.
                    </p>
                    <div className="bg-black/20 p-3 rounded-lg border border-white/5 text-xs text-white/60 italic">
                        Por fim, adapte a estrutura à plataforma. No TikTok, o <strong>Loop</strong> é rei. No Instagram Reels, o <strong>HVC</strong> visualmente estético tende a performar melhor para trazer seguidores qualificados. A estrutura é o mapa, mas a autenticidade é o território.
                    </div>
                </div>
            </div>

        </div>
      </section>

      {/* 6. FLUXO DE TRABALHO SIMPLIFICADO (TIMELINE) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-white border border-white/10">
                <Workflow size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white">O Fluxo de 4 Passos</h2>
        </div>

        <div className="space-y-4 relative">
            {/* Linha conectora */}
            <div className="absolute left-[28px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-pink-500 to-purple-900 opacity-30 hidden md:block"></div>

            {[
                { 
                    step: "1. A Limpeza (Decupagem)", 
                    desc: "Antes de editar, assista tudo. Delete o que ficou ruim. Marque com 'favorito' os melhores takes. Só leve para a timeline o que presta.",
                    icon: Eye, color: "text-blue-400"
                },
                { 
                    step: "2. O Corte Bruto (Skeleton)", 
                    desc: "Coloque os vídeos na ordem. Use a ferramenta 'Dividir' (Split) para tirar os silêncios, respirações e erros. O vídeo deve parecer que você não respira.",
                    icon: Scissors, color: "text-pink-400"
                },
                { 
                    step: "3. O Tempero (B-Roll e Texto)", 
                    desc: "Adicione vídeos de cobertura (B-Roll) por cima da sua fala para ilustrar. Coloque legendas automáticas e títulos coloridos.",
                    icon: Layers, color: "text-yellow-400"
                },
                { 
                    step: "4. A Música e Efeitos", 
                    desc: "A música é a última coisa! O volume dela deve ser 10% a 15%. Se tiver voz, a música é só uma cama, não o show principal.",
                    icon: Music, color: "text-green-400"
                }
            ].map((item, index) => (
                <div key={index} className="flex flex-col md:flex-row gap-6 bg-white/5 border border-white/10 p-6 rounded-2xl relative z-10 hover:border-white/20 transition-colors">
                    <div className="md:w-16 md:h-16 w-12 h-12 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center shrink-0 shadow-lg">
                        <item.icon className={item.color} size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-2">{item.step}</h3>
                        <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* 7. DICIONÁRIO VISUAL DE FERRAMENTAS */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12">
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Wand2 className="text-purple-400" /> Traduzindo as Ferramentas
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 text-center hover:bg-white/5 transition-colors">
                <Scissors className="mx-auto text-pink-400 mb-3" size={24}/>
                <strong className="text-white block text-sm mb-1">Dividir / Split</strong>
                <p className="text-[10px] text-white/50">Corta o vídeo em dois. Use para tirar o meio ruim.</p>
            </div>
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 text-center hover:bg-white/5 transition-colors">
                <Clock className="mx-auto text-blue-400 mb-3" size={24}/>
                <strong className="text-white block text-sm mb-1">Velocidade</strong>
                <p className="text-[10px] text-white/50">Deixa rápido (2x) ou lento (0.5x). Bom para mostrar processos.</p>
            </div>
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 text-center hover:bg-white/5 transition-colors">
                <Type className="mx-auto text-yellow-400 mb-3" size={24}/>
                <strong className="text-white block text-sm mb-1">Legenda Auto</strong>
                <p className="text-[10px] text-white/50">Essencial. Muita gente assiste sem som.</p>
            </div>
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 text-center hover:bg-white/5 transition-colors">
                <Sun className="mx-auto text-orange-400 mb-3" size={24}/>
                <strong className="text-white block text-sm mb-1">Ajustes</strong>
                <p className="text-[10px] text-white/50">Brilho e Contraste. Aumente um pouco para ficar "pop".</p>
            </div>
        </div>

        {/* EXPANDED CONTENT: STRATEGIC TOOLS APPLICATION */}
        <div className="mt-12 space-y-12 border-t border-white/10 pt-12">
            
            {/* Pontos Principais */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Target className="text-purple-400" size={24} /> Pontos Principais sobre a Aplicação Estratégica das Ferramentas
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><Activity size={16}/> O Ritmo Invisível (Além do Split)</strong>
                        <p className="text-white/70 text-xs leading-relaxed">Para ir além do básico, o corte (Split) deve ser usado para criar "respiração artificial" no vídeo; evidências de edição avançada indicam que cortar nos picos de áudio (waveform) cria uma cadência rítmica que hipnotiza o espectador, transformando falas monótonas em percussão narrativa.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><TrendingUp size={16}/> Dinâmica Não-Linear (Speed Ramping)</strong>
                        <p className="text-white/70 text-xs leading-relaxed">A pesquisa sobre retenção sugere que a mudança brusca de velocidade (de 100% para 200%) é chocante; a técnica avançada utiliza "Curvas" (Speed Ramps) para suavizar a entrada e saída da aceleração, imitando a física do movimento real e elevando a percepção de qualidade do vídeo.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><Type size={16}/> Hierarquia Visual na Legenda</strong>
                        <p className="text-white/70 text-xs leading-relaxed">É provável que legendas uniformes fiquem invisíveis após 5 segundos. A estratégia "dali para frente" envolve destacar palavras-chave (Keyword Highlighting) com cores ou tamanhos diferentes a cada frase, transformando o texto em um elemento gráfico ativo que guia o olhar, e não apenas uma transcrição passiva.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><Palette size={16}/> Colorimetria Intencional</strong>
                        <p className="text-white/70 text-xs leading-relaxed">Estudos de psicologia das cores apontam que o ajuste de "Temperatura" e "Matiz" (Tint) é mais crítico que o brilho; corrigir o balanço de branco automático do celular (frequentemente frio/verde) para tons de pele quentes e saudáveis é o que separa um vídeo "de celular" de uma produção cuidada.</p>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 lg:col-span-2 hover:bg-white/10 transition-colors">
                        <strong className="text-purple-300 block mb-2 text-sm flex items-center gap-2"><Layers size={16}/> Mixagem Visual</strong>
                        <p className="text-white/70 text-xs leading-relaxed">Parece provável que o segredo não esteja em usar uma ferramenta isolada, mas em sua combinação (Combo); acelerar um vídeo (Velocidade) enquanto se aumenta o contraste (Ajustes) cria uma estética de "timelapse de alta energia" que funciona como um ímã de atenção.</p>
                    </div>
                </div>
            </div>

            {/* Conceitos Avançados / Práticas / Impactos */}
            <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-purple-500 pl-3">Conceitos Avançados</strong>
                    <p className="text-white/70 text-sm leading-relaxed">
                        Partindo do pressuposto que você já sabe <em>o que</em> as ferramentas fazem, focamos agora no <em>como</em> elas constroem narrativa. Estamos falando de <strong>Design de Retenção</strong>: o uso orquestrado de corte, tempo, texto e cor para manipular a carga cognitiva do espectador, garantindo que ele consuma a informação sem esforço mental.
                    </p>
                </div>
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-purple-500 pl-3">Aplicações Práticas (Workflow Profissional)</strong>
                    <div className="text-white/70 text-sm leading-relaxed space-y-2">
                        <p>Para elevar o nível:</p>
                        <p><strong>• No Split:</strong> Pratique o "Corte J" (J-Cut) manual. Separe o áudio do vídeo, corte a imagem da pessoa A, mas deixe o áudio dela continuar por 1 segundo sobre a imagem da pessoa B. Isso remove a dureza do corte de celular.</p>
                        <p><strong>• Na Velocidade:</strong> Use a aceleração para "esconder" movimentos de câmera ruins. Se você tremeu ao mostrar um produto, acelere esse trecho em 3x; o tremor vira energia cinética intencional.</p>
                        <p><strong>• Nos Ajustes:</strong> Use a ferramenta "Vinheta" (Vignette) sutilmente após ajustar o contraste. Isso escurece as bordas e força o foco central, guiando o olho do espectador para o sujeito principal.</p>
                    </div>
                </div>
                <div className="space-y-3">
                    <strong className="text-white block text-lg border-l-2 border-purple-500 pl-3">Impactos na Narrativa</strong>
                    <p className="text-white/70 text-sm leading-relaxed">
                        O domínio avançado dessas ferramentas altera a percepção de autoridade. Um corte seco mal feito grita "amador". Um corte ritmado sussurra "profissional". Quando a velocidade flui organicamente e a cor favorece a pele, o espectador deixa de julgar a técnica e passa a confiar na mensagem. Você remove a fricção técnica entre o conteúdo e a audiência.
                    </p>
                </div>
            </div>

            {/* Deep Dive Narrative Text */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
                <div className="prose prose-invert max-w-none text-white/70 leading-relaxed text-sm">
                    <p>
                        Se a fase 1 (o print) é sobre "limpar e arrumar a casa", a fase 2 é sobre "decoração e arquitetura". No universo da edição mobile, muitos criadores estagnam no básico: cortam o erro, legendam tudo igual e sobem o brilho. O diferencial competitivo, no entanto, reside na <em>nuance</em>. Ferramentas de toque, quando usadas com mentalidade de cinema, permitem emular linguagens sofisticadas. O "Split" deixa de ser uma tesoura para virar um metrônomo; a "Velocidade" deixa de ser um efeito cômico para virar controle de tempo diegético. Analisando profundamente, percebemos que a limitação não está no app, mas na falta de repertório visual para aplicar essas funções de maneira criativa. A seguir, expandimos o potencial de cada ferramenta para um fluxo de trabalho de alta performance.
                    </p>
                </div>
            </div>

            {/* Technical Table */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Sliders className="text-purple-400" size={24} /> Aprofundamento Técnico: Do Básico ao Estratégico
                </h3>
                <p className="text-white/60 text-sm">Aqui transformamos a função mecânica do print em estratégia narrativa.</p>
                
                <div className="overflow-x-auto bg-black/20 border border-white/10 rounded-2xl shadow-xl">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                                <th className="p-4 font-bold w-[20%]">Ferramenta</th>
                                <th className="p-4 w-[25%]">O Uso Básico (O Print)</th>
                                <th className="p-4 w-[25%]">O Uso Estratégico (O Próximo Nível)</th>
                                <th className="p-4 w-[30%]">Técnica de Execução (Como Fazer)</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-pink-300">Dividir (Split)</td>
                                <td className="p-4 text-xs">Tirar o "meio ruim" ou silêncio.</td>
                                <td className="p-4 text-xs leading-relaxed"><strong>Pattern Interrupt (Interrupção de Padrão):</strong> Cortar não para limpar, mas para mudar a escala. Alternar entre plano médio e close-up (zoom digital) a cada frase de impacto.</td>
                                <td className="p-4 text-xs italic">Corte na pontuação da fala. No segundo clipe, dê um zoom de 10-15% com os dedos. Isso cria dinamismo visual sem precisar de duas câmeras.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-blue-300">Velocidade</td>
                                <td className="p-4 text-xs">Deixar rápido (2x) ou lento.</td>
                                <td className="p-4 text-xs leading-relaxed"><strong>Sincronia Musical e Transição:</strong> Usar a velocidade para "bater" o vídeo com a música. Acelerar o movimento da mão até o momento que o produto é revelado, voltando ao normal (1x) no impacto.</td>
                                <td className="p-4 text-xs italic">Use a função "Curva" (Curve) se disponível. Inicie em 1x, suba para 5x no movimento e desça suavemente para 1x na parada.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-yellow-300">Legenda Auto</td>
                                <td className="p-4 text-xs">Acessibilidade para quem está sem som.</td>
                                <td className="p-4 text-xs leading-relaxed"><strong>Hierarquia de Informação:</strong> Usar a legenda para ditar o que é importante. Palavras de preenchimento ficam pequenas/brancas; palavras-chave ficam grandes/amarelas ou vermelhas.</td>
                                <td className="p-4 text-xs italic">Edite em lote (Batch Edit) para corrigir o texto, mas edite individualmente (Style) as frases de gancho. Anime a entrada do texto (Pop-up) para manter o olho alerta.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-orange-300">Ajustes</td>
                                <td className="p-4 text-xs">Brilho e Contraste para "pop".</td>
                                <td className="p-4 text-xs leading-relaxed"><strong>Color Grading Corretivo:</strong> Focar em <em>Skin Tones</em> (Tons de Pele). O "pop" excessivo destrói a pele, deixando-a laranja. O foco é equilibrar a <em>Saturação</em> com a <em>Matiz</em>.</td>
                                <td className="p-4 text-xs italic">Reduza levemente a "Saturação" se aumentar o "Contraste". Ajuste a "Temperatura" para o lado quente (amarelo) para compensar luzes de escritório (azuis). Use HSL (se houver) para ajustar só o verde ou azul do fundo.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Psychology & Advanced Considerations */}
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-purple-900/20 to-slate-900 border border-purple-500/20 p-6 rounded-2xl">
                    <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Brain className="text-purple-400" size={20}/> Psicologia da Edição Avançada
                    </h4>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                        O cérebro humano é um detector de padrões. Se você usa o <strong>Split</strong> sempre da mesma forma (apenas para cortar silêncio), o cérebro entra em modo de economia de energia (tédio). A estratégia avançada envolve variar o tipo de corte.
                    </p>
                    <ul className="space-y-3">
                        <li className="flex gap-2 text-sm text-white/80">
                            <MonitorPlay size={16} className="text-purple-400 mt-0.5 shrink-0"/> 
                            <span><strong>O "Fake Zoom":</strong> Ao usar o Split e dar um zoom digital no corte, você simula uma segunda câmera. Psicologicamente, isso reengaja a atenção, pois o cérebro precisa reprocessar a nova dimensão espacial da imagem.</span>
                        </li>
                        <li className="flex gap-2 text-sm text-white/80">
                            <Type size={16} className="text-purple-400 mt-0.5 shrink-0"/> 
                            <span><strong>A Legenda Dopaminérgica:</strong> Legendas que aparecem palavra por palavra (estilo karaoke rápido) mantêm o cérebro ocupado na tarefa de leitura rápida, impedindo que o usuário pense em rolar o feed. É uma técnica de "ocupação cognitiva".</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                    <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <AlertTriangle className="text-purple-400" size={20}/> Considerações para Profissionais (O Toque Final)
                    </h4>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                        Para quem busca excelência, cuidado com a <strong>Taxa de Quadros (FPS)</strong> ao mexer na Velocidade.
                    </p>
                    <ul className="space-y-3">
                        <li className="flex gap-2 text-sm text-white/80">
                            <CheckCircle size={16} className="text-purple-400 mt-0.5 shrink-0"/> 
                            <span><strong>Regra de Ouro:</strong> Nunca use câmera lenta (0.5x) se você gravou em 30fps. O vídeo ficará "engasgado" (stuttery). Só use slow motion se o arquivo original for 60fps ou 120fps.</span>
                        </li>
                        <li className="flex gap-2 text-sm text-white/80">
                            <CheckCircle size={16} className="text-purple-400 mt-0.5 shrink-0"/> 
                            <span><strong>Motion Blur Artificial:</strong> Ao acelerar um vídeo (Timelapse), alguns apps permitem ativar "Motion Blur". Ative-o. Isso adiciona aquele borrão de movimento natural que faz o vídeo acelerado parecer fluido e profissional, em vez de frenético e digital.</span>
                        </li>
                    </ul>
                </div>
            </div>

        </div>
      </section>

      {/* 8. DO'S AND DON'TS (Visual Table) */}
      <section className="grid md:grid-cols-2 gap-8">
        {/* O que fazer */}
        <div className="bg-green-900/10 border border-green-500/20 p-6 rounded-3xl">
            <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                <CheckCircle size={20}/> Faça Isso
            </h3>
            <ul className="space-y-3">
                <li className="flex gap-3 text-sm text-white/80">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0"/>
                    <span><strong>Limpe a lente</strong> antes de gravar. Parece óbvio, mas muda tudo.</span>
                </li>
                <li className="flex gap-3 text-sm text-white/80">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0"/>
                    <span>Use <strong>luz natural</strong> (janela) de frente para o rosto.</span>
                </li>
                <li className="flex gap-3 text-sm text-white/80">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0"/>
                    <span>Exporte em <strong>1080p a 30fps</strong> (ou 60fps se tiver muita ação). 4K às vezes comprime demais.</span>
                </li>
            </ul>
        </div>

        {/* O que não fazer */}
        <div className="bg-red-900/10 border border-red-500/20 p-6 rounded-3xl">
            <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                <XCircle size={20}/> Evite Isso
            </h3>
            <ul className="space-y-3">
                <li className="flex gap-3 text-sm text-white/80">
                    <XCircle size={16} className="text-red-500 mt-0.5 shrink-0"/>
                    <span><strong>Marca d'água</strong> do TikTok ou CapCut. O Instagram pune isso.</span>
                </li>
                <li className="flex gap-3 text-sm text-white/80">
                    <XCircle size={16} className="text-red-500 mt-0.5 shrink-0"/>
                    <span><strong>Texto nas bordas</strong>. Os botões de like e a descrição vão cobrir. Use a "Zona Segura".</span>
                </li>
                <li className="flex gap-3 text-sm text-white/80">
                    <XCircle size={16} className="text-red-500 mt-0.5 shrink-0"/>
                    <span><strong>Transições exageradas</strong>. Cortes secos são mais elegantes que efeitos de "redemoinho".</span>
                </li>
            </ul>
        </div>
      </section>

      {/* 9. DICA FINAL: A Zona Segura */}
      <div className="bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-56 border-2 border-white/20 rounded-2xl relative flex items-center justify-center bg-black/40">
              <div className="absolute inset-x-2 top-10 bottom-16 border-2 border-dashed border-green-500/50 bg-green-500/10 flex items-center justify-center text-center">
                  <span className="text-[10px] text-green-300 font-bold uppercase p-2">Área Segura<br/>(Coloque texto aqui)</span>
              </div>
              {/* Fake UI */}
              <div className="absolute right-1 bottom-16 flex flex-col gap-1">
                  <div className="w-3 h-3 rounded-full bg-white/20"></div>
                  <div className="w-3 h-3 rounded-full bg-white/20"></div>
              </div>
              <div className="absolute bottom-2 left-2 w-20 h-2 bg-white/20 rounded"></div>
          </div>
          
          <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <MoveHorizontal className="text-blue-400"/> Respeite a Interface
              </h3>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                  O Instagram tem botões de like na direita e sua legenda embaixo. Se você colocar texto nessas áreas, ninguém vai ler. Imagine uma margem imaginária e mantenha tudo importante no centro.
              </p>
              <div className="text-xs text-white/40 italic">
                  *Dica: A maioria dos apps de edição tem uma função "Safe Zone" ou "Preview" para testar isso.
              </div>
          </div>
      </div>

      {/* 10. FERRAMENTA INTERATIVA */}
      <VerticalCanvasTool />

    </div>
  );
};

export default InstagramEditingModule;

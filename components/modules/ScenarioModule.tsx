
import React from 'react';
import { Armchair, LayoutTemplate, Smartphone, Monitor, Palette, Layers, Lightbulb, AlertTriangle, CheckCircle, Home, Hammer, Book, Box, Maximize, Frame, Focus, Briefcase, ShoppingBag, Coffee, XCircle } from 'lucide-react';

const ScenarioModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HERO SECTION */}
      <div className="relative overflow-hidden p-8 md:p-16 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-amber-950 via-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider shadow-lg">
                <Armchair size={14} />
                Módulo 01 • Aula 05
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                O Cenário: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-300">
                    Contexto & Identidade
                </span>
            </h1>
            
            <p className="text-xl text-white/70 max-w-3xl leading-relaxed border-l-4 border-amber-500 pl-8">
                O cenário não é apenas o fundo; ele comunica posicionamento (autoridade vs criatividade) e aumenta a percepção de valor. Aprenda a montar um estúdio intencional, seja num canto do quarto ou num escritório.
            </p>
        </div>
      </div>

      {/* 1. FUNÇÃO E TIPOS */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-amber-400 border border-amber-500/20">
                <LayoutTemplate size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">1. Tipos de Cenário</h2>
                <p className="text-white/50 text-sm">Qual estratégia se adapta à sua realidade atual?</p>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            {/* Real */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-amber-500/30 transition-colors group flex flex-col">
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                    <Home size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Cenário Real</h3>
                <p className="text-xs text-amber-200/60 uppercase font-bold mb-3 tracking-wider">Autenticidade • Custo Zero</p>
                <p className="text-sm text-white/70 leading-relaxed mb-4 flex-1">
                    Usa o ambiente existente (escritório, quarto, cozinha). Gera alta conexão pessoal.
                </p>
                <ul className="space-y-2 text-xs text-white/50 bg-black/20 p-3 rounded-lg">
                    <li className="flex gap-2"><CheckCircle size={10} className="text-green-400 mt-0.5"/> Rapidez de montagem.</li>
                    <li className="flex gap-2"><AlertTriangle size={10} className="text-yellow-400 mt-0.5"/> Cuidado com bagunça e eco.</li>
                </ul>
            </div>

            {/* Construído */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-amber-500/30 transition-colors group flex flex-col">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                    <Hammer size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Cenário Construído</h3>
                <p className="text-xs text-blue-200/60 uppercase font-bold mb-3 tracking-wider">Controle Total • Estética</p>
                <p className="text-sm text-white/70 leading-relaxed mb-4 flex-1">
                    Fundo de papel, tecido, painel ripado ou parede pintada intencionalmente.
                </p>
                <ul className="space-y-2 text-xs text-white/50 bg-black/20 p-3 rounded-lg">
                    <li className="flex gap-2"><CheckCircle size={10} className="text-green-400 mt-0.5"/> Consistência visual garantida.</li>
                    <li className="flex gap-2"><AlertTriangle size={10} className="text-yellow-400 mt-0.5"/> Exige espaço dedicado.</li>
                </ul>
            </div>

            {/* Contextual */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-amber-500/30 transition-colors group flex flex-col">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                    <Book size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Narrativo / Contextual</h3>
                <p className="text-xs text-emerald-200/60 uppercase font-bold mb-3 tracking-wider">Storytelling • Imersão</p>
                <p className="text-sm text-white/70 leading-relaxed mb-4 flex-1">
                    O ambiente faz parte da mensagem (Ex: Cozinha para chef, Oficina para maker).
                </p>
                <ul className="space-y-2 text-xs text-white/50 bg-black/20 p-3 rounded-lg">
                    <li className="flex gap-2"><CheckCircle size={10} className="text-green-400 mt-0.5"/> Reforça autoridade no nicho.</li>
                    <li className="flex gap-2"><AlertTriangle size={10} className="text-yellow-400 mt-0.5"/> Fundo não pode roubar a cena.</li>
                </ul>
            </div>
        </div>
      </section>

      {/* 2. ELEMENTOS FUNDAMENTAIS (DETAILED) */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 space-y-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Layers className="text-amber-400" /> Elementos Fundamentais
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
            
            {/* Fundo */}
            <div className="space-y-4">
                <h4 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
                    <Box size={18} className="text-blue-400"/> 1. O Fundo (Background)
                </h4>
                <div className="bg-white/5 p-4 rounded-xl space-y-3">
                    <p className="text-sm text-white/70">
                        Paredes lisas (cinza, bege, cimento queimado) ou texturas suaves funcionam melhor.
                    </p>
                    <div className="flex gap-2 text-xs">
                        <span className="bg-red-500/10 text-red-300 px-2 py-1 rounded border border-red-500/20">Evite: Brilho/Azulejo</span>
                        <span className="bg-red-500/10 text-red-300 px-2 py-1 rounded border border-red-500/20">Evite: Padrões pequenos (Moiré)</span>
                    </div>
                </div>
            </div>

            {/* Profundidade */}
            <div className="space-y-4">
                <h4 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
                    <Focus size={18} className="text-purple-400"/> 2. Profundidade e Camadas
                </h4>
                <div className="bg-white/5 p-4 rounded-xl space-y-3">
                    <p className="text-sm text-white/70">
                        O erro nº 1 é colar as costas na parede (parece refém). Crie separação.
                    </p>
                    <ul className="text-xs text-white/60 space-y-1">
                        <li><strong>1º Plano:</strong> Você.</li>
                        <li><strong>2º Plano:</strong> Mesa, microfone, laptop.</li>
                        <li><strong>3º Plano:</strong> Parede, estante, luz de fundo (desfocado).</li>
                    </ul>
                </div>
            </div>

            {/* Objetos */}
            <div className="space-y-4">
                <h4 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
                    <Coffee size={18} className="text-orange-400"/> 3. Objetos de Composição
                </h4>
                <div className="bg-white/5 p-4 rounded-xl space-y-3">
                    <p className="text-sm text-white/70">
                        Livros, plantas, luminárias, quadros. Itens que dão contexto.
                    </p>
                    <div className="bg-black/20 p-2 rounded border border-white/5">
                        <strong className="text-orange-300 text-xs block mb-1">Regra Prática:</strong>
                        <span className="text-xs text-white/60">Máximo de 3 a 5 elementos visíveis. Se não justifica a presença, tire. Nada deve competir com seu rosto.</span>
                    </div>
                </div>
            </div>

            {/* Cores */}
            <div className="space-y-4">
                <h4 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
                    <Palette size={18} className="text-green-400"/> 4. Paleta de Cores
                </h4>
                <div className="bg-white/5 p-4 rounded-xl space-y-3">
                    <p className="text-sm text-white/70">
                        Use uma paleta limitada (2 a 4 cores). Fundo neutro ajuda a destacar a roupa e o rosto.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-white/50">
                        <div className="w-4 h-4 rounded-full bg-slate-700"></div>
                        <div className="w-4 h-4 rounded-full bg-amber-600"></div>
                        <div className="w-4 h-4 rounded-full bg-white"></div>
                        <span>Ex: Cinza + Madeira + Branco</span>
                    </div>
                </div>
            </div>

        </div>
      </section>

      {/* 3. ILUMINAÇÃO INTEGRADA */}
      <section className="bg-white/5 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
         <div className="absolute top-0 right-0 p-6 opacity-5"><Lightbulb size={120} /></div>
         <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
            <Lightbulb className="text-yellow-400" /> Iluminação do Cenário
        </h2>
        <div className="grid md:grid-cols-2 gap-8 relative z-10">
            <div>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                    O cenário só existe se houver luz. Um fundo escuro demais vira um "buraco negro". Um fundo claro demais rouba a atenção.
                </p>
                <ul className="space-y-3 text-sm text-white/60">
                    <li className="flex gap-2"><CheckCircle size={14} className="text-yellow-400 mt-0.5"/> <strong>Separação:</strong> A luz do fundo não deve ser a mesma do rosto.</li>
                    <li className="flex gap-2"><CheckCircle size={14} className="text-yellow-400 mt-0.5"/> <strong>Práticas:</strong> Use abajures ou fitas LED para "pintar" o fundo.</li>
                    <li className="flex gap-2"><CheckCircle size={14} className="text-yellow-400 mt-0.5"/> <strong>Temperatura:</strong> Misturar quente (fundo) com frio (rosto) cria contraste cinematográfico.</li>
                </ul>
            </div>
            <div className="bg-black/30 rounded-xl border border-white/10 p-6 flex flex-col justify-center items-center text-center">
                <div className="text-yellow-200 font-bold text-lg mb-2">Dica de Ouro</div>
                <p className="text-sm text-white/60">
                    "Ilumine o fundo 50% menos que o seu rosto. Isso garante que você seja o destaque, mas o ambiente ainda seja visível e acolhedor."
                </p>
            </div>
        </div>
      </section>

      {/* 4. FORMATOS E ESTILOS */}
      <div className="grid md:grid-cols-2 gap-8">
          
          {/* Formatos */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Maximize className="text-blue-400" /> Formatos
            </h2>
            <div className="space-y-4">
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <h4 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
                        <Smartphone size={16} className="text-white/50"/> Vertical (Reels/TikTok)
                    </h4>
                    <p className="text-xs text-white/60 mb-2">Área estreita. O fundo aparece "maior" e mais perto.</p>
                    <ul className="text-xs text-white/50 list-disc list-inside">
                        <li>Centralize objetos atrás de você.</li>
                        <li>Evite bagunça nas bordas.</li>
                        <li>Use o teto alto a seu favor.</li>
                    </ul>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <h4 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
                        <Monitor size={16} className="text-white/50"/> Horizontal (YouTube)
                    </h4>
                    <p className="text-xs text-white/60 mb-2">Mais espaço lateral. Permite assimetria.</p>
                    <ul className="text-xs text-white/50 list-disc list-inside">
                        <li>Regra dos terços para objetos.</li>
                        <li>Deixe "espaço negativo" para textos na edição.</li>
                        <li>Equilíbrio visual (peso dos objetos).</li>
                    </ul>
                </div>
            </div>
          </section>

          {/* Estilos */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Palette className="text-purple-400" /> Estilos
            </h2>
            <div className="space-y-4">
                <div className="bg-slate-900 border border-white/10 p-5 rounded-2xl">
                    <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-white text-sm">Minimalista</h4>
                        <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">Autoridade</span>
                    </div>
                    <p className="text-xs text-white/60 mb-2">Fundo neutro, poucos objetos. Foco total na fala.</p>
                    <span className="text-xs text-purple-300 font-bold">Ideal para: Conteúdo educativo e técnico.</span>
                </div>
                <div className="bg-slate-900 border border-white/10 p-5 rounded-2xl">
                    <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-white text-sm">Informativo / Cheio</h4>
                        <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/50">Conexão</span>
                    </div>
                    <p className="text-xs text-white/60 mb-2">Elementos visuais, quadros, estantes cheias. Conta história.</p>
                    <span className="text-xs text-purple-300 font-bold">Ideal para: Lifestyle, Vlogs e Criativos.</span>
                </div>
            </div>
          </section>
      </div>

      {/* 5. EXEMPLOS PRÁTICOS (NEW SECTION) */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-amber-500 pl-4">
            Exemplos Práticos
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-white/10 p-6 rounded-2xl">
                <div className="mb-4 flex items-center gap-2 text-amber-200 font-bold text-sm uppercase">
                    <Briefcase size={16}/> Educacional
                </div>
                <ul className="space-y-2 text-sm text-white/70">
                    <li>• Parede neutra (Cinza/Azul escuro).</li>
                    <li>• Estante organizada com poucos livros.</li>
                    <li>• Uma planta pequena para vida.</li>
                    <li>• Luz quente (abajur) ao fundo.</li>
                </ul>
            </div>

            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-white/10 p-6 rounded-2xl">
                <div className="mb-4 flex items-center gap-2 text-green-200 font-bold text-sm uppercase">
                    <ShoppingBag size={16}/> Vendas / Produto
                </div>
                <ul className="space-y-2 text-sm text-white/70">
                    <li>• Mesa limpa (superfície).</li>
                    <li>• Produto em destaque no centro.</li>
                    <li>• Fundo totalmente neutro/desfocado.</li>
                    <li>• Luz direcionada ao produto.</li>
                </ul>
            </div>

            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-white/10 p-6 rounded-2xl">
                <div className="mb-4 flex items-center gap-2 text-pink-200 font-bold text-sm uppercase">
                    <Coffee size={16}/> Lifestyle / Pessoal
                </div>
                <ul className="space-y-2 text-sm text-white/70">
                    <li>• Ambiente real (sala/quarto).</li>
                    <li>• Objetos pessoais com significado.</li>
                    <li>• Luz suave e acolhedora (janela).</li>
                    <li>• Profundidade real.</li>
                </ul>
            </div>
        </div>
      </section>

      {/* 6. CHECKLIST & ERROS */}
      <section className="bg-red-900/10 border border-red-500/20 rounded-3xl p-8 grid md:grid-cols-2 gap-12">
        <div>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <CheckCircle className="text-green-400"/> Checklist Rápido
            </h3>
            <ul className="space-y-4">
                {[
                    'Fundo limpo e organizado (sem poluição)',
                    'Distância de 1.5m da parede (profundidade)',
                    'Paleta de cores definida (máx 3)',
                    'Iluminação separada (Fundo vs Rosto)',
                    'Nada competindo com o rosto (hierarquia)'
                ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-white/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0"></div>
                        {item}
                    </li>
                ))}
            </ul>
        </div>

        <div>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <AlertTriangle className="text-red-400"/> Erros Comuns
            </h3>
            <ul className="space-y-4">
                {[
                    'Objetos "nascendo" da cabeça (plantas/postes atrás de você)',
                    'Fundo mais iluminado que o rosto (efeito silhueta)',
                    'Bagunça visível (fios, garrafas, papéis)',
                    'Cenário mais chamativo que o conteúdo',
                    'Cores da roupa brigando com o fundo'
                ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-white/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0"></div>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
      </section>

    </div>
  );
};

export default ScenarioModule;

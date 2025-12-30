
import React from 'react';
import { Sun, Cloud, Maximize, Minimize, Settings, Thermometer, Zap, Eye, Move, Film, Layers, BookOpen, Grid, Activity, Sliders, GraduationCap } from 'lucide-react';

const LightQualityModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
        {/* Header */}
        <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-amber-950 via-slate-900 to-slate-950 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
                    Módulo 02 • Aula 03
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Qualidade da Luz: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
                        Textura, Intensidade e Cor
                    </span>
                </h1>
                <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-amber-500 pl-6">
                    Uma análise completa sobre como a qualidade da luz transcende a visibilidade para atuar como ferramenta narrativa, moldando atmosferas, texturas e emoções na cinematografia.
                </p>
            </div>
        </div>

        {/* 1. Pontos Principais (Overview Grid) */}
        <section className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <BookOpen className="text-amber-400" size={24}/> Pontos Principais
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <strong className="text-amber-200 block mb-2 text-sm flex items-center gap-2"><Sun size={16}/> Luz Dura vs. Suave</strong>
                    <p className="text-white/70 text-xs leading-relaxed">
                        A luz dura cria sombras nítidas e contrastes altos, ideal para drama e suspense, enquanto a suave difunde sombras para um efeito mais natural e lisonjeiro; a escolha depende do tamanho da fonte luminosa relativa ao sujeito.
                    </p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <strong className="text-amber-200 block mb-2 text-sm flex items-center gap-2"><Move size={16}/> Direção e Posicionamento</strong>
                    <p className="text-white/70 text-xs leading-relaxed">
                        A direção da luz, como frontal para uniformidade ou lateral para profundidade, influencia a percepção de textura e emoção; setups como iluminação de três pontos equilibram visibilidade e narrativa.
                    </p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <strong className="text-amber-200 block mb-2 text-sm flex items-center gap-2"><Zap size={16}/> Intensidade e Contraste</strong>
                    <p className="text-white/70 text-xs leading-relaxed">
                        Alta intensidade (high key) promove otimismo com baixo contraste, enquanto baixa (low key) gera tensão com sombras profundas; proporções como 1:2 entre luz chave e preenchimento são comuns.
                    </p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <strong className="text-amber-200 block mb-2 text-sm flex items-center gap-2"><Thermometer size={16}/> Temperatura de Cor</strong>
                    <p className="text-white/70 text-xs leading-relaxed">
                        Luzes quentes (~3200K) evocam aconchego, e frias (~5600K) sugerem frieza ou modernidade; ajustes via gels são usados para realismo e efeitos criativos.
                    </p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl lg:col-span-2">
                    <strong className="text-amber-200 block mb-2 text-sm flex items-center gap-2"><Film size={16}/> Influência Geral</strong>
                    <p className="text-white/70 text-xs leading-relaxed">
                        A qualidade da luz molda a atmosfera, textura e foco narrativo. Diretores de fotografia priorizam testes práticos para adaptar a luz ao tom da história, evitando rigidez em fórmulas e buscando a "luz ativa" que interage com a cena.
                    </p>
                </div>
            </div>
        </section>

        {/* 2. Deep Dive: Fundamentos Físicos e Conceituais */}
        <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
            <div className="flex items-center gap-3 mb-4">
                <Activity className="text-amber-400" size={32} />
                <h2 className="text-3xl font-bold text-white">Fundamentos Físicos e Conceituais</h2>
            </div>

            <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6">
                <p>
                    A qualidade da luz refere-se à sua textura, determinada fundamentalmente pelo tamanho da fonte em relação ao objeto. Fontes pequenas geram luz dura com sombras definidas, enquanto grandes ou difusas produzem suavidade. Conceitualmente, atributos como dureza/suavidade, direção, intensidade, temperatura de cor e dispersão estão interligados para criar efeitos que suportam a mise-en-scène. Historicamente, desde Méliès até Deakins, a manipulação da luz evoluiu para integrar física óptica com intuição artística, onde a luz não é passiva, mas "age" na cena.
                </p>

                <h4 className="text-white font-bold text-xl mt-8 border-l-4 border-amber-500 pl-4">Física da Luz: Dura vs. Suave</h4>
                <p>
                    A luz propaga-se em raios retos, mas sua qualidade é alterada por interações. A <strong>luz dura</strong>, de fontes pontuais pequenas (ex.: sol direto), produz sombras nítidas com transições abruptas, acentuando contornos e texturas para efeitos dramáticos. A <strong>luz suave</strong>, de fontes extensas (ex.: softboxes), espalha raios, criando gradientes suaves e reduzindo contrastes, ideal para cenas naturalistas. A qualidade segue a <strong>Lei do Quadrado Inverso</strong> ($I \propto 1/d^2$): fontes próximas intensificam efeitos, distantes os atenuam. A dispersão amplifica isso – luz direta foca intensidade, difusa uniformiza.
                </p>

                <h4 className="text-white font-bold text-xl mt-8 border-l-4 border-amber-500 pl-4">Intensidade e Contraste</h4>
                <p>
                    A intensidade refere-se ao brilho geral. Setups <strong>High Key</strong> usam luzes fortes e preenchimento abundante (baixo contraste), evocando otimismo em comédias (ex.: <em>La La Land</em>). <strong>Low Key</strong> emprega fontes duras para tons escuros e sombras profundas (alto contraste), fomentando suspense em noir (ex.: <em>The Godfather</em>). A proporção chave-preenchimento (ex.: 1:4) permite controle narrativo sem perda de detalhes.
                </p>

                <h4 className="text-white font-bold text-xl mt-8 border-l-4 border-amber-500 pl-4">Temperatura de Cor</h4>
                <p>
                    Medida em Kelvin (K), varia de <strong>Quente</strong> (~2000-3200K, tons alaranjados) para aconchego, a <strong>Frio</strong> (~5600K+, tons azulados) para modernidade. Ajustes via gels ou LEDs garantem consistência e imersão, especialmente ao misturar fontes (ex.: janela vs. lâmpada).
                </p>
            </div>
        </section>

        {/* 3. Técnicas de Direção e Posicionamento */}
        <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5"><Move size={200}/></div>
            <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <Move className="text-amber-400" /> Técnicas de Direção e Posicionamento
                </h3>
                <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-4">
                    <p>
                        A direção da luz determina como ela revela ou oculta elementos, criando dimensionalidade. O setup clássico de três pontos – <strong>Chave</strong> (45°), <strong>Preenchimento</strong> (oposta) e <strong>Fundo</strong> (separação) – é a base.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                        <li><strong>Frontal:</strong> Uniformiza, elimina sombras (clareza em diálogos), mas pode achatar.</li>
                        <li><strong>Lateral (Chiaroscuro):</strong> Acentua texturas e contornos para drama (ex.: <em>Citizen Kane</em>).</li>
                        <li><strong>Fundo (Backlight):</strong> Cria halos ou silhuetas, adicionando profundidade e mistério.</li>
                        <li><strong>De Baixo:</strong> Distorce feições para efeitos sinistros (horror).</li>
                        <li><strong>De Cima:</strong> Realça maçãs do rosto (beleza) ou oprime (autoridade).</li>
                    </ul>
                    <p>
                        Em externas, a luz natural varia (Golden Hour vs. Meio-dia). Modificadores (diffusers, flags, reflectors) controlam isso. Luz prática (visível no quadro) motiva a iluminação para o realismo diegético.
                    </p>
                </div>
            </div>
        </section>

        {/* 4. Impactos Narrativos e Psicológicos */}
        <div className="bg-gradient-to-r from-amber-900/20 to-slate-900 border border-amber-500/20 p-8 rounded-3xl">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Film className="text-amber-400" /> Impactos Narrativos e Psicológicos
            </h4>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
                A qualidade da luz atua como linguagem visual. Luz dura pode simbolizar conflito interno (<em>Fight Club</em>), enquanto suave evoca harmonia (<em>Amélie</em>). Contrastes altos geram tensão psicológica. Gêneros exploram isso: terror usa low key para ocultação, sci-fi emprega frios para alienação.
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
                Pesquisas indicam que luzes quentes promovem empatia, e frias, distância. A gradação de cor na pós-produção aprimora esses efeitos para coesão narrativa.
            </p>
        </div>

        {/* 5. Tabelas Detalhadas */}
        <section className="space-y-12">
            
            {/* Tabela de Atributos */}
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Grid className="text-amber-400" /> Atributos da Luz e Efeitos
                </h3>
                <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                                <th className="p-4 font-bold w-[15%]">Atributo</th>
                                <th className="p-4 w-[20%]">Descrição</th>
                                <th className="p-4 w-[15%]">Exemplos de Uso</th>
                                <th className="p-4 w-[25%]">Efeitos Narrativos</th>
                                <th className="p-4 w-[25%]">Considerações Técnicas</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">Dura (Hard)</td>
                                <td className="p-4 text-xs">Sombras nítidas, alto contraste; fonte pequena.</td>
                                <td className="p-4 text-xs italic">Noir, suspense (Sin City).</td>
                                <td className="p-4 text-xs">Drama, tensão; acentua texturas.</td>
                                <td className="p-4 text-xs">Distância aumenta dureza; risco de glare.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">Suave (Soft)</td>
                                <td className="p-4 text-xs">Gradientes suaves, baixo contraste; fonte grande/difusa.</td>
                                <td className="p-4 text-xs italic">Romances (When Harry Met Sally).</td>
                                <td className="p-4 text-xs">Leveza, empatia; flattering para rostos.</td>
                                <td className="p-4 text-xs">Usa diffusers; perde intensidade com distância.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">High Key</td>
                                <td className="p-4 text-xs">Brilho uniforme, poucas sombras.</td>
                                <td className="p-4 text-xs italic">Musicais (La La Land).</td>
                                <td className="p-4 text-xs">Alegria, clareza, otimismo.</td>
                                <td className="p-4 text-xs">Preenchimento forte; monitorar superexposição.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">Low Key</td>
                                <td className="p-4 text-xs">Sombras profundas, tons escuros.</td>
                                <td className="p-4 text-xs italic">Terror (The Batman).</td>
                                <td className="p-4 text-xs">Mistério, paranoia, isolamento.</td>
                                <td className="p-4 text-xs">Fonte única; usar light meters para contraste.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">Quente (~3200K)</td>
                                <td className="p-4 text-xs">Tons alaranjados, aconchegantes.</td>
                                <td className="p-4 text-xs italic">Cenas íntimas (Her).</td>
                                <td className="p-4 text-xs">Calor emocional, intimidade.</td>
                                <td className="p-4 text-xs">Gels para correção; combina com tungstênio.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">Fria (~5600K)</td>
                                <td className="p-4 text-xs">Tons azulados, distantes.</td>
                                <td className="p-4 text-xs italic">Sci-fi (Inception).</td>
                                <td className="p-4 text-xs">Frialdade, tensão, modernidade.</td>
                                <td className="p-4 text-xs">Simula luz do dia; ajusta white balance.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Tabela de Direção */}
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Move className="text-amber-400" /> Direção da Luz e Efeitos
                </h3>
                <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                                <th className="p-4 font-bold w-[15%]">Direção</th>
                                <th className="p-4 w-[20%]">Posição Relativa</th>
                                <th className="p-4 w-[25%]">Efeitos Visuais</th>
                                <th className="p-4 w-[20%]">Exemplos em Filmes</th>
                                <th className="p-4 w-[20%]">Dicas para DFs</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">Frontal</td>
                                <td className="p-4 text-xs">À frente do sujeito.</td>
                                <td className="p-4 text-xs">Uniformidade, sem sombras.</td>
                                <td className="p-4 text-xs italic">Comédias (Diálogos).</td>
                                <td className="p-4 text-xs">Evita achatamento; use para clareza.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">Lateral</td>
                                <td className="p-4 text-xs">Ao lado, 45-90°.</td>
                                <td className="p-4 text-xs">Contornos, texturas acentuadas.</td>
                                <td className="p-4 text-xs italic">Noir (Drama).</td>
                                <td className="p-4 text-xs">Ajuste para chiaroscuro; realça volumes.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">De Fundo</td>
                                <td className="p-4 text-xs">Atrás do sujeito.</td>
                                <td className="p-4 text-xs">Separação, silhuetas, halos.</td>
                                <td className="p-4 text-xs italic">Thrillers (Mistério).</td>
                                <td className="p-4 text-xs">Combine com preenchimento; evite flares indesejados.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">De Baixo</td>
                                <td className="p-4 text-xs">Inferior (Nadir).</td>
                                <td className="p-4 text-xs">Distorções sinistras de feições.</td>
                                <td className="p-4 text-xs italic">Horror com lanternas.</td>
                                <td className="p-4 text-xs">Difunda para suavizar; use esparsamente.</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-amber-300">De Cima</td>
                                <td className="p-4 text-xs">Superior (Zenital).</td>
                                <td className="p-4 text-xs">Realce de feições ou sombras nas órbitas.</td>
                                <td className="p-4 text-xs italic">Dramas estéticos.</td>
                                <td className="p-4 text-xs">Controle com distância; simboliza autoridade.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        {/* 6. Conclusão e Exemplos Avançados */}
        <section className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Sliders className="text-amber-400" /> Exemplos e Aplicações Avançadas
                </h4>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                    Filmes icônicos ilustram a maestria da luz: em <em>Blade Runner 2049</em>, a luz dura neon cria uma atmosfera distópica e artificial; em <em>The Revenant</em>, a luz natural suave (difusa) enfatiza a brutalidade crua da natureza.
                </p>
                <p className="text-white/70 text-sm leading-relaxed">
                    Técnicas avançadas incluem <strong>motivated lighting</strong> (justificando todas as fontes na diegese da história) e uso de <strong>cookies</strong> para criar padrões geométricos de sombra e quebrar a monotonia da luz.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <GraduationCap className="text-amber-400" /> Conclusão Prática
                </h4>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                    Dominar a qualidade da luz requer prática iterativa: explore locações, teste com stand-ins (dublês de luz) e adapte para variáveis como movimento dos atores ou mudanças climáticas.
                </p>
                <div className="bg-black/20 p-4 rounded-xl text-xs text-white/60 italic border border-white/5 leading-relaxed">
                    "Essa profundidade transforma a luz de um mero requisito técnico em um elemento narrativo poderoso, conectando técnica e emoção para criar experiências imersivas."
                </div>
            </div>
        </section>

    </div>
  );
};

export default LightQualityModule;


import React from 'react';
import { Video, User, Sun, ArrowRight, Monitor, Mic, ClipboardList, Box, Layers, Palette, TestTube, Film, Lightbulb, CheckCircle, AlertTriangle, Activity } from 'lucide-react';

const LightPracticeModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
        {/* Header */}
        <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-teal-900 via-slate-900 to-slate-950 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-2">
                    Módulo 02 • Aula 04
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Exercício Integrado: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">
                        Materiais, Geometria e Qualidade
                    </span>
                </h1>
                <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-teal-500 pl-6">
                    Um exercício prático abrangente para integrar conceitos físicos e artísticos, promovendo uma compreensão holística do impacto da iluminação na narrativa visual.
                </p>
            </div>
        </div>

        {/* 1. Fundamentação Teórica */}
        <section className="space-y-8">
            <div className="bg-slate-900 border border-white/10 p-8 rounded-[2rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5"><TestTube size={150}/></div>
                
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
                    <Activity className="text-teal-400"/> Fundamentação Teórica
                </h2>
                
                <div className="relative z-10 grid gap-6 text-white/80 leading-relaxed text-sm">
                    <p className="bg-white/5 p-6 rounded-2xl border border-white/5">
                        Evidências sugerem que exercícios práticos que integram materiais, geometria e qualidade da luz ajudam os alunos a desenvolverem habilidades técnicas e criativas em filmagem, promovendo uma compreensão holística do impacto da iluminação na narrativa visual.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                            Parece provável que focar em superfícies variadas, como reflexivas ou opacas, revele desafios em reflexos e absorção, enquanto variações em ângulos e intensidade de luz evocam emoções diferentes, embora haja variações dependendo do gênero cinematográfico.
                        </div>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                            A pesquisa indica que setups como iluminação de três pontos servem como base para experimentos, mas adaptações para materiais específicos e qualidades suaves ou duras enriquecem a prática, evitando rigidez e incentivando criatividade.
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* 2. Objetivo e Materiais */}
        <section className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <ClipboardList className="text-teal-400"/> Objetivo do Exercício
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                    Este exercício prático integra os conceitos de materiais (condutores, dielétricos e suas propriedades ópticas), geometria da luz (posições, ângulos, reflexão e refração) e qualidade da luz (dura/suave, intensidade, temperatura de cor). O foco é criar cenas que demonstrem como esses elementos influenciam a filmagem, promovendo experimentação para entender impactos narrativos.
                </p>
            </div>

            <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Box className="text-teal-400"/> Materiais Necessários
                </h3>
                <ul className="space-y-4 text-sm text-white/70">
                    <li className="flex gap-3 items-start">
                        <Sun size={16} className="text-teal-400 mt-1 shrink-0"/>
                        <span><strong>Fontes de luz:</strong> Lâmpadas LED, softboxes, refletores (prateados/dourados), gels coloridos.</span>
                    </li>
                    <li className="flex gap-3 items-start">
                        <Layers size={16} className="text-teal-400 mt-1 shrink-0"/>
                        <span><strong>Objetos:</strong> Metais (condutores reflexivos), vidro/plástico (dielétricos transparentes), madeira/tecido (opacos/difusivos).</span>
                    </li>
                    <li className="flex gap-3 items-start">
                        <Video size={16} className="text-teal-400 mt-1 shrink-0"/>
                        <span><strong>Câmera:</strong> Smartphone ou DSLR, Tripé, medidor de luz (app), filtros polarizadores.</span>
                    </li>
                </ul>
            </div>
        </section>

        {/* 3. Parte 1: Exploração de Materiais (TABELA) */}
        <section className="space-y-6">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                <div className="p-3 bg-slate-800 rounded-2xl text-teal-400 border border-teal-500/20">
                    <Layers size={28} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Parte 1: Exploração de Materiais</h2>
                    <p className="text-white/50 text-sm">Foque em como materiais influenciam a filmagem e interagem com a luz.</p>
                </div>
            </div>

            <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                            <th className="p-5 font-bold w-[20%]">Material</th>
                            <th className="p-5 w-[25%]">Propriedade Óptica</th>
                            <th className="p-5 w-[25%]">Desafio na Filmagem</th>
                            <th className="p-5 w-[30%]">Solução Sugerida</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">Condutor (Metal)</td>
                            <td className="p-5 text-xs">Reflexão especular alta.</td>
                            <td className="p-5 text-xs">Glare excessivo (pontos quentes).</td>
                            <td className="p-5 text-xs">Difusores ou ângulos indiretos.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">Dielétrico (Vidro)</td>
                            <td className="p-5 text-xs">Refração e transmissão.</td>
                            <td className="p-5 text-xs">Distorções e flares indesejados.</td>
                            <td className="p-5 text-xs">Filtros polarizadores e black flags.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">Opaco (Madeira)</td>
                            <td className="p-5 text-xs">Absorção alta.</td>
                            <td className="p-5 text-xs">Sombras profundas, perda de textura.</td>
                            <td className="p-5 text-xs">Luz de preenchimento suave ou rasante.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">Translúcido (Tecido)</td>
                            <td className="p-5 text-xs">Difusão interna.</td>
                            <td className="p-5 text-xs">Achatamento visual.</td>
                            <td className="p-5 text-xs">Backlight para revelar trama e atmosfera.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        {/* 4. Parte 2: Geometria (INTERACTIVE + TEXT) */}
        <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5"><ArrowRight size={150}/></div>
            
            <div className="relative z-10 mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <ArrowRight className="text-teal-400"/> Parte 2: Geometria da Luz
                </h2>
                <div className="prose prose-invert prose-sm max-w-none text-white/70">
                    <p>
                        Explore trajetórias de luz e setups geométricos. Use um sujeito central e varie posições. Implemente iluminação de três pontos – chave a 45°, preenchimento oposto, fundo traseiro – e filme variações. Teste lateral para contornos, de baixo para sinistro, contraluz para silhuetas. Observe reflexões em espelhos ou refrações em água.
                    </p>
                </div>
            </div>
            
            {/* 3-Point Interactive Visual */}
            <div className="relative aspect-square md:aspect-video bg-black/40 rounded-3xl border border-white/5 flex items-center justify-center max-w-3xl mx-auto shadow-2xl z-10">
                
                {/* Subject */}
                <div className="flex flex-col items-center z-20">
                    <div className="w-16 h-16 bg-slate-600 rounded-full border-2 border-white/50 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                        <User size={32} className="text-white" />
                    </div>
                    <span className="text-[10px] text-white/40 mt-2 uppercase tracking-widest">Sujeito</span>
                </div>

                {/* Camera */}
                <div className="absolute bottom-8 flex flex-col items-center opacity-50">
                    <Video size={32} className="text-white" />
                    <span className="text-[10px] text-white/40 uppercase tracking-widest">Câmera</span>
                </div>

                {/* Key Light */}
                <div className="absolute bottom-20 left-10 md:left-20 flex flex-col items-center group cursor-pointer">
                    <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[60px] border-b-yellow-500/20 transform rotate-[30deg] origin-bottom mb-2 group-hover:border-b-yellow-500/40 transition-colors"></div>
                    <div className="bg-yellow-500 text-slate-900 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-[0_0_20px_rgba(234,179,8,0.4)] z-30">Key</div>
                    <div className="bg-slate-900/90 p-3 rounded-lg border border-yellow-500/30 absolute bottom-12 w-48 text-center hidden group-hover:block z-40">
                        <strong className="text-yellow-400 text-xs block mb-1">Luz Principal</strong>
                        <p className="text-[10px] text-white/70">A mais forte. Define a exposição e as sombras. Posicione a 45º.</p>
                    </div>
                </div>

                {/* Fill Light */}
                <div className="absolute bottom-20 right-10 md:right-20 flex flex-col items-center group cursor-pointer">
                    <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[60px] border-b-blue-500/10 transform -rotate-[30deg] origin-bottom mb-2 group-hover:border-b-blue-500/30 transition-colors"></div>
                    <div className="bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-[0_0_20px_rgba(59,130,246,0.4)] z-30">Fill</div>
                    <div className="bg-slate-900/90 p-3 rounded-lg border border-blue-500/30 absolute bottom-12 w-48 text-center hidden group-hover:block z-40">
                        <strong className="text-blue-400 text-xs block mb-1">Preenchimento</strong>
                        <p className="text-[10px] text-white/70">Suave e mais fraca (50%). Preenche as sombras criadas pela Key Light.</p>
                    </div>
                </div>

                {/* Back Light */}
                <div className="absolute top-10 right-1/3 flex flex-col items-center group cursor-pointer">
                    <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[50px] border-b-teal-500/20 transform rotate-[190deg] origin-bottom mb-2 group-hover:border-b-teal-500/40 transition-colors"></div>
                    <div className="bg-teal-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-[0_0_20px_rgba(20,184,166,0.4)] z-30">Back</div>
                    <div className="bg-slate-900/90 p-3 rounded-lg border border-teal-500/30 absolute top-12 w-48 text-center hidden group-hover:block z-40">
                        <strong className="text-teal-400 text-xs block mb-1">Recorte (Rim)</strong>
                        <p className="text-[10px] text-white/70">Vem de trás. Cria contorno no cabelo e ombros, separando do fundo.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* 5. Parte 3: Qualidade da Luz (TABELA) */}
        <section className="space-y-6">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                <div className="p-3 bg-slate-800 rounded-2xl text-teal-400 border border-teal-500/20">
                    <Sun size={28} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Parte 3: Qualidade e Variações</h2>
                    <p className="text-white/50 text-sm">Ajuste atributos para alterar percepções emocionais e narrativas.</p>
                </div>
            </div>

            <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                            <th className="p-5 font-bold w-[20%]">Qualidade</th>
                            <th className="p-5 w-[25%]">Exemplo de Setup</th>
                            <th className="p-5 w-[25%]">Efeito Visual</th>
                            <th className="p-5 w-[30%]">Impacto Narrativo</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">Dura (Hard)</td>
                            <td className="p-5 text-xs">Fonte pequena, distante.</td>
                            <td className="p-5 text-xs">Sombras nítidas, alto contraste.</td>
                            <td className="p-5 text-xs">Drama, suspense, tensão.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">Suave (Soft)</td>
                            <td className="p-5 text-xs">Softbox próxima, difusão.</td>
                            <td className="p-5 text-xs">Gradientes suaves, sombras difusas.</td>
                            <td className="p-5 text-xs">Naturalidade, empatia, beleza.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">High Key</td>
                            <td className="p-5 text-xs">Preenchimento forte.</td>
                            <td className="p-5 text-xs">Baixo contraste, brilhante.</td>
                            <td className="p-5 text-xs">Otimismo, comédia, leveza.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">Low Key</td>
                            <td className="p-5 text-xs">Fonte única, sem preenchimento.</td>
                            <td className="p-5 text-xs">Sombras profundas, escuro.</td>
                            <td className="p-5 text-xs">Mistério, terror, isolamento.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        {/* 6. Parte 4: Integração Narrativa */}
        <div className="bg-gradient-to-r from-teal-900/20 to-slate-900 border border-teal-500/20 p-8 rounded-3xl">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Film className="text-teal-400" /> Parte 4: Integração Narrativa e Análise Final
            </h4>
            <div className="space-y-4 text-white/70 text-sm leading-relaxed">
                <p>
                    <strong>O Desafio:</strong> Crie uma cena curta (1-2 min) combinando todos os conceitos. Escolha um tema (ex.: "encontro misterioso" ou "revelação").
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                    <li>Incorpore materiais variados (vidro, metal, tecido).</li>
                    <li>Use a geometria para guiar o olhar (ex.: regra dos terços com sombras).</li>
                    <li>Escolha uma qualidade de luz para ditar o tom (ex.: low key fria para mistério).</li>
                </ul>
                <div className="bg-black/30 p-4 rounded-xl border border-white/5 mt-4">
                    <strong className="text-teal-200 block mb-2">Perguntas de Análise:</strong>
                    Como os materiais influenciaram os reflexos? A geometria criou espaço tridimensional? A qualidade da luz evocou a emoção correta?
                </div>
            </div>
        </div>

        {/* 7. Benefícios e Considerações */}
        <section className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Lightbulb size={20} className="text-yellow-400" /> Benefícios e Considerações
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
                Esse exercício fomenta experimentação, como recomendado em fóruns educacionais, ajudando a superar desafios comuns como glare ou falta de profundidade. Adapte para recursos limitados, priorizando segurança (ex.: evite calor excessivo em difusores caseiros).
            </p>
            <div className="flex gap-4 mt-2">
                <span className="bg-white/10 px-3 py-1 rounded-full text-xs text-white/50 border border-white/5">Criatividade (30%)</span>
                <span className="bg-white/10 px-3 py-1 rounded-full text-xs text-white/50 border border-white/5">Técnica (40%)</span>
                <span className="bg-white/10 px-3 py-1 rounded-full text-xs text-white/50 border border-white/5">Narrativa (30%)</span>
            </div>
        </section>

    </div>
  );
};

export default LightPracticeModule;


import React from 'react';
import { BookOpen, Layers, Zap, Search, PenTool, Film, GraduationCap, Microscope } from 'lucide-react';

const MaterialsModule: React.FC = () => {
  return (
    <div className="h-full flex flex-col animate-fadeIn pb-32 max-w-6xl mx-auto">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-xs font-bold uppercase tracking-wider mb-4">
            Módulo 2 • Aula 01
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-orange-500 mb-4">
          Decifrando Materiais
        </h1>
        <p className="text-white/60 text-lg max-w-3xl">
            Uma análise densa sobre a física da luz e a interação com a matéria na cinematografia.
        </p>
      </header>

      {/* --- THEORY CONTENT SECTION --- */}
      <section className="space-y-12">
        
        {/* 1. Pontos Principais */}
        <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <BookOpen className="text-yellow-400"/> Pontos Principais sobre Materiais na Cinematografia
            </h3>
            <div className="grid md:grid-cols-2 gap-8 text-sm text-white/80 leading-relaxed">
                <div className="space-y-4">
                    <div className="border-l-2 border-yellow-500 pl-4">
                        <strong className="text-white block text-base mb-1">Materiais Condutores (ex.: Metais)</strong>
                        <p>Esses materiais frequentemente produzem reflexos especulares fortes que podem criar brilho excessivo ou destaques; pesquisas sugerem que eles requerem iluminação difusa para controlar a intensidade e evitar superexposição, embora os efeitos exatos variem conforme o acabamento da superfície.</p>
                    </div>
                    <div className="border-l-2 border-blue-500 pl-4">
                        <strong className="text-white block text-base mb-1">Materiais Dielétricos (ex.: Vidro, Plásticos)</strong>
                        <p>Tipicamente isolantes, eles refratam e transmitem luz, podendo causar flares de lente ou distorções; evidências indicam o uso de ajustes de ângulo para gerenciar reflexos, aprimorando a profundidade da cena sem sobrecarregar os visuais.</p>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="border-l-2 border-green-500 pl-4">
                        <strong className="text-white block text-base mb-1">Outros Materiais (ex.: Tecidos, Madeira)</strong>
                        <p>Esses absorvem ou difundem luz, adicionando textura e atmosfera; estudos indicam que eles ajudam a criar experiências sensoriais, como aspereza para tensão, mas podem precisar de iluminação aprimorada para revelar detalhes.</p>
                    </div>
                    <div className="border-l-2 border-purple-500 pl-4">
                        <strong className="text-white block text-base mb-1">Influência Geral</strong>
                        <p>Os materiais moldam o comportamento da luz — reflexão, absorção, espalhamento — afetando o tom emocional e o realismo; é provável que entender essas propriedades melhore a composição das cenas, embora testes práticos sejam essenciais devido a variáveis ambientais.</p>
                    </div>
                </div>
            </div>
        </div>

        {/* 2. Classificação Básica e Efeitos */}
        <div className="space-y-8">
            <div className="prose prose-invert prose-lg max-w-none">
                <h3 className="text-white font-bold">Classificação Básica de Materiais</h3>
                <p className="text-white/70">
                    Os materiais em cenas de filme são amplamente divididos com base em suas propriedades elétricas e ópticas. Materiais condutores, como metais, possuem elétrons livres que levam a alta refletividade. Materiais dielétricos, como vidro ou madeira, não têm condução livre e interagem com a luz por meio de polarização e refração. Essa classificação ajuda a prever como a luz irá refletir, dobrar ou dissipar em uma tomada.
                </p>

                <h3 className="text-white font-bold mt-8">Como os Materiais Afetam a Iluminação e os Reflexos</h3>
                <p className="text-white/70">
                    Na filmagem, superfícies condutoras podem intensificar a luz, criando destaques dramáticos, mas com risco de pontos quentes. Os dielétricos oferecem versatilidade — os transparentes, como vidro, refratam para efeitos criativos, enquanto os opacos difundem para suavidade. As texturas dos materiais influenciam a percepção do espectador, evocando emoções como calma de plásticos lisos ou aspereza de metais rústicos.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <h4 className="font-bold text-yellow-300 mb-4 flex items-center gap-2">
                    <Zap size={20}/> Dicas Práticas para Diretores de Fotografia
                </h4>
                <ul className="grid md:grid-cols-2 gap-4 text-sm text-white/80">
                    <li className="flex gap-3"><span className="text-yellow-500">•</span> Comece explorando os materiais da cena para planejar a iluminação.</li>
                    <li className="flex gap-3"><span className="text-yellow-500">•</span> Use refletores (prateados para tons frios, dourados para tons quentes) para rebater luz em condutores.</li>
                    <li className="flex gap-3"><span className="text-yellow-500">•</span> Para dielétricos, ajuste os ângulos da câmera para minimizar refrações indesejadas.</li>
                    <li className="flex gap-3"><span className="text-yellow-500">•</span> Experimente tecidos de difusão para suavizar sombras e sempre teste sob luzes reais para equilibrar a exposição.</li>
                </ul>
            </div>
        </div>

        {/* 3. Deep Dive Physics (Aprofundamento) */}
        <section className="bg-gradient-to-br from-slate-900 to-indigo-950/30 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-indigo-500/20 rounded-2xl text-indigo-300">
                    <Microscope size={32} />
                </div>
                <h2 className="text-3xl font-bold text-white">Exploração Aprofundada</h2>
            </div>

            <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6">
                <p>
                    A cinematografia, como a arte de capturar imagens em movimento, depende fortemente da interação entre a luz e as propriedades físicas dos materiais dentro de uma cena. Essa interação não apenas dita aspectos técnicos como exposição e foco, mas também influencia profundamente a narrativa, a ressonância emocional e a qualidade estética do filme.
                </p>
                <p>
                    Os materiais podem ser categorizados principalmente por sua condutividade elétrica — condutores (ex.: metais) versus dielétricos (ex.: isolantes como vidro, plásticos e orgânicos) —, mas também por comportamentos ópticos como reflexão, refração, absorção e difusão. Entender essas propriedades requer uma mistura de física, técnicas práticas de filmagem e intuição artística, pois elas determinam como a luz se comporta no set, desde a criação de destaques especulares até a evocação de sensações táteis no público.
                </p>
                
                <h4 className="text-white font-bold text-xl border-l-4 border-indigo-500 pl-4 mt-8">Física Fundamental das Interações entre Materiais e Luz</h4>
                <p>
                    No cerne da influência dos materiais na cinematografia está a forma como as substâncias respondem às ondas eletromagnéticas, particularmente à luz visível. <strong>Materiais condutores</strong>, caracterizados por elétrons livres (ex.: prata, ouro, alumínio), exibem alta condutividade elétrica e refletividade óptica. Quando a luz atinge um condutor, os elétrons livres oscilam, reemitindo a luz como uma reflexão especular — semelhante a um espelho e direcional. Isso resulta em destaques intensos e potencial brilho excessivo, que podem sobrecarregar os sensores da câmera se não forem gerenciados. Por exemplo, o coeficiente de extinção (κ) no índice de refração complexo (ñ = n - iκ) é alto em condutores, levando a uma absorção rápida da luz penetrada e transmissão mínima, tornando-os opacos na maioria dos casos.
                </p>
                <p>
                    Em contraste, <strong>materiais dielétricos</strong> são isolantes elétricos com elétrons ligados e uma larga lacuna de banda (tipicamente &gt;5 eV), impedindo a excitação fácil de elétrons e permitindo transparência em comprimentos de onda visíveis. Suas propriedades ópticas derivam da polarização: um campo elétrico aplicado desloca cargas ligadas, criando uma densidade de polarização (P) proporcional à força do campo via suscetibilidade elétrica (χ), onde P = ε₀ χ E. Isso leva a fenômenos como refração (dobragem de caminhos de luz) e birrefringência em dielétricos anisotrópicos (ex.: calcita).
                </p>
                <p>
                    Os dielétricos podem ser transparentes (ex.: vidro, transmitindo luz com baixa absorção), translúcidos (ex.: plástico fosco, espalhando luz) ou opacos (ex.: madeira, absorvendo a maior parte da luz). A absorção ocorre quando a energia do fóton corresponde a transições eletrônicas ou vibracionais, frequentemente em faixas ultravioleta ou infravermelha, deixando uma "janela de transparência" no espectro visível.
                </p>
                <div className="bg-indigo-900/20 p-6 rounded-xl border border-indigo-500/20 my-6">
                    <p className="text-sm italic text-indigo-200">
                        <strong>Nota sobre Semicondutores:</strong> Um subconjunto relacionado aos dielétricos, mas com lacunas de banda mais estreitas (0,5–3 eV), preenchem a lacuna: eles absorvem na luz visível (parecendo coloridos ou opacos), mas transmitem no infravermelho. No cinema, isso é relevante para adereços como eletrônicos baseados em silício, onde bordas de absorção criam mudanças únicas de cor sob diferentes iluminações.
                    </p>
                </div>
            </div>
        </section>

        {/* 4. TABLE: Types of Materials Detailed */}
        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Layers className="text-indigo-400"/> Tipos de Materiais e Seus Comportamentos Ópticos
            </h3>
            <p className="text-white/60 text-sm">
                Os materiais na cinematografia vão além da condutividade para incluir texturas e compostos, cada um com interações distintas com a luz.
            </p>
            <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
                <table className="w-full text-left border-collapse min-w-[900px]">
                    <thead>
                        <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                            <th className="p-5 font-bold w-[15%]">Tipo de Material</th>
                            <th className="p-5 w-[15%]">Exemplos</th>
                            <th className="p-5 w-[35%]">Propriedades Ópticas Principais</th>
                            <th className="p-5 w-[35%]">Influência na Filmagem</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-blue-300">Condutores (Metais)</td>
                            <td className="p-5 text-xs text-white/60">Prata, ouro, alumínio, cobre</td>
                            <td className="p-5 text-xs leading-relaxed">Alta refletividade (especular); baixa transmissão; alto coeficiente de extinção (κ); reflexos tingidos de cor (ex.: avermelhado no cobre)</td>
                            <td className="p-5 text-xs leading-relaxed">Cria destaques dramáticos e brilho excessivo; requer sprays foscos ou iluminação difusa para controle; ideal para cenas de alto contraste, mas com risco de superexposição em configurações claras.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-cyan-300">Dielétricos - Transparentes</td>
                            <td className="p-5 text-xs text-white/60">Vidro, plástico transparente, água</td>
                            <td className="p-5 text-xs leading-relaxed">Refração (lei de Snell); alta transmissão; baixa absorção no visível; reflexos de Fresnel aumentando em ângulos rasantes</td>
                            <td className="p-5 text-xs leading-relaxed">Adiciona profundidade via efeitos de lente ou distorções; pode causar flares; use filtros polarizadores para reduzir reflexos; aprimora o realismo em cenas fluidas.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-teal-300">Dielétricos - Translúcidos/Difusivos</td>
                            <td className="p-5 text-xs text-white/60">Vidro fosco, tecidos (ex.: seda, algodão), papel</td>
                            <td className="p-5 text-xs leading-relaxed">Espalhamento de luz via reflexões parciais; destaques especulares reduzidos; absorção moderada</td>
                            <td className="p-5 text-xs leading-relaxed">Suaviza sombras para efeitos atmosféricos; cria brilhos; prático para retroiluminação para evocar mistério ou suavidade.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-emerald-300">Dielétricos - Opacos/Absortivos</td>
                            <td className="p-5 text-xs text-white/60">Madeira, tinta fosca, borracha</td>
                            <td className="p-5 text-xs leading-relaxed">Alta absorção; reflexão difusa; baixa refletividade</td>
                            <td className="p-5 text-xs leading-relaxed">Constrói textura e profundidade; absorve luz para tons mais escuros; útil para espaço negativo ou para enfatizar contrastes em narrativas sombrias.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-orange-300">Compostos Texturizados</td>
                            <td className="p-5 text-xs text-white/60">Couro, metal enferrujado, tecidos tecidos</td>
                            <td className="p-5 text-xs leading-relaxed">Combinação de aspereza/suavidade; espalhamento e absorção variáveis baseados na microestrutura da superfície</td>
                            <td className="p-5 text-xs leading-relaxed">Evoca respostas sensoriais (ex.: aspereza para tensão); iluminação acentua via sombras; CGI frequentemente simula para controle.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-5 font-bold text-yellow-300">Modificadores Reflexivos (Ferramentas)</td>
                            <td className="p-5 text-xs text-white/60">Espuma rígida, tecido prateado/dourado, beadboard</td>
                            <td className="p-5 text-xs leading-relaxed">Rebate/difunde luz; mudanças de temperatura de cor (dourado aquece, prateado esfria)</td>
                            <td className="p-5 text-xs leading-relaxed">Não materiais de cena, mas usados para manipular luz em objetos; suaviza fontes duras; essencial para iluminação de preenchimento em retratos ou exteriores.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p className="text-xs text-white/50 italic mt-2">
                Essa tabela ilustra como propriedades como lacunas de banda e suscetibilidade se traduzem em efeitos práticos. Por exemplo, em dielétricos, a parte imaginária de χ indica perdas, afetando quanto de luz é absorvido versus transmitido, o que é crucial para cálculos de exposição.
            </p>
        </div>

        {/* 5. Influence in Composition & Strategy */}
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Film size={24} className="text-pink-400" /> Influência na Composição da Cena e Estratégias de Iluminação
            </h3>
            <div className="prose prose-invert prose-sm max-w-none text-white/80 leading-relaxed space-y-4">
                <p>
                    Os materiais ditam as configurações de iluminação para alcançar atmosferas desejadas. Superfícies condutoras amplificam o contraste — pense no cromo reluzente em <strong>Blade Runner 2049</strong>, onde metais urbanos refletem luzes neon para sublinhar a distopia. No entanto, eles podem introduzir artefatos como pontos quentes, mitigados por fontes grandes e suaves ou flags (absorvedores pretos) para preenchimento negativo.
                </p>
                <p>
                    Dielétricos, com sua refração, permitem distorções criativas, como em cenas de água onde a luz se dobra para simbolizar instabilidade.
                </p>
                <p>
                    Texturas de materiais aprimoram narrativas visuais simulando toque: madeira áspera evoca dificuldade (<strong>The Revenant</strong>), plásticos lisos sugerem artificialidade (<strong>Barbie</strong>). Técnicas de iluminação amplificam isso — luz dura lança sombras profundas em texturas para drama, enquanto difusão suave (via materiais como seda) envolve a luz gentilmente.
                </p>
                <p>
                    A difusão funciona espalhando raios por meio de múltiplas reflexões parciais, aumentando o tamanho da fonte para sombras mais suaves, mas apenas se posicionada corretamente em relação à distância. Na prática, diretores de fotografia usam refletores: planos para rebote uniforme, côncavos para foco, com cores alterando o tom (dourado para calor de pôr do sol).
                </p>
                <p>
                    Desafios incluem variabilidade — ex.: metais desgastados mudam a refletividade ao longo do tempo — e soluções envolvem ferramentas de pré-visualização como CGI para simulação de texturas. Pesquisas em psicologia ambiental apoiam que texturas desencadeiam respostas emocionais, tornando as escolhas de materiais pivotal para imersão.
                </p>
            </div>
        </div>

        {/* 6. Advanced Applications */}
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900 border border-white/10 p-8 rounded-2xl">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <PenTool size={20} className="text-purple-400"/> Aplicações Avançadas
                </h4>
                <p className="text-sm text-white/70 leading-relaxed">
                    Na óptica não linear, luzes de alta intensidade em dielétricos podem induzir efeitos como duplicação de frequência, relevante para lasers de efeitos especiais. Para semicondutores em adereços, ajuste de lacuna de banda afeta a cor sob filtros. Na pós-produção, gradação de cor aprimora efeitos de materiais, afiando texturas ou ajustando matizes para combinar com a intenção narrativa.
                </p>
            </div>

            <div className="bg-slate-900 border border-white/10 p-8 rounded-2xl">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <GraduationCap size={20} className="text-emerald-400"/> Conclusão
                </h4>
                <p className="text-sm text-white/70 leading-relaxed">
                    Em última análise, dominar materiais envolve testes iterativos: explore locações, prototipe iluminação e adapte para variáveis como umidade afetando a difusão. Essa profundidade garante que os filmes não apenas pareçam realistas, mas se sintam tangíveis, conectando a narrativa visual e sensorial.
                </p>
            </div>
        </div>

      </section>
    </div>
  );
};

export default MaterialsModule;

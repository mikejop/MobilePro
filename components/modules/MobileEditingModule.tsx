
import React from 'react';
import { Layers, Scissors, Cpu, HardDrive, Palette, Repeat, Music, Film, Smartphone, Monitor, Keyboard, Cloud, Tablet, Zap, Settings, Download, Briefcase, Target, ShieldCheck, Activity, Brain, BoxSelect } from 'lucide-react';

const MobileEditingModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HEADER HERO */}
      <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-800 to-black shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider mb-2">
                Módulo 04 • Aula 02
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Edição Profissional no Celular: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400">
                    A Estética Corporativa
                </span>
            </h1>
            <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-white pl-6">
                A transição da espontaneidade do vlog para a precisão da publicidade. Aprenda a entregar vídeos que respeitam guidelines de marca, loudness de broadcast e rigor técnico usando apenas o mobile.
            </p>
        </div>
      </div>

      {/* 1. PONTOS PRINCIPAIS (Grid) */}
      <section className="space-y-6">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-white border border-white/20">
                <Briefcase size={28} />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-white">Pontos Principais para Marcas</h2>
                <p className="text-white/50 text-sm">O que define a entrega comercial profissional.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><ShieldCheck size={16}/> A Estética da Confiança</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    Evidências de mercado indicam que, para marcas, a qualidade técnica (resolução, estabilidade, fidelidade de cor) é um sinal não-verbal de competência; marcas não podem se dar ao luxo de erros, pois a "sujeira" digital corrói a percepção de valor.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><Target size={16}/> Narrativa Orientada a KPIs</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    A pesquisa teórica sugere que a edição corporativa inverte a lógica do entretenimento; o corte serve para guiar o espectador através de um funil de conversão, onde cada transição deve aproximar o usuário da mensagem central ou do CTA.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><Palette size={16}/> Gestão de Brand Assets</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    É fundamental integrar logotipos, tipografias oficiais e paletas de cores (Hex Codes); aplicativos profissionais permitem a importação de fontes .ttf e arquivos .png, garantindo que o vídeo respeite o <em>Brand Book</em> rigorosamente.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><Music size={16}/> Engenharia de Áudio</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    O uso de <em>Keyframes</em> de áudio para criar <em>Ducking</em> (baixar a música automaticamente quando há voz) e a aplicação de equalização (EQ) para limpar frequências indesejadas são requisitos técnicos obrigatórios para entrega comercial.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors lg:col-span-2">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><HardDrive size={16}/> Workflow Não-Destrutivo</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    Estudos apontam que a edição profissional exige redundância. O uso de proxies e a manutenção dos arquivos originais em drives externos conectados ao celular permitem reedições e adaptações para diferentes formatos (9:16, 4:5, 16:9) sem perda de qualidade.
                </p>
            </div>
        </div>
      </section>

      {/* 2. CONCEITOS E APLICAÇÕES */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
        <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Conceitos Básicos</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    A Edição Profissional Mobile para Marcas é a aplicação de teoria cinematográfica e rigor técnico em dispositivos portáteis para produzir conteúdo comercial (Ads, Branded Content). Difere da edição de influenciadores por exigir aderência estrita a diretrizes visuais (guidelines), consistência de cor entre múltiplos vídeos e uma mixagem de som padronizada para <em>loudness</em> de broadcast ou web.
                </p>
            </div>
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Aplicações Práticas</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    Para elevar o padrão: importe a fonte oficial da marca para o app (LumaFusion, CapCut Pro, DaVinci iPad); utilize monitores de forma de onda (Waveforms) para garantir que a pele não esteja superexposta; exporte sempre em bitrate alto (mínimo 20-30 Mbps para 1080p) para evitar macroblocos na compressão do Instagram/TikTok.
                </p>
            </div>
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Impactos na Narrativa</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    A precisão técnica constrói autoridade. Um corte que respeita o ritmo da música e uma cor que reflete a realidade do produto criam uma "aura de prateleira". O consumidor transfere a percepção de cuidado do vídeo para o serviço ou produto que está sendo vendido.
                </p>
            </div>
        </div>
      </section>

      {/* 3. DEEP DIVE: FUNDAMENTOS TÉCNICOS */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Tablet size={150}/></div>
        <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Settings className="text-blue-400" /> Do Amador ao Corporativo
            </h2>
            <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6">
                <p>
                    A transição da edição mobile do "amador" para o "profissional corporativo" exige uma mudança de mentalidade: sai a espontaneidade do vlog, entra a precisão da publicidade. Marcas operam sob a lógica da consistência. Enquanto um criador individual pode mudar de estilo a cada vídeo, uma marca precisa ser reconhecível instantaneamente. Historicamente, essa consistência era garantida por grandes ilhas de edição e departamentos de pós-produção.
                </p>
                <p>
                    Hoje, com o hardware dos smartphones e tablets processando <em>codecs</em> profissionais (como ProRes e Log), a responsabilidade recai sobre o editor mobile. Ele deve ser capaz de entregar um vídeo que, embora editado numa tela de 6 polegadas, não deixe transparecer a ferramenta utilizada. A teoria da montagem aqui se funde com a teoria do marketing: o ritmo deve prender, a cor deve seduzir e o som deve envolver, tudo isso respeitando as zonas de segurança da interface e as especificações técnicas da plataforma de anúncio.
                </p>
            </div>
        </div>
      </section>

      {/* 4. TABELA CRÍTICA (Elements) */}
      <section className="space-y-6">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-blue-400 border border-blue-500/20">
                <Layers size={28} />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-white">Elementos Teóricos e Técnicos Críticos</h2>
                <p className="text-white/50 text-sm">Os 4 pilares da qualidade profissional.</p>
            </div>
        </div>

        <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
            <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                    <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                        <th className="p-5 font-bold w-[20%]">Elemento Técnico</th>
                        <th className="p-5 w-[25%]">Fundamento Teórico (O Porquê)</th>
                        <th className="p-5 w-[30%]">Aplicação Mobile Profissional (O Como)</th>
                        <th className="p-5 w-[25%]">Ferramenta Chave</th>
                    </tr>
                </thead>
                <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Sound Design & Mixagem</td>
                        <td className="p-5 text-xs text-white/60"><strong>Psicoacústica:</strong> O som dita a emoção. Áudio ruim gera rejeição imediata. Clareza da voz é prioridade.</td>
                        <td className="p-5 text-xs leading-relaxed">Uso de <em>Audio Ducking</em> preciso. EQ para remover "ruído de sala" e Compressão para nivelar a voz. SFX sutis.</td>
                        <td className="p-5 text-xs text-green-400">Keyframes de Volume, Equalizador Paramétrico, Isolamento de Voz.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Color Grading & Correção</td>
                        <td className="p-5 text-xs text-white/60"><strong>Semiótica da Cor:</strong> Identidade de marca. O vermelho da Coca deve ser exato. Pele saudável.</td>
                        <td className="p-5 text-xs leading-relaxed">Sem filtros prontos. <em>White Balance</em> manual. Scopes para garantir fidelidade e consistência.</td>
                        <td className="p-5 text-xs text-green-400">HSL, Color Wheels, Scopes (Monitor de Onda).</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Ritmo e Montagem</td>
                        <td className="p-5 text-xs text-white/60"><strong>Curva de Atenção:</strong> O ritmo deve variar. Alternar cortes rápidos e planos longos evita fadiga.</td>
                        <td className="p-5 text-xs leading-relaxed">Corte na batida (downbeat/upbeat). <em>J-Cuts</em> e <em>L-Cuts</em> para suavizar diálogos institucionais.</td>
                        <td className="p-5 text-xs text-green-400">Waveform de áudio, Marcadores de batida.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Motion Graphics</td>
                        <td className="p-5 text-xs text-white/60"><strong>Hierarquia Visual:</strong> O texto guia o olhar. A fonte errada destrói a credibilidade. Movimento suave (Easy-Ease).</td>
                        <td className="p-5 text-xs leading-relaxed">Importação de fontes .ttf da marca. Animação de entrada/saída com curvas de aceleração.</td>
                        <td className="p-5 text-xs text-green-400">Keyframing, Curvas de Animação (Graphs).</td>
                    </tr>
                </tbody>
            </table>
        </div>
      </section>

      {/* 5. PSICOLOGIA (Luxury & Flow) */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Brain className="text-yellow-400" /> A Psicologia da Edição para Marcas
        </h4>
        <div className="space-y-4 text-white/70 text-sm leading-relaxed">
            <p>
                Na edição comercial, cada <em>frame</em> custa dinheiro e atenção. Psicologicamente, a "suavidade" é associada ao luxo. Transições bruscas ou animações de texto lineares (que começam e param de repente) passam a sensação de algo barato ou inacabado. O profissional mobile deve dominar as <strong>Curvas de Bézier</strong> (disponíveis em apps avançados) para criar movimentos orgânicos.
            </p>
            <p>
                Além disso, a <strong>Continuidade Espacial</strong> é vital. Se em um <em>take</em> o produto está na mão esquerda e no seguinte está na direita sem uma transição justificada, o cérebro do espectador trava momentaneamente. Marcas exigem fluidez cognitiva; o espectador não pode "ver" a edição, apenas sentir o desejo pelo produto.
            </p>
        </div>
      </section>

      {/* 6. ADVANCED CONSIDERATIONS (Deliverables) */}
      <section className="bg-white/5 border border-white/10 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <BoxSelect className="text-blue-400" /> Considerações Avançadas: O Workflow de Entrega
        </h4>
        <p className="text-white/60 text-sm mb-6">
            O maior erro do editor amador ao trabalhar com marcas é a entrega final.
        </p>
        
        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-black/20 p-5 rounded-xl border border-white/5">
                <strong className="text-blue-300 text-xs uppercase mb-2 block flex items-center gap-2"><Film size={14}/> Gestão de Codecs</strong>
                <p className="text-white/60 text-xs leading-relaxed">
                    Marcas podem pedir arquivos sem compressão ou em formatos específicos (ex: ProRes 422 HQ) para arquivamento, além da versão MP4 (H.264/H.265) para postagem. Apps como DaVinci Resolve para iPad ou LumaFusion permitem esse controle de exportação.
                </p>
            </div>
            <div className="bg-black/20 p-5 rounded-xl border border-white/5">
                <strong className="text-blue-300 text-xs uppercase mb-2 block flex items-center gap-2"><Activity size={14}/> Safe Zones</strong>
                <p className="text-white/60 text-xs leading-relaxed">
                    O editor deve usar <em>overlays</em> na timeline que mostram onde ficam os botões do Instagram/TikTok. Texto ou logos da marca nunca podem ficar sob o botão de "curtir" ou a legenda automática da plataforma.
                </p>
            </div>
            <div className="bg-black/20 p-5 rounded-xl border border-white/5">
                <strong className="text-blue-300 text-xs uppercase mb-2 block flex items-center gap-2"><Repeat size={14}/> Versionamento</strong>
                <p className="text-white/60 text-xs leading-relaxed">
                    O projeto deve ser estruturado para permitir saídas rápidas. O vídeo 16:9 (Youtube) precisa ser adaptado para 9:16 (Stories) sem apenas dar um zoom grosseiro, mas re-enquadrando o produto com Keyframing de posição.
                </p>
            </div>
        </div>
      </section>

    </div>
  );
};

export default MobileEditingModule;

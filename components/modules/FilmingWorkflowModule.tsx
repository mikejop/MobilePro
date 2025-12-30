
import React from 'react';
import { ClipboardCheck, Shield, Database, Cpu, FileText, Users, Monitor, HardDrive, CheckCircle, AlertTriangle, Workflow, Zap, Archive, Film, Lock, Server, GitMerge, Smartphone, Clapperboard } from 'lucide-react';

const FilmingWorkflowModule: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-32 max-w-6xl mx-auto">
      
      {/* HERO SECTION */}
      <div className="relative overflow-hidden p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-2">
                Módulo 03 • Aula 03
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                O Workflow da Filmagem: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    A Espinha Dorsal da Produção
                </span>
            </h1>
            <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-blue-500 pl-6">
                O workflow não é apenas uma rotina técnica, mas o sistema que conecta a visão do diretor à sala de pós-produção, garantindo que a intenção artística sobreviva à transposição de dados.
            </p>
        </div>
      </div>

      {/* 1. PONTOS PRINCIPAIS (Grid) */}
      <section className="space-y-6">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-blue-400 border border-blue-500/20">
                <Workflow size={28} />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-white">Pontos Principais sobre o Workflow</h2>
                <p className="text-white/50 text-sm">Os pilares que sustentam a integridade da obra.</p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-blue-500/30 transition-colors">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><Shield size={16}/> Integridade de Dados</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    A pesquisa técnica sugere que a segurança do material (Data Wrangling) é a prioridade zero; protocolos de <strong>checksum</strong> e backups redundantes (regra 3-2-1) mitigam riscos catastróficos, embora exijam disciplina rigorosa da equipe de câmera.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-blue-500/30 transition-colors">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><Monitor size={16}/> Consistência de Cor e Luz</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    É fundamental estabelecer um <strong>Color Pipeline</strong> sólido desde a pré-produção (testes de câmera e LUTs), assegurando que o monitoramento no set reflita o potencial do arquivo RAW, evitando surpresas no Color Grading.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-blue-500/30 transition-colors">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><FileText size={16}/> Metadados e Organização</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    Estudos de caso apontam que a nomenclatura de arquivos e o preenchimento correto de metadados (claquete eletrônica, relatórios de câmera) reduzem exponencialmente o tempo e o custo da pós-produção, facilitando o <em>conforming</em>.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-blue-500/30 transition-colors">
                <h3 className="text-blue-300 font-bold mb-3 flex items-center gap-2 text-sm"><Users size={16}/> Comunicação Interdepartamental</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                    É provável que falhas no workflow ocorram nos "pontos de passagem" (hand-offs) entre o set e o laboratório; a figura do DIT (Digital Imaging Technician) surge como o elo diplomático e técnico que harmoniza essas transições.
                </p>
            </div>
        </div>
      </section>

      {/* 2. CONCEITOS BÁSICOS E APLICAÇÕES */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8">
        <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Conceitos Básicos</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    O Workflow da Filmagem é o conjunto padronizado de procedimentos que gerenciam a aquisição, armazenamento, organização e processamento inicial das imagens e sons. Ele abrange desde a escolha do codec e resolução na pré-produção, passando pela exposição e logagem no set, até a entrega dos <em>dailies</em> e arquivos mestres para a edição.
                </p>
            </div>
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Aplicações Práticas</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    Para garantir fluidez: implemente a regra de "Claquete Inteligente" (sincronia de Timecode entre câmera e som); utilize softwares de offload seguro (como Silverstack ou Offhedge) em vez de "copiar e colar"; padronize a nomenclatura dos cartões (ex: A001, B002).
                </p>
            </div>
            <div className="space-y-3">
                <strong className="text-white block text-lg border-l-2 border-blue-500 pl-3">Impactos na Narrativa</strong>
                <p className="text-white/70 text-sm leading-relaxed">
                    Um workflow invisível permite foco total na história. Quando a técnica é segura, o Diretor de Fotografia pode arriscar na exposição e o Diretor pode improvisar, sabendo que a latitude do sensor e a organização dos arquivos sustentarão as escolhas criativas na ilha de edição.
                </p>
            </div>
        </div>
      </section>

      {/* 3. DEEP DIVE: FUNDAMENTOS TEÓRICOS */}
      <section className="bg-slate-900 border border-white/10 rounded-[2rem] p-8 md:p-12 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5"><Database size={150}/></div>
        <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Archive className="text-blue-400" /> Fundamentos Teóricos e Evolução
            </h2>
            <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-6">
                <p>
                    A história da produção audiovisual contemporânea é, em essência, a história da gestão de fluxos de trabalho cada vez mais complexos. Se na era da película o workflow era ditado pela química e pela física dos chassis e latas de negativo, na era digital ele é governado por bitrates, codecies e arquiteturas de dados. O workflow de filmagem deixou de ser uma etapa puramente mecânica de "apertar o rec" para se tornar um ecossistema de decisões críticas que, se negligenciadas, podem comprometer irreversivelmente a qualidade técnica e a viabilidade financeira de uma obra.
                </p>
                <p>
                    O conceito de workflow evoluiu drasticamente com a democratização do cinema digital. Historicamente, a limitação física do filme exigia disciplina imposta pela escassez; hoje, a abundância de armazenamento digital exige uma disciplina imposta pela organização. Teoricamente, um workflow robusto baseia-se na <strong>Cadeia de Custódia</strong> (Chain of Custody), um princípio forense aplicado ao cinema que garante que cada frame capturado possa ser rastreado, verificado e recuperado sem alteração de sua qualidade original.
                </p>
                <p>
                    A introdução de câmeras que gravam em RAW e Log (logarítmico) transformou o set de filmagem em um laboratório de pré-colorização. O papel do <strong>DIT (Digital Imaging Technician)</strong> consolidou-se como vital, atuando não apenas como um "backup de luxo", mas como o guardião da exposição e da colorimetria, manipulando CDLs (Color Decision Lists) em tempo real. Essa evolução reflete uma dialética constante: a necessidade de velocidade no set versus a necessidade de precisão e segurança dos dados. O workflow moderno deve, portanto, equilibrar a agilidade da produção com a rigidez necessária para a preservação digital de longo prazo.
                </p>
            </div>
        </div>
      </section>

      {/* 4. TABELA MESTRA DE WORKFLOW (The Core) */}
      <section className="space-y-6">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="p-3 bg-slate-800 rounded-2xl text-blue-400 border border-blue-500/20">
                <ClipboardCheck size={28} />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-white">Etapas Críticas e Protocolos</h2>
                <p className="text-white/50 text-sm">O mapa do processo, da pré-produção à entrega.</p>
            </div>
        </div>

        <div className="overflow-x-auto bg-slate-900 border border-white/10 rounded-2xl shadow-xl">
            <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                    <tr className="bg-white/5 text-xs uppercase tracking-wider text-white/50 border-b border-white/10">
                        <th className="p-5 font-bold w-[15%]">Etapa do Fluxo</th>
                        <th className="p-5 w-[15%]">Ação Crítica</th>
                        <th className="p-5 w-[25%]">Protocolos e Padrões</th>
                        <th className="p-5 w-[20%]">Ferramentas / Softwares</th>
                        <th className="p-5 w-[25%]">Objetivo Técnico</th>
                    </tr>
                </thead>
                <tbody className="text-sm text-white/80 divide-y divide-white/5 font-medium">
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Pré-Produção / Testes</td>
                        <td className="p-5 text-xs">Definição de Pipeline</td>
                        <td className="p-5 text-xs leading-relaxed">Testes de latitude; Criação de Show LUTs; Definição de nomenclatura; Sincronia de Timecode (TC).</td>
                        <td className="p-5 text-xs italic">DaVinci Resolve, Câmeras, Geradores de TC (Tentacle).</td>
                        <td className="p-5 text-xs">Validar estética e compatibilidade de arquivos para pós.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Aquisição (No Set)</td>
                        <td className="p-5 text-xs">Exposição e Monitoração</td>
                        <td className="p-5 text-xs leading-relaxed">Uso de False Color/Waveform; LUT de visualização; Claqueteamento preciso.</td>
                        <td className="p-5 text-xs italic">Monitores (SmallHD), Fotômetro, Claquete.</td>
                        <td className="p-5 text-xs">Capturar máxima informação (SNR) preservando altas/baixas.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Data Wrangling (Ingest)</td>
                        <td className="p-5 text-xs">Cópia Segura (Offload)</td>
                        <td className="p-5 text-xs leading-relaxed">Verificação via Checksum (xxhash); Backup redundante (3-2-1); Relatório de Câmera.</td>
                        <td className="p-5 text-xs italic">Silverstack, ShotPut Pro, Offhedge.</td>
                        <td className="p-5 text-xs">Garantir cópia bit-a-bit perfeita e segura.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Controle de Qualidade (QC)</td>
                        <td className="p-5 text-xs">Verificação Técnica</td>
                        <td className="p-5 text-xs leading-relaxed">Checagem de drop frames, foco, dead pixels e áudio; Comparação com roteiro.</td>
                        <td className="p-5 text-xs italic">Player de RAW, DaVinci Resolve.</td>
                        <td className="p-5 text-xs">Identificar falhas imediatas para regravação.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Processamento de Dailies</td>
                        <td className="p-5 text-xs">Transcodificação</td>
                        <td className="p-5 text-xs leading-relaxed">Sync Áudio/Vídeo; LUTs básicas; Render de proxies (ProRes LT) para edição offline.</td>
                        <td className="p-5 text-xs italic">DaVinci Resolve, Frame.io.</td>
                        <td className="p-5 text-xs">Fornecer material rápido para montagem.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                        <td className="p-5 font-bold text-blue-300">Handoff (Entrega)</td>
                        <td className="p-5 text-xs">Transição para Pós</td>
                        <td className="p-5 text-xs leading-relaxed">Entrega física de drives (LTO/RAID); Transferência de relatórios; Validação de metadados.</td>
                        <td className="p-5 text-xs italic">LTO Tapes, HDs Rugged.</td>
                        <td className="p-5 text-xs">Assegurar que a pós tenha tudo para o online.</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <p className="text-white/50 text-xs italic mt-2">
            *Essa tabela resume a espinha dorsal de uma produção. Um erro na "Sincronia de Timecode" na pré-produção pode custar dias de trabalho manual na etapa de "Processamento de Dailies".
        </p>
      </section>

      {/* 5. EXEMPLOS DE PIPELINES (NEW SECTION) */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <GitMerge className="text-blue-400" /> Exemplos de Pipeline na Prática
        </h3>
        <p className="text-white/60 text-sm">
            O workflow não é rígido. Ele se adapta ao tamanho e à necessidade do projeto. Veja a diferença:
        </p>

        <div className="grid md:grid-cols-2 gap-8">
            {/* Pipeline Ágil */}
            <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5"><Smartphone size={100} /></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-300"><Smartphone size={20}/></div>
                        <h4 className="font-bold text-white">Pipeline Ágil (Creator)</h4>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sm text-white/80">
                            <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs font-bold">1</div>
                            <span>Gravação em <strong>ProRes Log</strong> (iPhone)</span>
                        </div>
                        <div className="h-4 border-l border-white/10 ml-3"></div>
                        <div className="flex items-center gap-3 text-sm text-white/80">
                            <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs font-bold">2</div>
                            <span>Backup via <strong>AirDrop/SSD</strong> (Sem Checksum)</span>
                        </div>
                        <div className="h-4 border-l border-white/10 ml-3"></div>
                        <div className="flex items-center gap-3 text-sm text-white/80">
                            <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs font-bold">3</div>
                            <span>Edição/Cor no <strong>CapCut/VN</strong> (LUT aplicada)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pipeline Robusto */}
            <div className="bg-slate-900 border border-purple-500/20 p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5"><Clapperboard size={100} /></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-500/20 rounded-lg text-purple-300"><Clapperboard size={20}/></div>
                        <h4 className="font-bold text-white">Pipeline Robusto (Cinema/Ads)</h4>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sm text-white/80">
                            <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold">1</div>
                            <span>Gravação em <strong>RAW</strong> (Blackmagic/Arri)</span>
                        </div>
                        <div className="h-4 border-l border-white/10 ml-3"></div>
                        <div className="flex items-center gap-3 text-sm text-white/80">
                            <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold">2</div>
                            <span>Offload Seguro com <strong>Checksum</strong> (Silverstack)</span>
                        </div>
                        <div className="h-4 border-l border-white/10 ml-3"></div>
                        <div className="flex items-center gap-3 text-sm text-white/80">
                            <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold">3</div>
                            <span>Pós em <strong>DaVinci Resolve</strong> (Workflow ACES)</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 6. PSICOLOGIA DO SET (Visual Break) */}
      <section className="bg-gradient-to-r from-teal-900/20 to-blue-900/20 border border-teal-500/20 p-8 rounded-3xl">
        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Zap className="text-teal-400" /> Influências Psicológicas e a "Paz de Espírito"
        </h4>
        <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4 text-white/80 leading-relaxed text-sm">
                <p>
                    A psicologia do set de filmagem é profundamente afetada pela confiança no workflow. Quando a equipe sabe que o sistema de backup é infalível e que a imagem no monitor reflete a realidade do arquivo, a carga cognitiva diminui. Isso libera o Diretor de Fotografia para focar na arte da iluminação e o Diretor para focar na performance dos atores, em vez de se preocuparem com questões técnicas.
                </p>
                <p>
                    Além disso, um workflow transparente mitiga conflitos. O uso de relatórios claros e metadados precisos elimina a ambiguidade ("qual foi o take bom?"), reduzindo o atrito entre o set e a edição. A sensação de segurança proporcionada por um <em>Data Manager</em> competente atua como um estabilizador emocional para a produção.
                </p>
            </div>
            <div className="bg-teal-500/10 p-6 rounded-full border border-teal-500/20 shrink-0">
                <Lock size={48} className="text-teal-300" />
            </div>
        </div>
      </section>

      {/* 7. APLICAÇÕES AVANÇADAS (ACES & LTO) */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Cpu className="text-purple-400" /> Aplicações Avançadas: ACES
            </h4>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
                Para elevar o nível de suas produções, considere a implementação do <strong>ACES (Academy Color Encoding System)</strong>. Ele padroniza a gestão de cores independentemente da câmera utilizada, facilitando a vida do colorista e a integração de efeitos visuais (VFX).
            </p>
            <div className="bg-purple-900/20 p-4 rounded-xl border border-purple-500/20 text-xs text-purple-200">
                <strong>Live Grading:</strong> Invista em sistemas onde o DIT ajusta a cor da cena ao vivo, permitindo que o DoP veja o resultado final instantaneamente.
            </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Server className="text-emerald-400" /> Arquivamento Profundo: LTO
            </h4>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
                Não subestime a importância do <strong>LTO (Linear Tape-Open)</strong> para arquivamento de longo prazo em projetos de alto orçamento. Discos rígidos (HDs/SSDs) falham, mas fitas magnéticas duram décadas.
            </p>
            <div className="bg-emerald-900/20 p-4 rounded-xl border border-emerald-500/20 text-xs text-emerald-200">
                <strong>Metadados como Roteiro:</strong> Trate informações de lente, temperatura e distância focal embutidas nos arquivos como parte da narrativa técnica.
            </div>
        </div>
      </section>

    </div>
  );
};

export default FilmingWorkflowModule;

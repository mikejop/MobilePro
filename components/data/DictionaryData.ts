export type Category = 'Marketing' | 'Audiovisual' | 'Conteúdo';

export interface DictionaryItem {
    term: string;
    definition: string;
    category: Category[];
    example: string;
    whereToUse: string;
}

export const dictionaryTerms: DictionaryItem[] = [
    // A-B
    {
        term: "Teste A/B",
        definition: "Método para comparar duas versões de um elemento de marketing para determinar qual performa melhor em métricas como taxa de cliques.",
        category: ["Marketing", "Conteúdo"],
        example: "Uma empresa testa duas versões de anúncio – uma com imagem estática vs vídeo curto.",
        whereToUse: "Campanhas de e-mail ou páginas de destino para refinar CTAs."
    },
    {
        term: "Above the Line",
        definition: "Refere-se aos custos criativos principais na produção audiovisual (diretores, atores) e orçamentos de campanhas de alto nível.",
        category: ["Audiovisual", "Marketing"],
        example: "Orçamento para endosso de celebridade em anúncio de vídeo.",
        whereToUse: "Orçamento de filmes ou planos de marketing integrados."
    },
    {
        term: "Marketing Baseado em Conta (ABM)",
        definition: "Estratégia B2B direcionada a contas de alto valor com conteúdo e vídeos personalizados.",
        category: ["Marketing"],
        example: "Criar vídeos de demonstração personalizados para clientes chave.",
        whereToUse: "Funis de vendas empresariais."
    },
    {
        term: "Tomada Aérea",
        definition: "Tomada de vídeo em alta altitude usando drones ou aeronaves para estabelecer cenas.",
        category: ["Audiovisual"],
        example: "Abertura de vídeo de marketing com vista aérea de uma cidade.",
        whereToUse: "Conteúdo promocional de viagens ou imóveis."
    },
    {
        term: "Marketing de Afiliados",
        definition: "Modelo baseado em desempenho onde terceiros promovem produtos por comissões.",
        category: ["Marketing", "Conteúdo"],
        example: "Um blogueiro incorporando vídeos de demonstração de produtos com links.",
        whereToUse: "Estratégias de conteúdo para e-commerce."
    },
    {
        term: "Geração de Vídeo por IA",
        definition: "Uso de inteligência artificial para criar vídeos a partir de prompts de texto.",
        category: ["Conteúdo", "Audiovisual"],
        example: "Gerar anúncios curtos a partir de roteiros para redes sociais.",
        whereToUse: "Produção rápida de conteúdo para campanhas."
    },
    {
        term: "Luz Ambiente",
        definition: "Iluminação natural ou ruído de fundo existente na locação.",
        category: ["Audiovisual"],
        example: "Gravar vídeos de marketing ao ar livre usando luz solar para autenticidade.",
        whereToUse: "Conteúdo em estilo documentário."
    },
    {
        term: "Análise de Dados",
        definition: "Análise de dados para descobrir padrões no desempenho de marketing ou engajamento.",
        category: ["Marketing"],
        example: "Rastrear visualizações de vídeo e taxas de abandono.",
        whereToUse: "Revisões pós-campanha."
    },
    {
        term: "Abertura",
        definition: "Abertura da lente da câmera que controla a entrada de luz e profundidade de campo.",
        category: ["Audiovisual"],
        example: "Abertura ampla (f/1.8) para fundos borrados em vídeos de produtos.",
        whereToUse: "Tomadas em close-up em anúncios."
    },
    {
        term: "Proporção de Aspecto",
        definition: "Relação proporcional entre largura e altura de quadros de vídeo.",
        category: ["Audiovisual"],
        example: "16:9 para YouTube vs 9:16 para TikTok.",
        whereToUse: "Otimização de conteúdo específico para plataformas."
    },
    {
        term: "Contraluz",
        definition: "Iluminação de trás do sujeito para criar separação do fundo.",
        category: ["Audiovisual"],
        example: "Em entrevistas para depoimentos de marketing.",
        whereToUse: "Configurações de vídeo profissionais."
    },
    {
        term: "História de Fundo",
        definition: "Eventos precedentes à narrativa principal que dão contexto.",
        category: ["Conteúdo", "Marketing"],
        example: "Flashbacks rápidos em vídeos de conteúdo para construir empatia.",
        whereToUse: "Narrativa em anúncios."
    },
    {
        term: "B2B / B2C",
        definition: "Business-to-Business (Venda para empresas) ou Business-to-Consumer (Venda para consumidor).",
        category: ["Marketing"],
        example: "Vídeos B2B focam em ROI; B2C em apelos emocionais.",
        whereToUse: "Campanhas direcionadas."
    },
    {
        term: "Bloqueio",
        definition: "Planejamento de movimentos de atores e câmera em uma cena.",
        category: ["Audiovisual"],
        example: "Ensaiar posições para vídeo de demonstração de produto.",
        whereToUse: "Roteirização pré-produção."
    },
    {
        term: "Microfone Boom",
        definition: "Microfone direcional em haste para captura de áudio sem aparecer na cena.",
        category: ["Audiovisual"],
        example: "Acima em entrevistas para evitar microfones visíveis.",
        whereToUse: "Gravação no set."
    },
    {
        term: "Taxa de Rejeição",
        definition: "Porcentagem de visitantes que saem de uma página sem interação.",
        category: ["Marketing"],
        example: "Altas taxas em páginas de vídeo indicam mau ajuste de conteúdo.",
        whereToUse: "Análise de sites para otimização."
    },
    {
        term: "Consciência de Marca",
        definition: "Quão bem os consumidores reconhecem uma marca (Brand Awareness).",
        category: ["Marketing"],
        example: "Vídeos virais aumentando o recall.",
        whereToUse: "Fases iniciais de campanhas."
    },
    {
        term: "B-Roll",
        definition: "Imagens suplementares que aprimoram a narrativa principal (imagens de cobertura).",
        category: ["Audiovisual"],
        example: "Cortes em tutoriais mostrando detalhes de produtos enquanto se fala.",
        whereToUse: "Edição para conteúdo dinâmico."
    },
    {
        term: "Persona do Comprador",
        definition: "Perfil semi-fictício do cliente ideal baseado em dados e pesquisas.",
        category: ["Marketing"],
        example: "Adaptar conteúdo de vídeo para 'millennials tech-savvy'.",
        whereToUse: "Planejamento de estratégias de conteúdo."
    },
    // C-D
    {
        term: "Chamada para Ação (CTA)",
        definition: "Prompt que incentiva uma resposta imediata do usuário.",
        category: ["Marketing", "Conteúdo"],
        example: "\"Inscreva-se agora\" no final de vídeo.",
        whereToUse: "Fim de conteúdo ou anúncios."
    },
    {
        term: "Taxa de Churn",
        definition: "Porcentagem de clientes perdidos em um período.",
        category: ["Marketing"],
        example: "Analisar retenção de vídeo para reduzir churn de assinantes.",
        whereToUse: "Marketing de assinatura."
    },
    {
        term: "Taxa de Clique (CTR)",
        definition: "Porcentagem de pessoas que clicam em um link após visualizá-lo.",
        category: ["Marketing"],
        example: "Medir desempenho de thumbnails de vídeo.",
        whereToUse: "Campanhas digitais."
    },
    {
        term: "Close-Up",
        definition: "Enquadramento focado no rosto do sujeito ou detalhe.",
        category: ["Audiovisual"],
        example: "Enfatizar emoções em depoimentos.",
        whereToUse: "Vídeos de marketing emocional."
    },
    {
        term: "Color Grading",
        definition: "Ajuste criativo de cores para definir humor ou estilo.",
        category: ["Audiovisual"],
        example: "Tons quentes em vídeos de marca para amigabilidade.",
        whereToUse: "Pós-produção."
    },
    {
        term: "CMS",
        definition: "Sistema de Gerenciamento de Conteúdo.",
        category: ["Conteúdo"],
        example: "Usar WordPress para upload de vídeos.",
        whereToUse: "Blogs e distribuição de conteúdo."
    },
    {
        term: "Taxa de Conversão",
        definition: "Porcentagem de usuários que completam uma ação desejada.",
        category: ["Marketing"],
        example: "Visualizações de vídeo levando a compras.",
        whereToUse: "Análise de e-commerce."
    },
    {
        term: "CAC",
        definition: "Custo de Aquisição de Cliente.",
        category: ["Marketing"],
        example: "Calcular gasto com anúncios de vídeo vs novos cadastros.",
        whereToUse: "Planejamento de orçamento."
    },
    {
        term: "CLV (LTV)",
        definition: "Valor Vitalício do Cliente (Customer Lifetime Value). Receita total esperada.",
        category: ["Marketing"],
        example: "Usar vídeos para programas de lealdade para aumentar CLV.",
        whereToUse: "Estratégias de retenção."
    },
    {
        term: "Profundidade de Campo",
        definition: "Área da imagem que aparece nítida e focada.",
        category: ["Audiovisual"],
        example: "Rasa (fundo borrado) para isolamento de produto.",
        whereToUse: "Narrativa visual."
    },
    {
        term: "Diálogo",
        definition: "Linhas faladas em roteiros.",
        category: ["Conteúdo", "Audiovisual"],
        example: "Escrever conversas naturais para vídeos explicativos.",
        whereToUse: "Desenvolvimento de roteiro."
    },
    {
        term: "Difusão",
        definition: "Suavização de luz dura usando materiais translúcidos.",
        category: ["Audiovisual"],
        example: "Usar softbox para iluminação uniforme em entrevistas.",
        whereToUse: "Configurações de iluminação."
    },
    {
        term: "Dolly Shot",
        definition: "Movimento de câmera montada em trilhos ou rodas.",
        category: ["Audiovisual"],
        example: "Rastreamento suave em tours corporativos.",
        whereToUse: "Cenas dinâmicas."
    },
    // E-F
    {
        term: "Calendário Editorial",
        definition: "Cronograma para criação e publicação de conteúdo.",
        category: ["Conteúdo"],
        example: "Planejar vídeos mensais em torno de feriados.",
        whereToUse: "Equipes de conteúdo para consistência."
    },
    {
        term: "Taxa de Engajamento",
        definition: "Medida de interações (likes, comments, shares) com conteúdo.",
        category: ["Marketing"],
        example: "Curtidas e comentários em vídeos sociais.",
        whereToUse: "Rastreamento de desempenho."
    },
    {
        term: "Conteúdo Evergreen",
        definition: "Material atemporal que permanece relevante por muito tempo.",
        category: ["Conteúdo"],
        example: "Vídeos 'como fazer' sobre habilidades básicas.",
        whereToUse: "SEO em blogs ou YouTube."
    },
    {
        term: "Exposição",
        definition: "Quantidade de luz que atinge o sensor da câmera.",
        category: ["Audiovisual"],
        example: "Ajustar para evitar estouro de luz em filmagens ao ar livre.",
        whereToUse: "Configurações de câmera."
    },
    {
        term: "Fade",
        definition: "Transição gradual para/de preto (Fade out/in).",
        category: ["Audiovisual"],
        example: "Encerrar cenas em vídeos para fluxo suave.",
        whereToUse: "Transições de edição."
    },
    {
        term: "Luz de Preenchimento",
        definition: "Luz secundária que reduz sombras criadas pela luz principal.",
        category: ["Audiovisual"],
        example: "Suavizar sombras no rosto em resenhas de produtos.",
        whereToUse: "Iluminação de três pontos."
    },
    {
        term: "Comprimento Focal",
        definition: "Distância da lente ao sensor (mm), define o zoom/ângulo.",
        category: ["Audiovisual"],
        example: "Longo (85mm) para retratos, Curto (24mm) para paisagens.",
        whereToUse: "Seleção de lentes."
    },
    {
        term: "Foley",
        definition: "Recriação de efeitos sonoros síncronos em estúdio pós-filmagem.",
        category: ["Audiovisual"],
        example: "Adicionar som de passos ou roupas roçando.",
        whereToUse: "Melhoria de áudio."
    },
    {
        term: "Taxa de Quadros (FPS)",
        definition: "Frames Per Second. Velocidade de gravação/reprodução.",
        category: ["Audiovisual"],
        example: "24fps para cinema, 60fps para câmera lenta.",
        whereToUse: "Especificações de filmagem."
    },
    // G-I
    {
        term: "Gimbal",
        definition: "Estabilizador eletrônico para tomadas suaves portáteis.",
        category: ["Audiovisual"],
        example: "Tours a pé em conteúdo de viagens sem tremer.",
        whereToUse: "Filmagem móvel."
    },
    {
        term: "Marketing de Crescimento",
        definition: "Growth Marketing. Experimentos baseados em dados para otimização.",
        category: ["Marketing"],
        example: "Teste A/B de comprimentos de vídeo para retenção.",
        whereToUse: "Campanhas escaláveis."
    },
    {
        term: "Hashtag",
        definition: "Tag de metadados em redes sociais para descoberta.",
        category: ["Conteúdo", "Marketing"],
        example: "#DicasDeMarketing em posts de vídeo.",
        whereToUse: "Promoção de conteúdo."
    },
    {
        term: "Inbound Marketing",
        definition: "Atrair clientes com conteúdo valioso em vez de anúncios interruptivos.",
        category: ["Marketing"],
        example: "Vídeos educativos atraindo leads para o site.",
        whereToUse: "Integração com blogs."
    },
    {
        term: "Marketing de Influenciadores",
        definition: "Colaboração com indivíduos influentes para promover marcas.",
        category: ["Marketing"],
        example: "Resenhas de vídeo patrocinadas por YouTubers.",
        whereToUse: "Campanhas sociais."
    },
    {
        term: "ISO",
        definition: "Sensibilidade do sensor da câmera à luz.",
        category: ["Audiovisual"],
        example: "Alto ISO para filmagens com pouca luz (pode gerar ruído).",
        whereToUse: "Ajustes de câmera."
    },
    // J-L
    {
        term: "Corte Jump",
        definition: "Edição abrupta no mesmo enquadramento mostrando salto no tempo.",
        category: ["Audiovisual"],
        example: "Tutoriais acelerados removendo pausas.",
        whereToUse: "Edição dinâmica para YouTube/TikTok."
    },
    {
        term: "Luz Principal",
        definition: "Key Light. A fonte de luz primária e mais forte na cena.",
        category: ["Audiovisual"],
        example: "Destacar palestrantes em webinars.",
        whereToUse: "Kits de iluminação."
    },
    {
        term: "Palavra-Chave",
        definition: "Termos de busca específicos para otimização (SEO).",
        category: ["Conteúdo", "Marketing"],
        example: "Incorporar em títulos de vídeo para aparecer no Google.",
        whereToUse: "Metadados de conteúdo."
    },
    {
        term: "Página de Destino",
        definition: "Landing Page. Página web focada em uma única ação (conversão).",
        category: ["Marketing"],
        example: "Direcionar tráfego de vídeos para formulário de inscrição.",
        whereToUse: "Funis de conversão."
    },
    {
        term: "Microfone de Lapela",
        definition: "Pequeno microfone clipado na roupa para áudio de voz claro.",
        category: ["Audiovisual"],
        example: "Usado em entrevistas e apresentações.",
        whereToUse: "Vídeos de talking-head."
    },
    {
        term: "Nutrição de Leads",
        definition: "Construir relacionamentos com prospects ao longo do tempo.",
        category: ["Marketing"],
        example: "Sequência de e-mails com vídeos educativos.",
        whereToUse: "Marketing por e-mail."
    },
    // M-O
    {
        term: "Automação de Marketing",
        definition: "Software para executar tarefas de marketing repetitivas.",
        category: ["Marketing"],
        example: "Agendar posts de vídeo e enviar e-mails automáticos.",
        whereToUse: "Plataformas como HubSpot/RD Station."
    },
    {
        term: "Plano Médio",
        definition: "Enquadramento da cintura para cima.",
        category: ["Audiovisual"],
        example: "Padrão para vídeos explicativos e jornalismo.",
        whereToUse: "Conteúdo conversacional."
    },
    {
        term: "NPS",
        definition: "Net Promoter Score. Métrica de lealdade do cliente.",
        category: ["Marketing"],
        example: "Pesquisas pós-vídeo ou compra.",
        whereToUse: "Loops de feedback."
    },
    {
        term: "Marketing Omnichannel",
        definition: "Experiência de marca integrada e consistente em todos os canais.",
        category: ["Marketing"],
        example: "Anúncio de vídeo no Instagram sincronizado com e-mail.",
        whereToUse: "Estratégias integradas."
    },
    {
        term: "Tomada Sobre o Ombro",
        definition: "Câmera posicionada atrás do ombro de um sujeito olhando para outro.",
        category: ["Audiovisual"],
        example: "Estabelecer perspectiva em conversas.",
        whereToUse: "Cenas de diálogo."
    },
    // P-R
    {
        term: "Pan Shot",
        definition: "Movimento de câmera girando horizontalmente em eixo fixo.",
        category: ["Audiovisual"],
        example: "Varredura de paisagem ou acompanhando objeto.",
        whereToUse: "Revelações ambientais."
    },
    {
        term: "Pós-Produção",
        definition: "Fase de edição, cor e som após a filmagem.",
        category: ["Audiovisual"],
        example: "Adicionar gráficos e trilha a material bruto.",
        whereToUse: "Polimento final."
    },
    {
        term: "ROI",
        definition: "Retorno sobre Investimento. (Lucro - Custo) / Custo.",
        category: ["Marketing"],
        example: "Comparar gasto com produção de vídeo vs vendas geradas.",
        whereToUse: "Justificativa de orçamento."
    },
    {
        term: "Regra dos Terços",
        definition: "Diretriz de composição dividindo a tela em 9 partes.",
        category: ["Audiovisual"],
        example: "Colocar os olhos do sujeito na linha superior.",
        whereToUse: "Enquadramento de tomadas."
    },
    // S-T
    {
        term: "Roteiro",
        definition: "Documento escrito detalhando diálogo, ação e técnica.",
        category: ["Conteúdo", "Audiovisual"],
        example: "Delinear narrativas de vídeo antes de gravar.",
        whereToUse: "Pré-produção."
    },
    {
        term: "SEO",
        definition: "Otimização para Motores de Busca. Melhorar visibilidade orgânica.",
        category: ["Marketing", "Conteúdo"],
        example: "Descrições de vídeo otimizadas com palavras-chave.",
        whereToUse: "Distribuição de conteúdo (YouTube/Blog)."
    },
    {
        term: "Lista de Tomadas",
        definition: "Shot List. Lista detalhada de todos os planos necessários.",
        category: ["Audiovisual"],
        example: "Planejar ordem de gravação para eficiência.",
        whereToUse: "Dias de produção."
    },
    {
        term: "Storyboard",
        definition: "Esboço visual sequencial das cenas de um vídeo.",
        category: ["Audiovisual", "Conteúdo"],
        example: "Mapear fluxo visual antes da animação/filmagem.",
        whereToUse: "Visualização de conceitos."
    },
    {
        term: "Iluminação de Três Pontos",
        definition: "Configuração padrão: Principal, Preenchimento e Contra.",
        category: ["Audiovisual"],
        example: "Iluminação clássica de entrevistas.",
        whereToUse: "Filmagens em estúdio."
    },
    {
        term: "Tilt Shot",
        definition: "Movimento vertical da câmera em eixo fixo (olhar pra cima/baixo).",
        category: ["Audiovisual"],
        example: "Revelar a altura de um prédio ou sujeito.",
        whereToUse: "Efeitos dramáticos."
    },
    {
        term: "Topo do Funil (ToFu)",
        definition: "Estágio de conscientização. Atrair grande público.",
        category: ["Marketing"],
        example: "Vídeos curtos virais ou educativos amplos.",
        whereToUse: "Atração de leads."
    },
    // U-Z
    {
        term: "UX (Experiência do Usuário)",
        definition: "Como o usuário interage e sente o produto/conteúdo.",
        category: ["Marketing", "Conteúdo"],
        example: "Garantir que legendas de vídeo sejam legíveis.",
        whereToUse: "Plataformas digitais."
    },
    {
        term: "Conteúdo Viral",
        definition: "Material compartilhado rapidamente de forma orgânica.",
        category: ["Conteúdo", "Marketing"],
        example: "Vídeos humorísticos ou polêmicos.",
        whereToUse: "Estratégias de alcance social."
    },
    {
        term: "Balanço de Branco",
        definition: "Ajuste de cores para que o branco pareça branco em diferentes luzes.",
        category: ["Audiovisual"],
        example: "Corrigir tom alaranjado de luzes internas.",
        whereToUse: "Calibração de câmera."
    },
    {
        term: "Plano Amplo",
        definition: "Wide Shot. Mostra o sujeito inteiro e o ambiente.",
        category: ["Audiovisual"],
        example: "Estabelecer onde a cena acontece.",
        whereToUse: "Material introdutório."
    },
    {
        term: "Zoom Shot",
        definition: "Alterar a distância focal para aproximar/afastar sem mover a câmera.",
        category: ["Audiovisual"],
        example: "Focar em detalhes do produto rapidamente.",
        whereToUse: "Destaques de produtos."
    }
];

import { Eye, Activity, BarChart2, Scan, Aperture } from 'lucide-react';

export const photometryTools = [
  {
    id: 'false-color',
    title: 'False Color',
    icon: Eye,
    description: 'Pinta a imagem baseada em brilho. Rosa/Verde geralmente indicam pele correta. Vermelho é estouro.',
    tip: 'Aplicação Mental: "Onde estão as manchas vermelhas de alerta?" Se vê uma nuvem branca brilhante, sua mente deve alertar perigo.',
    imageUrl: 'https://images.blackmagicdesign.com/images/products/blackmagiccamera/landing/hud/adjustments/false-color-pt.jpg?_v=1728278938',
    styles: {
      iconWrapper: 'bg-pink-500/20 text-pink-400',
      tipText: 'text-pink-300'
    }
  },
  {
    id: 'waveform',
    title: 'Waveform',
    icon: Activity,
    description: 'O detector de mentiras. Mostra o brilho correspondente à posição física. Se a tela do celular te engana (brilho automático), o Waveform diz a verdade.',
    tip: 'Aplicação: Verificar consistência de contraste. O preto da camiseta está tão profundo quanto a sombra?',
    imageUrl: 'https://images.blackmagicdesign.com/images/products/davinciresolve/color/five-scopes/waveform.jpg?_v=1642983115',
    styles: {
      iconWrapper: 'bg-blue-500/20 text-blue-400',
      tipText: 'text-blue-300'
    }
  },
  {
    id: 'histogram',
    title: 'Histograma',
    icon: BarChart2,
    description: 'Gráfico de distribuição de pixels. Direita = Brancos, Esquerda = Pretos. Se tocar o teto na direita, clipou (perdeu info).',
    tip: 'Técnica ETTR: Exponha para a direita sem tocar a parede para reduzir ruído nas sombras.',
    imageUrl: 'https://images.blackmagicdesign.com/images/products/davinciresolve/color/five-scopes/histogram.jpg?_v=1642983114',
    styles: {
      iconWrapper: 'bg-emerald-500/20 text-emerald-400',
      tipText: 'text-emerald-300'
    }
  },
  {
    id: 'vectorscope',
    title: 'Vectorscope',
    icon: Scan,
    description: 'Radar de cores. O segredo é a Skin Tone Line. A pele humana, independente da etnia, sempre cai numa linha específica (sangue).',
    tip: 'Alerta: Se a pele está verde ou magenta, a iluminação está errada (fuga de luz fluorescente barata).',
    imageUrl: 'https://images.blackmagicdesign.com/images/products/davinciresolve/color/five-scopes/vectorscope.jpg?_v=1642983114',
    styles: {
      iconWrapper: 'bg-orange-500/20 text-orange-400',
      tipText: 'text-orange-300'
    }
  }
];

export const zoneSystemTool = {
    id: 'zone-system',
    title: 'Sistema de Zonas (Ansel Adams)',
    icon: Aperture,
    content: {
        intro: "O Sistema de Zonas é uma técnica fotográfica desenvolvida por Ansel Adams para determinar a exposição e o desenvolvimento ideais. O objetivo é fornecer um método preciso para definir a relação entre a luminosidade do objeto e a densidade final na imagem.",
        concept: {
            title: "A Escala de Zonas",
            description: "Na parte inferior da imagem, há uma barra horizontal que representa a escala do Sistema de Zonas, numerada de 0 a X. Abaixo, o detalhamento das zonas críticas para exposição:",
            points: [
                { label: "Zona 0 (Preto Puro)", text: "Preto máximo que o papel/tela pode produzir. Sem detalhes." },
                { label: "Zona III (Sombras Detalhadas)", text: "Sombras com textura visível. Limite para manter detalhes em cabelos escuros ou tecidos." },
                { label: "Zona IV (Peles Mais Escuras)", text: "Zona de referência para peles negras e morenas escuras. Garante riqueza de textura." },
                { label: "Zona V (Pele Caucasiana / Cinza Médio)", text: "O centro da escala (18%). Referência para pele caucasiana média e fotômetros." },
                { label: "Zona VI (Peles Mais Claras)", text: "Zona de referência para peles muito claras. Um ponto acima do cinza médio." },
                { label: "Zona VIII (Branco Texturizado)", text: "O limite antes do estouro. Ex: Nuvens brancas ou parede branca ao sol." },
                { label: "Zona X (Branco Puro)", text: "Branco especular (fontes de luz). Sem detalhes." }
            ]
        },
        application: {
            title: "Aplicação na Imagem",
            description: "A fotografia de paisagem à esquerda, \"The Tetons and the Snake River\" (1942) de Ansel Adams, mostra a aplicação prática do sistema.",
            points: [
                { label: "Áreas Escuras", text: "O círculo na floresta corresponde à Zona III ou IV, onde ainda há detalhes nas sombras." },
                { label: "Áreas Claras", text: "O círculo na nuvem brilhante representa a Zona VIII, retendo textura sem estourar." },
                { label: "Controle de Contraste", text: "Ao medir a luz e decidir onde cada parte da cena deve cair na escala, você controla o contraste final." }
            ],
            conclusion: "Portanto, a imagem demonstra como o Sistema de Zonas permite 'pré-visualizar' a imagem final e tomar decisões precisas de exposição."
        }
    },
    skinTones: {
        title: "Pele Humana na Escala",
        paragraphs: [
            "No Sistema de Zonas, a pele humana saudável e bem iluminada orbita fundamentalmente entre a Zona IV e a Zona VI. Entender essa localização é a diferença entre uma pele natural e uma imagem digital com aparência artificial.",
            "A Zona IV é o lar das peles mais escuras (negras e morenas). Expor aqui garante a fidelidade da cor e a riqueza das sombras, evitando o ruído digital de tentar clarear artificialmente.",
            "A Zona V (Cinza Médio) é a referência para a pele caucasiana média. É o ponto de equilíbrio de 18% de refletância.",
            "A Zona VI é destinada às peles mais claras. Qualquer exposição acima disso (Zona VII) começa a perder a textura dos poros e deixa a pele com aspecto 'lavado' ou de cera."
        ]
    },
    imageUrl: 'https://petapixel.com/assets/uploads/2022/05/ansel-adams-zone-system-featured-image.jpg',
    styles: {
        iconWrapper: 'bg-white/10 text-white'
    }
};

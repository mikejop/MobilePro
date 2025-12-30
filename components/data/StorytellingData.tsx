import React from 'react';
import { 
  RefreshCw, Layers, Brain, Globe, BarChart, Users, LayoutGrid, Rocket, 
  ListChecks, Share2, Minimize2, Megaphone
} from 'lucide-react';

// Summary Cards Data
export const contentFrameworks = [
  {
    name: "Hero, Hub & Help",
    focus: "Planejamento YouTube",
    icon: Megaphone, // Changed to Megaphone for Hero concept
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    desc: "A estrutura original do YouTube: Atrair (Hero), Reter (Hub) e Ser Encontrado (Help).",
    example: "Hero: Campanha Viral. Hub: Série Semanal. Help: Tutoriais de SEO.",
    funnel: "Topo, Meio e Fundo",
    tip: "Use para organizar o calendário editorial de longo prazo."
  },
  {
    name: "Pow · Push · Pull",
    focus: "Ritmo Social",
    icon: RefreshCw,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    desc: "Equilíbrio entre conversas (Pow), nutrição (Push) e atração (Pull).",
    example: "Pow (Viral): Vídeo polêmico. Push (Nutrição): Stories bastidores. Pull (Venda): Link na bio.",
    funnel: "Topo → Meio",
    tip: "Ideal para Instagram e LinkedIn. Evite só 'Push' (venda) para não queimar a audiência."
  },
  {
    name: "GaryVee Framework",
    focus: "Escala Massiva",
    icon: Layers,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/30",
    desc: "Pirâmide invertida: Um conteúdo longo (Pilar) gera dezenas de cortes (Micro).",
    example: "Pilar: Podcast de 1h. Micros: 10 Reels, 5 Quotes, 1 Artigo LinkedIn.",
    funnel: "Topo (Micros) & Meio (Pilar)",
    tip: "Use quando precisar de volume. O pilar garante autoridade, os micros garantem alcance."
  },
  {
    name: "Smart Content",
    focus: "Planejamento Holístico",
    icon: Brain,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    desc: "7 Fases: Objetivos → Audiência → Ethos → Plataformas → KPIs → Otimização.",
    example: "Lançamento de produto: Definir persona antes de escolher se vai ser vídeo ou texto.",
    funnel: "Todo o Funil",
    tip: "Para quem sente que 'posta por postar'. É o arquiteto da estratégia."
  },
  {
    name: "Orbit Media (B2B)",
    focus: "Autoridade Técnica",
    icon: Globe,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    desc: "Conteúdos profundos ('Power Pages') para SEO e validação técnica.",
    example: "'Guia Definitivo de Automação Industrial' com citações de experts.",
    funnel: "Meio → Fundo",
    tip: "Essencial para vendas complexas. O cliente B2B precisa de prova técnica antes de comprar."
  },
  {
    name: "IDEAL Framework",
    focus: "Dados & Iteração",
    icon: BarChart,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    desc: "Identificar, Definir, Executar, Analisar, Aprender. Ciclo de melhoria contínua.",
    example: "Analisar dashboard → Ver que blog não converte → Ajustar CTA → Testar.",
    funnel: "Otimização de Conversão",
    tip: "Use para diagnosticar problemas. Se tem tráfego mas não vende, use o IDEAL."
  },
  {
    name: "Audience Needs",
    focus: "Empatia",
    icon: Users,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    desc: "Mapeia necessidades emocionais/práticas da persona em cada estágio.",
    example: "Dúvida: 'Isso funciona pra mim?' → Conteúdo: Estudo de Caso Real.",
    funnel: "Jornada Completa",
    tip: "Garante que não haja 'buracos' na jornada do cliente."
  },
  {
    name: "Pillars & Clusters",
    focus: "SEO & Google",
    icon: LayoutGrid,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    desc: "Tópico central (Pillar) linkado a vários subtópicos específicos (Clusters).",
    example: "Pilar: Marketing Digital. Clusters: SEO, Email Mkt, Copywriting (todos linkando entre si).",
    funnel: "Topo (Busca Genérica) → Fundo",
    tip: "Domine um assunto aos olhos do Google. Crie links internos fortes."
  },
  {
    name: "Growth Alignment",
    focus: "Modelo de Negócio",
    icon: Rocket,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    desc: "Conteúdo subordinado ao motor de crescimento (Product-Led ou Sales-Led).",
    example: "Product-Led: Tutoriais 'Como usar'. Sales-Led: 'Fale com consultor'.",
    funnel: "Fundo de Funil",
    tip: "Alinhe seu CTA ao modelo da empresa. Não peça venda se o produto é freemium."
  },
  {
    name: "Modular Content",
    focus: "Eficiência",
    icon: ListChecks,
    color: "text-slate-400",
    bg: "bg-slate-500/10",
    border: "border-slate-500/30",
    desc: "Blocos de conteúdo reutilizáveis (Intro, Benefício, Prova) mixados.",
    example: "Bloco 'Economia de Tempo' usado em email para CEO e anúncio para Gerente.",
    funnel: "Personalização em Escala",
    tip: "Ideal para testar landing pages rapidamente sem reescrever tudo."
  },
  {
    name: "Hub & Spoke",
    focus: "Centralização",
    icon: Share2,
    color: "text-lime-400",
    bg: "bg-lime-500/10",
    border: "border-lime-500/30",
    desc: "Canais satélites (Spokes) jogam tráfego para o canal proprietário (Hub).",
    example: "YouTube/Insta (Spokes) com trechos obrigando a ir ao Blog (Hub) ver o resto.",
    funnel: "Atração (Spoke) → Retenção (Hub)",
    tip: "Evite construir casa em terreno alugado. Sempre leve a audiência para sua base."
  },
  {
    name: "BLUF (Bottom Line Up Front)",
    focus: "Clareza Executiva",
    icon: Minimize2,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
    desc: "Conclusão ou oferta na primeira linha. Contexto vem depois.",
    example: "Email: 'A oferta acaba hoje. Aqui está o porquê você deve comprar...'",
    funnel: "Fundo (Vendas Diretas)",
    tip: "Respeita o tempo do leitor. Ótimo para emails de vendas e anúncios."
  }
];
// Copy verbatim do spec do produto — landing page, microcopy de estados e
// mensagens do fluxo de captação. Centralizado aqui para não espalhar
// strings de marca pelo código.

export const MARCA = {
  nome: "CKS",
  nomeCompleto: "CKS — Captação Shark para Sites",
  tagline: "Encontre empresas que precisam de um site. Venda mais. Todos os dias.",
};

export const LANDING = {
  hero: {
    titulo: "Encontre empresas que precisam de um site antes dos seus concorrentes.",
    subtitulo:
      "O CKS encontra negócios da sua região que estão no Google, mas ainda não possuem um site próprio — e organiza as informações para você entrar em contato.",
    ctaPrimario: "🦈 COMEÇAR A CAPTAR",
    ctaSecundario: "VER COMO FUNCIONA",
  },
  problema: {
    titulo: "Quantas empresas você conhece que poderiam vender mais com um site?",
    texto:
      "Todos os dias, milhares de empresas aparecem no Google sem possuir um site próprio. O CKS transforma essas empresas em oportunidades comerciais para você.",
  },
  comoFunciona: [
    { numero: "01", titulo: "Escolha o local", texto: "Estado, cidade e bairro." },
    {
      numero: "02",
      titulo: "Escolha o nicho",
      texto: "Restaurantes, clínicas, salões, lojas, profissionais e muito mais.",
    },
    {
      numero: "03",
      titulo: "O Shark procura",
      texto: "A plataforma encontra empresas e analisa sua presença online.",
    },
    {
      numero: "04",
      titulo: "Receba somente oportunidades",
      texto: "Empresas com site próprio são eliminadas.",
    },
    {
      numero: "05",
      titulo: "Entre em contato",
      texto: "WhatsApp, Instagram e Google Maps em poucos cliques.",
    },
  ],
  diferencial: {
    tituloLinha1: "Não é uma lista de empresas.",
    tituloLinha2: "É uma lista de oportunidades.",
    negativos: [
      "Empresas com site",
      "Empresas duplicadas",
      "Leads sem informações suficientes",
    ],
    positivos: [
      "Empresas sem site",
      "WhatsApp",
      "Instagram",
      "Google Maps",
      "Informações do negócio",
      "Lead Score",
    ],
  },
};

export const MICROCOPY = {
  saudacao: (nome: string) => `Olá, ${nome} 👋`,
  saudacaoSubtitulo: "Pronto para encontrar novas oportunidades?",
  cta: "🦈 INICIAR CAPTAÇÃO",
  progresso: [
    "🦈 Analisando empresas...",
    "🔎 Verificando presença online...",
    "🌐 Eliminando empresas que possuem site...",
    "🎯 Qualificando oportunidades...",
    "✅ Finalizando lista...",
  ],
  resultadoEncontrado: (n: number) =>
    n === 1 ? "1 oportunidade encontrada" : `${n} oportunidades encontradas`,
  vazio: {
    titulo: "🦈 O Shark não encontrou oportunidades nessa busca.",
    texto: "Tente ampliar a cidade, bairro ou escolher outro nicho.",
  },
  badgeOportunidade: "🟢 OPORTUNIDADE — SEM SITE",
  badgeVerificacao: "⚠️ Verificação necessária",
  instagramNaoEncontrado: "Instagram não encontrado",
};

export const CRM_STATUS_LABELS: Record<string, string> = {
  novo: "Novo",
  contato_realizado: "Contato realizado",
  respondeu: "Respondeu",
  interessado: "Interessado",
  proposta_enviada: "Proposta enviada",
  cliente: "Cliente",
  sem_interesse: "Sem interesse",
};

export const WHATSAPP_TEMPLATE_PADRAO =
  "Olá! Encontrei o perfil da sua empresa e percebi uma oportunidade de melhorar sua presença online. Posso te mostrar uma ideia de site personalizado para o seu negócio?";

export const PRIMEIROS_NOMES = [
  "Ana", "Carlos", "Mariana", "João", "Fernanda", "Ricardo", "Juliana",
  "Paulo", "Camila", "Bruno", "Patrícia", "Rodrigo", "Beatriz", "Marcelo",
  "Larissa", "André", "Renata", "Felipe", "Aline", "Diego",
];

export const SOBRENOMES = [
  "Silva", "Souza", "Oliveira", "Santos", "Pereira", "Costa", "Almeida",
  "Ferreira", "Rodrigues", "Carvalho", "Gomes", "Martins", "Araújo", "Lima",
  "Barbosa",
];

// Palavras "de estilo" usadas para compor nomes fantasia por nicho.
const PALAVRAS_POR_NICHO: Record<string, string[]> = {
  Restaurante: ["Sabor da Casa", "Cantina Bella Vita", "Point do Chef", "Recanto Caseiro", "Tempero Nosso", "Sabor & Arte"],
  Dentista: ["Sorriso Perfeito", "OdontoVida", "Dental Care", "Sorriso & Saúde", "Espaço Odonto"],
  Psicólogo: ["Espaço Mente Leve", "Consultório Bem Estar", "Clínica Equilíbrio"],
  Advogado: ["Advocacia", "Sociedade de Advogados"],
  Clínica: ["Clínica Vida Plena", "Clínica Bem Cuidar", "Centro Médico", "Clínica Saúde Total"],
  Estética: ["Studio Estética Renove", "Espaço Beleza & Pele", "Clínica de Estética Viva"],
  "Salão de beleza": ["Salão Charme", "Studio Hair", "Espaço Beleza Pura", "Salão Glamour"],
  Barbearia: ["Barbearia Vintage", "Barber Point", "Barbearia do Zé", "Old School Barber"],
  "Loja de roupas": ["Loja Estilo Urbano", "Boutique Elegance", "Moda & Cia"],
  "Loja de móveis": ["Móveis Bom Lar", "Casa & Design", "Móveis Conforto"],
  Academia: ["Academia Fitness Pro", "Studio de Treino", "Academia Corpo em Forma"],
  "Pet shop": ["Pet Shop Amigo Fiel", "Petcare", "Espaço Pet Feliz"],
  Imobiliária: ["Imóveis", "Imobiliária Prime", "Corretora de Imóveis"],
  Contabilidade: ["Contabilidade", "Assessoria Contábil"],
  Eletricista: ["Elétrica Rápida", "Instalações Elétricas"],
  Encanador: ["Hidráulica Express", "Serviços Hidráulicos"],
  Fotógrafo: ["Estúdio Fotográfico", "Foto & Arte"],
  Fotografia: ["Estúdio de Fotografia", "Foto Momentos"],
  Arquitetura: ["Arquitetura", "Estúdio de Arquitetura"],
  Engenharia: ["Engenharia", "Projetos & Engenharia"],
  Marcenaria: ["Marcenaria Sob Medida", "Móveis Planejados"],
  Vidraçaria: ["Vidraçaria Cristal", "Vidros & Espelhos"],
  Autoescola: ["Autoescola Direção Certa", "CFC Bom Motorista"],
  Oficina: ["Oficina Mecânica", "Auto Center"],
  Concessionária: ["Concessionária Veículos", "Auto Show"],
  Escola: ["Colégio", "Escola Saber"],
  Cursos: ["Cursos Profissionalizantes", "Instituto de Cursos"],
  Hotel: ["Hotel Central", "Hotel Conforto"],
  Pousada: ["Pousada Recanto", "Pousada Bem Viver"],
  Pizzaria: ["Pizzaria Bella Napoli", "Point da Pizza", "Pizzaria do Bairro"],
  Hamburgueria: ["Hamburgueria Artesanal", "Burger House", "Point do Hambúrguer"],
  Cafeteria: ["Cafeteria Grão Nobre", "Café & Cia", "Espaço Café"],
  Padaria: ["Padaria Pão Nosso", "Panificadora Estrela", "Padaria do Bairro"],
  Outros: ["Serviços", "Comércio Local"],
};

const GENERICO = ["Studio", "Espaço", "Ponto", "Casa", "Center"];

export function nomeFantasia(nicho: string, rng: () => number): string {
  const opcoes = PALAVRAS_POR_NICHO[nicho];
  if (opcoes && opcoes.length > 0) {
    return opcoes[Math.floor(rng() * opcoes.length)];
  }
  const generico = GENERICO[Math.floor(rng() * GENERICO.length)];
  return `${generico} ${nicho}`;
}

export function nomePessoa(rng: () => number): string {
  const primeiro = PRIMEIROS_NOMES[Math.floor(rng() * PRIMEIROS_NOMES.length)];
  const sobrenome = SOBRENOMES[Math.floor(rng() * SOBRENOMES.length)];
  return `${primeiro} ${sobrenome}`;
}

// Nichos onde o nome fantasia comercial brasileiro tipicamente usa o
// sobrenome do profissional (sempre) em vez de um nome fantasia solto.
const NICHOS_SEMPRE_SOBRENOME = new Set([
  "Advogado", "Contabilidade", "Arquitetura", "Engenharia",
]);
// Nichos onde as duas formas (sobrenome ou fantasia) são comuns.
const NICHOS_MISTO = new Set(["Psicólogo"]);

export function gerarNomeNegocio(nicho: string, rng: () => number): string {
  const usaSobrenome =
    NICHOS_SEMPRE_SOBRENOME.has(nicho) ||
    (NICHOS_MISTO.has(nicho) && rng() > 0.4);

  if (usaSobrenome) {
    const sobrenome = SOBRENOMES[Math.floor(rng() * SOBRENOMES.length)];
    const sufixo = PALAVRAS_POR_NICHO[nicho]?.[0] ?? nicho;
    return `${sobrenome} ${sufixo}`;
  }

  const fantasia = nomeFantasia(nicho, rng);
  // Evita duplicar o nicho quando a palavra de estilo já o inclui
  // (ex.: nicho "Clínica" + fantasia "Clínica Vida Plena").
  if (fantasia.toLowerCase().startsWith(nicho.toLowerCase())) {
    return fantasia;
  }
  return `${nicho} ${fantasia}`;
}

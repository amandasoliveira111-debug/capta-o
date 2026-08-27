import { nomePessoa } from "./nomes";

const TEMPLATES_POR_NICHO: Record<string, string[]> = {
  Restaurante: [
    "Especializado em comida caseira, localizado na região de {bairro}, com atendimento presencial.",
    "Cozinha tradicional brasileira com ambiente aconchegante em {bairro}, {cidade}.",
  ],
  Dentista: [
    "Consultório odontológico em {bairro} com atendimento particular e convênios.",
    "Cuidados odontológicos completos para toda a família, no coração de {bairro}.",
  ],
  Psicólogo: [
    "Atendimento psicológico individual, presencial e online, na região de {bairro}.",
    "Consultório de psicologia clínica em {bairro}, {cidade}.",
  ],
  Advogado: [
    "Escritório de advocacia com atuação em {bairro} e região, atendimento sob consulta.",
  ],
  Clínica: [
    "Clínica médica com diversas especialidades, localizada em {bairro}, {cidade}.",
  ],
  Estética: [
    "Tratamentos estéticos faciais e corporais em ambiente climatizado, em {bairro}.",
  ],
  "Salão de beleza": [
    "Cortes, coloração e tratamentos capilares no coração de {bairro}.",
  ],
  Barbearia: [
    "Cortes clássicos e modernos, barba e acabamento, em {bairro}, {cidade}.",
  ],
  "Loja de roupas": [
    "Moda feminina e masculina com novidades toda semana, em {bairro}.",
  ],
  Academia: [
    "Musculação, aulas coletivas e acompanhamento profissional em {bairro}.",
  ],
  "Pet shop": [
    "Banho, tosa e produtos para pets, atendimento local em {bairro}.",
  ],
  Imobiliária: [
    "Compra, venda e locação de imóveis na região de {bairro}, {cidade}.",
  ],
  Pizzaria: [
    "Pizzas artesanais no forno a lenha, entrega e retirada em {bairro}.",
  ],
  Padaria: [
    "Pães, salgados e café da manhã fresquinho todos os dias, em {bairro}.",
  ],
};

const GENERICO = [
  "Negócio local bem avaliado na região de {bairro}, {cidade}.",
  "Atendimento presencial na região de {bairro}, com boa reputação entre clientes locais.",
];

const NICHOS_COM_RESPONSAVEL = new Set([
  "Dentista", "Psicólogo", "Advogado", "Contabilidade", "Arquitetura",
  "Engenharia", "Estética",
]);

export function gerarDescricao(
  nicho: string,
  bairro: string,
  cidade: string,
  rng: () => number,
): string {
  const templates = TEMPLATES_POR_NICHO[nicho] ?? GENERICO;
  const template = templates[Math.floor(rng() * templates.length)];
  let descricao = template.replaceAll("{bairro}", bairro).replaceAll("{cidade}", cidade);

  if (NICHOS_COM_RESPONSAVEL.has(nicho) && rng() > 0.5) {
    descricao += ` Atendimento com ${nomePessoa(rng)}.`;
  }

  return descricao;
}

export interface CidadeData {
  nome: string;
  bairros: string[];
}

export interface EstadoData {
  uf: string;
  nome: string;
  cidades: CidadeData[];
}

// Cobertura completa dos 27 estados para o seletor. Bairros detalhados nas
// principais capitais — nas demais cidades o campo bairro fica livre (texto).
export const ESTADOS: EstadoData[] = [
  {
    uf: "SP",
    nome: "São Paulo",
    cidades: [
      {
        nome: "São Paulo",
        bairros: [
          "Mooca",
          "Tatuapé",
          "Vila Mariana",
          "Pinheiros",
          "Itaim Bibi",
          "Moema",
          "Santana",
          "Vila Madalena",
          "Brooklin",
          "Perdizes",
          "Vila Olímpia",
          "Santo Amaro",
          "Ipiranga",
          "Butantã",
          "Liberdade",
          "Bela Vista",
          "Higienópolis",
          "Jabaquara",
          "Penha",
          "Vila Prudente",
        ],
      },
      { nome: "Campinas", bairros: ["Cambuí", "Taquaral", "Barão Geraldo", "Centro"] },
      { nome: "Santos", bairros: ["Gonzaga", "Boqueirão", "Embaré", "Centro"] },
      { nome: "Guarulhos", bairros: ["Centro", "Vila Galvão", "Macedo"] },
      { nome: "Osasco", bairros: ["Centro", "Vila Yara", "Presidente Altino"] },
      { nome: "São Bernardo do Campo", bairros: ["Centro", "Rudge Ramos", "Nova Petrópolis"] },
      { nome: "Ribeirão Preto", bairros: ["Centro", "Jardim América", "Jardim Botânico"] },
      { nome: "Sorocaba", bairros: ["Centro", "Campolim", "Jardim Vergueiro"] },
    ],
  },
  {
    uf: "RJ",
    nome: "Rio de Janeiro",
    cidades: [
      {
        nome: "Rio de Janeiro",
        bairros: [
          "Copacabana",
          "Ipanema",
          "Botafogo",
          "Tijuca",
          "Barra da Tijuca",
          "Leblon",
          "Recreio dos Bandeirantes",
          "Méier",
          "Madureira",
          "Centro",
        ],
      },
      { nome: "Niterói", bairros: ["Icaraí", "Centro", "São Francisco"] },
      { nome: "Duque de Caxias", bairros: ["Centro", "Jardim 25 de Agosto"] },
    ],
  },
  {
    uf: "MG",
    nome: "Minas Gerais",
    cidades: [
      {
        nome: "Belo Horizonte",
        bairros: ["Savassi", "Pampulha", "Lourdes", "Funcionários", "Centro", "Buritis"],
      },
      { nome: "Uberlândia", bairros: ["Centro", "Santa Mônica", "Umuarama"] },
      { nome: "Juiz de Fora", bairros: ["Centro", "São Mateus"] },
    ],
  },
  {
    uf: "PR",
    nome: "Paraná",
    cidades: [
      {
        nome: "Curitiba",
        bairros: ["Batel", "Água Verde", "Centro", "Bigorrilho", "Santa Felicidade"],
      },
      { nome: "Londrina", bairros: ["Centro", "Gleba Palhano"] },
      { nome: "Maringá", bairros: ["Centro", "Zona 7"] },
    ],
  },
  {
    uf: "RS",
    nome: "Rio Grande do Sul",
    cidades: [
      {
        nome: "Porto Alegre",
        bairros: ["Moinhos de Vento", "Cidade Baixa", "Centro Histórico", "Bela Vista"],
      },
      { nome: "Caxias do Sul", bairros: ["Centro", "Exposição"] },
    ],
  },
  {
    uf: "SC",
    nome: "Santa Catarina",
    cidades: [
      { nome: "Florianópolis", bairros: ["Centro", "Lagoa da Conceição", "Trindade"] },
      { nome: "Joinville", bairros: ["Centro", "América"] },
      { nome: "Blumenau", bairros: ["Centro", "Vila Nova"] },
    ],
  },
  {
    uf: "BA",
    nome: "Bahia",
    cidades: [
      { nome: "Salvador", bairros: ["Barra", "Pituba", "Rio Vermelho", "Centro", "Itaigara"] },
      { nome: "Feira de Santana", bairros: ["Centro", "Kalilândia"] },
    ],
  },
  {
    uf: "PE",
    nome: "Pernambuco",
    cidades: [
      { nome: "Recife", bairros: ["Boa Viagem", "Casa Forte", "Espinheiro", "Centro"] },
      { nome: "Olinda", bairros: ["Centro Histórico", "Casa Caiada"] },
    ],
  },
  {
    uf: "CE",
    nome: "Ceará",
    cidades: [
      { nome: "Fortaleza", bairros: ["Aldeota", "Meireles", "Centro", "Cocó"] },
    ],
  },
  {
    uf: "GO",
    nome: "Goiás",
    cidades: [
      { nome: "Goiânia", bairros: ["Setor Bueno", "Setor Oeste", "Centro", "Jardim Goiás"] },
    ],
  },
  {
    uf: "DF",
    nome: "Distrito Federal",
    cidades: [
      { nome: "Brasília", bairros: ["Asa Sul", "Asa Norte", "Lago Sul", "Lago Norte", "Sudoeste"] },
    ],
  },
  {
    uf: "ES",
    nome: "Espírito Santo",
    cidades: [{ nome: "Vitória", bairros: ["Centro", "Praia do Canto", "Jardim Camburi"] }],
  },
  {
    uf: "PA",
    nome: "Pará",
    cidades: [{ nome: "Belém", bairros: ["Centro", "Nazaré", "Umarizal"] }],
  },
  {
    uf: "AM",
    nome: "Amazonas",
    cidades: [{ nome: "Manaus", bairros: ["Centro", "Adrianópolis", "Ponta Negra"] }],
  },
  {
    uf: "MT",
    nome: "Mato Grosso",
    cidades: [{ nome: "Cuiabá", bairros: ["Centro", "Jardim Aclimação"] }],
  },
  {
    uf: "MS",
    nome: "Mato Grosso do Sul",
    cidades: [{ nome: "Campo Grande", bairros: ["Centro", "Jardim dos Estados"] }],
  },
  {
    uf: "PB",
    nome: "Paraíba",
    cidades: [{ nome: "João Pessoa", bairros: ["Centro", "Tambaú", "Manaíra"] }],
  },
  {
    uf: "RN",
    nome: "Rio Grande do Norte",
    cidades: [{ nome: "Natal", bairros: ["Ponta Negra", "Centro", "Petrópolis"] }],
  },
  {
    uf: "AL",
    nome: "Alagoas",
    cidades: [{ nome: "Maceió", bairros: ["Ponta Verde", "Centro", "Jatiúca"] }],
  },
  {
    uf: "PI",
    nome: "Piauí",
    cidades: [{ nome: "Teresina", bairros: ["Centro", "Jóquei"] }],
  },
  {
    uf: "MA",
    nome: "Maranhão",
    cidades: [{ nome: "São Luís", bairros: ["Centro", "Renascença"] }],
  },
  {
    uf: "SE",
    nome: "Sergipe",
    cidades: [{ nome: "Aracaju", bairros: ["Centro", "Atalaia"] }],
  },
  {
    uf: "RO",
    nome: "Rondônia",
    cidades: [{ nome: "Porto Velho", bairros: ["Centro"] }],
  },
  {
    uf: "TO",
    nome: "Tocantins",
    cidades: [{ nome: "Palmas", bairros: ["Centro", "Plano Diretor Sul"] }],
  },
  {
    uf: "AC",
    nome: "Acre",
    cidades: [{ nome: "Rio Branco", bairros: ["Centro"] }],
  },
  {
    uf: "AP",
    nome: "Amapá",
    cidades: [{ nome: "Macapá", bairros: ["Centro"] }],
  },
  {
    uf: "RR",
    nome: "Roraima",
    cidades: [{ nome: "Boa Vista", bairros: ["Centro"] }],
  },
];

export function cidadesDoEstado(uf: string): CidadeData[] {
  return ESTADOS.find((e) => e.uf === uf)?.cidades ?? [];
}

export function bairrosDaCidade(uf: string, cidade: string): string[] {
  const cidadeData = cidadesDoEstado(uf).find((c) => c.nome === cidade);
  return cidadeData?.bairros ?? [];
}

export function nomeDoEstado(uf: string): string {
  return ESTADOS.find((e) => e.uf === uf)?.nome ?? uf;
}

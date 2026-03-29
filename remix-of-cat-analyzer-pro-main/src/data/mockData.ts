export const mockExtractedData = {
  obra: {
    contrato: "CT-2024/0847",
    endereco: "Av. Paulista, 1578 - Bela Vista, São Paulo - SP, 01310-200",
    periodoInicio: "15/03/2023",
    periodoFim: "28/11/2023",
    prazoContratual: "8 meses",
    parcelasExecutadas: "100%",
  },
  contratante: {
    tipo: "PJ" as const,
    nome: "Prefeitura Municipal de São Paulo",
    documento: "46.395.000/0001-39",
  },
  contratada: {
    razaoSocial: "Construtora Alfa Engenharia Ltda.",
    cnpj: "12.345.678/0001-90",
  },
  responsaveis: [
    {
      nome: "Eng. Carlos Alberto Silva",
      titulo: "Engenheiro Civil",
      rnp: "2612345678",
      crea: "SP-123456/D",
    },
    {
      nome: "Eng. Maria Fernanda Costa",
      titulo: "Engenheira de Estruturas",
      rnp: "2698765432",
      crea: "SP-654321/D",
    },
  ],
  servicos: {
    descricao:
      "Execução de obras de pavimentação asfáltica, incluindo terraplenagem, drenagem superficial e sinalização viária em vias urbanas do município.",
    quantitativos: [
      { item: "Terraplenagem", unidade: "m³", quantidade: "12.500" },
      { item: "Pavimentação asfáltica (CBUQ)", unidade: "m²", quantidade: "45.000" },
      { item: "Meio-fio", unidade: "m", quantidade: "8.200" },
      { item: "Drenagem", unidade: "m", quantidade: "3.100" },
    ],
  },
  assinaturas: {
    representanteContratante: "João Pedro Mendes - Secretário de Obras",
    profissionalHabilitado: "Eng. Carlos Alberto Silva - CREA SP-123456/D",
  },
};

export const mockValidations = {
  aprovados: [
    "CPF/CNPJ do contratante válido",
    "CNPJ da contratada válido",
    "Datas de início e fim coerentes",
    "RNP presente para todos os responsáveis",
    "Registro CREA válido",
  ],
  erros: [
    "Descrição sem quantitativos detalhados para sinalização viária",
  ],
  alertas: [
    "Assinatura digital não detectada — verificar autenticidade",
    "Prazo contratual próximo ao limite para licitação simplificada",
  ],
};

export const mockScore = {
  geral: 82,
  completude: 90,
  consistencia: 78,
  confiabilidade: 80,
};

export const mockFeedback =
  "A CAT apresenta boa completude geral, com todos os campos obrigatórios preenchidos. No entanto, a descrição dos serviços não apresenta quantitativos suficientes para sinalização viária, o que pode comprometer a validação técnica em processos licitatórios. Recomenda-se detalhar os volumes e especificações executados nesse item. A assinatura digital não foi detectada — sugere-se digitalizar novamente com certificado ICP-Brasil.";

export const mockHistory = [
  { id: "1", nome: "CAT-2024-0847.pdf", data: "28/03/2026", score: 82, status: "Revisão" as const },
  { id: "2", nome: "CAT-2024-0512.pdf", data: "25/03/2026", score: 95, status: "Aprovado" as const },
  { id: "3", nome: "CAT-2024-0398.pdf", data: "22/03/2026", score: 45, status: "Reprovado" as const },
  { id: "4", nome: "CAT-2023-1205.pdf", data: "18/03/2026", score: 91, status: "Aprovado" as const },
  { id: "5", nome: "CAT-2023-1102.pdf", data: "15/03/2026", score: 67, status: "Revisão" as const },
  { id: "6", nome: "CAT-2023-0988.pdf", data: "10/03/2026", score: 88, status: "Aprovado" as const },
];

export const mockDashboard = {
  totalAnalisadas: 127,
  tempoMedio: "2.4s",
  taxaErro: 12.5,
  chartData: [
    { mes: "Out", aprovadas: 18, revisao: 5, reprovadas: 2 },
    { mes: "Nov", aprovadas: 22, revisao: 7, reprovadas: 3 },
    { mes: "Dez", aprovadas: 15, revisao: 4, reprovadas: 1 },
    { mes: "Jan", aprovadas: 20, revisao: 6, reprovadas: 2 },
    { mes: "Fev", aprovadas: 25, revisao: 3, reprovadas: 4 },
    { mes: "Mar", aprovadas: 19, revisao: 5, reprovadas: 1 },
  ],
};

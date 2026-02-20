// Mock data para o dashboard de eventos Globalis

export interface Event {
  id: string;
  name: string;
  coordinator: string;
  client: string;
  startDate: string;
  endDate: string;
  valueReceive: number;
  valuePay: number;
  status: string;
  year: number;
  month: number;
  supplier: string;
}

export interface ClientStats {
  name: string;
  value: number;
  eventCount: number;
}

export interface EventSummary {
  name: string;
  valueReceive: number;
  valuePay: number;
}

export interface DashboardMetrics {
  totalActiveEvents: number;
  totalCompletedEvents: number;
  totalGeneralEvents: number;
  totalScheduledToPay: number;
  totalScheduledToReceive: number;
  clientBalance: number;
  totalEstimatedToPay: number;
  totalEstimatedToReceive: number;
}

export const mockEvents: Event[] = [
  {
    id: "163708",
    name: "EVENTO HORITIEC - HOSPEDAGEM",
    coordinator: "Daniel Lima",
    client: "ONLYPAY",
    startDate: "25/06/2025",
    endDate: "27/06/2025",
    valueReceive: 213.65,
    valuePay: 0,
    status: "Atual",
    year: 2025,
    month: 6,
    supplier: "10 HOTEL - BALSAS"
  },
  {
    id: "185428",
    name: "ESTANDE CORTEVA - COLHEITA DO ARROZ",
    coordinator: "Caio Silva",
    client: "CTVA",
    startDate: "24/02/2026",
    endDate: "26/02/2026",
    valueReceive: 11.01,
    valuePay: 0,
    status: "Atual",
    year: 2026,
    month: 2,
    supplier: "R & CIA SILVA MACIEL EIRELI"
  },
  {
    id: "178343",
    name: "PESCARIA SENE",
    coordinator: "Celeste",
    client: "ADAMA",
    startDate: "17/11/2025",
    endDate: "20/11/2025",
    valueReceive: 85.00,
    valuePay: 0,
    status: "Atual",
    year: 2025,
    month: 11,
    supplier: "A RAIZ DA SOLUÇÃO LTDA"
  },
  {
    id: "186324",
    name: "CRÉDITO THAIS LOPES",
    coordinator: "Daniel Lima",
    client: "ONLYPAY",
    startDate: "01/02/2026",
    endDate: "31/12/2026",
    valueReceive: 6.00,
    valuePay: 0,
    status: "Atual",
    year: 2026,
    month: 2,
    supplier: "CRÉDITO THAIS LOPES"
  },
  {
    id: "110626",
    name: "GLOBALIS COPA DO MUNDO",
    coordinator: "Adriana",
    client: "BOTICÁRIO",
    startDate: "01/06/2022",
    endDate: "30/06/2022",
    valueReceive: 66440.00,
    valuePay: 5.45,
    status: "Finalizado",
    year: 2022,
    month: 6,
    supplier: "CBB8WKD - VALOR NET POR PESSOA"
  },
  {
    id: "132017",
    name: "CONVENÇÃO FRANQUEADOS 2025",
    coordinator: "Fernanda Ramos",
    client: "CORTEVA",
    startDate: "15/03/2025",
    endDate: "18/03/2025",
    valueReceive: 11933.42,
    valuePay: 10680.16,
    status: "Atual",
    year: 2025,
    month: 3,
    supplier: "Reembolso que será feito aos Franqueados"
  },
  {
    id: "137193",
    name: "USA GRAND TOUR LAR & CORTEVA 2025",
    coordinator: "Fernanda Ramos",
    client: "CORTEVA",
    startDate: "10/04/2025",
    endDate: "25/04/2025",
    valueReceive: 9499.52,
    valuePay: 8728.81,
    status: "Atual",
    year: 2025,
    month: 4,
    supplier: "PREV. CRED. CORTEVA"
  },
  {
    id: "148751",
    name: "PREMIAÇÃO VIAGEM | PROJETO: ENLIST EXPERIENCE",
    coordinator: "Maria Antonia",
    client: "PROSEGUR",
    startDate: "13/01/2026",
    endDate: "15/01/2026",
    valueReceive: 3687.77,
    valuePay: 3320.14,
    status: "Atual",
    year: 2026,
    month: 1,
    supplier: "PREMIAÇÃO"
  },
  {
    id: "156416",
    name: "CAMPANHA DE FINAL DE ANO BEMOL - FOZ DO IGUAÇU",
    coordinator: "Leticia Oliveira",
    client: "BECTON DICKINSON",
    startDate: "16/01/2026",
    endDate: "05/02/2026",
    valueReceive: 8945.47,
    valuePay: 7917.61,
    status: "Atual",
    year: 2026,
    month: 1,
    supplier: "AÉREO - será emitido em fevereiro"
  },
  {
    id: "158907",
    name: "PREMIAÇÃO ENCONTRO DE LÍDERES",
    coordinator: "Andre Nascimento",
    client: "CORTEVA",
    startDate: "28/11/2024",
    endDate: "31/08/2025",
    valueReceive: 8134.26,
    valuePay: 6897.18,
    status: "Atual",
    year: 2024,
    month: 11,
    supplier: "PREV. CRED. CORTEVA"
  },
  {
    id: "161660",
    name: "VERBA PARA CONTRATAÇÃO DE PROTOCOLOS EM CONSULTORIAS LOCAIS",
    coordinator: "Daniel Lima",
    client: "ONLYPAY",
    startDate: "19/01/2026",
    endDate: "21/01/2026",
    valueReceive: 7406.68,
    valuePay: 6344.85,
    status: "Atual",
    year: 2026,
    month: 1,
    supplier: "DIVERSOS"
  },
  {
    id: "162291",
    name: "ENCONTRO TÉCNICO CORTEVA E COAMO 2025",
    coordinator: "Daiana Silva",
    client: "BIMBO",
    startDate: "02/11/2025",
    endDate: "07/11/2025",
    valueReceive: 4207.51,
    valuePay: 3489.61,
    status: "Atual",
    year: 2025,
    month: 11,
    supplier: "PREV. CRED. CORTEVA"
  },
  {
    id: "162675",
    name: "CRÉDITO SOMAR",
    coordinator: "Andressa Rosa",
    client: "BOTICÁRIO",
    startDate: "13/04/2026",
    endDate: "26/04/2026",
    valueReceive: 2970.30,
    valuePay: 2656.23,
    status: "Atual",
    year: 2026,
    month: 4,
    supplier: "DIVERSOS"
  },
  {
    id: "164015",
    name: "TREINAMENTO DE OPERADORES - CSAT FORMOSA",
    coordinator: "Andressa Rosa",
    client: "BOTICÁRIO",
    startDate: "05/12/2025",
    endDate: "07/12/2025",
    valueReceive: 2946.99,
    valuePay: 2603.33,
    status: "Atual",
    year: 2025,
    month: 12,
    supplier: "PREV. CRED. CORTEVA"
  },
  {
    id: "168993",
    name: "SELEÇÃO GO",
    coordinator: "Viviane Silveira",
    client: "TIGRE",
    startDate: "28/01/2026",
    endDate: "29/01/2026",
    valueReceive: 2946.99,
    valuePay: 2603.33,
    status: "Atual",
    year: 2026,
    month: 1,
    supplier: "DIVERSOS"
  },
  {
    id: "169124",
    name: "CONVENÇÃO TIGRE 2026",
    coordinator: "Daniel Lima",
    client: "ONLYPAY",
    startDate: "17/11/2025",
    endDate: "19/11/2025",
    valueReceive: 2946.99,
    valuePay: 2603.33,
    status: "Atual",
    year: 2025,
    month: 11,
    supplier: "DIVERSOS"
  },
  {
    id: "170715",
    name: "EVENTO MRS - OUTUBRO/25",
    coordinator: "Daniel Lima",
    client: "ONLYPAY",
    startDate: "15/10/2025",
    endDate: "18/10/2025",
    valueReceive: 2946.99,
    valuePay: 2603.33,
    status: "Atual",
    year: 2025,
    month: 10,
    supplier: "DIVERSOS"
  },
  {
    id: "171373",
    name: "CONFERÊNCIA ETHOS 2025",
    coordinator: "Daiana Silva",
    client: "BIMBO",
    startDate: "20/10/2025",
    endDate: "22/10/2025",
    valueReceive: 2946.99,
    valuePay: 2603.33,
    status: "Atual",
    year: 2025,
    month: 10,
    supplier: "DIVERSOS"
  },
  {
    id: "171883",
    name: "ACELERA BIOLÓGICOS - GOIÂNIA/GO",
    coordinator: "Eliane Lopes",
    client: "RURALLUPA",
    startDate: "30/10/2025",
    endDate: "02/11/2025",
    valueReceive: 2946.99,
    valuePay: 2603.33,
    status: "Atual",
    year: 2025,
    month: 10,
    supplier: "PREV. CRED. CORTEVA"
  },
  {
    id: "172821",
    name: "KICK OFF 2026",
    coordinator: "Daniel Lima",
    client: "ONLYPAY",
    startDate: "15/01/2026",
    endDate: "18/01/2026",
    valueReceive: 2946.99,
    valuePay: 2603.33,
    status: "Atual",
    year: 2026,
    month: 1,
    supplier: "DIVERSOS"
  }
];

export const topClients: ClientStats[] = [
  { name: "BOTICÁRIO", value: 72932852.90, eventCount: 364 },
  { name: "CORTEVA", value: 24132464.19, eventCount: 248 },
  { name: "ADAMA", value: 19143233.77, eventCount: 80 },
  { name: "GRUPO RD", value: 15129176.78, eventCount: 51 },
  { name: "CTVA", value: 12361080.39, eventCount: 44 },
  { name: "MULTILASOR", value: 10353538.84, eventCount: 32 },
  { name: "AD BRASIL", value: 4897567.22, eventCount: 27 },
  { name: "BOAGERA", value: 4323686.12, eventCount: 18 },
  { name: "DIRECTV", value: 3687773.05, eventCount: 16 },
  { name: "OMNIBEE", value: 2970305.48, eventCount: 15 }
];

export const eventsByClient: ClientStats[] = [
  { name: "CORTEVA", value: 364, eventCount: 364 },
  { name: "CTVA", value: 248, eventCount: 248 },
  { name: "BOTICÁRIO", value: 80, eventCount: 80 },
  { name: "DINEFLET", value: 51, eventCount: 51 },
  { name: "BECTON", value: 44, eventCount: 44 },
  { name: "ADAMA", value: 32, eventCount: 32 },
  { name: "SUMITOMO", value: 27, eventCount: 27 },
  { name: "ABB FOOD", value: 18, eventCount: 18 },
  { name: "PROSEGUR", value: 16, eventCount: 16 },
  { name: "SUAMUSICA", value: 15, eventCount: 15 },
  { name: "LUM", value: 13, eventCount: 13 },
  { name: "MKF", value: 13, eventCount: 13 },
  { name: "TECNOTON", value: 12, eventCount: 12 }
];

export const topEvents: EventSummary[] = [
  { name: "CONVENÇÃO FRANQUEADOS 2025", valueReceive: 11933.42, valuePay: 10680.16 },
  { name: "TRANSFORMADORES DA RAIZ - LOTES PILOTO GESTÃO", valueReceive: 9499.52, valuePay: 8728.81 },
  { name: "INCENTIVO INTERNACIONAL 2023 - MÚNIQUE", valueReceive: 9478.95, valuePay: 7330.84 },
  { name: "CONVENÇÃO DE FRANQUEADOS", valueReceive: 8945.47, valuePay: 7917.61 },
  { name: "CONVENÇÃO ADAMA 2023 - LOGÍSTICA", valueReceive: 8134.26, valuePay: 6897.18 },
  { name: "CONVENÇÃO FRANQUEADOS GB", valueReceive: 7406.68, valuePay: 6344.85 },
  { name: "CONVENÇÃO SALES 2025 - RD", valueReceive: 4207.51, valuePay: 3489.61 },
  { name: "NOTÁVEIS HOSPEDAGEM - RD", valueReceive: 3687.77, valuePay: 3320.14 },
  { name: "REVENDA BRAZIL AFRICA DO SUL", valueReceive: 2970.30, valuePay: 2656.23 },
  { name: "BOTICÁRIO ENCONTRO DE MÚLTIIS 2025", valueReceive: 2946.99, valuePay: 2603.33 }
];

export const dashboardMetrics: DashboardMetrics = {
  totalActiveEvents: 165,
  totalCompletedEvents: 1230,
  totalGeneralEvents: 1395,
  totalScheduledToPay: 122513.94,
  totalScheduledToReceive: 1783630.97,
  clientBalance: 34256417.47,
  totalEstimatedToPay: 7187026.52,
  totalEstimatedToReceive: 7894364.05
};

export const eventDetails = {
  id: "175744",
  name: "CONECTA ALUNORTE",
  status: "Atual",
  lastUpdate: "20/02/2026 14:52:52",
  credits: [
    {
      client: "NORSK HYDRO BRASIL LTDA",
      valueForeignCurrency: 1.00,
      exchange: 2492.76,
      valueRec: 0.00728232,
      stur: "RC0000458",
      invoice: "FT00033607"
    },
    {
      client: "NORSK HYDRO BRASIL LTDA",
      valueForeignCurrency: 1.00,
      exchange: 172720.86,
      valueRec: 0.00739553,
      stur: "FT00033607",
      invoice: "FT00033607"
    },
    {
      client: "NORSK HYDRO BRASIL LTDA",
      valueForeignCurrency: 1.00,
      exchange: 172344.73,
      valueRec: 0.00739554,
      stur: "FT00033607",
      invoice: "FT00033607"
    }
  ],
  debits: [
    { supplier: "99 TÁXI", valueForeignCurrency: 1500, exchange: 5.45 },
    { supplier: "99 TÁXI", valueForeignCurrency: 2300, exchange: 5.45 },
    { supplier: "A C NOGUEIRA PRODUCOES LTDA", valueForeignCurrency: 5600, exchange: 5.45 },
    { supplier: "ASSOCIACAO RECREATIVA CABANA CLUBE", valueForeignCurrency: 8900, exchange: 5.45 },
    { supplier: "BONDI TECNOLOGIA EM TRANSPORTE", valueForeignCurrency: 1200, exchange: 5.45 },
    { supplier: "BRADESCO CARTÕES", valueForeignCurrency: 15600, exchange: 5.45 },
    { supplier: "CAIO VICTOR LOPES DA SILVA", valueForeignCurrency: 2400, exchange: 5.45 },
    { supplier: "CAMILLA QUADROS PEREIRA ALMEIDA", valueForeignCurrency: 3200, exchange: 5.45 }
  ],
  receipts: {
    status: "ATUAL",
    value: 347558.35,
    total: 347558.35
  },
  payments: {
    status: "ATUAL",
    value: 179821.85,
    total: 179821.85
  },
  totals: {
    currentMargin: 167736.50,
    finalMargin: 167736.50,
    profitPercentage: 48.26
  }
};

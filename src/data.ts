export type MemoryType = 'DDR4' | 'DDR5'

export type Cpu = {
  id: string
  name: string
  socket: string
  watts: number
  price: number
  note: string
}

export type Motherboard = {
  id: string
  name: string
  socket: string
  memory: MemoryType
  price: number
  note: string
}

export type Memory = {
  id: string
  name: string
  type: MemoryType
  price: number
  note: string
}

export type Psu = {
  id: string
  name: string
  watts: number
  price: number
  note: string
}

export type Gpu = {
  id: string
  name: string
  watts: number
  price: number
  dedicated: boolean
  note: string
}

export type Scenario = {
  id: string
  client: string
  role: string
  budget: number
  need: string
  detail: string
  requiresDedicatedGpu: boolean
}

export const MARGIN_WATTS = 150

export const CPUS: Cpu[] = [
  { id: 'cpu-r5-5600', name: 'AMD Ryzen 5 5600', socket: 'AM4', watts: 65, price: 850, note: '6 núcleos · custo-benefício' },
  { id: 'cpu-r5-7600', name: 'AMD Ryzen 5 7600', socket: 'AM5', watts: 65, price: 1350, note: '6 núcleos · vídeo integrado' },
  { id: 'cpu-r7-7800x3d', name: 'AMD Ryzen 7 7800X3D', socket: 'AM5', watts: 120, price: 2700, note: '8 núcleos · foco em jogos' },
  { id: 'cpu-i3-12100f', name: 'Intel Core i3-12100', socket: 'LGA1700', watts: 58, price: 620, note: '4 núcleos · econômico' },
  { id: 'cpu-i5-12400f', name: 'Intel Core i5-12400', socket: 'LGA1700', watts: 65, price: 900, note: '6 núcleos · equilíbrio' },
  { id: 'cpu-i5-14600k', name: 'Intel Core i5-14600K', socket: 'LGA1700', watts: 181, price: 1700, note: '14 núcleos · alto consumo' },
  { id: 'cpu-i3-10100', name: 'Intel Core i3-10100', socket: 'LGA1200', watts: 65, price: 520, note: '4 núcleos · plataforma antiga' },
]

export const MOTHERBOARDS: Motherboard[] = [
  { id: 'mb-a520m', name: 'ASUS Prime A520M-E', socket: 'AM4', memory: 'DDR4', price: 520, note: 'micro-ATX · 2 slots de RAM' },
  { id: 'mb-a620m', name: 'ASRock A620M-HDV', socket: 'AM5', memory: 'DDR5', price: 780, note: 'micro-ATX · 2 slots de RAM' },
  { id: 'mb-b550m', name: 'Gigabyte B550M DS3H', socket: 'AM4', memory: 'DDR4', price: 700, note: 'micro-ATX · PCIe 4.0' },
  { id: 'mb-h610m', name: 'ASUS Prime H610M-E', socket: 'LGA1700', memory: 'DDR4', price: 650, note: 'micro-ATX · básica' },
  { id: 'mb-b760m', name: 'MSI PRO B760M-A', socket: 'LGA1700', memory: 'DDR5', price: 1100, note: 'micro-ATX · 4 slots de RAM' },
  { id: 'mb-b660m', name: 'Gigabyte B660M DS3H', socket: 'LGA1700', memory: 'DDR4', price: 850, note: 'micro-ATX · 4 slots de RAM' },
  { id: 'mb-h410m', name: 'ASRock H410M-HVS', socket: 'LGA1200', memory: 'DDR4', price: 480, note: 'micro-ATX · básica' },
]

export const MEMORIES: Memory[] = [
  { id: 'ram-8-ddr4', name: '8 GB DDR4 3200', type: 'DDR4', price: 160, note: '1 pente · uso básico' },
  { id: 'ram-16-ddr4', name: '16 GB (2x8) DDR4 3200', type: 'DDR4', price: 290, note: 'dual channel' },
  { id: 'ram-32-ddr4', name: '32 GB (2x16) DDR4 3200', type: 'DDR4', price: 560, note: 'dual channel · pesado' },
  { id: 'ram-8-ddr5', name: '8 GB DDR5 5600', type: 'DDR5', price: 250, note: '1 pente · uso básico' },
  { id: 'ram-16-ddr5', name: '16 GB (2x8) DDR5 5600', type: 'DDR5', price: 420, note: 'dual channel' },
  { id: 'ram-32-ddr5', name: '32 GB (2x16) DDR5 5600', type: 'DDR5', price: 780, note: 'dual channel · pesado' },
]

export const PSUS: Psu[] = [
  { id: 'psu-400', name: 'Fonte 400 W 80 Plus White', watts: 400, price: 220, note: 'marca conhecida' },
  { id: 'psu-500', name: 'Fonte 500 W 80 Plus Bronze', watts: 500, price: 300, note: 'marca conhecida' },
  { id: 'psu-650', name: 'Fonte 650 W 80 Plus Bronze', watts: 650, price: 420, note: 'PFC ativo' },
  { id: 'psu-750', name: 'Fonte 750 W 80 Plus Gold', watts: 750, price: 620, note: 'semi-modular' },
  { id: 'psu-850', name: 'Fonte 850 W 80 Plus Gold', watts: 850, price: 820, note: 'modular' },
]

export const GPUS: Gpu[] = [
  { id: 'gpu-integrada', name: 'Vídeo integrado do processador', watts: 0, price: 0, dedicated: false, note: 'sem placa dedicada' },
  { id: 'gpu-gtx1650', name: 'GeForce GTX 1650', watts: 75, price: 900, dedicated: true, note: '4 GB · jogos leves' },
  { id: 'gpu-rtx4060', name: 'GeForce RTX 4060', watts: 115, price: 1900, dedicated: true, note: '8 GB · 1080p' },
  { id: 'gpu-rx7600', name: 'Radeon RX 7600', watts: 165, price: 2000, dedicated: true, note: '8 GB · 1080p/1440p' },
  { id: 'gpu-rtx4070', name: 'GeForce RTX 4070', watts: 200, price: 3600, dedicated: true, note: '12 GB · 1440p' },
]

export const SCENARIOS: Scenario[] = [
  {
    id: 'escritorio',
    client: 'Clínica Bem-Estar',
    role: 'Escritório · R$ 3.500',
    budget: 3500,
    need: 'Agenda, prontuários e planilhas',
    detail:
      'A recepção precisa de um PC confiável para agenda, prontuários e planilhas. Fica ligado 8 horas por dia, sem jogos nem edição de vídeo. A prioridade é estabilidade e consumo baixo.',
    requiresDedicatedGpu: false,
  },
  {
    id: 'gamer',
    client: 'Lucas, 16 anos',
    role: 'Gamer · R$ 7.000',
    budget: 7000,
    need: 'Jogos em 1080p/1440p e programação',
    detail:
      'Um estudante quer jogar títulos atuais em 1080p com bom FPS e também programar. Precisa de placa de vídeo dedicada, memória rápida e uma fonte com folga para os picos de consumo.',
    requiresDedicatedGpu: true,
  },
  {
    id: 'estudante',
    client: 'Ana, 15 anos',
    role: 'Estudante · R$ 2.500',
    budget: 2500,
    need: 'Aulas, pesquisas e videoaulas',
    detail:
      'Uma aluna do curso técnico precisa de um PC para aulas, pesquisas, programação leve e videoaulas. O orçamento é apertado: economize sem comprometer o essencial.',
    requiresDedicatedGpu: false,
  },
]

export const CATEGORIES = [
  { key: 'cpu', label: 'Processador', short: 'CPU' },
  { key: 'mb', label: 'Placa-mãe', short: 'Placa-mãe' },
  { key: 'ram', label: 'Memória RAM', short: 'Memória' },
  { key: 'gpu', label: 'Placa de vídeo', short: 'Vídeo' },
  { key: 'psu', label: 'Fonte', short: 'Fonte' },
] as const

export type CategoryKey = (typeof CATEGORIES)[number]['key']

export type Selection = Record<CategoryKey, string | null>

export const EMPTY_SELECTION: Selection = { cpu: null, mb: null, ram: null, gpu: null, psu: null }

export function findCpu(id: string | null) {
  return CPUS.find((item) => item.id === id) ?? null
}
export function findMotherboard(id: string | null) {
  return MOTHERBOARDS.find((item) => item.id === id) ?? null
}
export function findMemory(id: string | null) {
  return MEMORIES.find((item) => item.id === id) ?? null
}
export function findPsu(id: string | null) {
  return PSUS.find((item) => item.id === id) ?? null
}
export function findGpu(id: string | null) {
  return GPUS.find((item) => item.id === id) ?? null
}

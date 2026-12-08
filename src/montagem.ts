import {
  MARGIN_WATTS,
  findCpu,
  findGpu,
  findMemory,
  findMotherboard,
  findPsu,
  type Scenario,
  type Selection,
} from './data'

export type CheckStatus = 'ok' | 'fail' | 'pending'

export type Check = {
  id: string
  title: string
  weight: number
  status: CheckStatus
  detail: string
}

export type Build = {
  cpu: ReturnType<typeof findCpu>
  mb: ReturnType<typeof findMotherboard>
  ram: ReturnType<typeof findMemory>
  gpu: ReturnType<typeof findGpu>
  psu: ReturnType<typeof findPsu>
  total: number
  consumption: number | null
  checks: Check[]
  score: number
  complete: boolean
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
}

export function buildConfiguration(selection: Selection, scenario: Scenario): Build {
  const cpu = findCpu(selection.cpu)
  const mb = findMotherboard(selection.mb)
  const ram = findMemory(selection.ram)
  const gpu = findGpu(selection.gpu)
  const psu = findPsu(selection.psu)

  const total = (cpu?.price ?? 0) + (mb?.price ?? 0) + (ram?.price ?? 0) + (gpu?.price ?? 0) + (psu?.price ?? 0)
  const complete = Boolean(cpu && mb && ram && gpu && psu)
  const consumption = cpu && gpu ? cpu.watts + gpu.watts + MARGIN_WATTS : null
  const remaining = scenario.budget - total

  const socketCheck: Check = !cpu || !mb
    ? {
        id: 'socket',
        title: 'Soquete da CPU × placa-mãe',
        weight: 25,
        status: 'pending',
        detail: 'Escolha o processador e a placa-mãe para conferir se o encaixe combina.',
      }
    : cpu.socket === mb.socket
      ? {
          id: 'socket',
          title: 'Soquete da CPU × placa-mãe',
          weight: 25,
          status: 'ok',
          detail: `O ${cpu.name} encaixa no soquete ${cpu.socket}, o mesmo da ${mb.name}.`,
        }
      : {
          id: 'socket',
          title: 'Soquete da CPU × placa-mãe',
          weight: 25,
          status: 'fail',
          detail: `Soquete incompatível: o ${cpu.name} usa ${cpu.socket}, mas a ${mb.name} só aceita ${mb.socket}. Troque a CPU ou a placa-mãe.`,
        }

  const memoryCheck: Check = !mb || !ram
    ? {
        id: 'memory',
        title: 'Memória DDR × placa-mãe',
        weight: 15,
        status: 'pending',
        detail: 'Escolha a placa-mãe e a memória para comparar o tipo de DDR.',
      }
    : mb.memory === ram.type
      ? {
          id: 'memory',
          title: 'Memória DDR × placa-mãe',
          weight: 15,
          status: 'ok',
          detail: `A ${mb.name} usa ${mb.memory} e o kit escolhido também é ${ram.type}.`,
        }
      : {
          id: 'memory',
          title: 'Memória DDR × placa-mãe',
          weight: 15,
          status: 'fail',
          detail: `A ${mb.name} trabalha com ${mb.memory}, mas a memória escolhida é ${ram.type}. Os encaixes são diferentes: troque o kit por um ${mb.memory} ou mude a placa-mãe.`,
        }

  const psuCheck: Check = !psu || !cpu || !gpu
    ? {
        id: 'psu',
        title: 'Potência da fonte',
        weight: 25,
        status: 'pending',
        detail: 'Escolha processador, placa de vídeo e fonte para calcular o consumo estimado.',
      }
    : consumption !== null && psu.watts >= consumption
      ? {
          id: 'psu',
          title: 'Potência da fonte',
          weight: 25,
          status: 'ok',
          detail: `Consumo estimado de ${consumption} W (${cpu.watts} W da CPU + ${gpu.watts} W da GPU + ${MARGIN_WATTS} W de margem) e a fonte entrega ${psu.watts} W.`,
        }
      : {
          id: 'psu',
          title: 'Potência da fonte',
          weight: 25,
          status: 'fail',
          detail: `A fonte de ${psu.watts} W não cobre o consumo estimado de ${consumption ?? 0} W (${cpu.watts} W da CPU + ${gpu.watts} W da GPU + ${MARGIN_WATTS} W de margem). Escolha uma fonte de pelo menos ${consumption ?? 0} W.`,
        }

  const budgetCheck: Check = total === 0
    ? {
        id: 'budget',
        title: 'Orçamento do cliente',
        weight: 20,
        status: 'pending',
        detail: 'Escolha as peças para acompanhar o total gasto.',
      }
    : remaining >= 0
      ? {
          id: 'budget',
          title: 'Orçamento do cliente',
          weight: 20,
          status: 'ok',
          detail: `Total de ${formatBRL(total)} dentro do orçamento de ${formatBRL(scenario.budget)}. Sobram ${formatBRL(remaining)}.`,
        }
      : {
          id: 'budget',
          title: 'Orçamento do cliente',
          weight: 20,
          status: 'fail',
          detail: `Total de ${formatBRL(total)} passa ${formatBRL(Math.abs(remaining))} do orçamento de ${formatBRL(scenario.budget)}. Troque alguma peça por uma versão mais barata.`,
        }

  const needCheck: Check = !gpu
    ? {
        id: 'need',
        title: 'Necessidade do cliente',
        weight: 15,
        status: 'pending',
        detail: 'Escolha a solução de vídeo (dedicada ou integrada) para avaliar o perfil do cliente.',
      }
    : scenario.requiresDedicatedGpu && !gpu.dedicated
      ? {
          id: 'need',
          title: 'Necessidade do cliente',
          weight: 15,
          status: 'fail',
          detail: `${scenario.client} vai jogar: o vídeo integrado não dá conta de jogos atuais. Escolha uma placa de vídeo dedicada.`,
        }
      : scenario.requiresDedicatedGpu
        ? {
            id: 'need',
            title: 'Necessidade do cliente',
            weight: 15,
            status: 'ok',
            detail: `Para "${scenario.need}", a ${gpu.name} é uma placa dedicada e atende ao pedido do cliente.`,
          }
        : !gpu.dedicated
          ? {
              id: 'need',
              title: 'Necessidade do cliente',
              weight: 15,
              status: 'ok',
              detail: `Para "${scenario.need}", o vídeo integrado é suficiente e ajuda a economizar no orçamento.`,
            }
          : {
              id: 'need',
              title: 'Necessidade do cliente',
              weight: 15,
              status: 'ok',
              detail: `A ${gpu.name} funciona para "${scenario.need}", mas verifique se essa placa dedicada não é um gasto desnecessário.`,
            }

  const checks = [socketCheck, memoryCheck, psuCheck, budgetCheck, needCheck]
  const score = checks.reduce((sum, check) => (check.status === 'ok' ? sum + check.weight : sum), 0)

  return { cpu, mb, ram, gpu, psu, total, consumption, checks, score, complete }
}

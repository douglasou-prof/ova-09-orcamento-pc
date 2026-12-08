import { useEffect, useRef, useState } from 'react'
import {
  Briefcase,
  Check,
  CheckCircle2,
  CircuitBoard,
  Cpu,
  Gamepad2,
  MemoryStick,
  Monitor,
  PlugZap,
  School,
  ShoppingCart,
  Trophy,
  Wallet,
  Wrench,
  XCircle,
  Circle,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  Hint,
  PrimaryButton,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ovaConfig } from './ova.config'
import {
  CATEGORIES,
  CPUS,
  EMPTY_SELECTION,
  GPUS,
  MEMORIES,
  MOTHERBOARDS,
  PSUS,
  SCENARIOS,
  type CategoryKey,
  type Selection,
} from './data'
import { buildConfiguration, formatBRL } from './montagem'

type PartView = {
  id: string
  name: string
  note: string
  price: number
  specs: string[]
}

type FinalResult = {
  score: number
  summary: string
  failed: string[]
}

const CATEGORY_ICONS = {
  cpu: Cpu,
  mb: CircuitBoard,
  ram: MemoryStick,
  gpu: Monitor,
  psu: PlugZap,
} as const

const SCENARIO_ICONS = {
  escritorio: Briefcase,
  gamer: Gamepad2,
  estudante: School,
} as const

function partsOf(category: CategoryKey): PartView[] {
  switch (category) {
    case 'cpu':
      return CPUS.map((item) => ({
        id: item.id,
        name: item.name,
        note: item.note,
        price: item.price,
        specs: [`Soquete ${item.socket}`, `${item.watts} W`],
      }))
    case 'mb':
      return MOTHERBOARDS.map((item) => ({
        id: item.id,
        name: item.name,
        note: item.note,
        price: item.price,
        specs: [`Soquete ${item.socket}`, item.memory],
      }))
    case 'ram':
      return MEMORIES.map((item) => ({
        id: item.id,
        name: item.name,
        note: item.note,
        price: item.price,
        specs: [item.type],
      }))
    case 'gpu':
      return GPUS.map((item) => ({
        id: item.id,
        name: item.name,
        note: item.note,
        price: item.price,
        specs: [item.dedicated ? `${item.watts} W` : 'integrado', item.dedicated ? 'dedicada' : 'sem GPU extra'],
      }))
    case 'psu':
      return PSUS.map((item) => ({
        id: item.id,
        name: item.name,
        note: item.note,
        price: item.price,
        specs: [`${item.watts} W`],
      }))
  }
}

export default function App() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id)
  const [selection, setSelection] = useState<Selection>({ ...EMPTY_SELECTION })
  const [category, setCategory] = useState<CategoryKey>('cpu')
  const [result, setResult] = useState<FinalResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  const scenario = SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0]
  const build = buildConfiguration(selection, scenario)
  const remaining = scenario.budget - build.total
  const chosenCount = CATEGORIES.filter((item) => selection[item.key]).length
  const passed = build.checks.filter((check) => check.status === 'ok').length
  const overBudget = remaining < 0
  const budgetPct = scenario.budget === 0 ? 0 : Math.min(100, (build.total / scenario.budget) * 100)

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [result])

  const select = (key: CategoryKey, id: string) => {
    setSelection((current) => ({ ...current, [key]: id }))
    setResult(null)
    setError(null)
  }

  const changeScenario = (id: string) => {
    setScenarioId(id)
    setSelection({ ...EMPTY_SELECTION })
    setCategory('cpu')
    setResult(null)
    setError(null)
  }

  const restart = () => {
    setSelection({ ...EMPTY_SELECTION })
    setCategory('cpu')
    setResult(null)
    setError(null)
  }

  const finalize = () => {
    const missing = CATEGORIES.filter((item) => !selection[item.key]).map((item) => item.label)
    if (missing.length > 0) {
      setResult(null)
      setError(`Ainda faltam peças: ${missing.join(', ')}. Escolha uma opção em cada categoria.`)
      return
    }
    setError(null)
    const failedChecks = build.checks.filter((check) => check.status !== 'ok')
    const summary =
      build.score === 100
        ? `Montagem perfeita para ${scenario.client}: soquete e memória compatíveis, fonte com folga e total dentro do orçamento.`
        : build.score >= 60
          ? `Boa base, mas ${failedChecks.length} verificação(ões) ainda precisa(m) de ajuste antes de fechar o orçamento.`
          : `A montagem ainda tem ${failedChecks.length} problema(s) crítico(s). Revise as verificações em vermelho e tente de novo.`
    setResult({ score: build.score, summary, failed: failedChecks.map((check) => check.title) })
  }

  const scoreTone =
    result === null ? 'text-slate-900' : result.score === 100 ? 'text-emerald-700' : result.score >= 60 ? 'text-amber-700' : 'text-rose-700'
  const gaugeColor = result === null ? '#94a3b8' : result.score === 100 ? '#059669' : result.score >= 60 ? '#d97706' : '#e11d48'

  return (
    <Layout>
      <div className="mb-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">Hardware · Orçamento e compatibilidade</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {result ? (
            <ScorePill score={result.score} total={100} />
          ) : (
            <span className="chip bg-slate-100 text-slate-600">Nota final: —</span>
          )}
          <span className="chip bg-slate-100 text-slate-700">Peças escolhidas: {chosenCount}/5</span>
        </div>
      </div>

      <Card className="mb-4">
        <SectionTitle
          icon={<Briefcase size={18} />}
          title="Escolha o cliente"
          hint="Cada cenário tem um orçamento e uma necessidade diferente"
        />
        <div className="grid gap-2 sm:grid-cols-3" role="group" aria-label="Cenários de clientes">
          {SCENARIOS.map((item) => {
            const Icon = SCENARIO_ICONS[item.id as keyof typeof SCENARIO_ICONS] ?? Briefcase
            const active = item.id === scenarioId
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => changeScenario(item.id)}
                className={`flex h-full flex-col items-start gap-1 rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-brand-500 bg-brand-600 text-white shadow-lift'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50'
                }`}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide">
                    <Icon size={14} aria-hidden="true" /> {item.role}
                  </span>
                  {active ? <Check size={15} aria-hidden="true" /> : null}
                </span>
                <span className={`text-sm font-black ${active ? 'text-white' : 'text-slate-900'}`}>{item.client}</span>
                <span className={`text-xs leading-snug ${active ? 'text-brand-100' : 'text-slate-500'}`}>{item.need}</span>
              </button>
            )
          })}
        </div>
        <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-sm leading-relaxed text-slate-600">
          <span className="font-extrabold text-slate-800">Pedido: </span>
          {scenario.detail}
        </p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card className="self-start">
          <SectionTitle
            icon={<ShoppingCart size={18} />}
            title="Catálogo de peças"
            hint="Clique numa peça para colocá-la na montagem"
          />

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 lg:hidden">
            <span className="text-xs font-bold text-slate-600">
              Total <strong className="text-slate-900">{formatBRL(build.total)}</strong> de {formatBRL(scenario.budget)}
            </span>
            <span
              className={`chip ${overBudget ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}
            >
              {overBudget ? `Passa ${formatBRL(Math.abs(remaining))}` : `Sobra ${formatBRL(remaining)}`}
            </span>
          </div>

          <div className="mb-3 flex flex-wrap gap-2" role="tablist" aria-label="Categorias de peças">
            {CATEGORIES.map((item) => {
              const Icon = CATEGORY_ICONS[item.key]
              const active = category === item.key
              const picked = Boolean(selection[item.key])
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  id={`tab-${item.key}`}
                  aria-selected={active}
                  aria-controls={`panel-${item.key}`}
                  aria-label={`Categoria ${item.label}`}
                  onClick={() => setCategory(item.key)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-extrabold transition sm:px-3 ${
                    active
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon size={14} aria-hidden="true" />
                  {item.short}
                  {picked ? <CheckCircle2 size={13} className={active ? 'text-white' : 'text-emerald-600'} aria-hidden="true" /> : null}
                </button>
              )
            })}
          </div>

          <div role="tabpanel" id={`panel-${category}`} aria-labelledby={`tab-${category}`}>
            <div role="radiogroup" aria-label={`Opções de ${CATEGORIES.find((item) => item.key === category)?.label}`} className="grid gap-2 sm:grid-cols-2">
              {partsOf(category).map((part) => {
                const selected = selection[category] === part.id
                return (
                  <button
                    key={part.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => select(category, part.id)}
                    className={`relative flex h-full flex-col rounded-xl border p-3 text-left transition ${
                      selected
                        ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-200'
                        : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/60'
                    }`}
                  >
                    {selected ? (
                      <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white" aria-hidden="true">
                        <Check size={12} />
                      </span>
                    ) : null}
                    <span className="pr-6 text-sm font-extrabold leading-snug text-slate-900">{part.name}</span>
                    <span className="mt-0.5 text-[11px] leading-snug text-slate-500">{part.note}</span>
                    <span className="mt-2 flex flex-wrap gap-1">
                      {part.specs.map((spec) => (
                        <span key={spec} className="chip bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                          {spec}
                        </span>
                      ))}
                    </span>
                    <span className="mt-auto pt-2 text-base font-black text-brand-700">
                      {part.price === 0 ? 'Sem custo' : formatBRL(part.price)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-3">
            <Hint>
              Confira três coisas antes de fechar: o soquete da CPU tem de ser o mesmo da placa-mãe, a memória precisa
              ser do mesmo tipo (DDR4 ou DDR5) e a fonte deve cobrir o consumo com pelo menos 150 W de folga.
            </Hint>
          </div>
        </Card>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card>
            <SectionTitle icon={<Wallet size={18} />} title="Orçamento do cliente" hint={scenario.client} />

            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Total da montagem</p>
                <p className={`text-2xl font-black ${overBudget ? 'text-rose-700' : 'text-slate-900'}`}>
                  {formatBRL(build.total)}
                </p>
              </div>
              <p className="text-right text-xs font-bold text-slate-500">
                Limite
                <br />
                <span className="text-sm text-slate-800">{formatBRL(scenario.budget)}</span>
              </p>
            </div>

            <div
              className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={scenario.budget}
              aria-valuenow={Math.min(build.total, scenario.budget)}
              aria-valuetext={`${formatBRL(build.total)} de ${formatBRL(scenario.budget)}`}
              aria-label="Orçamento utilizado"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  overBudget ? 'bg-rose-500' : 'bg-gradient-to-r from-brand-500 to-fuchsia-500'
                }`}
                style={{ width: `${budgetPct}%` }}
              />
            </div>
            <p className={`mt-1 text-xs font-bold ${overBudget ? 'text-rose-700' : 'text-emerald-700'}`} aria-live="polite">
              {overBudget
                ? `Excedeu o orçamento em ${formatBRL(Math.abs(remaining))}`
                : `Ainda disponível: ${formatBRL(remaining)}`}
            </p>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <StatBox label="Consumo" value={build.consumption !== null ? `${build.consumption} W` : '—'} />
              <StatBox
                label="Fonte"
                value={build.psu ? `${build.psu.watts} W` : '—'}
                tone={build.psu && build.consumption !== null && build.psu.watts >= build.consumption ? 'good' : 'default'}
              />
              <StatBox label="Verificações" value={`${passed}/5`} tone={passed === 5 ? 'good' : 'warn'} />
            </div>

            <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
              {CATEGORIES.map((item) => {
                const Icon = CATEGORY_ICONS[item.key]
                const chosen = partsOf(item.key).find((part) => part.id === selection[item.key])
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => setCategory(item.key)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left transition hover:bg-slate-50"
                      aria-label={`Escolher ${item.label.toLowerCase()}${chosen ? `, atual: ${chosen.name}` : ', ainda não escolhido'}`}
                    >
                      <Icon size={15} className="shrink-0 text-slate-500" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-500">{item.label}</span>
                        <span className={`block truncate text-xs font-bold ${chosen ? 'text-slate-800' : 'text-slate-500'}`}>
                          {chosen ? chosen.name : 'Nenhuma peça escolhida'}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-extrabold text-slate-600">
                        {chosen ? (chosen.price === 0 ? '—' : formatBRL(chosen.price)) : ''}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Card>

          <Card>
            <SectionTitle icon={<Wrench size={18} />} title="Verificações" hint="Atualizadas em tempo real" />

            <ul className="space-y-2">
              {build.checks.map((check) => {
                const ok = check.status === 'ok'
                const fail = check.status === 'fail'
                return (
                  <li
                    key={check.id}
                    className={`rounded-xl border p-2.5 ${
                      ok
                        ? 'border-emerald-200 bg-emerald-50'
                        : fail
                          ? 'border-rose-200 bg-rose-50'
                          : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {ok ? (
                        <CheckCircle2 size={16} className="shrink-0 text-emerald-600" aria-hidden="true" />
                      ) : fail ? (
                        <XCircle size={16} className="shrink-0 text-rose-600" aria-hidden="true" />
                      ) : (
                        <Circle size={16} className="shrink-0 text-slate-500" aria-hidden="true" />
                      )}
                      <span className="flex-1 text-xs font-extrabold text-slate-800">{check.title}</span>
                      <span
                        className={`chip px-2 py-0.5 text-[10px] ${
                          ok ? 'bg-emerald-100 text-emerald-800' : fail ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {ok ? 'OK' : fail ? 'Ajustar' : 'Pendente'}
                      </span>
                    </div>
                    <p className={`mt-1 text-[11px] leading-snug ${fail ? 'text-rose-900' : 'text-slate-600'}`}>{check.detail}</p>
                  </li>
                )
              })}
            </ul>

            <PrimaryButton onClick={finalize} className="mt-3 w-full" aria-label="Finalizar a montagem e ver a nota">
              <Check size={16} aria-hidden="true" /> Finalizar montagem
            </PrimaryButton>
            <div className="mt-2 flex justify-center">
              <RestartButton onClick={restart} />
            </div>

            <div className="mt-3">
              {error ? (
                <Feedback status="info" title="Montagem incompleta">
                  {error}
                </Feedback>
              ) : result ? (
                <div className="animate-pop" ref={resultRef}>
                  <div
                    className={`rounded-2xl border p-3 ${
                      result.score === 100
                        ? 'border-emerald-200 bg-emerald-50'
                        : result.score >= 60
                          ? 'border-amber-200 bg-amber-50'
                          : 'border-rose-200 bg-rose-50'
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="grid h-16 w-16 shrink-0 place-items-center rounded-full"
                        style={{ background: `conic-gradient(${gaugeColor} ${result.score * 3.6}deg, #e2e8f0 0deg)` }}
                        aria-hidden="true"
                      >
                        <div className="grid h-12 w-12 place-items-center rounded-full bg-white">
                          <span className={`text-lg font-black ${scoreTone}`}>{result.score}</span>
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
                          <Trophy size={15} aria-hidden="true" /> Nota final: {result.score}/100
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-slate-700">{result.summary}</p>
                      </div>
                    </div>
                    {result.failed.length > 0 ? (
                      <div className="mt-2 rounded-lg bg-white/70 px-2 py-1.5">
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-500">O que ajustar</p>
                        <ul className="mt-0.5 list-disc pl-4 text-xs font-semibold text-slate-700">
                          {result.failed.map((title) => (
                            <li key={title}>{title}</li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p className="mt-2 rounded-lg bg-white/70 px-2 py-1.5 text-xs font-bold text-emerald-800">
                        Todas as verificações passaram: essa montagem pode ser entregue ao cliente.
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <Hint>
                  Monte a configuração completa (5 peças) e clique em <strong>Finalizar montagem</strong> para receber a
                  nota e a justificativa.
                </Hint>
              )}
            </div>
          </Card>
        </aside>
      </div>
    </Layout>
  )
}

export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 9,
  slug: "ova-09-orcamento-pc",
  titulo: "Montador de PC por Orçamento e Compatibilidade",
  tituloCurto: "PC por Orçamento",
  subtitulo: "Escolha peças compatíveis sem estourar o orçamento do cliente.",
  disciplina: "Manutenção e Arquitetura de Computadores",
  disciplinasVinculadas: ["Manutenção de Computadores", "Arquitetura de Computadores"],
  descricao:
    "Cenários de clientes fictícios com orçamento limitado em que o estudante escolhe CPU, placa-mãe, RAM e fonte, validando soquete, geração de memória e potência da fonte.",
  objetivos: [
    "Selecionar componentes compatíveis entre si.",
    "Equilibrar custo, desempenho e necessidades do cliente.",
    "Interpretar especificações técnicas de peças.",
    "Justificar tecnicamente uma configuração de computador.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-09-orcamento-pc",
}

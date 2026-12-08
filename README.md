# Montador de PC por Orçamento e Compatibilidade

**OVA 09 — Manutenção e Arquitetura de Computadores**  
Curso Técnico em Informática Integrado ao Ensino Médio — Instituto Federal do Paraná (IFPR)

[![Publicado na Vercel](https://img.shields.io/badge/Vercel-vers%C3%A3o%20publicada-000000?logo=vercel)](https://ova-09-orcamento-pc.vercel.app)
[![Licença MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-blue)](LICENSE)
[![Conteúdo CC BY-NC-SA 4.0](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--NC--SA%204.0-green)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br)

## Resumo

Cenários de clientes fictícios com orçamento limitado em que o estudante escolhe CPU, placa-mãe, RAM e fonte, validando soquete, geração de memória e potência da fonte.

O objeto é uma micro-aplicação web 100% client-side: toda a lógica roda no navegador, sem
backend, banco de dados ou APIs pagas. Basta abrir a URL publicada para usar em laboratório
ou no celular.

- **Versão publicada:** https://ova-09-orcamento-pc.vercel.app
- **Repositório:** https://github.com/douglasou-prof/ova-09-orcamento-pc
- **Público-alvo:** Estudantes de 14 a 17 anos (Ensino Médio Técnico)
- **Dificuldade sugerida:** Avançada
- **Tempo estimado de atividade:** 25 a 40 minutos

## Objetivos de aprendizagem

- Selecionar componentes compatíveis entre si.
- Equilibrar custo, desempenho e necessidades do cliente.
- Interpretar especificações técnicas de peças.
- Justificar tecnicamente uma configuração de computador.

## Disciplina e conteúdos abordados

- **Disciplina principal:** Manutenção e Arquitetura de Computadores
- **Disciplinas vinculadas:** Manutenção de Computadores · Arquitetura de Computadores
- **Conteúdos:** Compatibilidade de hardware, soquetes, DDR4/DDR5, consumo e potência, orçamento.

## Como usar em sala de aula

### Para o professor

Divida a turma em grupos e peça que cada grupo apresente a configuração escolhida e a justificativa. Compare soluções diferentes para o mesmo cliente.

Sugestão de mediação: apresente o problema sem revelar a solução, registre no quadro as
estratégias propostas pela turma e use o feedback da ferramenta como evidência da
aprendizagem. A interface é responsiva e funciona em computadores do laboratório e em
smartphones, sem instalação.

### Para o aluno

Leia o cenário do cliente, monte a configuração dentro do orçamento e confira os avisos de incompatibilidade antes de finalizar.

O botão **Reiniciar desafio** permite recomeçar a qualquer momento, sem perder o acesso à
ferramenta. O link **Sobre o OVA**, no cabeçalho, apresenta os créditos, os objetivos e a
licença.

## Tecnologias utilizadas

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Lucide React (ícones)
- 100% client-side: nenhum dado é enviado a servidores

## Como rodar localmente

Pré-requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O servidor de desenvolvimento abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Publicação

O projeto é publicado na Vercel e vinculado a este repositório: cada `push` na branch
`main` gera um novo deploy automático.

## Acessibilidade e responsividade

- Textos alternativos e rótulos ARIA nos controles interativos.
- Navegação por teclado nos elementos acionáveis.
- Contraste adequado e respeito à preferência `prefers-reduced-motion`.
- Layout adaptável de 320 px a monitores de laboratório.

## Créditos e autoria

- **Autor:** Douglas Barbosa Sousa — Docente EBTT, Instituto Federal do Paraná (IFPR) — Campus Assis Chateaubriand
- **Ano de publicação:** 2026
- **Categoria:** Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)
- **Contexto:** RSC III — Resolução CONSUP/IFPR nº 63/2022, item 20-n

## Licença

- **Conteúdo didático:** Creative Commons CC BY-NC-SA 4.0
- **Código-fonte:** MIT (ver arquivo [LICENSE](LICENSE))

Uso educacional livre, com atribuição ao autor e à instituição. É vedado o uso comercial
do conteúdo sem autorização.

/** Datas em anos decimais, para a cronologia à escala. `soAno`: só se conhece o ano, não o mês. */
export interface Etapa { quando: string; onde: string; funcao: string; de: number; ate: number; soAno?: boolean }
const mes = (ano: number, m: number) => ano + m / 12

export const percurso: Etapa[] = [
  { quando: 'fevereiro a novembro de 2026', onde: 'Newvia Bajaj', funcao: 'Assistente administrativo, depois analista de dados', de: mes(2026, 1), ate: mes(2026, 11) },
  { quando: 'desde 2025, em curso', onde: 'UniFatecie, Brasil', funcao: 'Análise e Desenvolvimento de Sistemas', de: 2025, ate: 2027, soAno: true },
  { quando: 'janeiro a agosto de 2025', onde: 'Fotoluz', funcao: 'Edição de fotografia', de: mes(2025, 0), ate: mes(2025, 8) },
  { quando: '2021 a 2025', onde: 'Evolution Artes e Brindes', funcao: 'Design gráfico', de: 2021, ate: 2026, soAno: true },
  { quando: '2021', onde: 'Comércio', funcao: 'Atendimento e vendas', de: 2021, ate: 2022, soAno: true },
]
export const ultimaFuncao = [
  { titulo: 'Análise de dados', texto: 'Trabalho administrativo e análise de dados para uma rede de sete concessionários.' },
  { titulo: 'Garantias', texto: 'Gestão dos processos de garantia.' },
  { titulo: 'Central de Gestão', texto: 'Criação da plataforma interna usada nesse trabalho.' },
]
/** Só o que a pessoa já usa no trabalho ou no estudo; as ferramentas exploradas em cada projeto ficam nas páginas deles. */
export const competencias = [
  { area: 'Dados', itens: ['Excel, nível intermédio', 'Power BI', 'PostgreSQL com segurança por linha', 'Supabase'] },
  { area: 'Desenvolvimento web', itens: ['JavaScript e TypeScript', 'React e Next.js', 'HTML, CSS e Tailwind', 'Git, GitHub e Vercel'] },
  { area: 'Escritório e imagem', itens: ['Processos administrativos e garantias', 'Atendimento ao cliente', 'Photoshop e design gráfico'] },
  { area: 'Idiomas', itens: ['Português, nativo', 'Espanhol, funcional', 'Inglês, básico'] },
]

export type Slug = 'crm' | 'aprovacoes' | 'vendas' | 'garantias' | 'excel' | 'conciliacao' | 'saft' | 'stock' | 'escalas' | 'rotas'
export type Area = 'Gestão e processos' | 'Dados' | 'Finanças' | 'Operações'

export interface Projeto {
  slug: Slug
  /** A situação que a empresa reconhece, dita com as palavras dela. */
  problema: string
  nome: string
  /** O que resolve para a empresa, em uma frase. */
  resumo: string
  area: Area
  /** Tecnologia que este projeto põe à prova. */
  ferramenta: string
}

/** A ordem é a da página inicial. */
export const projetos: Projeto[] = [
  { slug: 'vendas', problema: 'As vendas mudaram e ninguém sabe porquê', nome: 'Análise de vendas', area: 'Dados', ferramenta: 'SQL com DuckDB', resumo: 'Explora centenas de milhares de vendas por loja, produto e período, e mostra o que mudou e porquê.' },
  { slug: 'crm', problema: 'Várias empresas, uma só base de clientes', nome: 'CRM para várias empresas', area: 'Gestão e processos', ferramenta: 'PostgreSQL com segurança por linha', resumo: 'Clientes, propostas e equipa comercial de várias empresas na mesma base de dados, sem que uma veja os dados da outra.' },
  { slug: 'aprovacoes', problema: 'Há pedidos parados à espera de aprovação', nome: 'Fluxos de aprovação', area: 'Gestão e processos', ferramenta: 'React Flow e máquina de estados', resumo: 'Desenha o percurso de um pedido, com limites de valor, prazos e substitutos, e regista quem decidiu o quê.' },
  { slug: 'garantias', problema: 'A marca recusa pedidos de garantia', nome: 'Gestão de garantias', area: 'Gestão e processos', ferramenta: 'Regras de elegibilidade e PDF', resumo: 'Acompanha pedidos de garantia da oficina à marca: valida a cobertura, controla prazos e gera o processo em PDF.' },
  { slug: 'excel', problema: 'A lista de clientes está cheia de erros', nome: 'Limpeza de ficheiros Excel', area: 'Dados', ferramenta: 'ExcelJS e deteção de duplicados', resumo: 'Lê uma lista de clientes desorganizada, corrige formatos, junta duplicados e devolve o Excel pronto a usar.' },
  { slug: 'stock', problema: 'Falta stock de uns artigos e sobra de outros', nome: 'Previsão de stock', area: 'Dados', ferramenta: 'Séries temporais e Observable Plot', resumo: 'Prevê a procura de cada artigo e indica quando encomendar e quanto, segundo o nível de serviço pretendido.' },
  { slug: 'conciliacao', problema: 'O banco não bate certo com as faturas', nome: 'Conciliação bancária', area: 'Finanças', ferramenta: 'Leitura de OFX e correspondência ótima', resumo: 'Cruza o extrato do banco com as faturas em aberto, incluindo pagamentos agrupados, e explica cada correspondência.' },
  { slug: 'saft', problema: 'O SAF-T tem de seguir sem erros', nome: 'Auditoria de SAF-T', area: 'Finanças', ferramenta: 'XML em fluxo com Web Workers', resumo: 'Examina o ficheiro SAF-T de faturação antes da entrega: totais, IVA, NIF e falhas de numeração.' },
  { slug: 'escalas', problema: 'A escala da semana demora horas a fazer', nome: 'Escalas de equipa', area: 'Operações', ferramenta: 'Otimização linear com HiGHS', resumo: 'Monta a escala da semana com descanso, contratos e preferências, e diz o que falta quando não há solução.' },
  { slug: 'rotas', problema: 'As carrinhas fazem quilómetros a mais', nome: 'Rotas de entrega', area: 'Operações', ferramenta: 'MapLibre e otimização de rotas', resumo: 'Distribui entregas por carrinhas, respeita capacidade e horários e compara com a ordem original.' },
]
export const projeto = (slug: Slug) => projetos.find((p) => p.slug === slug)!

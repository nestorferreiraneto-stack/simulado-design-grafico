# Simulado de Design Gráfico - TODO

## Estrutura de Dados
- [x] Definir schema do banco de dados (questões, resultados, respostas)
- [x] Criar tabelas: questions, quiz_results, student_answers
- [x] Gerar e aplicar migrações SQL

## Tela Inicial
- [x] Criar componente de entrada com campos nome e e-mail
- [x] Validar campos obrigatórios
- [x] Estilizar com design elegante e sofisticado

## Interface do Simulado
- [x] Implementar navegação entre questões
- [x] Exibir indicador de progresso (questão X de 30)
- [x] Exibir módulo atual
- [x] Implementar seleção de alternativas (a, b, c, d, e)
- [x] Adicionar botões Próxima/Anterior
- [x] Salvar respostas em tempo real (state local)

## Cálculo de Pontuação
- [x] Implementar lógica de cálculo de pontuação
- [x] Calcular desempenho por módulo
- [x] Exibir resultado final com percentual

## Exibição de Resultados
- [x] Mostrar pontuação final
- [x] Mostrar desempenho por módulo (acertos/total)
- [x] Exibir gráfico ou tabela com resultados por módulo

## Gabarito
- [x] Exibir gabarito com respostas corretas
- [x] Mostrar respostas do aluno vs corretas
- [x] Destacar acertos e erros

## Persistência de Dados
- [x] Criar procedure tRPC para salvar resultados
- [x] Salvar: nome, e-mail, pontuação, respostas, data
- [x] Validar dados antes de salvar

## Painel Administrativo
- [x] Criar página de admin (protegida)
- [x] Listar todos os resultados dos alunos
- [x] Exibir tabela com: nome, e-mail, pontuação, data
- [x] Filtrar/buscar resultados
- [x] Visualizar detalhes de cada resultado

## Design Visual
- [x] Definir paleta de cores elegante
- [x] Definir tipografia sofisticada
- [x] Aplicar design system consistente
- [x] Garantir responsividade

## Testes
- [x] Testar fluxo completo do aluno
- [x] Testar salvamento de dados
- [x] Testar painel administrativo
- [x] Testar validações

## Deploy
- [x] Criar checkpoint final
- [x] Preparar para hospedagem no GitHub

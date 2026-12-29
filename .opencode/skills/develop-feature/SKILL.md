name: develop-feature
description: Guia o agente a ler o PBI, planejar, implementar em passos pequenos e verificar, seguindo o padrao de trabalho da equipe.

# Skill: develop-feature

Use esta skill quando a tarefa for implementar uma nova funcionalidade ou alterar codigo existente.

## Quando aplicar
- Nova funcionalidade na API (`src/`)
- Mudanca de comportamento em projetos de codigo
- Qualquer tarefa que exija editar arquivos de fonte

## Passos
1. Leia o PBI (item de trabalho) completo. Entenda o criterio de aceitacao.
2. Planeje a implementacao em passos pequenos e independentes.
3. Implemente um passo de cada vez, editando apenas o necessario em `src/`.
4. Após cada passo, verifique com `dotnet build`.
5. Ao final, rode os testes com `run_tests` (ou `dotnet test`).
6. So reporte como pronto quando build e testes passarem.

## Regras
- Qualquer novo projeto de codigo deve ser criado em `src/`.
- Nao commite segredos nem dados reais de clientes.
- Mantenha o `docs/AGENTS.md` atualizado se a estrutura mudar.
- Em caso de falha de teste, corrija antes de prosseguir.

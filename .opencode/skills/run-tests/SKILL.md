name: run-tests
description: Ensina o agente a usar a ferramenta `run_tests` para verificar o trabalho, com nomeacao, casos extremos e testes unitarios.

# Skill: run-tests

Use esta skill sempre que precisar verificar se uma alteracao esta funcionando.

## Quando aplicar
- Apos qualquer mudanca de codigo em `src/`
- Antes de reportar uma tarefa como pronta
- Quando solicitado para confirmar que os testes passam

## Passos
1. Rode a ferramenta `run_tests` (equivalente a `dotnet test`).
2. Leia o resultado: Passed, Failed, Total e o output detalhado.
3. Se houver falhas, corrija o codigo e rode `run_tests` novamente.
4. So reporte como pronto quando `run_tests` reportar todos passando (Failed: 0).

## Nomeacao e casos extremos
- Ao escrever ou revisar testes, siga a skill `write-tests`: nomeacao `Metodo_Cenario_ResultadoEsperado` e cobertura de casos extremos.
- Testes unitarios ficam em `tests/`.

## Regras
- Use `run_tests` em vez de rodar `dotnet test` diretamente no shell, quando a ferramenta estiver disponivel.
- Nao ignore falhas de teste.
- Nao commite com testes quebrados.

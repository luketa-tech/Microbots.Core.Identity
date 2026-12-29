name: write-tests
description: Padroniza a escrita de testes unitarios XUnit: nomeacao de testes, casos extremos (edge cases) e verificacao.

# Skill: write-tests

Use esta skill quando a tarefa for criar ou ampliar testes unitarios.

## Quando aplicar
- Novo projeto ou classe de teste em `tests/`
- Novos metodos de teste para uma funcionalidade
- Cobertura de casos extremos de uma regra de negocio

## Padroes de nomeacao
- Classe de teste: `[ClasseSobTeste]Tests` (ex.: `IdentityServiceTests`)
- Metodo de teste: `Metodo_Cenario_ResultadoEsperado` (ex.: `Autenticar_EmailInvalido_RetornaFalha`)
- Use nomes descritivos em portugues ou ingles, consistentes com o projeto.

## Casos extremos (edge cases) a considerar
- Entrada nula ou vazia
- Valores fora do intervalo esperado
- Usuario inexistente / nao encontrado
- Credenciais invalidas
- Condicoes de corrida ou estado invalido, quando aplicavel

## Passos
1. Leia o codigo de origem em `src/` para entender o comportamento esperado.
2. Escreva o teste que falha primeiro (verifique que ele falha pelo motivo certo).
3. Implemente o minimo em `src/` para fazer o teste passar.
4. Adicione testes para o caminho feliz e para cada caso extremo relevante.
5. Rode `dotnet test` e confirme que todos passam.

## Regras
- Testes vivem em `tests/` (XUnit).
- Nao use dados reais de clientes nos testes.
- Um teste quebrado deve ser corrigido antes de reportar como pronto.

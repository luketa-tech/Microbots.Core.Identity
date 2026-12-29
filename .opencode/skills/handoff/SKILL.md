name: handoff
description: Gerencia a nota de handoff: le no inicio da sessao para saber o que vem a seguir e atualize ao fim para que outra sessao continue sem explicacao extra.

# Skill: handoff

Use esta skill no inicio e no final de cada sessao de trabalho com o agente.

## No inicio da sessao
1. Leia `docs/handoff.md`.
2. Identifique o que esta em andamento e o proximo passo.
3. Continue a partir daí sem solicitacao de explicacao extra.

## Ao final da sessao
1. Resuma o que foi feito na sessao.
2. Liste o que ficou pendente e o proximo passo.
3. Atualize `docs/handoff.md` com essas informacoes.
4. Confirme que `dotnet build` e `dotnet test` estao passando.

## Formato da nota (`docs/handoff.md`)

```markdown
# Handoff — Microbots.Core.Identity

## Status da sessao
- Ultima sessao: <data>
- O que foi feito: ...
- O que ficou pendente: ...
- Proximo passo: ...

## Comandos verificados
- dotnet build: <passou|falhou>
- dotnet test: <passou|falhou> (Passed: X, Failed: Y)

## Observacoes
- ...
```

## Regras
- A nota deve ser curta e objetiva.
- Nunca commite segredos na nota de handoff.
- Uma nova sessao deve ser capaz de continuar apenas lendo a nota.

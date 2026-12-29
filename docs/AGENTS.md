# Mapa do sistema — Microbots.Core.Identity

## Sobre o sistema (2-3 linhas)

API de identidade ASP.NET Core (.NET 11) do ecossistema Microbots.
Responsavel pelo gerenciamento de identidades, autenticacao e autorizacao
de usuarios e servicos dentro da plataforma Microbots.
Primeiro projeto criado pelo agente; base padronizada para novos projetos.

## Pastas e modulos

| Pasta | Conteudo | Status |
|-------|----------|--------|
| `src/` | Projetos de codigo (API, bibliotecas) | Existente |
| `src/Microbots.Core.Identity.Api/` | API ASP.NET Core de identidade | Existente |
| `tests/` | Projetos de teste (XUnit, integracao) | Existente |
| `tests/Microbots.Core.Identity.UnitTests/` | Testes unitarios da API | Existente |
| `docs/` | Documentacao (AGENTS.md, handoff, template PBI) | Existente |
| `.opencode/` | Harness do Opencode (plugins, skills, agents, config) | Existente |
| `src/Microbots.Core.Identity.Services/` | Camada de servicos de identidade | Planejado |
| `src/Microbots.Core.Identity.Domain/` | Dominio e entidades de identidade | Planejado |

## Comandos

```bash
dotnet build   # Build da solucao
dotnet test    # Execucao dos testes (XUnit)
```

## Regras

1. Rode os testes (`dotnet test`) apos toda mudanca antes de reportar como pronto.
2. Nao commite segredos (chaves de API, strings de conexao, senhas). Use variaveis de ambiente.
3. Nao use dados reais de clientes em testes ou exemplos.
4. Qualquer novo projeto de codigo deve ficar em `src/`; qualquer projeto de teste em `tests/`.
5. Mantenha a estrutura espelhada entre o disco e os Solution Folders do Visual Studio (`src`, `tests`, `.opencode`).

## Nota de handoff

Antes de iniciar qualquer trabalho, leia `docs/handoff.md` para saber o que esta em andamento e qual o proximo passo. Ao terminar a sessao, atualize `docs/handoff.md` com o que foi feito, o que ficou pendente e o proximo passo, de modo que outra sessao continue sem explicacao extra. Confirme que `dotnet build` e `dotnet test` estao passando antes de encerrar.

## Duvida de localizacao

Se um novo recurso nao couber em `src/Microbots.Core.Identity.Api/`, pergunte ao agente para onde ele deve ir e atualize este mapa antes de implementar.

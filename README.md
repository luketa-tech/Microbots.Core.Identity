# Microbots.Core.Identity

API ASP.NET Core (.NET Core) com testes automatizados em XUnit.

## Estrutura

```text
src/                          # Projetos de código (API, bibliotecas)
  └── Microbots.Core.Identity.Api/
tests/                        # Projetos de teste (XUnit)
  └── Microbots.Core.Identity.UnitTests/
```

## Comandos

```bash
# Build da solução
dotnet build

# Execução dos testes
dotnet test
```

## Pré-requisitos

- .NET SDK 11 (ou superior)

## Configuracao do Opencode (harness do agente)

O agente Opencode e configurado por meio do arquivo `opencode.jsonc` na raiz.
Pastas permitidas para edicao: `src/`, `tests/`, `docs/`, `.opencode/` e arquivos raiz
(`README.md`, `Microbots.Core.Identity.slnx`).

### Variaveis de ambiente (nao commite no repositorio)

Defina a chave do provedor de modelo escolhido em variavel de ambiente, por exemplo:

```powershell
# OpenAI
$env:OPENAI_API_KEY="sua-chave"

# Anthropic
$env:ANTHROPIC_API_KEY="sua-chave"

# Azure OpenAI
$env:AZURE_OPENAI_API_KEY="sua-chave"
```

### Comandos disponiveis ao agente

| Comando | Acao |
|---------|------|
| `build` | `dotnet build` |
| `test` / `run_tests` | `dotnet test` |
| `restore` | `dotnet restore` |

### Servidor Azure DevOps MCP

O agente pode ler itens de trabalho (PBIs) do Azure DevOps por meio do
servidor MCP configurado em `opencode.jsonc` (`mcpServers.azure-devops`).
Veja `docs/mcp-azure-devops.md` para o setup (sem credenciais no repositorio).

Ao iniciar o Opencode no repositorio, escolha o provedor de modelo e confirme que o
agente consegue fazer uma pequena mudanca, entao construir e testar (`dotnet build` + `dotnet test`).

# Setup — Azure DevOps MCP Server (Microbots.Core.Identity)

Este documento descreve como conectar o agente Opencode ao Azure DevOps
para leitura de itens de trabalho (PBIs), sem copiá-los à mão.

## 1. Guia de setup da Microsoft

Leia o guia oficial da Microsoft para o Azure DevOps MCP server antes de
configurar. O servidor permite que o agente acesse work items, PBIs, sprints
e areas do projeto Azure DevOps.

## 2. Adicao do servidor ao Opencode (formato V2)

O servidor ja esta declarado em `opencode.jsonc`, na secao `mcpServers`,
sob o nome `azure-devops`, usando transporte STDIO via `npx`:

```jsonc
"mcpServers": {
  "azure-devops": {
    "command": "npx",
    "args": ["-y", "@microsoft/azure-devops-mcp-server"],
    "env": {
      "AZURE_DEVOPS_ORGANIZATION": "Microbots",
      "AZURE_DEVOPS_PROJECT": "Microbots",
      "AZURE_DEVOPS_PAT": "${AZURE_DEVOPS_PAT}"
    }
  }
}
```

Ajuste `AZURE_DEVOPS_ORGANIZATION` e `AZURE_DEVOPS_PROJECT` conforme o
seu Azure DevOps (referencia: projeto `Microbots`, area `Intelligence and Checkout`).

## 3. Login com acesso minimo (privilégio minimo)

Crie um Personal Access Token (PAT) no Azure DevOps com apenas as
permissoes necessárias para leitura de work items (ex.: `Work Items Read`).
Nunca use um PAT com permissões de escrita ou administração para este servidor.

Defina o PAT como variável de ambiente na máquina do desenvolvedor
(nunca commite no repositório):

```powershell
$env:AZURE_DEVOPS_PAT="seu-pat-aqui"
```

## 4. Validacao

Peça ao agente para ler um PBI do Azure DevOps (ex.: um item da area
`Intelligence and Checkout`, sprint `Sprint 01`). O agente deve retornar
o conteudo do PBI corretamente.

## 5. Documentacao sem credenciais

Este documento nao contem credenciais. O PAT e a organizacao devem ser
configurados localmente por cada desenvolvedor via variaveis de ambiente.

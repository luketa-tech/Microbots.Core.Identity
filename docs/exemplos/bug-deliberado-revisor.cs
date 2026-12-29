// ============================================================================
// EXEMPLO COM BUG DELIBERADO - APENAS PARA DEMONSTRAR O SUBAGENTE REVISOR
// Nao e parte do codigo de producao. O revisor (somente leitura) deve
// encontrar o bug abaixo e NAO deve alterar nenhum arquivo.
// ============================================================================

using System;

namespace Microbots.Core.Identity.Exemplos
{
    /// <summary>
    /// Exemplo propositalmente bugado para validacao do revisor.
    /// Bug: compara��o de senha em texto claro e retorno invertido.
    /// </summary>
    public class SenhaServiceExemplo
    {
        public bool ValidarSenha(string senha, string senhaInformada)
        {
            // BUG DELIBERADO: compara senhas em texto claro (risco de seguranca)
            // e inverte o resultado (retorna true quando sao diferentes).
            if (senha == senhaInformada)
            {
                return false; // deveria retornar true
            }
            return true; // deveria retornar false
        }
    }
}

using System;
using System.Collections.Generic;

namespace Microbots.Core.Identity.Api
{
    /// <summary>
    /// Servico de identidade responsavel por autenticacao de usuarios.
    /// </summary>
    public class IdentityService
    {
        private static readonly Dictionary<string, string> Usuarios = new(StringComparer.OrdinalIgnoreCase)
        {
            { "admin", "senha123" },
            { "usuario", "abc@123" }
        };

        /// <summary>
        /// Autentica um usuario com login e senha.
        /// </summary>
        /// <param name="login">Login do usuario.</param>
        /// <param name="senha">Senha do usuario.</param>
        /// <returns>True se as credenciais forem validas, caso contrario false.</returns>
        public bool Autenticar(string login, string senha)
        {
            if (string.IsNullOrWhiteSpace(login))
                throw new ArgumentException("Login nao pode ser vazio.", nameof(login));

            if (string.IsNullOrWhiteSpace(senha))
                throw new ArgumentException("Senha nao pode ser vazia.", nameof(senha));

            if (!Usuarios.TryGetValue(login, out var senhaArmazenada))
                return false;

            return string.Equals(senhaArmazenada, senha, StringComparison.Ordinal);
        }
    }
}

using Microbots.Core.Identity.Api;
using Xunit;

namespace Microbots.Core.Identity.UnitTests
{
    public class IdentityServiceTests
    {
        private readonly IdentityService _service = new();

        [Fact]
        public void Autenticar_Valido_RetornaVerdadeiro()
        {
            // Arrange
            var login = "admin";
            var senha = "senha123";

            // Act
            var resultado = _service.Autenticar(login, senha);

            // Assert
            Assert.True(resultado);
        }

        [Fact]
        public void Autenticar_SenhaInvalida_RetornaFalso()
        {
            // Arrange
            var login = "admin";
            var senha = "senhaErrada";

            // Act
            var resultado = _service.Autenticar(login, senha);

            // Assert
            Assert.False(resultado);
        }

        [Fact]
        public void Autenticar_LoginInexistente_RetornaFalso()
        {
            // Arrange
            var login = "naoexiste";
            var senha = "qualquer";

            // Act
            var resultado = _service.Autenticar(login, senha);

            // Assert
            Assert.False(resultado);
        }

        [Theory]
        [InlineData("")]
        [InlineData("   ")]
        public void Autenticar_LoginInvalido_LancaExcecao(string loginInvalido)
        {
            // Act & Assert
            Assert.Throws<ArgumentException>(() => _service.Autenticar(loginInvalido, "qualquer"));
        }

        [Theory]
        [InlineData("")]
        [InlineData("   ")]
        public void Autenticar_SenhaInvalida_LancaExcecao(string senhaInvalida)
        {
            // Act & Assert
            Assert.Throws<ArgumentException>(() => _service.Autenticar("admin", senhaInvalida));
        }
    }
}

import elements from "../elements/RegisterElements";
import user from "../../fixtures/user.json";

class RegisterPage {

  visitarHome() {
    cy.visit("/");
  }

  acessarCadastroUsuarios() {
    cy.visit("/cadastrarusuarios");
  }

  preencherCampos() {
    const novoEmail = `teste_${Date.now()}@gmail.com`;

    elements.inputNome().should("be.visible").clear().type(user.nome);
    elements.inputEmail().should("be.visible").clear().type(novoEmail);
    elements.inputSenha().should("be.visible").clear().type(user.senha);
  }

  marcarAdmin() {
    elements.checkboxAdmin().should("be.visible").check();
  }

  clicarCadastrar() {
    elements.btnCadastrar().should("be.enabled").click();
  }

  validarCadastroSucesso() {
    elements.alertCadastroSucesso().should("contain.text", "Cadastro realizado com sucesso");
  }
}

export default new RegisterPage();

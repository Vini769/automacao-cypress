import elements from "../elements/LoginElements";
import user from "../../fixtures/user.json";


class LoginPage {
  visitarHome() {
    cy.visit("/");
  }

  preencherCredenciais() {
    elements.inputEmail().should("be.visible").clear().type(user.email);
    elements.inputSenha().should("be.visible").clear().type(user.senha);
  }

  clicarEntrar() {
    elements.btnEntrar().click();
  }

  validarLoginSucesso() {
    cy.url().should("not.include", "/login");
    elements.btnLogout().should("be.visible");
  }
}

export default new LoginPage();

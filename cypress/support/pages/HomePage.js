import elements from "../elements/HomeElements";

class HomePage {
  visitar() {
    cy.visit("/");
  }

  clicarBtnCadastro() {
    elements.btnCadastro().should("be.visible").click();
  }

  acessarCadastroProdutos() {
    elements.btnCadastroProdutos().should("be.visible").click();
  }
}

export default new HomePage();

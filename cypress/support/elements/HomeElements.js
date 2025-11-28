class HomeElements {
  btnCadastro() {return cy.get('[data-testid="cadastrar"]');}
  btnCadastroUsuarios() { return cy.get('[data-testid="cadastrarusuarios"]');}
  btnCadastroProdutos() {return cy.get('[data-testid="cadastrarprodutos"]');}
}

export default new HomeElements();

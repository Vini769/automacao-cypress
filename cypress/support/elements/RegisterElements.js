class RegisterElements {
  inputNome() { return cy.get('[data-testid="nome"]'); }
  inputEmail() { return cy.get('[data-testid="email"]'); }
  inputSenha() { return cy.get('[data-testid="password"]'); }
  checkboxAdmin() { return cy.get('[data-testid="checkbox"]'); }
  btnCadastrar() { return cy.get('[data-testid="cadastrar"]'); }
  alertCadastroSucesso() { return cy.get("div.alert").find("a.alert-link");}
}

export default new RegisterElements();

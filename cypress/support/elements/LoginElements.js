class LoginElements {
  inputEmail(options = {}) {return cy.get('[data-testid="email"]', options);}
  inputSenha() { return cy.get('[data-testid="senha"]');}
  btnEntrar() {return cy.get('[data-testid="entrar"]');}
  btnLogout() {return cy.get('[data-testid="logout"]');}
}

export default new LoginElements();

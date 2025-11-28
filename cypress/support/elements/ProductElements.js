class ProductElements {
   btnCadastrarProdutos() {return cy.get('[data-testid="cadastrar-produtos"]');}
  inputNome() { return cy.get('[data-testid="nome"]'); }
  inputPreco() { return cy.get('[data-testid="preco"]'); }
  inputDescricao() { return cy.get('[data-testid="descricao"]'); }
  inputQuantidade() { return cy.get('[data-testid="quantity"]'); }
  btnSalvar() { return cy.get('[data-testid="cadastarProdutos"]'); }
}

export default new ProductElements();

import elements from "../elements/ProductElements";
import produto from "../../fixtures/produto.json";

class ProductPage {

  acessarCadastroProdutos() {
  }

  preencherCamposProduto() {
    const novoProduto = `${Date.now()}`;
    elements.btnCadastrarProdutos().click();
    elements.inputNome().clear().type(novoProduto);
    elements.inputPreco().clear().type(produto.preco);
    elements.inputDescricao().clear().type(produto.descricao);
    elements.inputQuantidade().clear().type(produto.quantidade);
  }

  salvarProduto() {
    elements.btnSalvar().click();
  }

  validarProdutoSalvo() {
    cy.get("h1").should("be.visible").and("have.text", "Lista dos Produtos");

  }
}

export default new ProductPage();

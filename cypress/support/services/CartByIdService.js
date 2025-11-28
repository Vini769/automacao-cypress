class CartByIdService {
  buscarCarrinhoPorId(id) {
    return cy.request({
      method: "GET",
      url: `${Cypress.env("urlAPI")}/carrinhos/${id}`,
      headers: {
        Authorization: Cypress.env("token")
      },
      failOnStatusCode: true 
    }).as("buscarCarrinhoResponse");
  }

  validarCarrinhoExistente() {
    cy.get("@buscarCarrinhoResponse").then((res) => {
      expect(res.status, "Status da requisição").to.eq(200);

      const body = res.body;

      expect(body).to.have.property("_id").and.to.be.a("string");
      expect(body).to.have.property("idUsuario").and.to.be.a("string");
      expect(body).to.have.property("produtos").and.to.be.an("array");
      expect(body).to.have.property("quantidadeTotal").and.to.be.a("number");
      expect(body).to.have.property("precoTotal").and.to.be.a("number");

      body.produtos.forEach((produto) => {
        expect(produto).to.have.property("idProduto").and.to.be.a("string");
        expect(produto).to.have.property("quantidade").and.to.be.a("number");
        expect(produto).to.have.property("precoUnitario").and.to.be.a("number");
      });
    });
  }
}

export default new CartByIdService();

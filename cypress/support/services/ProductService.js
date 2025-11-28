class ProductService {
  buscarProdutoPorId(id) {
    return cy.request({
      method: "GET",
      url: `${Cypress.env("urlAPI")}/produtos/${id}`,
      headers: {
        Authorization: Cypress.env("token")
      },
      failOnStatusCode: false
    }).as("buscarProdutoResponse");
  }

  validarProdutoBuscado(idEsperado, nomeEsperado) {
    cy.get("@buscarProdutoResponse").then((res) => {
      
      expect(res.status, "Status da resposta").to.eq(200);
      
      expect(res.body._id, "ID do produto").to.eq(idEsperado);

      expect(res.body.nome, "Nome do produto").to.eq(nomeEsperado);
    });
  }
}

export default new ProductService();

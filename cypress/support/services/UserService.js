class UserService {
  criarUsuario(user) {
    return cy.request({
      method: "POST",
      url: `${Cypress.env("urlAPI")}/usuarios`,       
      body: user,
      failOnStatusCode: false 
    }).as("criarUsuarioResponse");
  }

  validarRespostaUsuario(statusEsperado = 201, mensagemEsperada = "Cadastro realizado com sucesso") {
    cy.get("@criarUsuarioResponse").then((res) => {
      
      expect(res.status, "Status da resposta").to.eq(statusEsperado);

      expect(res.body.message, "Mensagem de resposta").to.eq(mensagemEsperada);
    });
  }
}

export default new UserService();

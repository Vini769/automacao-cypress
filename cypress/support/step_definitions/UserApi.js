import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import UserService from "../../support/services/UserService";

Given("cadastro um usuário válido pela API", () => {
  const user = {
    nome: "Fulano da Silva",
    email: `teste_${Date.now()}@mail.com`,
    password: "teste",
    administrador: "true"
  };

  UserService.criarUsuario(user);
});

Then("o contrato do usuário deve estar válido", () => {
  UserService.validarRespostaUsuario(201, "Cadastro realizado com sucesso");
});
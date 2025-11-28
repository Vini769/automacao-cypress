import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import CartService from "../../support/services/CartByIdService";

const carrinhoId = "qbMqntef4iTOwWfg";

Given("que desejo buscar um carrinho pelo ID", () => {
  cy.log("Preparando para buscar carrinho pelo ID");
});

When("informo o ID do carrinho", () => {
  CartService.buscarCarrinhoPorId(carrinhoId);
});

Then("o carrinho é retornado com sucesso", () => {
  CartService.validarCarrinhoExistente();
});

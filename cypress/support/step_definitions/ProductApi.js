import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ProductService from "../../support/services/ProductService";

const produtoId = "BeeJh5lz3k6kSIzA";
const nomeProdutoEsperado = "Logitech MX Vertical";

Given("que desejo consultar um produto via API pelo ID", () => {
  ProductService.buscarProdutoPorId(produtoId);
});

Then("o produto é retornado corretamente", () => {
  ProductService.validarProdutoBuscado(produtoId, nomeProdutoEsperado);
});

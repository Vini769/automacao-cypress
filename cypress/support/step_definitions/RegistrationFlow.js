/// <reference types="cypress" />
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import HomePage from "../pages/HomePage";
import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import ProductPage from "../pages/ProductPage";


Given("que acesso a página inicial", () => {
  HomePage.visitar();
});

Given("clico no botao de cadastro", () => {
  HomePage.clicarBtnCadastro();
});

Given("acesso a página de cadastro de usuários", () => {
  RegisterPage.acessarCadastroUsuarios();
});

When("preencho os campos de cadastro com dados válidos", () => {
  RegisterPage.preencherCampos();
});

When("marco a opção administrador", () => {
  RegisterPage.marcarAdmin();
});

When("clico em cadastrar", () => {
  RegisterPage.clicarCadastrar();
});

Then("o cadastro é realizado com sucesso", () => {
  RegisterPage.validarCadastroSucesso();
});


When("preencho email e senha válidos", () => {
  LoginPage.preencherCredenciais();
});

When("clico em entrar", () => {
  LoginPage.clicarEntrar();
});

Then("o login é realizado com sucesso", () => {
  LoginPage.validarLoginSucesso();
});

Given("estou logado no sistema", () => {
  HomePage.visitar();
 LoginPage.preencherCredenciais();
 LoginPage.clicarEntrar();
});

When("seleciono cadastro de produtos", () => {
  ProductPage.acessarCadastroProdutos();
});

When("preencho os campos do produto", () => {
  ProductPage.preencherCamposProduto();
  ProductPage.salvarProduto();
});

Then("o produto é cadastrado com sucesso", () => {
  ProductPage.validarProdutoSalvo();
});

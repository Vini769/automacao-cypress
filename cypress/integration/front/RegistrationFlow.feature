Feature: Fluxo de cadastro produto


  Scenario: Cadastro de usuário com sucesso
    Given que acesso a página inicial
    And clico no botao de cadastro
    And acesso a página de cadastro de usuários
    When preencho os campos de cadastro com dados válidos
    And marco a opção administrador
    And clico em cadastrar
    Then o cadastro é realizado com sucesso

  Scenario: Login de usuário com sucesso
    Given que acesso a página inicial
    When preencho email e senha válidos
    And clico em entrar
    Then o login é realizado com sucesso

  Scenario: Cadastro de produto
    Given que acesso a página inicial
    And estou logado no sistema
    When seleciono cadastro de produtos
    And preencho os campos do produto
    Then o produto é cadastrado com sucesso

Feature: Cadastro e login por API

  Scenario: Cadastrar usuário via API com sucesso
    Given cadastro um usuário válido pela API
    Then o contrato do usuário deve estar válido

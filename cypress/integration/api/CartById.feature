Feature: Consulta de carrinho por ID

  Scenario: Buscar carrinho existente
    Given que desejo buscar um carrinho pelo ID
    When informo o ID do carrinho
    Then o carrinho é retornado com sucesso

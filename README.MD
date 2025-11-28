# Automação Front-end & API – Cypress + BDD

## Tecnologias
- Cypress + Cucumber (BDD)  
- JavaScript + Page Objects / Service Objects  
- Fixtures & contratos JSON (AJV / JSON‑Schema)  

## Estrutura resumida

cypress/
├ fixtures/ ← dados de teste & schemas
├ support/ ← pages, elements, services, steps
└ integration/ ← features BDD (.feature)


## Testes automatizados
| Tipo       | Funcionalidades                                            |
|------------|------------------------------------------------------------|
| Front-end  | Cadastro, login, CRUD de produtos, validações visuais     |
| API        | Usuário, Produto, Carrinho – status, body e contrato JSON |

## Como executar
### Local
- Interface interativa:  
```bash
npx cypress open
npx cypress run

baseUrl: "https://front.serverest.dev",
env: {
  urlAPI: "https://serverest.dev",
  token: ""
}
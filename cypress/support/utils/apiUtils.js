const Ajv = require("ajv");
const addFormats = require("ajv-formats");

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

function validarSchema(schema, dados) {
  const validate = ajv.compile(schema);
  const valido = validate(dados);

  if (!valido) {
    cy.log("Erros no schema:", JSON.stringify(validate.errors, null, 2));
    throw new Error("Schema inválido");
  }

  expect(valido).to.be.true;
}

module.exports = { validarSchema };

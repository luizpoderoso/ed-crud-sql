import sql from "./postgres.js";

const criar = async (tabela, campos, valores) => {
  let novo = {};

  for (let i = 0; i < campos.length; i++) {
    novo[campos[i]] = valores[i];
  }

  return sql`INSERT INTO universidade.${sql(tabela)} ${sql(novo, ...campos)}`;
};

const buscar = async (tabela) =>
  await sql`SELECT * FROM universidade.${sql(tabela)}`;

const atualizar = async (id, tabela, campos, valores, campoId = "id") => {
  let novo = {};
  let camposValidos = [];

  for (let i = 0; i < campos.length; i++) {
    if (valores[i] !== undefined) {
      novo[campos[i]] = valores[i];
      camposValidos.push(campos[i]);
    }
  }

  if (camposValidos.length === 0) return null;

  return await sql`UPDATE 
      universidade.${sql(tabela)} 
      SET ${sql(novo, ...camposValidos)}
      WHERE ${sql(campoId)} = ${id}`;
};

const deletar = async (id, tabela, campoId) =>
  sql`DELETE FROM universidade.${sql(tabela)} WHERE ${sql(campoId)} = ${id}`;

export default {
  criar,
  buscar,
  atualizar,
  deletar,
};

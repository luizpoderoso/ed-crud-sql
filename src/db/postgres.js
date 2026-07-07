import postgres from "postgres";

const uri = process.env.DATABASE_URL;
let sql;

try {
  sql = postgres(uri);

  await sql`
    SELECT setval(
      pg_get_serial_sequence('universidade.curso', 'idcurso'),
      COALESCE(max(idcurso), 1)
    ) FROM universidade.curso;
  `;

  await sql`
    SELECT setval(
      pg_get_serial_sequence('universidade.vinculo', 'idvinculo'),
      COALESCE(max(idvinculo), 1)
    ) FROM universidade.vinculo;
  `;

  console.log("ID Sequêncial das tabelas sincronizado.");
} catch (error) {
  console.error("Erro ao conectar com postgres:", error);
}

export default sql;

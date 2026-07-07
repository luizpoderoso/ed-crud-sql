export const sincronizarSequencias = async (sql) => {
  try {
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
    console.error("Erro ao sincronizar sequências:", error);
  }
};

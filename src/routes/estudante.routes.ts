import crud from "../db/index.js";
import type { FastifyInstance, FastifyPluginOptions } from "fastify";

interface CriarRequest {
  mat_estudante: string;
  cpf: number;
  mc: number;
  ano_ingresso: number;
}

interface AtualizarRequest {
  mat_estudante: string | undefined;
  cpf: number | undefined;
  mc: number | undefined;
  ano_ingresso: number | undefined;
}

async function estudanteRoutes(
  fastify: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastify.post("/estudante", async (request, _reply) => {
    const campos = Object.keys(request.body as CriarRequest);
    const valores = Object.values(request.body as CriarRequest);

    await crud.criar("estudante", campos, valores);

    return { message: "Estudante criado com sucesso." };
  });

  fastify.get("/estudante", async (_request, _reply) => {
    return await crud.buscar("estudante");
  });

  fastify.patch("/estudante/:id", async (request, _reply) => {
    const { id } = request.params as { id: number };

    const campos = Object.keys(request.body as AtualizarRequest);
    const valores = Object.values(request.body as AtualizarRequest);

    await crud.atualizar(id, "estudante", campos, valores, "mat_estudante");

    if (campos.length === 0) {
      return { message: "Nenhum dado enviado para atualização." };
    }

    return { message: "Estudante atualizado com sucesso." };
  });

  fastify.delete("/estudante/:id", async (request, _reply) => {
    const { id } = request.params as { id: number };

    await crud.deletar(id, "estudante", "mat_estudante");
    return { message: "Estudante deletado com sucesso." };
  });
}

export default estudanteRoutes;

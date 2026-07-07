import crud from "../db/index.js";
import type { FastifyInstance, FastifyPluginOptions } from "fastify";

interface CriarRequest {
  mat_estudante: string;
  curso: number;
  status: string;
}

interface AtualizarRequest {
  mat_estudante: number | undefined;
  curso: number | undefined;
  status: string | undefined;
}

async function vinculoRoutes(
  fastify: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastify.post("/vinculo", async (request, _reply) => {
    const campos = Object.keys(request.body as CriarRequest);
    const valores = Object.values(request.body as CriarRequest);

    await crud.criar("vinculo", campos, valores);

    return { message: "Vínculo criado com sucesso." };
  });

  fastify.get("/vinculo", async (_request, _reply) => {
    return await crud.buscar("vinculo");
  });

  fastify.patch("/vinculo/:id", async (request, _reply) => {
    const { id } = request.params as { id: number };

    const campos = Object.keys(request.body as AtualizarRequest);
    const valores = Object.values(request.body as AtualizarRequest);

    await crud.atualizar(id, "vinculo", campos, valores, "idvinculo");

    if (campos.length === 0) {
      return { message: "Nenhum dado enviado para atualização." };
    }

    return { message: "Vínculo atualizado com sucesso." };
  });

  fastify.delete("/vinculo/:id", async (request, _reply) => {
    const { id } = request.params as { id: number };

    await crud.deletar(id, "vinculo", "idvinculo");
    return { message: "Vínculo deletado com sucesso." };
  });
}

export default vinculoRoutes;

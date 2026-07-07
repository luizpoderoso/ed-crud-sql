import crud from "../db/index.js";
import type { FastifyInstance, FastifyPluginOptions } from "fastify";

interface CriarRequest {
  nome: string;
  grau: string;
  turno: string;
  campus: string;
  nivel: string;
}

interface AtualizarRequest {
  nome: string | undefined;
  grau: string | undefined;
  turno: string | undefined;
  campus: string | undefined;
  nivel: string | undefined;
}

async function cursoRoutes(
  fastify: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastify.post("/curso", async (request, _reply) => {
    const campos = Object.keys(request.body as CriarRequest);
    const valores = Object.values(request.body as CriarRequest);

    await crud.criar("curso", campos, valores);

    return { message: "Curso criado com sucesso." };
  });

  fastify.get("/curso", async (_request, _reply) => {
    return await crud.buscar("curso");
  });

  fastify.patch("/curso/:id", async (request, _reply) => {
    const { id } = request.params as { id: number };
    
    const campos = Object.keys(request.body as AtualizarRequest);
    const valores = Object.values(request.body as AtualizarRequest);

    await crud.atualizar(id, "curso", campos, valores, "idcurso");

    if (campos.length === 0) {
      return { message: "Nenhum dado enviado para atualização." };
    }

    return { message: "Curso atualizado com sucesso." }
  });

  fastify.delete("/curso/:id", async (request, _reply) => {
    const { id } = request.params as { id: number };
    
    await crud.deletar(id, "curso", "idcurso");
    return { message: "Curso deletado com sucesso." }
  });
}

export default cursoRoutes;

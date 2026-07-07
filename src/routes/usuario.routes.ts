import crud from "../db/index.js";
import type { FastifyInstance, FastifyPluginOptions } from "fastify";

interface CriarRequest {
  cpf: number;
  nome: string;
  data_nascimento: string;
  email: string | string[] | undefined;
  telefone: string | string[] | undefined;
  login: string;
  senha: string;
}

interface AtualizarRequest {
  cpf: number | undefined;
  nome: string | undefined;
  data_nascimento: string | undefined;
  email: string | string[] | undefined;
  telefone: string | string[] | undefined;
  login: string | undefined;
  senha: string | undefined;
}

function normalizarArrays(body: any) {
  const payload = { ...body };

  if (payload.email !== undefined && !Array.isArray(payload.email)) {
    payload.email = [payload.email];
  }
  if (payload.telefone !== undefined && !Array.isArray(payload.telefone)) {
    payload.telefone = [payload.telefone];
  }

  return payload;
}

async function usuarioRoutes(
  fastify: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastify.post("/usuario", async (request, _reply) => {
    const payload = normalizarArrays(request.body as CriarRequest);

    const campos = Object.keys(payload);
    const valores = Object.values(payload);

    await crud.criar("usuario", campos, valores);

    return { message: "Usuário criado com sucesso." };
  });

  fastify.get("/usuario", async (_request, _reply) => {
    return await crud.buscar("usuario");
  });

  fastify.patch("/usuario/:id", async (request, _reply) => {
    const { id } = request.params as { id: number };

    const payload = normalizarArrays(request.body as AtualizarRequest);

    const campos = Object.keys(payload);
    const valores = Object.values(payload);

    if (campos.length === 0) {
      return { message: "Nenhum dado enviado para atualização." };
    }

    await crud.atualizar(id, "usuario", campos, valores, "cpf");

    return { message: "Usuário atualizado com sucesso." };
  });

  fastify.delete("/usuario/:id", async (request, _reply) => {
    const { id } = request.params as { id: number };

    await crud.deletar(id, "usuario", "cpf");
    
    return { message: "Usuário deletado com sucesso." };
  });
}

export default usuarioRoutes;
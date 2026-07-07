import Fastify from "fastify";
import { cursoRoutes, estudanteRoutes, usuarioRoutes, vinculoRoutes } from "./routes/index.ts";

const fastify = Fastify({
  logger: true,
});

fastify.register(cursoRoutes, { prefix: "/api" });
fastify.register(vinculoRoutes, { prefix: "/api" });
fastify.register(estudanteRoutes, { prefix: "/api" });
fastify.register(usuarioRoutes, { prefix: "/api" });

fastify.listen({ port: 3000 });

import Fastify, { type FastifyInstance } from "fastify";

type Environment = "development" | "production" | "test";

const envToLogger: Record<Environment, boolean | object> = {
  development: {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname",
      },
    },
  },
  production: true,
  test: false,
};

export function buildFastify(): FastifyInstance {
  const fastify = Fastify({
    logger: envToLogger[process.env.NODE_ENV as Environment] ?? true,
  });

  fastify.get("/health", async () => {
    return { status: "ok" };
  });

  return fastify;
}

import Fastify, { type FastifyInstance } from "fastify";
import type { Env } from "./config/env.js";

const envToLogger: Record<Env["NODE_ENV"], boolean | object> = {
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

export function buildFastify(env: Env): FastifyInstance {
  const fastify = Fastify({
    logger: envToLogger[env.NODE_ENV],
  });

  fastify.get("/health", async () => {
    return { status: "ok" };
  });

  return fastify;
}

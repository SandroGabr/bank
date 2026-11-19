import { buildFastify } from "./app.js";
import { env } from "./config/env.js";

const fastify = buildFastify(env);

let isShuttingDown = false;

const shutdown = async (signal: NodeJS.Signals) => {
  if (isShuttingDown) {
    fastify.log.warn("Received second signal. Forcing shutdown immediately.");
    process.exit(1);
  }

  isShuttingDown = true;

  fastify.log.info(`Received ${signal}. Shutting down gracefully...`);

  const timeout = setTimeout(() => {
    fastify.log.error("Server shutdown timed out. Forcing exit.");
    process.exit(1);
  }, 8000);

  timeout.unref();

  try {
    await fastify.close();

    clearTimeout(timeout);

    fastify.log.info("Server shutdown complete.");
    process.exit(0);
  } catch (err) {
    clearTimeout(timeout);

    fastify.log.error(err, "Server shutdown failed.");
    process.exit(1);
  }
};

// Register signal handlers before starting the server.
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

// Start the server.
const start = async () => {
  await fastify.listen({ port: env.PORT, host: env.HOST });
};

start().catch((err) => {
  fastify.log.error(err, "Server startup failed.");
  process.exit(1);
});

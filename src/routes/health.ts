import type { FastifyPluginAsync } from "fastify";

const healthPlugin: FastifyPluginAsync = async (fastify) => {
  fastify.get("/health", async () => {
    return {
      healthy: true,
      message: "Service is healthy",
    };
  });
  fastify.get("/health/db", async (request, reply) => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    try {
      const healthy = fastify.prisma.$queryRaw`SELECT 1`;
      const failed = new Promise((_, reject) => {
        timeout = setTimeout(() => {
          reject(new Error("Database health check timed out"));
        }, 3000);
      });
      await Promise.race([healthy, failed]);
      return {
        healthy: true,
        message: "Database connection is healthy",
      };
    } catch (error) {
      request.log.error({ err: error }, "Database health check failed");
      reply.code(503);
      return {
        healthy: false,
        message: "Database connection is unavailable",
      };
    } finally {
      if (timeout) {
        clearTimeout(timeout);
      }
    }
  });
};

export default healthPlugin;

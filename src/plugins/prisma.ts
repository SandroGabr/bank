import fp from "fastify-plugin";
import type { FastifyPluginAsync } from "fastify";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

interface PrismaPluginOptions {
  databaseUrl: string;
}

const prismaPlugin: FastifyPluginAsync<PrismaPluginOptions> = async (
  fastify,
  options,
) => {
  const adapter = new PrismaPg({
    connectionString: options.databaseUrl,
  });
  const prisma = new PrismaClient({ adapter });
  fastify.decorate("prisma", prisma);
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (error) {
    await prisma.$disconnect();
    throw error;
  }
  fastify.addHook("onClose", async () => {
    await prisma.$disconnect();
  });
};

export default fp(prismaPlugin);

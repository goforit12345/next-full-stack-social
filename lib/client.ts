import { PrismaClient } from "@prisma/client";
import { withAccelerate } from "@prisma/extension-accelerate";

// ✅ 这里不要用原始 PrismaClient，而是让类型自动推断 $extends 的返回类型
const globalForPrisma = globalThis as unknown as { prisma?: ReturnType<typeof makePrisma> };

function makePrisma() {
  return new PrismaClient().$extends(withAccelerate());
}

// 如果已有 prisma 就用它，否则新建
export const prisma = globalForPrisma.prisma ?? makePrisma();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

import { PrismaClient } from "@/app/generated/prisma";

// 1. globalThis (或 global) 是一个不会被热重载清除的对象
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// 2. 检查全局对象上是否已经存在实例
export const prisma =
  globalForPrisma.prisma || new PrismaClient(); // 如果没有，就创建一个

// 3. 在开发环境下，将新创建的实例挂载到全局对象上
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma; 
// 这样在下一次热重载时，代码就不会再创建新的实例了

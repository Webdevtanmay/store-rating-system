const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.$queryRaw`SHOW TRIGGERS`;
  console.log("DATABASE TRIGGERS FOUND:");
  console.log(JSON.stringify(result, null, 2));
}
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.$queryRaw`DESCRIBE User`;
  console.log("USER TABLE SCHEMA:");
  console.log(JSON.stringify(result, null, 2));
}
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

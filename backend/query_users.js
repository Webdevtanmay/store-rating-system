const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany();
  console.log("AUDITING USER HASHES:");
  for (const u of users) {
    console.log(`ID: ${u.id} | Name: ${u.name} | Email: ${u.email} | Hash: ${u.password} | Role: ${u.role}`);
  }
}
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

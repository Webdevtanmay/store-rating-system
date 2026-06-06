const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcryptjs");

async function main() {
  const email = "integration_test@gmail.com";
  
  // Clean up
  await prisma.user.deleteMany({ where: { email } });

  // Create
  const password = "Password123!";
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log("Plaintext Password:", password);
  console.log("Generated Hash:", hashedPassword);

  const user = await prisma.user.create({
    data: {
      name: "Integration Test User Long Name",
      email,
      password: hashedPassword,
      address: "123 Integration Test Lane",
      role: "USER"
    }
  });

  console.log("Created user in DB. Hash stored:", user.password);

  // Retrieve and compare
  const retrievedUser = await prisma.user.findUnique({ where: { email } });
  const isMatch = await bcrypt.compare(password, retrievedUser.password);
  console.log("Match check with original password:", isMatch);
  
  // Delete test user
  await prisma.user.deleteMany({ where: { email } });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

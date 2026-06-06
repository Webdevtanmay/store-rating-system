const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcryptjs");

const candidatePasswords = [
  "Admin123!",
  "Admin@123",
  "Admin#123",
  "Password123!",
  "Password@123",
  "Password#123",
  "Owner123!",
  "Owner@123",
  "Owner#123",
  "User123!",
  "User@123",
  "User#123",
  "Tanmay123!",
  "Tanmay@123",
  "Tanmay#123",
  "admin",
  "admin123",
  "password",
  "password123",
  "owner123",
  "user123"
];

async function main() {
  const users = await prisma.user.findMany();
  console.log("Checking candidate passwords against user hashes:");
  
  for (const u of users) {
    let matched = false;
    for (const p of candidatePasswords) {
      const isMatch = await bcrypt.compare(p, u.password);
      if (isMatch) {
        console.log(`MATCH FOUND: User ID: ${u.id} (${u.email}) is using password: "${p}"`);
        matched = true;
        break;
      }
    }
    if (!matched) {
      console.log(`NO MATCH for User ID: ${u.id} (${u.email}) with candidates.`);
    }
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

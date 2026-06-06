const bcrypt = require("bcryptjs");
const hash = "$2b$10$k7y/PNhm2MiQdJIHcvgu8eC4X5ITzsL3P97DN/kMbl5OqauP39Cc.";

const candidates = [
  "TANMAY@123",
  "TANMAY123!",
  "TANMAY@123!",
  "BODKHE@123",
  "BODKHE123!",
  "BODKHE@123!",
  "Tanmay1@gmail.com",
  "tanmay1@gmail.com",
  "Tanmay1@123",
  "Tanmay1@123!",
  "Tanmay@123!",
  "TanmayAjinathBodkhe@123",
  "TanmayAjinathBodkhe123!",
  "Tanmay@2026",
  "Tanmay@2025",
  "Tanmay@2024",
  "Tanmay@2023",
  "Tanmay@2022",
  "Tanmay@2021",
  "Tanmay@2020",
  "TanmayAjinath@123",
  "TanmayAjinath123!",
  "TanmayAjinath@123!",
  "tanmay1",
  "Tanmay1",
  "TANMAY1"
];

async function main() {
  console.log("Checking User 4 with specific capitalized candidates...");
  for (const p of candidates) {
    const isMatch = await bcrypt.compare(p, hash);
    if (isMatch) {
      console.log(`MATCH FOUND: User 4 is using password: "${p}"`);
      return;
    }
  }
  console.log("Still no match for User 4.");
}
main();

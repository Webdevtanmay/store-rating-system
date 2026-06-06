const bcrypt = require("bcryptjs");
const hash = "$2b$10$k7y/PNhm2MiQdJIHcvgu8eC4X5ITzsL3P97DN/kMbl5OqauP39Cc.";

const prefixes = ["Tanmay", "tanmay", "Admin", "admin", "User", "user", "Owner", "owner", "Password", "password"];
const separators = ["@", "#", "$", "!", "_", "", "1", "123"];
const suffixes = ["123", "1", "12", "1234", "!", "@", "#", "$", "2026", "2025"];

async function main() {
  const candidates = new Set();
  for (const pre of prefixes) {
    for (const sep of separators) {
      for (const suf of suffixes) {
        candidates.add(`${pre}${sep}${suf}`);
        candidates.add(`${pre}${suf}${sep}`);
      }
    }
  }

  console.log(`Testing ${candidates.size} candidate passwords against User 4's hash...`);
  for (const p of candidates) {
    const isMatch = await bcrypt.compare(p, hash);
    if (isMatch) {
      console.log(`MATCH FOUND for User 4: "${p}"`);
      return;
    }
  }
  console.log("No match found for User 4.");
}
main();

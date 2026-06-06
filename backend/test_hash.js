const bcrypt = require("bcryptjs");

async function main() {
  const password = "Tanmay@123";
  const hash = await bcrypt.hash(password, 10);
  console.log("Original Hash:  $2b$10$dbRTDU4Jtv/9.psAoQt8yer5mBwUtc3p0QpHaf4S3YC2wdLoELFeG");
  console.log("Generated Hash:", hash);
  const match = await bcrypt.compare(password, "$2b$10$dbRTDU4Jtv/9.psAoQt8yer5mBwUtc3p0QpHaf4S3YC2wdLoELFeG");
  console.log("Matches original hash:", match);
  const matchGenerated = await bcrypt.compare(password, hash);
  console.log("Matches generated hash:", matchGenerated);
}
main();

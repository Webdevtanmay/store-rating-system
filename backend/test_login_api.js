async function main() {
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: "tanmay@gmail.com",
        password: "Tanmay@123"
      })
    });
    const data = await res.json();
    console.log("LOGIN API STATUS:", res.status);
    console.log("LOGIN API RESPONSE:");
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("LOGIN API FAILED:", error.message);
  }
}
main();

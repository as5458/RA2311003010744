// Run this ONCE to register and obtain clientID + clientSecret.
// Save the output safely — you cannot retrieve them again.
// Usage: node register.js

const REG_URL = "http://20.207.122.201/evaluation-service/register";

const body = {
  email: "as5458@srmist.edu.in", // <-- change
  name: "Ankit Sengupta",                   // <-- change
  mobileNo: "9432273808",                   // <-- change
  githubUsername: "as5458",   // <-- change (just username, not URL)
  rollNo: "RA2311003010744",                 // <-- change (use as repo name too)
  accessCode: "QkbpxH"      // <-- change (from the email you received)
};

(async () => {
  try {
    const res = await fetch(REG_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    console.log("=== SAVE THIS SECURELY — CANNOT BE RETRIEVED AGAIN ===");
    console.log(JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Registration failed:", err);
  }
})();

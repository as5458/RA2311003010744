// Run AFTER successful registration to obtain a Bearer access_token.
// Usage: node getToken.js

const AUTH_URL = "http://20.207.122.201/evaluation-service/auth";

const body = {
  email: "as5458@srmist.edu.in",
  name: "Ankit Sengupta",
  rollNo: "RA2311003010744",
  accessCode: "QkbpxH",
  clientID: "4e9d5224-50ee-4151-bd23-e0f3185d239c",
  clientSecret: "rqbRKyfscBDWzPHe"
};

(async () => {
  try {
    const res = await fetch(AUTH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    console.log("Token response:");
    console.log(JSON.stringify(data, null, 2));
    console.log("\nUse:  Authorization: Bearer <access_token>");
  } catch (err) {
    console.error("Auth failed:", err);
  }
})();

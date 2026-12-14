import "dotenv/config";
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET is missing or too short (at least 32 characters).");
  process.exit(1);
}

async function waitForDb(attempts = 10, delayMs = 3000) {
  for (let i = 1; i <= attempts; i++) {
    try {
      await pool.query("SELECT 1");
      console.log("Connected to MariaDB");
      return;
    } catch (err) {
      console.log(`Database not available (${i}/${attempts}): ${err.message || err.code}`);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  console.error("Cannot connect to the database.");
  process.exit(1);
}

await waitForDb();

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});

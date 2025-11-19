import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "postgres",
  password: "postgres@12345",
  port: 5432,
});

// Quick check
pool
  .connect()
  .then(() => console.log("🔥 Connected to Postgres successfully"))
  .catch((err) => console.error("❌ Postgres connection error:", err));

export default pool;

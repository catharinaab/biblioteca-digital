import pg from "pg";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
    throw new Error("A variável DATABASE_URL não foi configurada no .env.");
}

const db = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === "production"
        ? { rejectUnauthorized: false }
        : false
});

export default db;

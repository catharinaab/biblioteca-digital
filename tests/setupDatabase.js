import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import db from "../src/config/database.js";

const testsDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(testsDir, "..");

const schemaPath = resolve(
    projectRoot,
    "database",
    "schema.postgres.sql"
);

const schema = await readFile(schemaPath, "utf-8");

// Reiniciar as tabelas do banco de testes
await db.query(`
    DROP TABLE IF EXISTS livros CASCADE;
    DROP TABLE IF EXISTS autores CASCADE;
    DROP TABLE IF EXISTS usuarios CASCADE;
`);

// Criar novamente a estrutura do banco
await db.query(schema);

console.log("Banco de testes PostgreSQL preparado!");

afterAll(async () => {
    await db.end();
});

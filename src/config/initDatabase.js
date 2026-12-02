import db from "./database.js";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(
    dirname(fileURLToPath(import.meta.url)),
    "../.."
);

async function inicializarBanco() {
    try {
        // Lendo os arquivos SQL do PostgreSQL
        const schema = readFileSync(
            resolve(projectRoot, "database/schema.postgres.sql"),
            "utf-8"
        );

        const seed = readFileSync(
            resolve(projectRoot, "database/seed.postgres.sql"),
            "utf-8"
        );

        // Criando as tabelas
        await db.query(schema);

        console.log("Estrutura do banco de dados criada/verificada!");

        // Verificando a quantidade de autores
        const resultado = await db.query(
            "SELECT COUNT(*) AS total FROM autores"
        );

        const totalAutores = Number(resultado.rows[0].total);

        // Inserindo dados somente se o banco estiver vazio
        if (totalAutores === 0) {
            await db.query(seed);
            console.log("Dados de exemplo inseridos!");
        } else {
            console.log("O banco já possui dados. Seed ignorado.");
        }

        // Conferindo os registros
        const autores = await db.query(
            "SELECT * FROM autores ORDER BY id"
        );

        const livros = await db.query(
            "SELECT * FROM livros ORDER BY id"
        );

        console.log("Autores cadastrados:", autores.rows.length);
        console.log("Livros cadastrados:", livros.rows.length);

        console.log("Banco de dados inicializado com sucesso!");

    } catch (error) {
        console.error("Erro ao inicializar o banco:", error.message);
        process.exitCode = 1;

    } finally {
        await db.end();
    }
}

await inicializarBanco();

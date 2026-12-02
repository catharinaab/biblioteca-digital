import db from "../config/database.js";

// Busca um usuário pelo e-mail.
// Inclui o hash da senha, necessário para validar o login.
export async function buscarPorEmail(email) {
    const resultado = await db.query(
        `SELECT id, nome, email, senha_hash, perfil
         FROM usuarios
         WHERE LOWER(email) = LOWER($1)`,
        [email]
    );

    return resultado.rows[0];
}

// Busca um usuário pelo ID.
// Não retorna o hash da senha.
export async function buscarPorId(id) {
    const resultado = await db.query(
        `SELECT id, nome, email, perfil, criado_em
         FROM usuarios
         WHERE id = $1`,
        [id]
    );

    return resultado.rows[0];
}

// Cadastra um novo usuário.
export async function criar({ nome, email, senhaHash }) {
    const resultado = await db.query(
        `INSERT INTO usuarios (nome, email, senha_hash)
         VALUES ($1, $2, $3)
         RETURNING id, nome, email, perfil, criado_em`,
        [nome, email, senhaHash]
    );

    return resultado.rows[0];
}

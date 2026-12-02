import db from "../config/database.js";

// Listar autores.
// Administrador: todos os autores.
// Usuário comum: somente seus autores.
export async function listarAutores(usuarioId = null) {
    if (usuarioId === null) {
        const resultado = await db.query(
            "SELECT * FROM autores ORDER BY id"
        );

        return resultado.rows;
    }

    const resultado = await db.query(
        "SELECT * FROM autores WHERE usuario_id = $1 ORDER BY id",
        [usuarioId]
    );

    return resultado.rows;
}

// Buscar um autor pelo ID
export async function buscarAutorPorId(id) {
    const resultado = await db.query(
        "SELECT * FROM autores WHERE id = $1",
        [id]
    );

    return resultado.rows[0];
}

// Cadastrar autor vinculado ao usuário
export async function criarAutor(autor) {
    const resultado = await db.query(
        `INSERT INTO autores
        (nome, nacionalidade, ano_nascimento, usuario_id)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [
            autor.nome,
            autor.nacionalidade,
            autor.ano_nascimento,
            autor.usuario_id
        ]
    );

    return resultado.rows[0];
}

// Atualizar autor
export async function atualizarAutor(id, autor, usuarioId = null) {
    if (usuarioId === null) {
        return db.query(
            `UPDATE autores
             SET nome = $1, nacionalidade = $2, ano_nascimento = $3
             WHERE id = $4`,
            [
                autor.nome,
                autor.nacionalidade,
                autor.ano_nascimento,
                id
            ]
        );
    }

    return db.query(
        `UPDATE autores
         SET nome = $1, nacionalidade = $2, ano_nascimento = $3
         WHERE id = $4 AND usuario_id = $5`,
        [
            autor.nome,
            autor.nacionalidade,
            autor.ano_nascimento,
            id,
            usuarioId
        ]
    );
}

// Verificar se o autor possui livros
export async function possuiLivros(id) {
    const resultado = await db.query(
        "SELECT COUNT(*)::int AS total FROM livros WHERE autor_id = $1",
        [id]
    );

    return resultado.rows[0].total > 0;
}

// Excluir autor
export async function excluirAutor(id, usuarioId = null) {
    if (usuarioId === null) {
        return db.query(
            "DELETE FROM autores WHERE id = $1",
            [id]
        );
    }

    return db.query(
        "DELETE FROM autores WHERE id = $1 AND usuario_id = $2",
        [id, usuarioId]
    );
}

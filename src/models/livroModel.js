import db from "../config/database.js";

// Listar livros.
// Administrador: todos os livros.
// Usuário comum: somente seus livros.
export async function listarLivros(usuarioId = null) {
    if (usuarioId === null) {
        const resultado = await db.query(`
            SELECT
                livros.*,
                autores.nome AS autor_nome
            FROM livros
            INNER JOIN autores
                ON livros.autor_id = autores.id
            ORDER BY livros.id
        `);

        return resultado.rows;
    }

    const resultado = await db.query(`
        SELECT
            livros.*,
            autores.nome AS autor_nome
        FROM livros
        INNER JOIN autores
            ON livros.autor_id = autores.id
        WHERE livros.usuario_id = $1
        ORDER BY livros.id
    `, [usuarioId]);

    return resultado.rows;
}

// Buscar livro pelo ID
export async function buscarLivroPorId(id) {
    const resultado = await db.query(`
        SELECT
            livros.*,
            autores.nome AS autor_nome
        FROM livros
        INNER JOIN autores
            ON livros.autor_id = autores.id
        WHERE livros.id = $1
    `, [id]);

    return resultado.rows[0];
}

// Cadastrar livro vinculado ao usuário
export async function criarLivro(livro) {
    const resultado = await db.query(
        `INSERT INTO livros
        (titulo, ano_publicacao, genero, autor_id, usuario_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [
            livro.titulo,
            livro.ano_publicacao,
            livro.genero,
            livro.autor_id,
            livro.usuario_id
        ]
    );

    return buscarLivroPorId(resultado.rows[0].id);
}

// Atualizar livro
export async function atualizarLivro(id, livro, usuarioId = null) {
    if (usuarioId === null) {
        return db.query(
            `UPDATE livros
             SET titulo = $1,
                 ano_publicacao = $2,
                 genero = $3,
                 autor_id = $4
             WHERE id = $5`,
            [
                livro.titulo,
                livro.ano_publicacao,
                livro.genero,
                livro.autor_id,
                id
            ]
        );
    }

    return db.query(
        `UPDATE livros
         SET titulo = $1,
             ano_publicacao = $2,
             genero = $3,
             autor_id = $4
         WHERE id = $5 AND usuario_id = $6`,
        [
            livro.titulo,
            livro.ano_publicacao,
            livro.genero,
            livro.autor_id,
            id,
            usuarioId
        ]
    );
}

// Excluir livro
export async function excluirLivro(id, usuarioId = null) {
    if (usuarioId === null) {
        return db.query(
            "DELETE FROM livros WHERE id = $1",
            [id]
        );
    }

    return db.query(
        "DELETE FROM livros WHERE id = $1 AND usuario_id = $2",
        [id, usuarioId]
    );
}

// Listar livros de um autor específico
export async function listarLivrosPorAutor(autorId, usuarioId = null) {
    if (usuarioId === null) {
        const resultado = await db.query(`
            SELECT
                livros.*,
                autores.nome AS autor_nome
            FROM livros
            INNER JOIN autores
                ON livros.autor_id = autores.id
            WHERE livros.autor_id = $1
            ORDER BY livros.id
        `, [autorId]);

        return resultado.rows;
    }

    const resultado = await db.query(`
        SELECT
            livros.*,
            autores.nome AS autor_nome
        FROM livros
        INNER JOIN autores
            ON livros.autor_id = autores.id
        WHERE livros.autor_id = $1
          AND livros.usuario_id = $2
        ORDER BY livros.id
    `, [autorId, usuarioId]);

    return resultado.rows;
}

// Filtrar livros por gênero
export async function filtrarLivrosPorGenero(genero, usuarioId = null) {
    if (usuarioId === null) {
        const resultado = await db.query(`
            SELECT
                livros.*,
                autores.nome AS autor_nome
            FROM livros
            INNER JOIN autores
                ON livros.autor_id = autores.id
            WHERE LOWER(livros.genero) = LOWER($1)
            ORDER BY livros.id
        `, [genero]);

        return resultado.rows;
    }

    const resultado = await db.query(`
        SELECT
            livros.*,
            autores.nome AS autor_nome
        FROM livros
        INNER JOIN autores
            ON livros.autor_id = autores.id
        WHERE LOWER(livros.genero) = LOWER($1)
          AND livros.usuario_id = $2
        ORDER BY livros.id
    `, [genero, usuarioId]);

    return resultado.rows;
}

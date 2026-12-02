-- Inserindo autores
INSERT INTO autores (nome, nacionalidade, ano_nascimento)
VALUES
    ('Machado de Assis', 'Brasileira', 1839),
    ('Clarice Lispector', 'Brasileira', 1920),
    ('George Orwell', 'Britânica', 1903),
    ('J.K. Rowling', 'Britânica', 1965);


-- Inserindo livros relacionados aos autores pelo nome
INSERT INTO livros (titulo, ano_publicacao, genero, autor_id)
SELECT dados.titulo, dados.ano_publicacao, dados.genero, autores.id
FROM (VALUES
    ('Dom Casmurro', 1899, 'Romance', 'Machado de Assis'),
    ('Memórias Póstumas de Brás Cubas', 1881, 'Romance', 'Machado de Assis'),
    ('A Hora da Estrela', 1977, 'Romance', 'Clarice Lispector'),
    ('Laços de Família', 1960, 'Contos', 'Clarice Lispector'),
    ('1984', 1949, 'Ficção distópica', 'George Orwell'),
    ('A Revolução dos Bichos', 1945, 'Sátira', 'George Orwell'),
    ('Harry Potter e a Pedra Filosofal', 1997, 'Fantasia', 'J.K. Rowling'),
    ('Harry Potter e a Câmara Secreta', 1998, 'Fantasia', 'J.K. Rowling')
) AS dados(titulo, ano_publicacao, genero, autor_nome)
INNER JOIN autores
    ON autores.nome = dados.autor_nome;

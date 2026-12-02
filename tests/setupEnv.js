if (!process.env.TEST_DATABASE_URL) {
    throw new Error(
        "A variável TEST_DATABASE_URL não foi configurada no .env."
    );
}

if (process.env.TEST_DATABASE_URL === process.env.DATABASE_URL) {
    throw new Error(
        "O banco de testes não pode ser o mesmo banco da aplicação."
    );
}

// Utilizar o banco exclusivo de testes
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;


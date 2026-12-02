# 📚 Biblioteca Digital

Aplicação web desenvolvida como parte da disciplina de **Desenvolvimento de Aplicações Web II**, com o objetivo de gerenciar usuários, autores e livros por meio de uma API REST e de uma interface web.

O projeto foi desenvolvido em etapas, contemplando operações CRUD, relacionamento entre entidades, autenticação, autorização, mecanismos de segurança, integração com banco de dados PostgreSQL e desenvolvimento de uma interface utilizando React.

A aplicação permite que usuários realizem cadastro e login, visualizem seus livros, cadastrem novos registros e excluam seus próprios livros. O acesso aos recursos é controlado por autenticação JWT e permissões de usuário.

## 🌐 Aplicação publicada

- **Frontend:** https://biblioteca-digital-frontend-ivory.vercel.app
- **API:** https://biblioteca-digital-7yni.onrender.com

## 🚀 Tecnologias utilizadas

### Backend
- **Node.js** — Ambiente de execução JavaScript.
- **Express** — Framework para criação da API REST.
- **PostgreSQL** — Banco de dados relacional.
- **pg** — Driver de conexão com PostgreSQL.
- **bcrypt** — Proteção de senhas por meio de hash.
- **jsonwebtoken (JWT)** — Autenticação baseada em tokens.
- **Helmet** — Proteção de cabeçalhos HTTP.
- **CORS** — Controle de acesso entre origens.
- **express-rate-limit** — Limitação de requisições.
- **dotenv** — Gerenciamento de variáveis de ambiente.

### Frontend
- **React** — Biblioteca para construção da interface.
- **Vite** — Ferramenta de desenvolvimento e build.
- **JavaScript, HTML e CSS** — Desenvolvimento da interface e estilização.

### Testes e ferramentas
- **Jest** — Framework para testes automatizados.
- **Supertest** — Testes das requisições HTTP.
- **GitHub Actions** — Integração contínua e execução automática dos testes.
- **REST Client** — Extensão do VS Code utilizada para testar requisições HTTP.
- **Git e GitHub** — Controle de versão e hospedagem do código.

## ✨ Funcionalidades

### Backend
- Cadastro e autenticação de usuários.
- Senhas protegidas com bcrypt.
- Autenticação por JWT com validade de uma hora.
- Controle de acesso por perfil (administrador e usuário comum).
- CRUD de autores e livros.
- Relacionamento entre autores e livros.
- Controle de propriedade dos registros.
- Filtro de livros por gênero.
- Tratamento centralizado de erros.
- Proteções contra SQL Injection, acesso indevido e excesso de tentativas de login.

### Frontend
- Tela de login.
- Autenticação integrada à API.
- Armazenamento do token JWT no navegador.
- Consulta e listagem de livros.
- Cadastro de livros.
- Exclusão de livros.
- Seleção de autores no cadastro de livros.
- Persistência da sessão durante a navegação e atualização da página.
- Exibição de mensagens de erro e retorno das operações.

## 📁 Estrutura do projeto

```text
biblioteca-digital/
├── .github/
│   └── workflows/
│       └── testes.yml
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   ├── schema.postgres.sql
│   └── seed.postgres.sql
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── autorService.js
│   │   │   └── livroService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── initDatabase.js
│   │   └── criarAdmin.js
│   ├── controllers/
│   │   ├── autorController.js
│   │   ├── livroController.js
│   │   └── usuarioController.js
│   ├── middlewares/
│   │   ├── autenticar.js
│   │   ├── autorizar.js
│   │   ├── errorHandler.js
│   │   └── loginLimiter.js
│   ├── models/
│   │   ├── autorModel.js
│   │   ├── livroModel.js
│   │   └── usuarioModel.js
│   ├── routes/
│   │   ├── autorRoutes.js
│   │   ├── livroRoutes.js
│   │   └── usuarioRoutes.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── autenticacao.test.js
│   ├── propriedade.test.js
│   ├── setupDatabase.js
│   └── setupEnv.js
├── .env.example
├── .gitignore
├── jest.config.js
├── package.json
├── package-lock.json
├── usuarios.http
├── autores.http
├── livros.http
└── README.md
```

*Estrutura simplificada dos principais arquivos do projeto.*

## ⚙️ Pré-requisitos

Antes de começar, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- npm (instalado junto com o Node.js).
- [PostgreSQL](https://www.postgresql.org/) ou acesso a uma instância PostgreSQL.
- [Visual Studio Code](https://code.visualstudio.com/) (recomendado).

## 📥 Instalação

Clone o repositório:

```bash
git clone https://github.com/catharinaab/biblioteca-digital.git
```

Entre na pasta do projeto:

```bash
cd biblioteca-digital
```

Instale as dependências do backend:

```bash
npm install
```

Instale as dependências do frontend:

```bash
cd frontend
npm install
```

## 🔧 Configuração do ambiente

### Backend

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

Configure as seguintes variáveis:

```env
PORT=3000
DATABASE_URL=sua_url_de_conexao_postgresql
TEST_DATABASE_URL=sua_url_do_banco_de_testes
JWT_SECRET=sua_chave_secreta
CORS_ORIGIN=http://localhost:5173
```

- `PORT`: porta utilizada pelo servidor.
- `DATABASE_URL`: endereço de conexão com o banco de dados da aplicação.
- `TEST_DATABASE_URL`: endereço de conexão com o banco exclusivo para testes.
- `JWT_SECRET`: chave secreta utilizada para assinar e verificar os tokens JWT.
- `CORS_ORIGIN`: origem autorizada a acessar a API.

**Importante:** o banco de testes deve ser diferente do banco utilizado pela aplicação. Nunca utilize o banco de produção para executar os testes automatizados.

### Frontend

Crie um arquivo `.env` dentro da pasta `frontend`, utilizando o `.env.example` correspondente como referência.

Configure:

```env
VITE_API_URL=http://localhost:3000
```

Essa variável define o endereço da API que será utilizada pelo frontend.

**Importante:** os arquivos `.env` não devem ser enviados ao GitHub.

## 🗄️ Banco de dados

A aplicação utiliza PostgreSQL como banco de dados relacional.

O projeto possui os seguintes arquivos relacionados ao banco:

- `database/schema.postgres.sql`: criação das tabelas e definição dos relacionamentos.
- `database/seed.postgres.sql`: inserção dos dados iniciais de exemplo.
- `src/config/database.js`: configuração da conexão com PostgreSQL.
- `src/config/initDatabase.js`: inicialização da estrutura e dos dados de exemplo.

Para inicializar o banco, configure a variável `DATABASE_URL` e execute, na raiz do projeto:

```bash
npm run db:init
```

O banco utiliza três entidades principais:

- `usuarios`
- `autores`
- `livros`

## 👤 Cadastro e criação do administrador

A API possui dois perfis de acesso:

- **Administrador (`admin`):** possui permissões administrativas, podendo consultar e gerenciar registros independentemente do usuário proprietário.
- **Usuário comum (`usuario`):** pode visualizar, cadastrar, atualizar e excluir somente seus próprios autores e livros, respeitando as regras de acesso.

O cadastro público cria automaticamente usuários com o perfil `usuario`. Não é permitido escolher o perfil administrativo pela rota pública de cadastro.

### Criando uma conta administrativa

A criação do administrador é realizada por um script separado:

```text
src/config/criarAdmin.js
```

Configure temporariamente as seguintes variáveis no `.env`:

```env
ADMIN_NOME=Administrador
ADMIN_EMAIL=admin@biblioteca.com
ADMIN_SENHA=sua_senha_forte
```

Em seguida, execute:

```bash
npm run admin:create
```

O script verifica os dados, confere se o e-mail já está cadastrado, gera o hash da senha com bcrypt e cria a conta administrativa.

Após a criação, as variáveis administrativas podem ser removidas do `.env`. A conta permanece cadastrada no banco de dados.

**Importante:** não compartilhe credenciais administrativas nem envie o arquivo `.env` ao GitHub.

## ▶️ Executando a aplicação

O backend e o frontend devem ser executados separadamente.

### Backend

Na raiz do projeto:

```bash
npm run dev
```

Para iniciar em modo normal:

```bash
npm start
```

Por padrão, a API estará disponível em:

```text
http://localhost:3000
```

### Frontend

Em outro terminal, entre na pasta `frontend`:

```bash
cd frontend
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Por padrão, o frontend estará disponível em:

```text
http://localhost:5173
```

## 🔐 Autenticação e autorização

A API utiliza autenticação baseada em **JWT (JSON Web Token)**.

O processo funciona da seguinte maneira:

1. O usuário realiza o cadastro informando nome, e-mail e senha.
2. A senha é armazenada de forma protegida utilizando bcrypt.
3. O usuário realiza login com suas credenciais.
4. Após a autenticação, a API retorna um token JWT com validade de uma hora.
5. O token deve ser enviado no cabeçalho `Authorization` das requisições protegidas.

Exemplo:

```http
Authorization: Bearer SEU_TOKEN_JWT
```

### Controle de permissões

As rotas protegidas utilizam middlewares de autenticação e autorização.

- `autenticar.js`: verifica a validade do token.
- `autorizar.js`: verifica se o perfil possui permissão para acessar determinado recurso.

A API utiliza os seguintes códigos de resposta:

| Código | Descrição |
|---|---|
| 401 | Token ausente, inválido ou expirado |
| 403 | Usuário sem permissão para acessar o recurso |

### Regras de acesso

| Funcionalidade | Administrador | Usuário comum |
|---|---|---|
| Consultar perfil autenticado | Sim | Sim |
| Acessar rota administrativa | Sim | Não |
| Listar autores e livros | Todos | Próprios e registros globais permitidos |
| Consultar registros de outros usuários | Sim | Não |
| Editar registros de outros usuários | Sim | Não |
| Excluir registros de outros usuários | Sim | Não |

## 🛡️ Recursos de segurança

Foram implementados mecanismos para proteger a API:

- **bcrypt:** armazenamento de senhas por meio de hash.
- **JWT:** autenticação por tokens com expiração.
- **Autorização por perfil:** restrição de acesso conforme o tipo de usuário.
- **Controle de propriedade:** impede que usuários comuns acessem ou alterem registros de outras pessoas.
- **Consultas parametrizadas:** utilização de parâmetros nas operações com o banco de dados para reduzir riscos de SQL Injection.
- **Helmet:** configuração de cabeçalhos HTTP de segurança.
- **CORS restrito:** permite requisições somente das origens configuradas.
- **Rate limiting:** limita as tentativas de login a cinco requisições por janela de quinze minutos.

## 📌 Endpoints disponíveis

As rotas de usuários possuem regras próprias de acesso. As rotas de autores e livros exigem autenticação JWT.

### Usuários

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/usuarios/cadastro` | Cadastrar usuário |
| POST | `/usuarios/login` | Realizar login |
| GET | `/usuarios/perfil` | Consultar perfil autenticado |
| GET | `/usuarios/admin` | Acessar rota administrativa |

### Autores

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/autores` | Listar autores permitidos ao usuário |
| GET | `/autores/:id` | Buscar autor por ID |
| POST | `/autores` | Cadastrar autor |
| PUT | `/autores/:id` | Atualizar autor |
| DELETE | `/autores/:id` | Excluir autor |
| GET | `/autores/:id/livros` | Listar livros de um autor |

### Livros

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/livros` | Listar livros permitidos ao usuário |
| GET | `/livros/:id` | Buscar livro por ID |
| POST | `/livros` | Cadastrar livro |
| PUT | `/livros/:id` | Atualizar livro |
| DELETE | `/livros/:id` | Excluir livro |

### Filtros

É possível filtrar os livros pelo gênero utilizando query string:

```http
GET /livros?genero=Fantasia
```

O filtro respeita as permissões de acesso do usuário autenticado.

## 📝 Exemplos de requisições

### Cadastro de usuário

```http
POST /usuarios/cadastro
Content-Type: application/json

{
    "nome": "Usuário Teste",
    "email": "teste@biblioteca.com",
    "senha": "senha123"
}
```

### Login

```http
POST /usuarios/login
Content-Type: application/json

{
    "email": "teste@biblioteca.com",
    "senha": "senha123"
}
```

Após o login, a resposta contém o token JWT que deverá ser utilizado nas próximas requisições.

### Cadastrar autor autenticado

```http
POST /autores
Authorization: Bearer SEU_TOKEN_JWT
Content-Type: application/json

{
    "nome": "Jorge Amado",
    "nacionalidade": "Brasileira",
    "ano_nascimento": 1912
}
```

### Cadastrar livro autenticado

```http
POST /livros
Authorization: Bearer SEU_TOKEN_JWT
Content-Type: application/json

{
    "titulo": "Capitães da Areia",
    "ano_publicacao": 1937,
    "genero": "Romance",
    "autor_id": 1
}
```

### Listar livros de um autor

```http
GET /autores/1/livros
Authorization: Bearer SEU_TOKEN_JWT
```

## 🔗 Relacionamento entre entidades

O banco de dados possui um relacionamento de **um para muitos (1:N)** entre autores e livros:

- Um autor pode possuir vários livros.
- Cada livro pertence a um único autor.

A tabela `livros` possui a chave estrangeira `autor_id`, que referencia a chave primária `id` da tabela `autores`.

Também existe um relacionamento entre usuários, autores e livros, permitindo identificar o proprietário de cada registro.

Uma restrição impede a exclusão de um autor que ainda possui livros cadastrados.

## ⚠️ Validações e tratamento de erros

A API realiza validações dos dados recebidos e utiliza códigos de status HTTP adequados.

| Código | Descrição |
|---|---|
| 200 | Requisição realizada com sucesso |
| 201 | Registro criado com sucesso |
| 204 | Registro excluído com sucesso |
| 400 | Dados ou parâmetros inválidos |
| 401 | Falha na autenticação |
| 403 | Acesso não autorizado |
| 404 | Recurso não encontrado |
| 409 | Conflito, como e-mail já cadastrado |
| 429 | Limite de requisições excedido |
| 500 | Erro interno do servidor |

Os erros são tratados por um middleware centralizado, que padroniza as respostas em JSON.

## 🧪 Testes automatizados

O projeto possui testes automatizados desenvolvidos com **Jest e Supertest**.

Os testes estão organizados na pasta `tests`:

- `autenticacao.test.js`: verifica login, senha incorreta, acesso sem token e restrição da rota administrativa.
- `propriedade.test.js`: verifica o isolamento dos registros e impede que um usuário acesse, edite ou exclua dados de outro usuário.
- `setupDatabase.js`: prepara o banco PostgreSQL utilizado nos testes.
- `setupEnv.js`: configura e protege o ambiente de testes.

Para executar os testes:

```bash
npm test
```

Os testes utilizam um banco de dados separado, evitando alterações nos dados utilizados pela aplicação.

### Integração contínua — GitHub Actions

O projeto utiliza GitHub Actions para executar automaticamente os testes em eventos de `push` e `pull_request` nas branches principais do projeto.

O workflow:

1. Prepara o ambiente de execução.
2. Configura o Node.js.
3. Instala as dependências.
4. Inicializa um serviço PostgreSQL temporário.
5. Executa os testes automatizados.

O banco temporário é utilizado exclusivamente durante a execução do pipeline, sem necessidade de conexão com o banco de produção.

**Última validação:** 11 testes aprovados em 2 suítes.

## 🧪 Testes manuais

As requisições HTTP também podem ser testadas utilizando a extensão **REST Client** no Visual Studio Code.

Os arquivos de teste são:

- `usuarios.http`
- `autores.http`
- `livros.http`

Eles permitem verificar:

- Cadastro e login de usuários.
- Autenticação por JWT.
- Operações CRUD de autores e livros.
- Filtros e relacionamentos.
- Validações e cenários de erro.
- Acesso negado sem autenticação.
- Controle de propriedade entre usuários.
- Permissões de administrador e usuário comum.

## 🚀 Deploy

A aplicação está hospedada utilizando os seguintes serviços:

- **Vercel:** hospedagem do frontend React.
- **Render:** hospedagem da API Node.js.
- **Neon:** banco de dados PostgreSQL em nuvem.

As configurações de ambiente são realizadas diretamente nas plataformas de hospedagem, mantendo as credenciais fora do código-fonte.

## 🤖 Uso de inteligência artificial

O ChatGPT foi utilizado como ferramenta de apoio durante o desenvolvimento, auxiliando na compreensão de conceitos, análise de erros, revisão de código, configuração do ambiente e documentação.

As implementações foram revisadas, adaptadas e testadas durante o desenvolvimento do projeto.

## 👩‍💻 Desenvolvido por

**Catharina Alves Bonella**

Projeto acadêmico — Desenvolvimento de Aplicações Web II | 2026/2.

Repositório: https://github.com/catharinaab/biblioteca-digital
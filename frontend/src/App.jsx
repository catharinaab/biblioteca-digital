import { useState, useEffect } from 'react'
import './App.css'

import { fazerLogin } from './services/authService'
import {
  listarLivros,
  cadastrarLivro,
  excluirLivro
} from './services/livroService'
import { listarAutores } from './services/autorService'


function App() {
  const [autores, setAutores] = useState([])
  const [mostrarCadastro, setMostrarCadastro] = useState(false)
  const [novoLivro, setNovoLivro] = useState({
    titulo: '',
    ano_publicacao: '',
    genero: '',
    autor_id: '',
  })
  const [erroCadastro, setErroCadastro] = useState('')
  const [carregandoCadastro, setCarregandoCadastro] = useState(false)
  const [livros, setLivros] = useState([])
  const [erroLivros, setErroLivros] = useState('')
  const [carregandoLivros, setCarregandoLivros] = useState(false)
  const [mostrarLogin, setMostrarLogin] = useState(false)
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [usuario, setUsuario] = useState(() => {
    const salvo = localStorage.getItem('usuario')
    return salvo ? JSON.parse(salvo) : null
  })

  useEffect(() => {
  if (usuario) {
    carregarLivros()
    carregarAutores()
  }
}, [usuario])

  async function carregarAutores() {
  try {
    const dados = await listarAutores()
    setAutores(dados)
  } catch (error) {
    setErroCadastro(error.message || 'Não foi possível carregar os autores.')
  }
}

  async function carregarLivros() {
  setCarregandoLivros(true)
  setErroLivros('')

  try {
    const dados = await listarLivros()
    setLivros(dados)
  } catch (error) {
    setErroLivros(error.message || 'Não foi possível carregar os livros.')
  } finally {
    setCarregandoLivros(false)
  }
}

async function handleCadastrarLivro(event) {
  event.preventDefault()

  setErroCadastro('')
  setCarregandoCadastro(true)

  try {
    await cadastrarLivro({
      titulo: novoLivro.titulo.trim(),
      ano_publicacao: Number(novoLivro.ano_publicacao),
      genero: novoLivro.genero.trim(),
      autor_id: Number(novoLivro.autor_id),
    })

    setNovoLivro({
      titulo: '',
      ano_publicacao: '',
      genero: '',
      autor_id: '',
    })

    setMostrarCadastro(false)
    await carregarLivros()

  } catch (error) {
    setErroCadastro(error.message || 'Não foi possível cadastrar o livro.')
  } finally {
    setCarregandoCadastro(false)
  }
}

  async function handleLogin(event) {
    event.preventDefault()
    setErro('')
    setCarregando(true)

    try {
      const usuarioLogado = await fazerLogin(email, senha)
      console.log('RETORNO DO LOGIN:', usuarioLogado)
      setUsuario(usuarioLogado)
      setMostrarLogin(false)
      setEmail('')
      setSenha('')
    } catch (error) {
      setErro(error.message || 'Não foi possível realizar o login.')
    } finally {
      setCarregando(false)
    }
  }

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setUsuario(null)
  }

  return (
    <div className="app">
      <header className="header">
        <a href="#inicio" className="brand">
          <span className="brand-icon">B</span>
          <span>Biblioteca Digital</span>
        </a>

        <nav className="nav">
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#livros">Livros</a>
        </nav>

        {usuario ? (
          <button className="login-button" onClick={handleLogout}>
            Sair
          </button>
        ) : (
          <button
            className="login-button"
            onClick={() => {
              setErro('')
              setMostrarLogin(true)
            }}
          >
            Entrar
          </button>
        )}
      </header>

      <main>
        {mostrarLogin ? (
          <section className="login-section" id="login">
            <div className="login-card">
              <span className="eyebrow">BIBLIOTECA DIGITAL</span>
              <h1>Bem-vindo de volta!</h1>
              <p>Entre com seus dados para acessar sua biblioteca.</p>

              <form onSubmit={handleLogin}>
                <label htmlFor="email">E-mail</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="seuemail@exemplo.com"
                  required
                />

                <label htmlFor="senha">Senha</label>
                <input
                  id="senha"
                  type="password"
                  value={senha}
                  onChange={(event) => setSenha(event.target.value)}
                  placeholder="Sua senha"
                  required
                />

                {erro && <p className="error-message">{erro}</p>}

                <button
                  type="submit"
                  className="primary-button"
                  disabled={carregando}
                >
                  {carregando ? 'Entrando...' : 'Acessar minha conta'}
                </button>
              </form>

              <button
                className="back-button"
                onClick={() => setMostrarLogin(false)}
              >
                Voltar para o início
              </button>
            </div>
          </section>
        ) : (
          <>
            <section className="hero-section" id="inicio">
              <div className="hero-content">
                <span className="eyebrow">SEU ESPAÇO DE LEITURA</span>
                <h1>Conhecimento ao seu alcance.</h1>
                <p>
                  Explore nossa biblioteca digital, descubra novos livros
                  e organize suas leituras em um só lugar.
                </p>
                <a href="#livros" className="primary-button">
                  Explorar biblioteca
                </a>
              </div>

              <div className="hero-decoration">
                <div className="book-illustration">
                  <span>Biblioteca</span>
                  <strong>Conhecimento<br />sem limites.</strong>
                  <small>Uma página de cada vez.</small>
                </div>
              </div>
            </section>

            {usuario && (
  <section className="library-section">
    <div className="library-heading">
      <div>
        <span className="eyebrow">ÁREA DO USUÁRIO</span>
        <h2>Minha biblioteca</h2>
        <p>Olá, {usuario.nome}! Aqui estão seus livros.</p>
        <p>
  Teste do estado: {JSON.stringify(usuario)}
</p>
      </div>

      <span className="book-count">
        {livros.length} {livros.length === 1 ? 'livro' : 'livros'}
      </span>
    </div>


<div className="add-book-area">
  <button
    className="primary-button"
    onClick={() => {
      setErroCadastro('')
      carregarAutores()
      setMostrarCadastro(!mostrarCadastro)
    }}
  >
    {mostrarCadastro ? 'Cancelar cadastro' : '+ Adicionar livro'}
  </button>

  {mostrarCadastro && (
    <form className="book-form" onSubmit={handleCadastrarLivro}>
      <h3>Novo livro</h3>

      <label htmlFor="titulo">Título</label>
      <input
        id="titulo"
        type="text"
        value={novoLivro.titulo}
        onChange={(event) =>
          setNovoLivro({ ...novoLivro, titulo: event.target.value })
        }
        required
      />

      <label htmlFor="ano_publicacao">Ano de publicação</label>
      <input
        id="ano_publicacao"
        type="number"
        value={novoLivro.ano_publicacao}
        onChange={(event) =>
          setNovoLivro({ ...novoLivro, ano_publicacao: event.target.value })
        }
        required
      />

      <label htmlFor="genero">Gênero</label>
      <input
        id="genero"
        type="text"
        value={novoLivro.genero}
        onChange={(event) =>
          setNovoLivro({ ...novoLivro, genero: event.target.value })
        }
        required
      />

      <label htmlFor="autor_id">Autor</label>
      <select
        id="autor_id"
        value={novoLivro.autor_id}
        onChange={(event) =>
          setNovoLivro({ ...novoLivro, autor_id: event.target.value })
        }
        required
      >
        <option value="">Selecione um autor</option>
        {autores.map((autor) => (
          <option key={autor.id} value={autor.id}>
            {autor.nome}
          </option>
        ))}
      </select>

      {erroCadastro && (
        <p className="error-message">{erroCadastro}</p>
      )}

      <button
        type="submit"
        className="primary-button"
        disabled={carregandoCadastro}
      >
        {carregandoCadastro ? 'Cadastrando...' : 'Cadastrar livro'}
      </button>
    </form>
  )}
</div>


    {carregandoLivros && <p>Carregando livros...</p>}

    {erroLivros && (
      <p className="error-message">{erroLivros}</p>
    )}

    {!carregandoLivros && !erroLivros && livros.length === 0 && (
      <p>Você ainda não possui livros cadastrados.</p>
    )}

    <div className="book-grid">
      {livros.map((livro) => (
        <article className="book-card" key={livro.id}>
          <span className="book-card-category">{livro.genero}</span>
          <h3>{livro.titulo}</h3>
          <p>Por {livro.autor_nome}</p>
          <span className="book-year">{livro.ano_publicacao}</span>

          <button
            className="delete-button"
            onClick={async () => {
              const confirmar = window.confirm(
                `Deseja excluir "${livro.titulo}"?`
              )

              if (!confirmar) return

              try {
                await excluirLivro(livro.id)
                await carregarLivros()
              } catch (error) {
                setErroLivros(error.message)
              }
            }}
          >
            Excluir livro
          </button>
        </article>
      ))}
    </div>
  </section>
)}

            <section className="features" id="sobre">
              <div>
                <span className="feature-number">01</span>
                <h2>Explore</h2>
                <p>Descubra os livros disponíveis na biblioteca.</p>
              </div>
              <div>
                <span className="feature-number">02</span>
                <h2>Organize</h2>
                <p>Tenha seus livros organizados em um só lugar.</p>
              </div>
              <div>
                <span className="feature-number">03</span>
                <h2>Gerencie</h2>
                <p>Gerencie o acervo de forma simples e prática.</p>
              </div>
            </section>

            <section className="books-section" id="livros">
              <div>
                <span className="eyebrow">NOSSO ACERVO</span>
                <h2>Uma biblioteca esperando por você.</h2>
                <p>
                  Faça login para acessar e gerenciar os livros cadastrados.
                </p>
                {usuario && (
                  <p>Olá, {usuario.nome}! Você está conectado.</p>
                )}
              </div>

              {!usuario && (
                <button
                  className="secondary-button"
                  onClick={() => setMostrarLogin(true)}
                >
                  Acessar minha conta
                </button>
              )}
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <span>Biblioteca Digital</span>
        <p>Projeto acadêmico • 2026</p>
      </footer>
    </div>
  )
}

export default App

import { requisicaoAPI } from "./api";

export async function listarLivros() {
  return await requisicaoAPI("/livros");
}

export async function cadastrarLivro(livro) {
  return await requisicaoAPI("/livros", {
    method: "POST",
    body: JSON.stringify(livro),
  });
}

export async function excluirLivro(id) {
  return await requisicaoAPI(`/livros/${id}`, {
    method: "DELETE",
  });
}

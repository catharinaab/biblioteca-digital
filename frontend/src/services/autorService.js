
import { requisicaoAPI } from "./api";

export async function listarAutores() {
  return await requisicaoAPI("/autores");
}

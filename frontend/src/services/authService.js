import { requisicaoAPI } from "./api";

export async function fazerLogin(email, senha) {
  const dados = await requisicaoAPI("/usuarios/login", {
    method: "POST",
    body: JSON.stringify({ email, senha }),
  });

  localStorage.setItem("token", dados.token);
  localStorage.setItem("usuario", JSON.stringify(dados.usuario));

  return dados.usuario;
}

export function fazerLogout() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
}


export async function buscarPerfil() {
  return await requisicaoAPI("/usuarios/perfil");
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function requisicaoAPI(endpoint, opcoes = {}) {
  const token = localStorage.getItem("token");

  const resposta = await fetch(`${API_URL}${endpoint}`, {
    ...opcoes,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...opcoes.headers,
    },
  });

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(dados.erro || "Ocorreu um erro na requisição.");
  }

  return dados;
}

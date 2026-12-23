import { connection } from "next/server";
import Confete from "./confete";

// A estratégia "new" conta todas as publicações; a padrão conta só as recentes.
const API_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

async function buscarTotal() {
  await connection(); // consulta a API a cada acesso, nunca no build

  try {
    const resposta = await fetch(API_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return resposta.ok && total ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotal();

  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p>
        {total
          ? `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
          : "Total de conteúdos indisponível no momento"}
      </p>
      <a href="https://www.tabnews.com.br">Acessar o site oficial do TabNews</a>
    </main>
  );
}

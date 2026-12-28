import { connection } from "next/server";
import { Suspense } from "react";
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

async function Total() {
  const total = await buscarTotal();

  return (
    <p>
      {total
        ? `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
        : "Total de conteúdos indisponível no momento"}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      {/* Só o total espera a API; o resto da página é enviado na hora. */}
      <Suspense fallback={<p>Carregando total de conteúdos…</p>}>
        <Total />
      </Suspense>
      <a href="https://www.tabnews.com.br">Acessar o site oficial do TabNews</a>
    </main>
  );
}

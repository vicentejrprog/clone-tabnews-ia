import { comConexao } from "../../../../infra/database";

const CONSULTA = `
  SELECT
    current_setting('server_version') AS versao,
    current_setting('max_connections')::int AS maximo,
    (SELECT count(*)::int FROM pg_stat_activity WHERE datname = $1) AS abertas
`;

export async function GET() {
  try {
    const { rows } = await comConexao((cliente) =>
      cliente.query(CONSULTA, [process.env.POSTGRES_DB]),
    );
    const { versao, maximo, abertas } = rows[0];

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database: {
          // A imagem Docker acrescenta a distribuição: "19.0 (Debian ...)".
          version: "18.0", // errada de propósito, para testar o CI
          max_connections: maximo,
          opened_connections: abertas,
        },
      },
    });
  } catch (erro) {
    console.error("Falha ao consultar o status do banco:", erro);
    return Response.json(
      { error: "Banco de dados indisponível" },
      { status: 503 },
    );
  }
}

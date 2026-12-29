import { Client } from "pg";
import { afterAll, beforeAll, expect, inject, test } from "vitest";

const url = inject("url");

// Conexão própria do teste, para comparar a resposta com o banco de verdade.
const banco = new Client({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});

beforeAll(() => banco.connect());
afterAll(() => banco.end());

test("GET /api/v1/status retorna a data atual e os dados do banco", async () => {
  const antes = Date.now();
  const resposta = await fetch(`${url}/api/v1/status`);
  const corpo = await resposta.json();

  expect(resposta.status).toBe(200);

  const atualizadoEm = Date.parse(corpo.updated_at);
  expect(new Date(atualizadoEm).toISOString()).toBe(corpo.updated_at);
  expect(atualizadoEm).toBeGreaterThanOrEqual(antes);
  expect(atualizadoEm).toBeLessThanOrEqual(Date.now());

  const { rows } = await banco.query("SHOW max_connections");
  const { database } = corpo.dependencies;
  expect(database.version).toBe("19.0");
  expect(database.max_connections).toBe(Number(rows[0].max_connections));
  // No mínimo a conexão deste teste e a da própria rota.
  expect(database.opened_connections).toBeGreaterThanOrEqual(2);
});

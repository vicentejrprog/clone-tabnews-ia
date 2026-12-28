import { spawn } from "node:child_process";

// Sobe o build de produção numa porta livre e devolve a função que o desliga.
export default async function setup(project) {
  const servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", "0"],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "inherit"],
    },
  );
  const encerrado = new Promise((resolve) => servidor.once("exit", resolve));

  async function desligar() {
    servidor.kill();
    await encerrado;
  }

  const url = await new Promise((resolve, reject) => {
    let saida = "";
    const limite = setTimeout(() => {
      servidor.kill();
      reject(new Error(`O servidor não ficou pronto em 30s:\n${saida}`));
    }, 30_000);

    servidor.stdout.on("data", (dados) => {
      saida += dados;
      const porta = saida.match(/localhost:(\d+)/)?.[1];
      if (porta && saida.includes("Ready")) {
        clearTimeout(limite);
        resolve(`http://localhost:${porta}`);
      }
    });

    encerrado.then((codigo) => {
      clearTimeout(limite);
      reject(new Error(`O servidor encerrou com código ${codigo}:\n${saida}`));
    });
  });

  project.provide("url", url);
  return desligar;
}

import app from "./app";
import { env } from "./config/env";
import { sequelize, testConnection, closeConnection } from "./db/sequelize";

async function bootstrap() {
  // Testa conexao com o banco antes de subir o servidor
  const dbOk = await testConnection();
  if (!dbOk) {
    console.error("[Bootstrap] Nao foi possivel conectar ao banco. Encerrando.");
    process.exit(1);
  }

  console.log("[DB] Conectado ao Postgres com sucesso.");

  const server = app.listen(env.port, () => {
    console.log("");
    console.log("========================================");
    console.log("  DjedjoCurriculumGw Backend");
    console.log("========================================");
    console.log("  Ambiente: " + env.nodeEnv);
    console.log("  Porta:    " + env.port);
    console.log("  URL:      http://localhost:" + env.port);
    console.log("  Health:   http://localhost:" + env.port + env.apiPrefix + "/health");
    console.log("  DB:       http://localhost:" + env.port + env.apiPrefix + "/health/db");
    console.log("========================================");
    console.log("");
  });

  const shutdown = async (signal: string) => {
    console.log("\n[" + signal + "] Encerrando servidor...");
    server.close(async () => {
      await closeConnection();
      console.log("Servidor encerrado com sucesso.");
      process.exit(0);
    });
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

bootstrap().catch((err) => {
  console.error("[Bootstrap] Erro fatal:", err);
  process.exit(1);
});

// Necessario para o sequelize ser tratado como modulo (evita warning)
export { sequelize };

import app from "./app";
import { env } from "./config/env";

const server = app.listen(env.port, () => {
  console.log("");
  console.log("========================================");
  console.log("  🚀 DjedjoCurriculumGw Backend");
  console.log("========================================");
  console.log(`  Ambiente: ${env.nodeEnv}`);
  console.log(`  Porta:    ${env.port}`);
  console.log(`  URL:      http://localhost:${env.port}`);
  console.log(`  Health:   http://localhost:${env.port}${env.apiPrefix}/health`);
  console.log("========================================");
  console.log("");
});

// Encerramento gracioso
const shutdown = (signal: string) => {
  console.log(`\n[${signal}] Encerrando servidor...`);
  server.close(() => {
    console.log("Servidor encerrado com sucesso.");
    process.exit(0);
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
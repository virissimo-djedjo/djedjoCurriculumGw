import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { env, isDevelopment } from "./config/env";
import routes from "./routes";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler";

const app: Application = express();

// Middlewares de segurança
app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true,
  })
);

// Parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser(env.cookieSecret));

// Logger HTTP só em desenvolvimento
if (isDevelopment) {
  app.use(morgan("dev"));
}

// Rotas da API
app.use(env.apiPrefix, routes);

// Rota raiz informativa
app.get("/", (_req, res) => {
  res.json({
    name: "DjedjoCurriculumGw API",
    version: "0.1.0",
    docs: `${env.apiPrefix}/health`,
  });
});

// Tratamento de erros (sempre por último)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
import { Request, Response } from "express";
import { env } from "../config/env";
import { testConnection } from "../db/sequelize";

export const healthController = {
  /**
   * GET /health
   * Verifica se a API esta no ar.
   */
  check: (_req: Request, res: Response) => {
    res.status(200).json({
      status: "ok",
      service: "djedjo-backend",
      environment: env.nodeEnv,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  },

  /**
   * GET /health/db
   * Verifica conexao com o banco de dados.
   */
  checkDatabase: async (_req: Request, res: Response) => {
    const isConnected = await testConnection();
    if (isConnected) {
      res.status(200).json({
        status: "ok",
        database: "connected",
        timestamp: new Date().toISOString(),
      });
    } else {
      res.status(503).json({
        status: "error",
        database: "disconnected",
        timestamp: new Date().toISOString(),
      });
    }
  },
};

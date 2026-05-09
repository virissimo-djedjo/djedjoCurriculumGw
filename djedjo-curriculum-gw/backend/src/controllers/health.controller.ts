import { Request, Response } from "express";
import { env } from "../config/env";

export const healthController = {
  /**
   * GET /health
   * Endpoint simples para verificar se a API está no ar.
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
};
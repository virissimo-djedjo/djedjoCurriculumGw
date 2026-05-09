import { Request, Response, NextFunction } from "express";
import { isDevelopment } from "../config/env";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    error: "Not Found",
    message: `Rota ${req.method} ${req.originalUrl} não existe`,
  });
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) {
  console.error("[Erro]", err);

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
      details: err.details,
    });
    return;
  }

  res.status(500).json({
    error: "Internal Server Error",
    message: isDevelopment ? err.message : "Algo deu errado no servidor",
    ...(isDevelopment && { stack: err.stack }),
  });
}
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

interface EnvConfig {
  nodeEnv: string;
  port: number;
  apiPrefix: string;
  corsOrigin: string;
  db: {
    host: string;
    port: number;
    name: string;
    user: string;
    password: string;
    dialect: string;
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };
  cookieSecret: string;
}

function requireEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] ?? defaultValue;
  if (value === undefined) {
    throw new Error("Variavel de ambiente " + key + " nao esta definida");
  }
  return value;
}

export const env: EnvConfig = {
  nodeEnv: requireEnv("NODE_ENV", "development"),
  port: parseInt(requireEnv("PORT", "3001"), 10),
  apiPrefix: requireEnv("API_PREFIX", "/api/v1"),
  corsOrigin: requireEnv("CORS_ORIGIN", "http://localhost:3000"),
  db: {
    host: requireEnv("DB_HOST", "localhost"),
    port: parseInt(requireEnv("DB_PORT", "5432"), 10),
    name: requireEnv("DB_NAME", "djedjo_dev"),
    user: requireEnv("DB_USER", "djedjo"),
    password: requireEnv("DB_PASSWORD", "djedjo"),
    dialect: requireEnv("DB_DIALECT", "postgres"),
  },
  jwt: {
    secret: requireEnv("JWT_SECRET"),
    expiresIn: requireEnv("JWT_EXPIRES_IN", "7d"),
  },
  cookieSecret: requireEnv("COOKIE_SECRET"),
};

export const isDevelopment = env.nodeEnv === "development";
export const isProduction = env.nodeEnv === "production";
export const isTest = env.nodeEnv === "test";
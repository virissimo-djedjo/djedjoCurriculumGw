import "reflect-metadata";
import { Sequelize } from "sequelize-typescript";
import { env, isDevelopment, isProduction } from "../config/env";
import path from "path";

export const sequelize = new Sequelize({
  database: env.db.name,
  username: env.db.user,
  password: env.db.password,
  host: env.db.host,
  port: env.db.port,
  dialect: "postgres",
  logging: isDevelopment ? console.log : false,
  define: {
    timestamps: true,
    underscored: true,
  },
  models: [path.join(__dirname, "..", "models")],
  modelMatch: (filename, member) => {
    return filename.substring(0, filename.indexOf(".model")) === member.toLowerCase();
  },
  dialectOptions: isProduction
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      }
    : {},
});

export async function testConnection(): Promise<boolean> {
  try {
    await sequelize.authenticate();
    return true;
  } catch (error) {
    console.error("[DB] Falha ao conectar:", error);
    return false;
  }
}

export async function closeConnection(): Promise<void> {
  await sequelize.close();
}

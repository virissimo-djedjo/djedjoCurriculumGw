require("dotenv").config();

const baseConfig = {
  username: process.env.DB_USER || "djedjo",
  password: process.env.DB_PASSWORD || "djedjo",
  database: process.env.DB_NAME || "djedjo_dev",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  dialect: "postgres",
  define: {
    timestamps: true,
    underscored: true,
    freezeTableName: false,
  },
};

module.exports = {
  development: {
    ...baseConfig,
    logging: console.log,
  },
  test: {
    ...baseConfig,
    database: (process.env.DB_NAME || "djedjo_dev") + "_test",
    logging: false,
  },
  production: {
    ...baseConfig,
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  },
};

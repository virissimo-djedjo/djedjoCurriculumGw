"use strict";

const bcrypt = require("bcryptjs");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const senhaHash = await bcrypt.hash("Admin@123", 12);
    const senhaHashUser = await bcrypt.hash("User@123", 12);
    const agora = new Date();

    await queryInterface.bulkInsert("usuarios", [
      {
        id: queryInterface.sequelize.literal("uuid_generate_v4()"),
        nome: "Administrador Djedjo",
        email: "admin@djedjo.local",
        senha_hash: senhaHash,
        role: "admin",
        ativo: true,
        email_verificado: true,
        created_at: agora,
        updated_at: agora,
      },
      {
        id: queryInterface.sequelize.literal("uuid_generate_v4()"),
        nome: "Usuario de Teste",
        email: "teste@djedjo.local",
        senha_hash: senhaHashUser,
        role: "user",
        ativo: true,
        email_verificado: true,
        created_at: agora,
        updated_at: agora,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("usuarios", {
      email: ["admin@djedjo.local", "teste@djedjo.local"],
    });
  },
};

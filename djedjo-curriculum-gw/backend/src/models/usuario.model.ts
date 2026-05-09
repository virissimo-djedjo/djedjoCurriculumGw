import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  DataType,
  AllowNull,
  Unique,
  IsEmail,
  BeforeCreate,
  BeforeUpdate,
} from "sequelize-typescript";
import bcrypt from "bcryptjs";

export type UserRole = "user" | "admin";

@Table({
  tableName: "usuarios",
  timestamps: true,
  underscored: true,
})
export class Usuario extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Column(DataType.STRING(150))
  declare nome: string;

  @AllowNull(false)
  @Unique
  @IsEmail
  @Column(DataType.STRING(150))
  declare email: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING(255), field: "senha_hash" })
  declare senhaHash: string | null;

  @AllowNull(true)
  @Unique
  @Column({ type: DataType.STRING(100), field: "google_id" })
  declare googleId: string | null;

  @AllowNull(true)
  @Column({ type: DataType.STRING(500), field: "foto_perfil_url" })
  declare fotoPerfilUrl: string | null;

  @AllowNull(false)
  @Default("user")
  @Column(DataType.ENUM("user", "admin"))
  declare role: UserRole;

  @AllowNull(false)
  @Default(true)
  @Column(DataType.BOOLEAN)
  declare ativo: boolean;

  @AllowNull(false)
  @Default(false)
  @Column({ type: DataType.BOOLEAN, field: "email_verificado" })
  declare emailVerificado: boolean;

  /**
   * Faz hash da senha automaticamente antes de salvar/atualizar.
   * Usa bcrypt cost 12 conforme RNF004 do DER.
   */
  @BeforeCreate
  @BeforeUpdate
  static async hashSenha(instance: Usuario) {
    if (instance.changed("senhaHash") && instance.senhaHash) {
      instance.senhaHash = await bcrypt.hash(instance.senhaHash, 12);
    }
  }

  /**
   * Compara uma senha em texto com o hash salvo.
   */
  async verificarSenha(senhaTexto: string): Promise<boolean> {
    if (!this.senhaHash) return false;
    return bcrypt.compare(senhaTexto, this.senhaHash);
  }

  /**
   * Retorna o objeto sem campos sensiveis para resposta da API.
   */
  toJSON() {
    const values = { ...this.get() } as Record<string, unknown>;
    delete values.senhaHash;
    delete values.senha_hash;
    return values;
  }
}

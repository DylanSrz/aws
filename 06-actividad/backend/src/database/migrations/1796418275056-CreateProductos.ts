import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProductos1796418275056 implements MigrationInterface {
  name = 'CreateProductos1796418275056';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "productos" ("id" SERIAL NOT NULL, "nombre" character varying(120) NOT NULL, "descripcion" text, "precio" numeric(12,2) NOT NULL, "stock" integer NOT NULL DEFAULT '0', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_04f604609a0949a7f3b43400766" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "productos"`);
  }
}

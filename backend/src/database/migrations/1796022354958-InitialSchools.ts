import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchools1796022354958 implements MigrationInterface {
    name = 'InitialSchools1796022354958'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."school_status_enum" AS ENUM('draft', 'active', 'suspended', 'inactive')`);
        await queryRunner.query(`CREATE TABLE "schools" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(200) NOT NULL, "slug" character varying(100) NOT NULL, "status" "public"."school_status_enum" NOT NULL DEFAULT 'draft', "email" character varying(200), "phone" character varying(30), "address" text, "city" character varying(100), "country" character varying(100) NOT NULL DEFAULT 'Nepal', "timezone" character varying(100) NOT NULL DEFAULT 'Asia/Kathmandu', "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_95b932e47ac129dd8e23a0db548" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "UQ_schools_slug" ON "schools"  ("slug") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."UQ_schools_slug"`);
        await queryRunner.query(`DROP TABLE "schools"`);
        await queryRunner.query(`DROP TYPE "public"."school_status_enum"`);
    }

}

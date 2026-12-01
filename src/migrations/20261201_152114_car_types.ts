import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "car_types" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "car_types_id" integer;
  CREATE UNIQUE INDEX "car_types_slug_idx" ON "car_types" USING btree ("slug");
  CREATE INDEX "car_types_updated_at_idx" ON "car_types" USING btree ("updated_at");
  CREATE INDEX "car_types_created_at_idx" ON "car_types" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_car_types_fk" FOREIGN KEY ("car_types_id") REFERENCES "public"."car_types"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_car_types_id_idx" ON "payload_locked_documents_rels" USING btree ("car_types_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "car_types" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "car_types" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_car_types_fk";
  
  DROP INDEX "payload_locked_documents_rels_car_types_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "car_types_id";`)
}

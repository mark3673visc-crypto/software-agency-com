import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  ALTER TABLE "users" ADD COLUMN "name" varchar;
  ALTER TABLE "users" ADD COLUMN "role" "enum_users_role" DEFAULT 'editor' NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "lead_alert_to" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "auto_reply" boolean DEFAULT true;
  ALTER TABLE "site_settings" ADD COLUMN "auto_reply_message" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "users" DROP COLUMN "name";
  ALTER TABLE "users" DROP COLUMN "role";
  ALTER TABLE "site_settings" DROP COLUMN "lead_alert_to";
  ALTER TABLE "site_settings" DROP COLUMN "auto_reply";
  ALTER TABLE "site_settings" DROP COLUMN "auto_reply_message";
  DROP TYPE "public"."enum_users_role";`)
}

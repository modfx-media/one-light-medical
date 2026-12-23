import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_page_content_legacy_nodes_kind" AS ENUM('heading', 'paragraph', 'quote', 'list', 'image');
  CREATE TYPE "public"."enum_pages_page_content_template" AS ENUM('home', 'about', 'contact', 'blog', 'regenerative', 'services', 'paperwork', 'legal', 'service', 'legacy');
  CREATE TYPE "public"."enum__pages_v_version_page_content_legacy_nodes_kind" AS ENUM('heading', 'paragraph', 'quote', 'list', 'image');
  CREATE TYPE "public"."enum__pages_v_version_page_content_template" AS ENUM('home', 'about', 'contact', 'blog', 'regenerative', 'services', 'paperwork', 'legal', 'service', 'legacy');
  CREATE TABLE "home_pillar_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "home_pillar_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "home_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"index" varchar,
  	"kicker" varchar,
  	"accent" varchar,
  	"before" varchar,
  	"after" varchar,
  	"body" varchar,
  	"note" varchar,
  	"src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_page_content_home_commitment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_home_reasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"copy" varchar,
  	"src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "home_group_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"title" varchar,
  	"copy" varchar,
  	"src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "home_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar
  );
  
  CREATE TABLE "pages_page_content_home_iv_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_home_restore_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_home_outcomes_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_home_outcomes_note" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_home_outcomes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric
  );
  
  CREATE TABLE "pages_page_content_home_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "pages_page_content_home_closer_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_about_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_about_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar
  );
  
  CREATE TABLE "pages_page_content_about_welcome" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_about_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar
  );
  
  CREATE TABLE "pages_page_content_about_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"src" varchar,
  	"alt" varchar,
  	"photo_class" varchar,
  	"copy" varchar
  );
  
  CREATE TABLE "pages_page_content_about_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"copy" varchar
  );
  
  CREATE TABLE "pages_page_content_contact_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"days" varchar,
  	"time" varchar
  );
  
  CREATE TABLE "regen_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "regen_graph" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"weight" numeric
  );
  
  CREATE TABLE "regen_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"kicker" varchar,
  	"title" varchar,
  	"copy" varchar,
  	"note" varchar,
  	"src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_page_content_regenerative_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"copy" varchar
  );
  
  CREATE TABLE "pages_page_content_services_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_services_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "hub_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "hub_extras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "hub_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"kicker" varchar,
  	"title" varchar,
  	"copy" varchar,
  	"src" varchar,
  	"alt" varchar,
  	"tone" varchar
  );
  
  CREATE TABLE "pages_page_content_paperwork_payments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar
  );
  
  CREATE TABLE "legal_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "legal_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "legal_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"after" varchar
  );
  
  CREATE TABLE "pages_page_content_service_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "svc_understand" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_service_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_service_symptoms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_service_who" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_service_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_service_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"copy" varchar
  );
  
  CREATE TABLE "pages_page_content_service_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"suffix" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_page_content_service_related" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_page_content_service_extra" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_legacy_nodes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_page_content_legacy_nodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_page_content_legacy_nodes_kind",
  	"level" numeric,
  	"text" varchar,
  	"ordered" boolean,
  	"src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "_home_pillar_tags_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_pillar_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_pillars_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"index" varchar,
  	"kicker" varchar,
  	"accent" varchar,
  	"before" varchar,
  	"after" varchar,
  	"body" varchar,
  	"note" varchar,
  	"src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_commitment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_reasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"copy" varchar,
  	"src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_group_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"title" varchar,
  	"copy" varchar,
  	"src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_groups_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_iv_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_restore_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_outcomes_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_outcomes_note" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_outcomes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_home_closer_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_about_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_about_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_about_welcome" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_about_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_about_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"src" varchar,
  	"alt" varchar,
  	"photo_class" varchar,
  	"copy" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_about_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"copy" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_contact_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"days" varchar,
  	"time" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regen_points_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regen_graph_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"weight" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regen_pillars_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"href" varchar,
  	"kicker" varchar,
  	"title" varchar,
  	"copy" varchar,
  	"note" varchar,
  	"src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_regenerative_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"copy" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_services_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_services_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_hub_points_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_hub_extras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_hub_services_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"href" varchar,
  	"kicker" varchar,
  	"title" varchar,
  	"copy" varchar,
  	"src" varchar,
  	"alt" varchar,
  	"tone" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_paperwork_payments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_legal_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_legal_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_legal_sections_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"after" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_svc_understand_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_symptoms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_who" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"copy" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"suffix" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_related" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_service_extra" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_legacy_nodes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_page_content_legacy_nodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_version_page_content_legacy_nodes_kind",
  	"level" numeric,
  	"text" varchar,
  	"ordered" boolean,
  	"src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pages" ADD COLUMN "page_content_template" "enum_pages_page_content_template";
  ALTER TABLE "pages" ADD COLUMN "page_content_home_hero_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_hero_alt" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_hero_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_hero_line" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_hero_tail" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_hero_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_primary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_primary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_secondary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_secondary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_pillar_eyebrow" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_pillar_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_pillar_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_backdrop" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_commitment_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_learn_more" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_why_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_why_primary" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_why_primary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_why_secondary" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_why_secondary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_iv_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_iv_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_iv_primary" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_iv_primary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_iv_secondary" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_iv_secondary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_restore_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_restore_mark" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_restore_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_restore_primary" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_restore_primary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_restore_secondary" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_restore_secondary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_outcomes_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_reviews_title_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_reviews_title_rest" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_reviews_intro" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_reviews_view_all" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_reviews_fallback" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_faq_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_closer_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_closer_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_closer_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_home_closer_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_kicker_prefix" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_h1" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_primary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_primary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_secondary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_secondary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_hero_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_hero_alt" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_focus_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_welcome_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_people_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_people_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_expect_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_expect_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_cta_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_cta_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_cta_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_cta_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_about_call_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_eyebrow" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_h1" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_call_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_email_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_visit_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_form_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_form_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_form_fallback_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_form_fallback_tail" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_questions_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_hours_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_follow_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_form_name" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_contact_form_height" numeric;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_crumb_home" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_crumb_current" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_badge" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_mast_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_mast_em" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_h1" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_latest" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_read" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_cta_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_cta_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_cta_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_cta_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_blog_call_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_h1" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_primary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_primary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_secondary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_secondary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_hero_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_hero_alt" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_graphs_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_graphs_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_graphs_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_nav_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_learn_more" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_steps_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_steps_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_cta_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_cta_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_cta_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_cta_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_call_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_seo_name" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_regenerative_seo_description" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_h1" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_lead_em" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_primary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_primary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_secondary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_secondary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_hero_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_hero_alt" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_learn_more" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_weight_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_cta_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_cta_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_cta_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_cta_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_call_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_seo_name" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_services_seo_description" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_h1" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_primary_cta" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_primary_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_call_prefix" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_image_alt" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_prepare_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_forms_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_forms_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_intake_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_intake_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_pay_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_pay_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_cta_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_cta_body" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_cta_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_cta_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_paperwork_call_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_updated" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_intro" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_who_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_who_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_who_reach" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_who_or" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_clinic_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_clinic_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_legal_clinic_after" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_path" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_slug" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_h1" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_lead" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_understanding_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_src" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_alt" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_symptoms_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_who_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_options_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_closer_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_closer" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_extra_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_extra_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_extra_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_extra_image" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_extra_image_alt" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_seo_name" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_seo_description" varchar;
  ALTER TABLE "pages" ADD COLUMN "page_content_service_legacy" boolean;
  ALTER TABLE "pages" ADD COLUMN "page_content_legacy_h1" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_template" "enum__pages_v_version_page_content_template";
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_hero_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_hero_alt" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_hero_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_hero_line" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_hero_tail" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_hero_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_primary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_primary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_secondary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_secondary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_pillar_eyebrow" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_pillar_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_pillar_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_backdrop" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_commitment_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_learn_more" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_why_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_why_primary" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_why_primary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_why_secondary" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_why_secondary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_iv_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_iv_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_iv_primary" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_iv_primary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_iv_secondary" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_iv_secondary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_restore_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_restore_mark" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_restore_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_restore_primary" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_restore_primary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_restore_secondary" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_restore_secondary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_outcomes_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_reviews_title_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_reviews_title_rest" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_reviews_intro" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_reviews_view_all" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_reviews_fallback" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_faq_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_closer_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_closer_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_closer_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_home_closer_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_kicker_prefix" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_h1" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_primary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_primary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_secondary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_secondary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_hero_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_hero_alt" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_focus_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_welcome_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_people_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_people_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_expect_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_expect_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_cta_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_cta_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_cta_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_cta_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_about_call_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_eyebrow" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_h1" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_call_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_email_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_visit_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_form_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_form_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_form_fallback_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_form_fallback_tail" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_questions_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_hours_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_follow_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_form_name" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_contact_form_height" numeric;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_crumb_home" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_crumb_current" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_badge" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_mast_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_mast_em" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_h1" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_latest" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_read" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_cta_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_cta_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_cta_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_cta_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_blog_call_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_h1" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_primary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_primary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_secondary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_secondary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_hero_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_hero_alt" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_graphs_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_graphs_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_graphs_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_nav_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_learn_more" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_steps_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_steps_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_cta_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_cta_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_cta_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_cta_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_call_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_seo_name" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_regenerative_seo_description" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_h1" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_lead_em" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_primary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_primary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_secondary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_secondary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_hero_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_hero_alt" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_learn_more" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_weight_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_cta_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_cta_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_cta_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_cta_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_call_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_seo_name" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_services_seo_description" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_h1" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_primary_cta" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_primary_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_call_prefix" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_image_alt" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_prepare_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_forms_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_forms_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_intake_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_intake_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_pay_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_pay_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_cta_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_cta_body" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_cta_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_cta_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_paperwork_call_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_updated" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_intro" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_who_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_who_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_who_reach" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_who_or" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_clinic_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_clinic_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legal_clinic_after" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_path" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_slug" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_h1" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_lead" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_understanding_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_src" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_alt" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_symptoms_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_who_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_options_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_closer_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_closer" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_extra_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_extra_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_extra_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_extra_image" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_extra_image_alt" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_seo_name" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_seo_description" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_service_legacy" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "version_page_content_legacy_h1" varchar;
  ALTER TABLE "home_pillar_tags" ADD CONSTRAINT "home_pillar_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_pillars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_pillar_pts" ADD CONSTRAINT "home_pillar_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_pillars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_pillars" ADD CONSTRAINT "home_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_commitment" ADD CONSTRAINT "pages_page_content_home_commitment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_reasons" ADD CONSTRAINT "pages_page_content_home_reasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_group_items" ADD CONSTRAINT "home_group_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_groups" ADD CONSTRAINT "home_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_iv_title" ADD CONSTRAINT "pages_page_content_home_iv_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_restore_title" ADD CONSTRAINT "pages_page_content_home_restore_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_outcomes_title" ADD CONSTRAINT "pages_page_content_home_outcomes_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_outcomes_note" ADD CONSTRAINT "pages_page_content_home_outcomes_note_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_page_content_home_outcomes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_outcomes" ADD CONSTRAINT "pages_page_content_home_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_faqs" ADD CONSTRAINT "pages_page_content_home_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_home_closer_title" ADD CONSTRAINT "pages_page_content_home_closer_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_about_tags" ADD CONSTRAINT "pages_page_content_about_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_about_facts" ADD CONSTRAINT "pages_page_content_about_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_about_welcome" ADD CONSTRAINT "pages_page_content_about_welcome_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_about_notes" ADD CONSTRAINT "pages_page_content_about_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_about_team" ADD CONSTRAINT "pages_page_content_about_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_about_values" ADD CONSTRAINT "pages_page_content_about_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_contact_hours" ADD CONSTRAINT "pages_page_content_contact_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regen_points" ADD CONSTRAINT "regen_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regen_pillars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regen_graph" ADD CONSTRAINT "regen_graph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regen_pillars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regen_pillars" ADD CONSTRAINT "regen_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_regenerative_steps" ADD CONSTRAINT "pages_page_content_regenerative_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_services_tags" ADD CONSTRAINT "pages_page_content_services_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_services_facts" ADD CONSTRAINT "pages_page_content_services_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hub_points" ADD CONSTRAINT "hub_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hub_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hub_extras" ADD CONSTRAINT "hub_extras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hub_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hub_services" ADD CONSTRAINT "hub_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_paperwork_payments" ADD CONSTRAINT "pages_page_content_paperwork_payments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_items" ADD CONSTRAINT "legal_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_paras" ADD CONSTRAINT "legal_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_sections" ADD CONSTRAINT "legal_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_intro" ADD CONSTRAINT "pages_page_content_service_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "svc_understand" ADD CONSTRAINT "svc_understand_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_tags" ADD CONSTRAINT "pages_page_content_service_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_symptoms" ADD CONSTRAINT "pages_page_content_service_symptoms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_who" ADD CONSTRAINT "pages_page_content_service_who_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_options" ADD CONSTRAINT "pages_page_content_service_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_steps" ADD CONSTRAINT "pages_page_content_service_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_stats" ADD CONSTRAINT "pages_page_content_service_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_related" ADD CONSTRAINT "pages_page_content_service_related_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_service_extra" ADD CONSTRAINT "pages_page_content_service_extra_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_legacy_nodes_items" ADD CONSTRAINT "pages_page_content_legacy_nodes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_page_content_legacy_nodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_page_content_legacy_nodes" ADD CONSTRAINT "pages_page_content_legacy_nodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_pillar_tags_v" ADD CONSTRAINT "_home_pillar_tags_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_pillars_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_pillar_pts_v" ADD CONSTRAINT "_home_pillar_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_pillars_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_pillars_v" ADD CONSTRAINT "_home_pillars_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_commitment" ADD CONSTRAINT "_pages_v_version_page_content_home_commitment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_reasons" ADD CONSTRAINT "_pages_v_version_page_content_home_reasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_group_items_v" ADD CONSTRAINT "_home_group_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_groups_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_groups_v" ADD CONSTRAINT "_home_groups_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_iv_title" ADD CONSTRAINT "_pages_v_version_page_content_home_iv_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_restore_title" ADD CONSTRAINT "_pages_v_version_page_content_home_restore_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_outcomes_title" ADD CONSTRAINT "_pages_v_version_page_content_home_outcomes_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_outcomes_note" ADD CONSTRAINT "_pages_v_version_page_content_home_outcomes_note_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_page_content_home_outcomes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_outcomes" ADD CONSTRAINT "_pages_v_version_page_content_home_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_faqs" ADD CONSTRAINT "_pages_v_version_page_content_home_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_home_closer_title" ADD CONSTRAINT "_pages_v_version_page_content_home_closer_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_about_tags" ADD CONSTRAINT "_pages_v_version_page_content_about_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_about_facts" ADD CONSTRAINT "_pages_v_version_page_content_about_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_about_welcome" ADD CONSTRAINT "_pages_v_version_page_content_about_welcome_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_about_notes" ADD CONSTRAINT "_pages_v_version_page_content_about_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_about_team" ADD CONSTRAINT "_pages_v_version_page_content_about_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_about_values" ADD CONSTRAINT "_pages_v_version_page_content_about_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_contact_hours" ADD CONSTRAINT "_pages_v_version_page_content_contact_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regen_points_v" ADD CONSTRAINT "_regen_points_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regen_pillars_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regen_graph_v" ADD CONSTRAINT "_regen_graph_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regen_pillars_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regen_pillars_v" ADD CONSTRAINT "_regen_pillars_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_regenerative_steps" ADD CONSTRAINT "_pages_v_version_page_content_regenerative_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_services_tags" ADD CONSTRAINT "_pages_v_version_page_content_services_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_services_facts" ADD CONSTRAINT "_pages_v_version_page_content_services_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hub_points_v" ADD CONSTRAINT "_hub_points_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_hub_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hub_extras_v" ADD CONSTRAINT "_hub_extras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_hub_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hub_services_v" ADD CONSTRAINT "_hub_services_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_paperwork_payments" ADD CONSTRAINT "_pages_v_version_page_content_paperwork_payments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_items_v" ADD CONSTRAINT "_legal_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_paras_v" ADD CONSTRAINT "_legal_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_sections_v" ADD CONSTRAINT "_legal_sections_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_intro" ADD CONSTRAINT "_pages_v_version_page_content_service_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_svc_understand_v" ADD CONSTRAINT "_svc_understand_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_tags" ADD CONSTRAINT "_pages_v_version_page_content_service_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_symptoms" ADD CONSTRAINT "_pages_v_version_page_content_service_symptoms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_who" ADD CONSTRAINT "_pages_v_version_page_content_service_who_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_options" ADD CONSTRAINT "_pages_v_version_page_content_service_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_steps" ADD CONSTRAINT "_pages_v_version_page_content_service_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_stats" ADD CONSTRAINT "_pages_v_version_page_content_service_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_related" ADD CONSTRAINT "_pages_v_version_page_content_service_related_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_service_extra" ADD CONSTRAINT "_pages_v_version_page_content_service_extra_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_legacy_nodes_items" ADD CONSTRAINT "_pages_v_version_page_content_legacy_nodes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_page_content_legacy_nodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_page_content_legacy_nodes" ADD CONSTRAINT "_pages_v_version_page_content_legacy_nodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_pillar_tags_order_idx" ON "home_pillar_tags" USING btree ("_order");
  CREATE INDEX "home_pillar_tags_parent_id_idx" ON "home_pillar_tags" USING btree ("_parent_id");
  CREATE INDEX "home_pillar_pts_order_idx" ON "home_pillar_pts" USING btree ("_order");
  CREATE INDEX "home_pillar_pts_parent_id_idx" ON "home_pillar_pts" USING btree ("_parent_id");
  CREATE INDEX "home_pillars_order_idx" ON "home_pillars" USING btree ("_order");
  CREATE INDEX "home_pillars_parent_id_idx" ON "home_pillars" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_commitment_order_idx" ON "pages_page_content_home_commitment" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_commitment_parent_id_idx" ON "pages_page_content_home_commitment" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_reasons_order_idx" ON "pages_page_content_home_reasons" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_reasons_parent_id_idx" ON "pages_page_content_home_reasons" USING btree ("_parent_id");
  CREATE INDEX "home_group_items_order_idx" ON "home_group_items" USING btree ("_order");
  CREATE INDEX "home_group_items_parent_id_idx" ON "home_group_items" USING btree ("_parent_id");
  CREATE INDEX "home_groups_order_idx" ON "home_groups" USING btree ("_order");
  CREATE INDEX "home_groups_parent_id_idx" ON "home_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_iv_title_order_idx" ON "pages_page_content_home_iv_title" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_iv_title_parent_id_idx" ON "pages_page_content_home_iv_title" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_restore_title_order_idx" ON "pages_page_content_home_restore_title" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_restore_title_parent_id_idx" ON "pages_page_content_home_restore_title" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_outcomes_title_order_idx" ON "pages_page_content_home_outcomes_title" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_outcomes_title_parent_id_idx" ON "pages_page_content_home_outcomes_title" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_outcomes_note_order_idx" ON "pages_page_content_home_outcomes_note" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_outcomes_note_parent_id_idx" ON "pages_page_content_home_outcomes_note" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_outcomes_order_idx" ON "pages_page_content_home_outcomes" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_outcomes_parent_id_idx" ON "pages_page_content_home_outcomes" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_faqs_order_idx" ON "pages_page_content_home_faqs" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_faqs_parent_id_idx" ON "pages_page_content_home_faqs" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_home_closer_title_order_idx" ON "pages_page_content_home_closer_title" USING btree ("_order");
  CREATE INDEX "pages_page_content_home_closer_title_parent_id_idx" ON "pages_page_content_home_closer_title" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_about_tags_order_idx" ON "pages_page_content_about_tags" USING btree ("_order");
  CREATE INDEX "pages_page_content_about_tags_parent_id_idx" ON "pages_page_content_about_tags" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_about_facts_order_idx" ON "pages_page_content_about_facts" USING btree ("_order");
  CREATE INDEX "pages_page_content_about_facts_parent_id_idx" ON "pages_page_content_about_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_about_welcome_order_idx" ON "pages_page_content_about_welcome" USING btree ("_order");
  CREATE INDEX "pages_page_content_about_welcome_parent_id_idx" ON "pages_page_content_about_welcome" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_about_notes_order_idx" ON "pages_page_content_about_notes" USING btree ("_order");
  CREATE INDEX "pages_page_content_about_notes_parent_id_idx" ON "pages_page_content_about_notes" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_about_team_order_idx" ON "pages_page_content_about_team" USING btree ("_order");
  CREATE INDEX "pages_page_content_about_team_parent_id_idx" ON "pages_page_content_about_team" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_about_values_order_idx" ON "pages_page_content_about_values" USING btree ("_order");
  CREATE INDEX "pages_page_content_about_values_parent_id_idx" ON "pages_page_content_about_values" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_contact_hours_order_idx" ON "pages_page_content_contact_hours" USING btree ("_order");
  CREATE INDEX "pages_page_content_contact_hours_parent_id_idx" ON "pages_page_content_contact_hours" USING btree ("_parent_id");
  CREATE INDEX "regen_points_order_idx" ON "regen_points" USING btree ("_order");
  CREATE INDEX "regen_points_parent_id_idx" ON "regen_points" USING btree ("_parent_id");
  CREATE INDEX "regen_graph_order_idx" ON "regen_graph" USING btree ("_order");
  CREATE INDEX "regen_graph_parent_id_idx" ON "regen_graph" USING btree ("_parent_id");
  CREATE INDEX "regen_pillars_order_idx" ON "regen_pillars" USING btree ("_order");
  CREATE INDEX "regen_pillars_parent_id_idx" ON "regen_pillars" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_regenerative_steps_order_idx" ON "pages_page_content_regenerative_steps" USING btree ("_order");
  CREATE INDEX "pages_page_content_regenerative_steps_parent_id_idx" ON "pages_page_content_regenerative_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_services_tags_order_idx" ON "pages_page_content_services_tags" USING btree ("_order");
  CREATE INDEX "pages_page_content_services_tags_parent_id_idx" ON "pages_page_content_services_tags" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_services_facts_order_idx" ON "pages_page_content_services_facts" USING btree ("_order");
  CREATE INDEX "pages_page_content_services_facts_parent_id_idx" ON "pages_page_content_services_facts" USING btree ("_parent_id");
  CREATE INDEX "hub_points_order_idx" ON "hub_points" USING btree ("_order");
  CREATE INDEX "hub_points_parent_id_idx" ON "hub_points" USING btree ("_parent_id");
  CREATE INDEX "hub_extras_order_idx" ON "hub_extras" USING btree ("_order");
  CREATE INDEX "hub_extras_parent_id_idx" ON "hub_extras" USING btree ("_parent_id");
  CREATE INDEX "hub_services_order_idx" ON "hub_services" USING btree ("_order");
  CREATE INDEX "hub_services_parent_id_idx" ON "hub_services" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_paperwork_payments_order_idx" ON "pages_page_content_paperwork_payments" USING btree ("_order");
  CREATE INDEX "pages_page_content_paperwork_payments_parent_id_idx" ON "pages_page_content_paperwork_payments" USING btree ("_parent_id");
  CREATE INDEX "legal_items_order_idx" ON "legal_items" USING btree ("_order");
  CREATE INDEX "legal_items_parent_id_idx" ON "legal_items" USING btree ("_parent_id");
  CREATE INDEX "legal_paras_order_idx" ON "legal_paras" USING btree ("_order");
  CREATE INDEX "legal_paras_parent_id_idx" ON "legal_paras" USING btree ("_parent_id");
  CREATE INDEX "legal_sections_order_idx" ON "legal_sections" USING btree ("_order");
  CREATE INDEX "legal_sections_parent_id_idx" ON "legal_sections" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_intro_order_idx" ON "pages_page_content_service_intro" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_intro_parent_id_idx" ON "pages_page_content_service_intro" USING btree ("_parent_id");
  CREATE INDEX "svc_understand_order_idx" ON "svc_understand" USING btree ("_order");
  CREATE INDEX "svc_understand_parent_id_idx" ON "svc_understand" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_tags_order_idx" ON "pages_page_content_service_tags" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_tags_parent_id_idx" ON "pages_page_content_service_tags" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_symptoms_order_idx" ON "pages_page_content_service_symptoms" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_symptoms_parent_id_idx" ON "pages_page_content_service_symptoms" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_who_order_idx" ON "pages_page_content_service_who" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_who_parent_id_idx" ON "pages_page_content_service_who" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_options_order_idx" ON "pages_page_content_service_options" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_options_parent_id_idx" ON "pages_page_content_service_options" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_steps_order_idx" ON "pages_page_content_service_steps" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_steps_parent_id_idx" ON "pages_page_content_service_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_stats_order_idx" ON "pages_page_content_service_stats" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_stats_parent_id_idx" ON "pages_page_content_service_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_related_order_idx" ON "pages_page_content_service_related" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_related_parent_id_idx" ON "pages_page_content_service_related" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_service_extra_order_idx" ON "pages_page_content_service_extra" USING btree ("_order");
  CREATE INDEX "pages_page_content_service_extra_parent_id_idx" ON "pages_page_content_service_extra" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_legacy_nodes_items_order_idx" ON "pages_page_content_legacy_nodes_items" USING btree ("_order");
  CREATE INDEX "pages_page_content_legacy_nodes_items_parent_id_idx" ON "pages_page_content_legacy_nodes_items" USING btree ("_parent_id");
  CREATE INDEX "pages_page_content_legacy_nodes_order_idx" ON "pages_page_content_legacy_nodes" USING btree ("_order");
  CREATE INDEX "pages_page_content_legacy_nodes_parent_id_idx" ON "pages_page_content_legacy_nodes" USING btree ("_parent_id");
  CREATE INDEX "_home_pillar_tags_v_order_idx" ON "_home_pillar_tags_v" USING btree ("_order");
  CREATE INDEX "_home_pillar_tags_v_parent_id_idx" ON "_home_pillar_tags_v" USING btree ("_parent_id");
  CREATE INDEX "_home_pillar_pts_v_order_idx" ON "_home_pillar_pts_v" USING btree ("_order");
  CREATE INDEX "_home_pillar_pts_v_parent_id_idx" ON "_home_pillar_pts_v" USING btree ("_parent_id");
  CREATE INDEX "_home_pillars_v_order_idx" ON "_home_pillars_v" USING btree ("_order");
  CREATE INDEX "_home_pillars_v_parent_id_idx" ON "_home_pillars_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_commitment_order_idx" ON "_pages_v_version_page_content_home_commitment" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_commitment_parent_id_idx" ON "_pages_v_version_page_content_home_commitment" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_reasons_order_idx" ON "_pages_v_version_page_content_home_reasons" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_reasons_parent_id_idx" ON "_pages_v_version_page_content_home_reasons" USING btree ("_parent_id");
  CREATE INDEX "_home_group_items_v_order_idx" ON "_home_group_items_v" USING btree ("_order");
  CREATE INDEX "_home_group_items_v_parent_id_idx" ON "_home_group_items_v" USING btree ("_parent_id");
  CREATE INDEX "_home_groups_v_order_idx" ON "_home_groups_v" USING btree ("_order");
  CREATE INDEX "_home_groups_v_parent_id_idx" ON "_home_groups_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_iv_title_order_idx" ON "_pages_v_version_page_content_home_iv_title" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_iv_title_parent_id_idx" ON "_pages_v_version_page_content_home_iv_title" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_restore_title_order_idx" ON "_pages_v_version_page_content_home_restore_title" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_restore_title_parent_id_idx" ON "_pages_v_version_page_content_home_restore_title" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_outcomes_title_order_idx" ON "_pages_v_version_page_content_home_outcomes_title" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_outcomes_title_parent_id_idx" ON "_pages_v_version_page_content_home_outcomes_title" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_outcomes_note_order_idx" ON "_pages_v_version_page_content_home_outcomes_note" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_outcomes_note_parent_id_idx" ON "_pages_v_version_page_content_home_outcomes_note" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_outcomes_order_idx" ON "_pages_v_version_page_content_home_outcomes" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_outcomes_parent_id_idx" ON "_pages_v_version_page_content_home_outcomes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_faqs_order_idx" ON "_pages_v_version_page_content_home_faqs" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_faqs_parent_id_idx" ON "_pages_v_version_page_content_home_faqs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_home_closer_title_order_idx" ON "_pages_v_version_page_content_home_closer_title" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_home_closer_title_parent_id_idx" ON "_pages_v_version_page_content_home_closer_title" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_about_tags_order_idx" ON "_pages_v_version_page_content_about_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_about_tags_parent_id_idx" ON "_pages_v_version_page_content_about_tags" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_about_facts_order_idx" ON "_pages_v_version_page_content_about_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_about_facts_parent_id_idx" ON "_pages_v_version_page_content_about_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_about_welcome_order_idx" ON "_pages_v_version_page_content_about_welcome" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_about_welcome_parent_id_idx" ON "_pages_v_version_page_content_about_welcome" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_about_notes_order_idx" ON "_pages_v_version_page_content_about_notes" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_about_notes_parent_id_idx" ON "_pages_v_version_page_content_about_notes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_about_team_order_idx" ON "_pages_v_version_page_content_about_team" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_about_team_parent_id_idx" ON "_pages_v_version_page_content_about_team" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_about_values_order_idx" ON "_pages_v_version_page_content_about_values" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_about_values_parent_id_idx" ON "_pages_v_version_page_content_about_values" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_contact_hours_order_idx" ON "_pages_v_version_page_content_contact_hours" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_contact_hours_parent_id_idx" ON "_pages_v_version_page_content_contact_hours" USING btree ("_parent_id");
  CREATE INDEX "_regen_points_v_order_idx" ON "_regen_points_v" USING btree ("_order");
  CREATE INDEX "_regen_points_v_parent_id_idx" ON "_regen_points_v" USING btree ("_parent_id");
  CREATE INDEX "_regen_graph_v_order_idx" ON "_regen_graph_v" USING btree ("_order");
  CREATE INDEX "_regen_graph_v_parent_id_idx" ON "_regen_graph_v" USING btree ("_parent_id");
  CREATE INDEX "_regen_pillars_v_order_idx" ON "_regen_pillars_v" USING btree ("_order");
  CREATE INDEX "_regen_pillars_v_parent_id_idx" ON "_regen_pillars_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_regenerative_steps_order_idx" ON "_pages_v_version_page_content_regenerative_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_regenerative_steps_parent_id_idx" ON "_pages_v_version_page_content_regenerative_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_services_tags_order_idx" ON "_pages_v_version_page_content_services_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_services_tags_parent_id_idx" ON "_pages_v_version_page_content_services_tags" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_services_facts_order_idx" ON "_pages_v_version_page_content_services_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_services_facts_parent_id_idx" ON "_pages_v_version_page_content_services_facts" USING btree ("_parent_id");
  CREATE INDEX "_hub_points_v_order_idx" ON "_hub_points_v" USING btree ("_order");
  CREATE INDEX "_hub_points_v_parent_id_idx" ON "_hub_points_v" USING btree ("_parent_id");
  CREATE INDEX "_hub_extras_v_order_idx" ON "_hub_extras_v" USING btree ("_order");
  CREATE INDEX "_hub_extras_v_parent_id_idx" ON "_hub_extras_v" USING btree ("_parent_id");
  CREATE INDEX "_hub_services_v_order_idx" ON "_hub_services_v" USING btree ("_order");
  CREATE INDEX "_hub_services_v_parent_id_idx" ON "_hub_services_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_paperwork_payments_order_idx" ON "_pages_v_version_page_content_paperwork_payments" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_paperwork_payments_parent_id_idx" ON "_pages_v_version_page_content_paperwork_payments" USING btree ("_parent_id");
  CREATE INDEX "_legal_items_v_order_idx" ON "_legal_items_v" USING btree ("_order");
  CREATE INDEX "_legal_items_v_parent_id_idx" ON "_legal_items_v" USING btree ("_parent_id");
  CREATE INDEX "_legal_paras_v_order_idx" ON "_legal_paras_v" USING btree ("_order");
  CREATE INDEX "_legal_paras_v_parent_id_idx" ON "_legal_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_legal_sections_v_order_idx" ON "_legal_sections_v" USING btree ("_order");
  CREATE INDEX "_legal_sections_v_parent_id_idx" ON "_legal_sections_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_intro_order_idx" ON "_pages_v_version_page_content_service_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_intro_parent_id_idx" ON "_pages_v_version_page_content_service_intro" USING btree ("_parent_id");
  CREATE INDEX "_svc_understand_v_order_idx" ON "_svc_understand_v" USING btree ("_order");
  CREATE INDEX "_svc_understand_v_parent_id_idx" ON "_svc_understand_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_tags_order_idx" ON "_pages_v_version_page_content_service_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_tags_parent_id_idx" ON "_pages_v_version_page_content_service_tags" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_symptoms_order_idx" ON "_pages_v_version_page_content_service_symptoms" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_symptoms_parent_id_idx" ON "_pages_v_version_page_content_service_symptoms" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_who_order_idx" ON "_pages_v_version_page_content_service_who" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_who_parent_id_idx" ON "_pages_v_version_page_content_service_who" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_options_order_idx" ON "_pages_v_version_page_content_service_options" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_options_parent_id_idx" ON "_pages_v_version_page_content_service_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_steps_order_idx" ON "_pages_v_version_page_content_service_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_steps_parent_id_idx" ON "_pages_v_version_page_content_service_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_stats_order_idx" ON "_pages_v_version_page_content_service_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_stats_parent_id_idx" ON "_pages_v_version_page_content_service_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_related_order_idx" ON "_pages_v_version_page_content_service_related" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_related_parent_id_idx" ON "_pages_v_version_page_content_service_related" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_service_extra_order_idx" ON "_pages_v_version_page_content_service_extra" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_service_extra_parent_id_idx" ON "_pages_v_version_page_content_service_extra" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_legacy_nodes_items_order_idx" ON "_pages_v_version_page_content_legacy_nodes_items" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_legacy_nodes_items_parent_id_idx" ON "_pages_v_version_page_content_legacy_nodes_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_page_content_legacy_nodes_order_idx" ON "_pages_v_version_page_content_legacy_nodes" USING btree ("_order");
  CREATE INDEX "_pages_v_version_page_content_legacy_nodes_parent_id_idx" ON "_pages_v_version_page_content_legacy_nodes" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_pillar_tags" CASCADE;
  DROP TABLE "home_pillar_pts" CASCADE;
  DROP TABLE "home_pillars" CASCADE;
  DROP TABLE "pages_page_content_home_commitment" CASCADE;
  DROP TABLE "pages_page_content_home_reasons" CASCADE;
  DROP TABLE "home_group_items" CASCADE;
  DROP TABLE "home_groups" CASCADE;
  DROP TABLE "pages_page_content_home_iv_title" CASCADE;
  DROP TABLE "pages_page_content_home_restore_title" CASCADE;
  DROP TABLE "pages_page_content_home_outcomes_title" CASCADE;
  DROP TABLE "pages_page_content_home_outcomes_note" CASCADE;
  DROP TABLE "pages_page_content_home_outcomes" CASCADE;
  DROP TABLE "pages_page_content_home_faqs" CASCADE;
  DROP TABLE "pages_page_content_home_closer_title" CASCADE;
  DROP TABLE "pages_page_content_about_tags" CASCADE;
  DROP TABLE "pages_page_content_about_facts" CASCADE;
  DROP TABLE "pages_page_content_about_welcome" CASCADE;
  DROP TABLE "pages_page_content_about_notes" CASCADE;
  DROP TABLE "pages_page_content_about_team" CASCADE;
  DROP TABLE "pages_page_content_about_values" CASCADE;
  DROP TABLE "pages_page_content_contact_hours" CASCADE;
  DROP TABLE "regen_points" CASCADE;
  DROP TABLE "regen_graph" CASCADE;
  DROP TABLE "regen_pillars" CASCADE;
  DROP TABLE "pages_page_content_regenerative_steps" CASCADE;
  DROP TABLE "pages_page_content_services_tags" CASCADE;
  DROP TABLE "pages_page_content_services_facts" CASCADE;
  DROP TABLE "hub_points" CASCADE;
  DROP TABLE "hub_extras" CASCADE;
  DROP TABLE "hub_services" CASCADE;
  DROP TABLE "pages_page_content_paperwork_payments" CASCADE;
  DROP TABLE "legal_items" CASCADE;
  DROP TABLE "legal_paras" CASCADE;
  DROP TABLE "legal_sections" CASCADE;
  DROP TABLE "pages_page_content_service_intro" CASCADE;
  DROP TABLE "svc_understand" CASCADE;
  DROP TABLE "pages_page_content_service_tags" CASCADE;
  DROP TABLE "pages_page_content_service_symptoms" CASCADE;
  DROP TABLE "pages_page_content_service_who" CASCADE;
  DROP TABLE "pages_page_content_service_options" CASCADE;
  DROP TABLE "pages_page_content_service_steps" CASCADE;
  DROP TABLE "pages_page_content_service_stats" CASCADE;
  DROP TABLE "pages_page_content_service_related" CASCADE;
  DROP TABLE "pages_page_content_service_extra" CASCADE;
  DROP TABLE "pages_page_content_legacy_nodes_items" CASCADE;
  DROP TABLE "pages_page_content_legacy_nodes" CASCADE;
  DROP TABLE "_home_pillar_tags_v" CASCADE;
  DROP TABLE "_home_pillar_pts_v" CASCADE;
  DROP TABLE "_home_pillars_v" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_commitment" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_reasons" CASCADE;
  DROP TABLE "_home_group_items_v" CASCADE;
  DROP TABLE "_home_groups_v" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_iv_title" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_restore_title" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_outcomes_title" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_outcomes_note" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_outcomes" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_faqs" CASCADE;
  DROP TABLE "_pages_v_version_page_content_home_closer_title" CASCADE;
  DROP TABLE "_pages_v_version_page_content_about_tags" CASCADE;
  DROP TABLE "_pages_v_version_page_content_about_facts" CASCADE;
  DROP TABLE "_pages_v_version_page_content_about_welcome" CASCADE;
  DROP TABLE "_pages_v_version_page_content_about_notes" CASCADE;
  DROP TABLE "_pages_v_version_page_content_about_team" CASCADE;
  DROP TABLE "_pages_v_version_page_content_about_values" CASCADE;
  DROP TABLE "_pages_v_version_page_content_contact_hours" CASCADE;
  DROP TABLE "_regen_points_v" CASCADE;
  DROP TABLE "_regen_graph_v" CASCADE;
  DROP TABLE "_regen_pillars_v" CASCADE;
  DROP TABLE "_pages_v_version_page_content_regenerative_steps" CASCADE;
  DROP TABLE "_pages_v_version_page_content_services_tags" CASCADE;
  DROP TABLE "_pages_v_version_page_content_services_facts" CASCADE;
  DROP TABLE "_hub_points_v" CASCADE;
  DROP TABLE "_hub_extras_v" CASCADE;
  DROP TABLE "_hub_services_v" CASCADE;
  DROP TABLE "_pages_v_version_page_content_paperwork_payments" CASCADE;
  DROP TABLE "_legal_items_v" CASCADE;
  DROP TABLE "_legal_paras_v" CASCADE;
  DROP TABLE "_legal_sections_v" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_intro" CASCADE;
  DROP TABLE "_svc_understand_v" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_tags" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_symptoms" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_who" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_options" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_steps" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_stats" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_related" CASCADE;
  DROP TABLE "_pages_v_version_page_content_service_extra" CASCADE;
  DROP TABLE "_pages_v_version_page_content_legacy_nodes_items" CASCADE;
  DROP TABLE "_pages_v_version_page_content_legacy_nodes" CASCADE;
  ALTER TABLE "pages" DROP COLUMN "page_content_template";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_hero_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_hero_alt";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_hero_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_hero_line";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_hero_tail";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_hero_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_primary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_primary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_secondary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_secondary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_pillar_eyebrow";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_pillar_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_pillar_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_backdrop";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_commitment_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_learn_more";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_why_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_why_primary";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_why_primary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_why_secondary";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_why_secondary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_iv_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_iv_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_iv_primary";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_iv_primary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_iv_secondary";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_iv_secondary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_restore_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_restore_mark";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_restore_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_restore_primary";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_restore_primary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_restore_secondary";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_restore_secondary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_outcomes_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_reviews_title_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_reviews_title_rest";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_reviews_intro";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_reviews_view_all";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_reviews_fallback";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_faq_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_closer_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_closer_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_closer_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_home_closer_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_kicker_prefix";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_h1";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_primary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_primary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_secondary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_secondary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_hero_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_hero_alt";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_focus_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_welcome_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_people_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_people_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_expect_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_expect_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_cta_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_cta_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_cta_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_cta_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_about_call_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_eyebrow";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_h1";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_call_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_email_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_visit_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_form_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_form_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_form_fallback_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_form_fallback_tail";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_questions_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_hours_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_follow_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_form_name";
  ALTER TABLE "pages" DROP COLUMN "page_content_contact_form_height";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_crumb_home";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_crumb_current";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_badge";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_mast_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_mast_em";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_h1";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_latest";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_read";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_cta_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_cta_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_cta_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_cta_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_blog_call_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_h1";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_primary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_primary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_secondary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_secondary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_hero_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_hero_alt";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_graphs_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_graphs_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_graphs_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_nav_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_learn_more";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_steps_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_steps_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_cta_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_cta_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_cta_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_cta_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_call_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_seo_name";
  ALTER TABLE "pages" DROP COLUMN "page_content_regenerative_seo_description";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_h1";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_lead_em";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_primary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_primary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_secondary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_secondary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_hero_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_hero_alt";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_learn_more";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_weight_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_cta_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_cta_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_cta_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_cta_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_call_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_seo_name";
  ALTER TABLE "pages" DROP COLUMN "page_content_services_seo_description";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_h1";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_primary_cta";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_primary_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_call_prefix";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_image_alt";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_prepare_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_forms_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_forms_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_intake_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_intake_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_pay_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_pay_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_cta_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_cta_body";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_cta_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_cta_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_paperwork_call_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_updated";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_intro";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_who_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_who_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_who_reach";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_who_or";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_clinic_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_clinic_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_legal_clinic_after";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_path";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_slug";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_kicker";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_h1";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_lead";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_understanding_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_src";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_alt";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_symptoms_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_who_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_options_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_closer_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_closer";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_extra_title";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_extra_href";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_extra_label";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_extra_image";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_extra_image_alt";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_seo_name";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_seo_description";
  ALTER TABLE "pages" DROP COLUMN "page_content_service_legacy";
  ALTER TABLE "pages" DROP COLUMN "page_content_legacy_h1";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_template";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_hero_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_hero_alt";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_hero_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_hero_line";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_hero_tail";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_hero_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_primary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_primary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_secondary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_secondary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_pillar_eyebrow";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_pillar_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_pillar_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_backdrop";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_commitment_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_learn_more";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_why_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_why_primary";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_why_primary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_why_secondary";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_why_secondary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_iv_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_iv_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_iv_primary";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_iv_primary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_iv_secondary";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_iv_secondary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_restore_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_restore_mark";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_restore_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_restore_primary";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_restore_primary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_restore_secondary";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_restore_secondary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_outcomes_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_reviews_title_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_reviews_title_rest";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_reviews_intro";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_reviews_view_all";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_reviews_fallback";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_faq_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_closer_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_closer_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_closer_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_home_closer_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_kicker_prefix";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_h1";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_primary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_primary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_secondary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_secondary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_hero_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_hero_alt";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_focus_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_welcome_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_people_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_people_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_expect_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_expect_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_cta_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_cta_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_cta_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_cta_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_about_call_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_eyebrow";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_h1";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_call_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_email_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_visit_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_form_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_form_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_form_fallback_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_form_fallback_tail";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_questions_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_hours_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_follow_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_form_name";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_contact_form_height";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_crumb_home";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_crumb_current";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_badge";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_mast_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_mast_em";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_h1";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_latest";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_read";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_cta_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_cta_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_cta_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_cta_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_blog_call_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_h1";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_primary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_primary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_secondary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_secondary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_hero_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_hero_alt";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_graphs_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_graphs_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_graphs_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_nav_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_learn_more";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_steps_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_steps_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_cta_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_cta_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_cta_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_cta_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_call_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_seo_name";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_regenerative_seo_description";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_h1";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_lead_em";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_primary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_primary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_secondary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_secondary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_hero_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_hero_alt";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_learn_more";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_weight_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_cta_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_cta_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_cta_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_cta_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_call_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_seo_name";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_services_seo_description";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_h1";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_primary_cta";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_primary_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_call_prefix";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_image_alt";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_prepare_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_forms_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_forms_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_intake_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_intake_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_pay_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_pay_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_cta_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_cta_body";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_cta_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_cta_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_paperwork_call_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_updated";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_intro";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_who_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_who_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_who_reach";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_who_or";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_clinic_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_clinic_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legal_clinic_after";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_path";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_slug";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_h1";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_lead";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_understanding_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_src";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_alt";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_symptoms_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_who_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_options_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_closer_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_closer";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_extra_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_extra_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_extra_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_extra_image";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_extra_image_alt";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_seo_name";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_seo_description";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_service_legacy";
  ALTER TABLE "_pages_v" DROP COLUMN "version_page_content_legacy_h1";
  DROP TYPE "public"."enum_pages_page_content_legacy_nodes_kind";
  DROP TYPE "public"."enum_pages_page_content_template";
  DROP TYPE "public"."enum__pages_v_version_page_content_legacy_nodes_kind";
  DROP TYPE "public"."enum__pages_v_version_page_content_template";`)
}

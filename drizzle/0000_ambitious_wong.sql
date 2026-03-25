--> statement-breakpoint
CREATE TABLE "asset_locations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"asset_id" uuid,
	"latitude" double precision,
	"longitude" double precision,
	"recorded_at" timestamp DEFAULT now()
);
--> statement-breakpoint
--> statement-breakpoint
-- CREATE TABLE "maintenance_logs" (
-- 	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
-- 	"asset_id" uuid,
-- 	"issue" text DEFAULT '',
-- 	"status" "maintenance_status" DEFAULT 'open',
-- 	"reported_at" timestamp DEFAULT now()
-- );
--> statement-breakpoint
ALTER TABLE "asset_locations" ADD CONSTRAINT "asset_locations_asset_id_assets_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."assets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
-- ALTER TABLE "shipments" ADD CONSTRAINT "shipments_asset_id_assets_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."assets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
-- ALTER TABLE "maintenance_logs" ADD CONSTRAINT "maintenance_logs_asset_id_assets_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."assets"("id") ON DELETE no action ON UPDATE no action;
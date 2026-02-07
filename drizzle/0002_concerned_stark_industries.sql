CREATE TYPE "public"."vehicle_status" AS ENUM('available', 'in_route', 'offline');--> statement-breakpoint
CREATE TYPE "public"."vehicle_type" AS ENUM('van', 'car', 'bus', 'suv', 'sedan', 'motorcycle');--> statement-breakpoint
CREATE TABLE "vehicle" (
	"id" text PRIMARY KEY NOT NULL,
	"driver_id" text NOT NULL,
	"plate_number" text NOT NULL,
	"vehicle_type" "vehicle_type" DEFAULT 'van' NOT NULL,
	"capacity" integer DEFAULT 15 NOT NULL,
	"current_passengers" integer DEFAULT 0 NOT NULL,
	"status" "vehicle_status" DEFAULT 'available' NOT NULL,
	"current_location_lat" real,
	"current_location_lng" real,
	"speed" real,
	"heading" real,
	"last_updated" timestamp DEFAULT now(),
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "vehicle_driver_id_unique" UNIQUE("driver_id")
);
--> statement-breakpoint
ALTER TABLE "vehicle" ADD CONSTRAINT "vehicle_driver_id_user_id_fk" FOREIGN KEY ("driver_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "vehicle_driverId_idx" ON "vehicle" USING btree ("driver_id");--> statement-breakpoint
CREATE INDEX "vehicle_status_idx" ON "vehicle" USING btree ("status");
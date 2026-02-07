CREATE TYPE "public"."passenger_pin_status" AS ENUM('active', 'picked_up', 'cancelled', 'expired');--> statement-breakpoint
CREATE TABLE "passenger_pin" (
	"id" text PRIMARY KEY NOT NULL,
	"passenger_id" text NOT NULL,
	"pickup_location" text NOT NULL,
	"pickup_location_lat" real NOT NULL,
	"pickup_location_lng" real NOT NULL,
	"pickup_time" timestamp with time zone,
	"notes" text,
	"status" "passenger_pin_status" DEFAULT 'active' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"expires_at" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "passenger_pin" ADD CONSTRAINT "passenger_pin_passenger_id_user_id_fk" FOREIGN KEY ("passenger_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "passenger_pin_passengerId_idx" ON "passenger_pin" USING btree ("passenger_id");--> statement-breakpoint
CREATE INDEX "passenger_pin_status_idx" ON "passenger_pin" USING btree ("status");--> statement-breakpoint
CREATE INDEX "passenger_pin_expiresAt_idx" ON "passenger_pin" USING btree ("expires_at");
CREATE TABLE "bookings" (
	"id" serial PRIMARY KEY,
	"party_id" integer NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "experiences" (
	"id" serial PRIMARY KEY,
	"party_id" integer NOT NULL,
	"user_name" text NOT NULL,
	"content" text NOT NULL,
	"media_url" text,
	"media_type" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "parties" (
	"id" serial PRIMARY KEY,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"date" timestamp NOT NULL,
	"image_url" text,
	"price" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_party_id_parties_id_fkey" FOREIGN KEY ("party_id") REFERENCES "parties"("id");--> statement-breakpoint
ALTER TABLE "experiences" ADD CONSTRAINT "experiences_party_id_parties_id_fkey" FOREIGN KEY ("party_id") REFERENCES "parties"("id");
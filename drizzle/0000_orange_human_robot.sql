CREATE TABLE "products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"category" text NOT NULL,
	"karat" text NOT NULL,
	"metal" text NOT NULL,
	"net_weight" numeric(8, 2) NOT NULL,
	"gross_weight" numeric(8, 2) NOT NULL,
	"stone_name" text,
	"stone_count" integer,
	"stone_value" numeric(10, 2),
	"making_type" text NOT NULL,
	"making_value" numeric(10, 2) NOT NULL,
	"image_url" text NOT NULL,
	"alt" text NOT NULL,
	"story" text NOT NULL,
	"occasions" text[] DEFAULT '{}' NOT NULL,
	"pieces" integer DEFAULT 1 NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "products_status_category_idx" ON "products" USING btree ("status","category");
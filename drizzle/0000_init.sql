CREATE TYPE "public"."activity_type" AS ENUM('seed', 'fertilizer', 'pesticide', 'labour', 'weeding', 'irrigation', 'transport', 'other');--> statement-breakpoint
CREATE TYPE "public"."plot_status" AS ENUM('active', 'harvested', 'archived');--> statement-breakpoint
CREATE TYPE "public"."unit_of_measure" AS ENUM('bags', 'kg');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('farmer', 'admin');--> statement-breakpoint
CREATE TABLE "farm_activities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"plot_id" uuid NOT NULL,
	"activity_type" "activity_type" NOT NULL,
	"description" text NOT NULL,
	"cost_ghs" numeric(12, 2) NOT NULL,
	"activity_date" date NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "harvest_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"plot_id" uuid NOT NULL,
	"quantity" numeric(12, 2) NOT NULL,
	"market_price_per_unit" numeric(12, 2) NOT NULL,
	"harvest_date" date NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "plots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"plot_name" text NOT NULL,
	"crop_type" text NOT NULL,
	"acreage" numeric(10, 2) NOT NULL,
	"planting_date" date NOT NULL,
	"unit_of_measure" "unit_of_measure" NOT NULL,
	"status" "plot_status" DEFAULT 'active' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"phone" text,
	"location" text,
	"role" "user_role" DEFAULT 'farmer' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "farm_activities" ADD CONSTRAINT "farm_activities_plot_id_plots_id_fk" FOREIGN KEY ("plot_id") REFERENCES "public"."plots"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "harvest_logs" ADD CONSTRAINT "harvest_logs_plot_id_plots_id_fk" FOREIGN KEY ("plot_id") REFERENCES "public"."plots"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "plots" ADD CONSTRAINT "plots_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
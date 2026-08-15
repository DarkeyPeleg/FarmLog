import { config } from "dotenv";
import { hashPassword } from "../lib/password";
import { eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

config({ path: ".env.local" });

async function withRetry<T>(fn: () => Promise<T>, attempts = 5): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 750 * (i + 1)));
    }
  }
  throw lastError;
}

async function seed() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  const db = drizzle(neon(url), { schema });
  const farmerHash = await hashPassword("FarmLog2026!");
  const adminHash = await hashPassword("Admin2026!");

  await withRetry(() =>
    db.delete(schema.users).where(eq(schema.users.email, "ama@farmlog.test")),
  );
  await withRetry(() =>
    db.delete(schema.users).where(eq(schema.users.email, "admin@farmlog.test")),
  );

  const [farmer] = await db
    .insert(schema.users)
    .values({
      name: "Ama Mensah",
      email: "ama@farmlog.test",
      passwordHash: farmerHash,
      phone: "0244123456",
      location: "Tamale",
      role: "farmer",
    })
    .returning();

  await db.insert(schema.users).values({
    name: "FarmLog Admin",
    email: "admin@farmlog.test",
    passwordHash: adminHash,
    location: "Accra",
    role: "admin",
  });

  const [maize] = await db
    .insert(schema.plots)
    .values({
      userId: farmer.id,
      plotName: "North maize field",
      cropType: "maize",
      acreage: "2.40",
      plantingDate: "2026-04-12",
      latitude: "9.432100",
      longitude: "-0.849200",
      unitOfMeasure: "bags",
      status: "active",
    })
    .returning();

  const [cassava] = await db
    .insert(schema.plots)
    .values({
      userId: farmer.id,
      plotName: "River cassava",
      cropType: "cassava",
      acreage: "1.00",
      plantingDate: "2026-05-01",
      latitude: "9.398400",
      longitude: "-0.835100",
      unitOfMeasure: "kg",
      status: "active",
    })
    .returning();

  await db.insert(schema.farmActivities).values([
    {
      plotId: maize.id,
      activityType: "seed_planting",
      description: "Maize seed for 2.4 acres",
      costGhs: "400.00",
      activityDate: "2026-04-12",
    },
    {
      plotId: maize.id,
      activityType: "fertilizer",
      description: "NPK and urea",
      costGhs: "500.00",
      activityDate: "2026-05-03",
    },
    {
      plotId: maize.id,
      activityType: "labour",
      description: "Planting and weeding crew",
      costGhs: "300.00",
      activityDate: "2026-05-20",
    },
    {
      plotId: cassava.id,
      activityType: "labour",
      description: "Mound making",
      costGhs: "150.00",
      activityDate: "2026-05-02",
    },
    {
      plotId: cassava.id,
      activityType: "fertilizer",
      description: "Cassava fertilizer",
      costGhs: "200.00",
      activityDate: "2026-06-10",
    },
    {
      plotId: cassava.id,
      activityType: "pesticide_fungicide",
      description: "Fungicide spray",
      costGhs: "100.00",
      activityDate: "2026-07-04",
    },
  ]);

  await db.insert(schema.harvestLogs).values([
    {
      plotId: maize.id,
      quantity: "40.00",
      unitOfMeasure: "bags",
      marketPricePerUnit: "80.00",
      harvestDate: "2026-08-01",
    },
    {
      plotId: cassava.id,
      quantity: "80.00",
      unitOfMeasure: "kg",
      marketPricePerUnit: "5.00",
      harvestDate: "2026-08-10",
    },
  ]);

  await db.insert(schema.todos).values([
    {
      userId: farmer.id,
      title: "Check maize stand after rain",
      notes: "Walk the north field",
      dueDate: "2026-08-14",
      done: true,
    },
    {
      userId: farmer.id,
      title: "Buy fertilizer in Tamale",
      notes: "NPK for the second dressing",
      dueDate: "2026-08-15",
      done: false,
    },
    {
      userId: farmer.id,
      title: "Weed cassava plot",
      dueDate: "2026-08-18",
      done: false,
    },
  ]);

  console.log("Seeded Ama Mensah (ama@farmlog.test) and admin@farmlog.test");
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

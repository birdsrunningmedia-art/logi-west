"use server";

import { db } from "@/db";
import { asset } from "@/db/schema";
import { sum, eq } from "drizzle-orm";

export async function getMonthlyTonnage() {
  try {
    const [{ total = 0 }] = await db
      .select({ total: sum(asset.capacity) })
      .from(asset)
      .where(eq(asset.status, "active"));

    return { total };
  } catch (error) {
    console.error("getTonnage error:", error);
    return { total: 0 };
  }
}

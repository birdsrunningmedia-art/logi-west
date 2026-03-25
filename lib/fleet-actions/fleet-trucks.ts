"use server";

import { db } from "@/db";
import { asset } from "@/db/schema";
import { count, eq, and } from "drizzle-orm";

export async function getFleetActiveTruck() {
  try {
    const [{ total = 0 }] = await db
      .select({ total: count() })
      .from(asset)
      .where(and(eq(asset.type, "truck"), eq(asset.status, "active")));

    const totalTruck = total;
    return { totalTruck };
  } catch (error) {
    console.error("getFleetActiveTruck error:", error);
    return { total: 0 };
  }
}

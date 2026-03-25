"use server";

import { db } from "@/db";
import { asset } from "@/db/schema";
import { count, eq, and } from "drizzle-orm";

export async function getFleetActiveBarge() {
  try {
    const [{ total = 0 }] = await db
      .select({ total: count() })
      .from(asset)
      .where(and(eq(asset.type, "barge"), eq(asset.status, "active")));

    const totalBarge = total;
    return { totalBarge };
  } catch (error) {
    console.error("getFleetActiveBarge error:", error);
    return { total: 0 };
  }
}

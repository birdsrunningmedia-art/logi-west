"use server";

import { db } from "@/db";
import { maintenance } from "@/db/schema/maintenance";
import { asset } from "@/db/schema/assets";
import { eq } from "drizzle-orm";

export async function getRecentMaintenance() {
  const logs = await db
    .select({
      id: maintenance.id,
      assetId: asset.assetCode,
      issue: maintenance.issue,
      status: maintenance.status,
      reportedAt: maintenance.reportedAt,
    })
    .from(maintenance)
    .leftJoin(asset, eq(maintenance.assetId, asset.id))
    .limit(5);

  return logs.map((log) => ({
    id: log.id,
    assetId: log.assetId ?? "UNKNOWN",
    issue: log.issue ?? "",
    status: log.status ?? "open",
    reportedAt: log.reportedAt ?? new Date(),
  }));
}
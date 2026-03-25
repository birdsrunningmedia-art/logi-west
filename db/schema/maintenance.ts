import { pgTable as table, pgEnum } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";
import { asset } from "./assets";

export const maintenanceStatus = pgEnum("maintenance_status", ["open", "resolved"]);

export const maintenance = table("maintenance_logs", {
  id: t.uuid("id").primaryKey().defaultRandom(), // generates random UUID by default
  assetId: t.uuid("asset_id").references(() => asset.id),
  issue: t.text().default(""),
  status: maintenanceStatus().default("open"),
  reportedAt: t.timestamp("reported_at").defaultNow(),
});

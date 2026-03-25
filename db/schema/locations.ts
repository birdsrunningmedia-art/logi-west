import { pgTable as table } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";
import { asset } from "./assets";

export const assetLocation = table("asset_locations", {
  id: t.uuid("id").primaryKey().defaultRandom(), // generates random UUID by default
  assetId: t.uuid("asset_id").references(() => asset.id),
  latitude: t.doublePrecision("latitude"),
  longitude: t.doublePrecision("longitude"),
  recordedAt: t.timestamp("recorded_at").defaultNow(),
});

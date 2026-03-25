import { pgTable as table, pgEnum } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";
import { asset } from "./assets";

export const shipmentStatusEnum = pgEnum("shipment_status", ["pending", "in_transit", "delivered"]);

export const shipment = table("shipments", {
  id: t.uuid("id").primaryKey().defaultRandom(), // generates random UUID by default
  trackingNumber: t.text("tracking_number").default(""),
  origin: t.text().default(""),
  destination: t.text().default(""),
  cargoWeight: t.integer("cargo_weight").default(0),
  status: shipmentStatusEnum().default('pending'),
  assetId: t.uuid("asset_id").references(()=> asset.id)
});


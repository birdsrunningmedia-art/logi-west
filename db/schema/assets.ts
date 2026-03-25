import { pgTable, uuid, text, pgEnum, integer } from "drizzle-orm/pg-core";

export const typeEnum = pgEnum("asset_type", ["truck", "barge"]);
export const assetStatusEnum = pgEnum("asset_status", ["active", "maintenance"]);

export const asset = pgTable("assets", {
  id: uuid("id").primaryKey().defaultRandom(), // generates random UUID by default
  assetCode: text("asset_code").default(""),
  type: typeEnum().default("truck"),
  capacity: integer().default(0),
  status: assetStatusEnum().default("active"),
});
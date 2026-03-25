import { relations } from "drizzle-orm";
import { asset } from "./assets";
import { shipment } from "./shipments";
import { assetLocation } from "./locations";

// asset relations
// asset to many shipment
// asset to many maintenance
// asset to many location
export const assetRelations = relations(asset, ({ many }) => ({
  shipment: many(shipment),
  locations: many(assetLocation),
}));

// shipment relations
// many shipment to one asset
export const shipmentRelations = relations(shipment, ({ one }) => ({
  asset: one(asset, { fields: [shipment.assetId], references: [asset.id] }),
}));

// location relations
// many location to one asset
export const assetLocationRelations = relations(assetLocation, ({ one }) => ({
  asset: one(asset, {
    fields: [assetLocation.assetId],
    references: [asset.id],
  }),
}));

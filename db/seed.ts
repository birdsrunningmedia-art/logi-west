import { faker } from "@faker-js/faker";
import { db } from ".";
import { asset, maintenance, shipment } from "./schema";

const locations = [
  { city: "Lagos", latitude: 6.5244, longitude: 3.3792 },
  { city: "Abuja", latitude: 9.0765, longitude: 7.3986 },
  { city: "Kano", latitude: 12.0022, longitude: 8.592 },
  { city: "Ibadan", latitude: 7.3775, longitude: 3.947 },
  { city: "Port Harcourt", latitude: 4.8156, longitude: 7.0498 },
  { city: "Benin City", latitude: 6.335, longitude: 5.6037 },
  { city: "Enugu", latitude: 6.4499, longitude: 7.496 },
  { city: "Kaduna", latitude: 10.5105, longitude: 7.4165 },
  { city: "Jos", latitude: 9.8965, longitude: 8.8583 },
  { city: "Ilorin", latitude: 8.4966, longitude: 4.5421 },
  { city: "Abeokuta", latitude: 7.1557, longitude: 3.3451 },
  { city: "Akure", latitude: 7.2571, longitude: 5.2058 },
  { city: "Warri", latitude: 5.5544, longitude: 5.7932 },
  { city: "Uyo", latitude: 5.038, longitude: 7.908 },
  { city: "Calabar", latitude: 4.9517, longitude: 8.322 },
  { city: "Sokoto", latitude: 13.0059, longitude: 5.2476 },
  { city: "Maiduguri", latitude: 11.8469, longitude: 13.1603 },
  { city: "Owerri", latitude: 5.4833, longitude: 7.0333 },
  { city: "Onitsha", latitude: 6.1468, longitude: 6.7857 },
  { city: "Asaba", latitude: 6.204, longitude: 6.7338 },
  { city: "Accra", country: "Ghana", latitude: 5.6037, longitude: -0.187 },
  { city: "Kumasi", country: "Ghana", latitude: 6.6885, longitude: -1.6244 },
  { city: "Tamale", country: "Ghana", latitude: 9.4075, longitude: -0.8533 },
  {
    city: "Abidjan",
    country: "Côte d'Ivoire",
    latitude: 5.3453,
    longitude: -4.0244,
  },
  {
    city: "Bouaké",
    country: "Côte d'Ivoire",
    latitude: 7.6833,
    longitude: -5.0333,
  },
  {
    city: "Yamoussoukro",
    country: "Côte d'Ivoire",
    latitude: 6.8276,
    longitude: -5.2893,
  },
  { city: "Dakar", country: "Senegal", latitude: 14.7167, longitude: -17.4677 },
  { city: "Touba", country: "Senegal", latitude: 14.867, longitude: -15.883 },
  {
    city: "Saint-Louis",
    country: "Senegal",
    latitude: 16.0179,
    longitude: -16.4896,
  },
  { city: "Bamako", country: "Mali", latitude: 12.6392, longitude: -8.0029 },
  { city: "Sikasso", country: "Mali", latitude: 11.3175, longitude: -5.6665 },
  {
    city: "Ouagadougou",
    country: "Burkina Faso",
    latitude: 12.3714,
    longitude: -1.5197,
  },
  {
    city: "Bobo-Dioulasso",
    country: "Burkina Faso",
    latitude: 11.1771,
    longitude: -4.2979,
  },
  { city: "Niamey", country: "Niger", latitude: 13.5116, longitude: 2.1254 },
  { city: "Zinder", country: "Niger", latitude: 13.8072, longitude: 8.9881 },
  { city: "Lomé", country: "Togo", latitude: 6.1319, longitude: 1.2228 },
  { city: "Sokodé", country: "Togo", latitude: 8.9833, longitude: 1.1333 },
  { city: "Cotonou", country: "Benin", latitude: 6.3703, longitude: 2.3912 },
  { city: "Porto-Novo", country: "Benin", latitude: 6.4969, longitude: 2.6289 },
  { city: "Conakry", country: "Guinea", latitude: 9.6412, longitude: -13.5784 },
  { city: "Kankan", country: "Guinea", latitude: 10.3854, longitude: -9.3057 },
  {
    city: "Freetown",
    country: "Sierra Leone",
    latitude: 8.4657,
    longitude: -13.2317,
  },
  {
    city: "Bo",
    country: "Sierra Leone",
    latitude: 7.9647,
    longitude: -11.7383,
  },
  {
    city: "Monrovia",
    country: "Liberia",
    latitude: 6.3156,
    longitude: -10.8074,
  },
  { city: "Gbarnga", country: "Liberia", latitude: 7.0103, longitude: -9.4722 },
  { city: "Banjul", country: "Gambia", latitude: 13.4549, longitude: -16.579 },
  {
    city: "Serekunda",
    country: "Gambia",
    latitude: 13.4383,
    longitude: -16.6781,
  },
];

async function seedShipment() {
  const assets = await db.select({ id: asset.id }).from(asset);

  const shipmentData = [];

  for (const a of assets) {
    // each asset can carry multiple shipments
    const shipmentCount = faker.number.int({ min: 1, max: 3 });

    for (let i = 0; i < shipmentCount; i++) {
      const origin = faker.helpers.arrayElement(locations);

      // ensure destination is different
      let destination = faker.helpers.arrayElement(locations);
      while (destination.city === origin.city) {
        destination = faker.helpers.arrayElement(locations);
      }

      shipmentData.push({
        trackingNumber: `TRK-${faker.string.alphanumeric(10).toUpperCase()}`,

        // store readable route
        origin: origin.city,
        destination: destination.city,

        cargoWeight: faker.number.int({ min: 100, max: 10000 }), // kg

        status: faker.helpers.arrayElement([
          "pending",
          "in_transit",
          "delivered",
        ]),

        assetId: a.id,
      });
    }
  }

  // batch insert (IMPORTANT)
  const batchSize = 100;

  for (let i = 0; i < shipmentData.length; i += batchSize) {
    const batch = shipmentData.slice(i, i + batchSize);
    await db.insert(shipment).values(batch);
  }

  console.log("Shipments seeded:", shipmentData.length);
}

seedShipment();
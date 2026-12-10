
const path = require("node:path");
const { pathToFileURL } = require("node:url");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const { pool } = require("../config/database");

const hotelProfiles = [
  {
    suffix: "Grand Hotel",
    room: "Deluxe Room",
    multiplier: 0.85,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
    roomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    secondRoomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    poolImage: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Restaurant", "Room Service", "24/7 Reception"],
    highlights: ["Comfortable rooms", "Professional hospitality", "Convenient stay"],
  },
  {
    suffix: "Comfort Inn",
    room: "Standard Room",
    multiplier: 0.65,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80",
    roomImage: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
    secondRoomImage: "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1200&q=80",
    poolImage: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Free Wi-Fi", "Daily Housekeeping", "Air Conditioning", "Front Desk", "Laundry"],
    highlights: ["Budget-friendly sample rate", "Essential facilities", "Simple accommodation"],
  },
  {
    suffix: "Premium Stay",
    room: "Premium Room",
    multiplier: 1.05,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80",
    roomImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    secondRoomImage: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    poolImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Free Wi-Fi", "Premium Room", "Restaurant", "Room Service", "Breakfast Option"],
    highlights: ["Premium-style room", "Modern interiors", "Comfort-focused stay"],
  },
  {
    suffix: "Boutique Retreat",
    room: "Boutique Room",
    multiplier: 1.2,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    secondRoomImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    poolImage: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Free Wi-Fi", "Boutique Interiors", "Restaurant", "Room Service", "Lounge"],
    highlights: ["Boutique-inspired interiors", "Relaxed atmosphere", "Distinct room style"],
  },
  {
    suffix: "Family Resort",
    room: "Family Suite",
    multiplier: 1.35,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
    roomImage: "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1200&q=80",
    secondRoomImage: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
    poolImage: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Family Suite", "Free Wi-Fi", "Restaurant", "Lounge", "Front Desk"],
    highlights: ["Family-sized room type", "Shared relaxation spaces", "Multiple guest capacity"],
  },
  {
    suffix: "City View Hotel",
    room: "City View Room",
    multiplier: 0.95,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=1400&q=80",
    roomImage: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
    secondRoomImage: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    poolImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Free Wi-Fi", "City View Room", "Air Conditioning", "Restaurant", "Housekeeping"],
    highlights: ["City-inspired stay", "Modern-style rooms", "Convenient accommodation"],
  },
  {
    suffix: "Luxury Palace",
    room: "Luxury Suite",
    multiplier: 1.7,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    secondRoomImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    poolImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Luxury Suite", "Free Wi-Fi", "Restaurant", "Room Service", "Lounge", "Premium Interiors"],
    highlights: ["Luxury-style accommodation", "Spacious suite", "Premium interiors"],
  },
  {
    suffix: "Signature Resort",
    room: "Signature Room",
    multiplier: 1.45,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1400&q=80",
    roomImage: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
    secondRoomImage: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    poolImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Free Wi-Fi", "Signature Room", "Restaurant", "Room Service", "Relaxation Area"],
    highlights: ["Resort-inspired stay", "Signature room style", "Relaxation-focused experience"],
  },
];

const premiumCountries = new Set([
  "France",
  "Switzerland",
  "United Kingdom",
  "USA",
  "Greece",
  "Italy",
  "Australia",
  "Singapore",
  "Japan",
]);

const tropicalCountries = new Set([
  "Indonesia",
  "Thailand",
  "Maldives",
  "Mauritius",
  "UAE",
  "Turkey",
]);

function numericPrice(value) {
  const amount = Number(String(value || "").replace(/[^0-9.]/g, ""));

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error(`Invalid price value: ${value}`);
  }

  return amount;
}

function getBaseRoomPrice(destination) {
  if (destination.country === "India") {
    return 3500 + (destination.id % 5) * 500;
  }

  if (["Maldives", "Mauritius"].includes(destination.country)) {
    return 12000 + (destination.id % 4) * 1500;
  }

  if (premiumCountries.has(destination.country)) {
    return 9500 + (destination.id % 5) * 1500;
  }

  if (tropicalCountries.has(destination.country)) {
    return 5500 + (destination.id % 5) * 1000;
  }

  return 6000 + (destination.id % 4) * 1000;
}

function createHotel(destination, profile, index) {
  const roundedPrice =
    Math.round(
      (getBaseRoomPrice(destination) * profile.multiplier) / 500
    ) * 500;

  const nights = String(destination.duration || "").match(/\d+\s*Nights?/i);

  return {
    sourceId: Number(destination.id) * 100 + index + 1,
    destinationId: Number(destination.id),
    name: `${destination.name} ${profile.suffix}`,
    location: `${destination.name}, ${destination.country}`,
    rating: profile.rating,
    price: Math.max(2000, roundedPrice),
    room: profile.room,
    nights: nights ? nights[0] : "3 Nights",
    checkIn: index === 5 ? "3:00 PM" : "2:00 PM",
    checkOut: index === 5 ? "11:00 AM" : "12:00 PM",
    image: profile.image,
    roomImage: profile.roomImage,
    secondRoomImage: profile.secondRoomImage,
    poolImage: profile.poolImage,
    description: `${profile.suffix} is a sample accommodation option for ${destination.name}. It features a ${profile.room.toLowerCase()} category and illustrative amenities for this website project.`,
    amenities: profile.amenities,
    highlights: profile.highlights,
  };
}

// Child-table helper.
// Tables with display_order use the default true.
// hotel_amenities and hotel_highlights pass false.
async function insertChildIfMissing(
  connection,
  table,
  parentColumn,
  parentId,
  valueColumn,
  value,
  order,
  hasDisplayOrder = true
) {
  const [existing] = await connection.execute(
    `SELECT 1 FROM ${table}
     WHERE ${parentColumn} = ? AND ${valueColumn} = ?
     LIMIT 1`,
    [parentId, value]
  );

  if (existing.length === 0) {
    if (hasDisplayOrder) {
      await connection.execute(
        `INSERT INTO ${table}
          (${parentColumn}, ${valueColumn}, display_order)
         VALUES (?, ?, ?)`,
        [parentId, value, order]
      );
    } else {
      await connection.execute(
        `INSERT INTO ${table}
          (${parentColumn}, ${valueColumn})
         VALUES (?, ?)`,
        [parentId, value]
      );
    }
  }
}

async function main() {
  const root = path.resolve(__dirname, "../..");

  const destinationsPath = path.join(
    root,
    "src",
    "data",
    "destinations.js"
  );

  const packagesPath = path.join(
    root,
    "src",
    "data",
    "packages.js"
  );

  const { default: destinations } = await import(
    pathToFileURL(destinationsPath).href
  );

  const { default: packages } = await import(
    pathToFileURL(packagesPath).href
  );

  if (!Array.isArray(destinations) || destinations.length !== 30) {
    throw new Error(
      `Expected 30 destinations; found ${destinations?.length}`
    );
  }

  if (!Array.isArray(packages) || packages.length !== 20) {
    throw new Error(
      `Expected 20 packages; found ${packages?.length}`
    );
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // 1. Seed the 30 frontend destinations.
    for (const destination of destinations) {
      await connection.execute(
        `INSERT INTO destinations
          (source_id, name, country, price_label, price_amount,
           image_url, description, duration, package_name, package_price_label)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           name = VALUES(name),
           country = VALUES(country),
           price_label = VALUES(price_label),
           price_amount = VALUES(price_amount),
           image_url = VALUES(image_url),
           description = VALUES(description),
           duration = VALUES(duration),
           package_name = VALUES(package_name),
           package_price_label = VALUES(package_price_label)`,
        [
          Number(destination.id),
          destination.name,
          destination.country || "",
          destination.price || "",
          numericPrice(destination.price),
          destination.image || "",
          destination.description || "",
          destination.duration || "",
          destination.packageName || "",
          destination.packagePrice || destination.price || "",
        ]
      );

      const [rows] = await connection.execute(
        "SELECT destination_id FROM destinations WHERE source_id = ?",
        [Number(destination.id)]
      );

      const destinationDbId = rows[0].destination_id;

      for (let i = 0; i < (destination.places || []).length; i++) {
        await insertChildIfMissing(
          connection,
          "destination_places",
          "destination_id",
          destinationDbId,
          "place_name",
          destination.places[i],
          i
        );
      }
    }

    // 2. Create the four extra destinations needed by packages.
    const extraDestinations = [
      { sourceId: -1001, name: "Cairo", country: "Egypt" },
      { sourceId: -1002, name: "Vietnam", country: "Vietnam" },
      { sourceId: -1003, name: "Pokhara", country: "Nepal" },
      { sourceId: -1004, name: "Cape Town", country: "South Africa" },
    ];

    for (const extra of extraDestinations) {
      const relatedPackage = packages.find((item) =>
        item.location.toLowerCase().startsWith(extra.name.toLowerCase())
      );

      await connection.execute(
        `INSERT INTO destinations
          (source_id, name, country, price_label, price_amount,
           image_url, description, duration, package_name, package_price_label)
         VALUES (?, ?, ?, ?, 0, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           name = VALUES(name),
           country = VALUES(country),
           image_url = VALUES(image_url),
           description = VALUES(description),
           duration = VALUES(duration),
           package_name = VALUES(package_name),
           package_price_label = VALUES(package_price_label)`,
        [
          extra.sourceId,
          extra.name,
          extra.country,
          "Package destination",
          relatedPackage?.image || "",
          relatedPackage?.description || "",
          relatedPackage?.duration || "",
          relatedPackage?.title || "",
          relatedPackage?.price || "",
        ]
      );
    }

    // 3. Seed 8 sample hotels for each of the 30 original destinations.
    let hotelCount = 0;

    for (const destination of destinations) {
      const [destinationRows] = await connection.execute(
        "SELECT destination_id FROM destinations WHERE source_id = ?",
        [Number(destination.id)]
      );

      const destinationDbId = destinationRows[0].destination_id;

      for (let i = 0; i < hotelProfiles.length; i++) {
        const hotel = createHotel(
          destination,
          hotelProfiles[i],
          i
        );

        await connection.execute(
          `INSERT INTO hotels
            (source_id, destination_id, name, location, rating,
             rating_is_sample, price, currency, room, nights,
             check_in_time, check_out_time, image_url,
             room_image_url, second_room_image_url, pool_image_url,
             description, data_type)
           VALUES (?, ?, ?, ?, ?, TRUE, ?, 'INR', ?, ?, ?, ?, ?, ?, ?, ?, ?, 'sample')
           ON DUPLICATE KEY UPDATE
             destination_id = VALUES(destination_id),
             name = VALUES(name),
             location = VALUES(location),
             rating = VALUES(rating),
             rating_is_sample = VALUES(rating_is_sample),
             price = VALUES(price),
             currency = VALUES(currency),
             room = VALUES(room),
             nights = VALUES(nights),
             check_in_time = VALUES(check_in_time),
             check_out_time = VALUES(check_out_time),
             image_url = VALUES(image_url),
             room_image_url = VALUES(room_image_url),
             second_room_image_url = VALUES(second_room_image_url),
             pool_image_url = VALUES(pool_image_url),
             description = VALUES(description),
             data_type = VALUES(data_type)`,
          [
            hotel.sourceId,
            destinationDbId,
            hotel.name,
            hotel.location,
            hotel.rating,
            hotel.price,
            hotel.room,
            hotel.nights,
            hotel.checkIn,
            hotel.checkOut,
            hotel.image,
            hotel.roomImage,
            hotel.secondRoomImage,
            hotel.poolImage,
            hotel.description,
          ]
        );

        const [hotelRows] = await connection.execute(
          "SELECT hotel_id FROM hotels WHERE source_id = ?",
          [hotel.sourceId]
        );

        const hotelDbId = hotelRows[0].hotel_id;

        // Hotel amenities: no display_order column.
        for (let j = 0; j < hotel.amenities.length; j++) {
          await insertChildIfMissing(
            connection,
            "hotel_amenities",
            "hotel_id",
            hotelDbId,
            "amenity_name",
            hotel.amenities[j],
            j,
            false
          );
        }

        // Hotel highlights: no display_order column.
        for (let j = 0; j < hotel.highlights.length; j++) {
          await insertChildIfMissing(
            connection,
            "hotel_highlights",
            "hotel_id",
            hotelDbId,
            "highlight_text",
            hotel.highlights[j],
            j,
            false
          );
        }

        hotelCount++;
      }
    }

    // 4. Seed 20 packages and their related details.
    for (const item of packages) {
      const city = item.location.split(",")[0].trim();

      const [destinationRows] = await connection.execute(
        `SELECT destination_id
         FROM destinations
         WHERE LOWER(name) = LOWER(?)
         LIMIT 1`,
        [city]
      );

      if (destinationRows.length === 0) {
        throw new Error(
          `Destination not found for package: ${item.title} (${city})`
        );
      }

      const destinationDbId = destinationRows[0].destination_id;

      await connection.execute(
        `INSERT INTO packages
          (source_id, destination_id, package_name, price_label,
           price_amount, duration, description)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           destination_id = VALUES(destination_id),
           package_name = VALUES(package_name),
           price_label = VALUES(price_label),
           price_amount = VALUES(price_amount),
           duration = VALUES(duration),
           description = VALUES(description)`,
        [
          Number(item.id),
          destinationDbId,
          item.title,
          item.price,
          numericPrice(item.price),
          item.duration,
          item.description || "",
        ]
      );

      const [packageRows] = await connection.execute(
        "SELECT package_id FROM packages WHERE source_id = ?",
        [Number(item.id)]
      );

      const packageDbId = packageRows[0].package_id;

      for (let i = 0; i < (item.hotels || []).length; i++) {
        await insertChildIfMissing(
          connection,
          "package_hotels",
          "package_id",
          packageDbId,
          "hotel_name",
          item.hotels[i],
          i
        );
      }

      for (let i = 0; i < (item.places || []).length; i++) {
        await insertChildIfMissing(
          connection,
          "package_places",
          "package_id",
          packageDbId,
          "place_name",
          item.places[i],
          i
        );
      }

      for (let i = 0; i < (item.includes || []).length; i++) {
        await insertChildIfMissing(
          connection,
          "package_inclusions",
          "package_id",
          packageDbId,
          "inclusion_text",
          item.includes[i],
          i
        );
      }
    }

    await connection.commit();

    console.log("MYSQL SEED COMPLETED SUCCESSFULLY");
    console.log(`Destinations: ${destinations.length + extraDestinations.length}`);
    console.log(`Sample hotels: ${hotelCount}`);
    console.log(`Packages: ${packages.length}`);
    console.log("Package hotels, places and inclusions inserted.");
    console.log("Hotel listings and rates are sample data, not live inventory.");
  } catch (error) {
    await connection.rollback();
    console.error("MYSQL SEED FAILED:", error.message);
    throw error;
  } finally {
    connection.release();
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const parties = pgTable("parties", {
  id: serial().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  date: timestamp("date").notNull(),
  imageUrl: text("image_url"),
  price: integer().notNull().default(0),
});

export const bookings = pgTable("bookings", {
  id: serial().primaryKey(),
  partyId: integer("party_id").notNull().references(() => parties.id),
  name: text().notNull(),
  email: text().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const experiences = pgTable("experiences", {
  id: serial().primaryKey(),
  partyId: integer("party_id").notNull().references(() => parties.id),
  userName: text("user_name").notNull(),
  content: text().notNull(),
  mediaUrl: text("media_url"), // URL or path from blobs
  mediaType: text("media_type"), // 'image' or 'video'
  createdAt: timestamp("created_at").defaultNow(),
});

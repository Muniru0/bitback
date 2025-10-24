import { pgTable, uuid, text, timestamp, numeric } from "drizzle-orm/pg-core";

export const transactions = pgTable("transactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  merchantId: uuid("merchant_id").notNull(),
  network: text("network").notNull(), // networkEnum
  type: text("type").notNull(), // "lightning" | "liquid"
  status: text("status").default("pending"), // "pending", "paid", "failed"  :txStatusEnum
  paymentHash: text("payment_hash").unique(),
  memo: text("memo"),
  fiatAmount: numeric("fiat_amount", { precision: 18, scale: 2 }).notNull(),
  fiatCcy: text("fiat_ccy").notNull(),
  sats: numeric("sats_amount", { precision: 20, scale: 0 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  paidAt: timestamp("paid_at", { withTimezone: true }),
});

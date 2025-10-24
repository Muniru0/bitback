import { pgTable, uuid, timestamp, numeric, text,integer } from "drizzle-orm/pg-core";
import { users } from "./users";

export const rewards = pgTable("rewards", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id),
  txId: uuid("tx_id"),
  type: text("type").notNull(), // rewardTypeEnum
  sats: numeric("sats", { precision: 20, scale: 0 }).notNull(),
  status: text("status").notNull().default("EARNED"), // rewardStatusEnum
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  claimedAt: timestamp("claimed_at", { withTimezone: true }),
});

import {
  pgTable,
  uuid,
  integer,
  numeric,
  timestamp,
} from "drizzle-orm/pg-core";

export const rewardPools = pgTable("reward_pools", {
  id: uuid("id").primaryKey().defaultRandom(),
  balanceSats: integer("balance_sats").notNull(),
  volatility: numeric("volatility", { precision: 5, scale: 2 }).default("0"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

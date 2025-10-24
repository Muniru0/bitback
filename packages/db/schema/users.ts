import {
  pgTable,
  uuid,
  text,
  boolean,
  timestamp,
  numeric,
  inet,
  integer,
  pgEnum,
  jsonb,
} from "drizzle-orm/pg-core";

export const networkEnum = pgEnum("network", [
  "LIGHTNING",
  "LIQUID",
  "ONCHAIN",
]);
export const txStatusEnum = pgEnum("tx_status", [
  "PENDING",
  "PAID",
  "FAILED",
  "REFUNDED",
]);
export const rewardTypeEnum = pgEnum("reward_type", [
  "BASE",
  "STREAK",
  "REFERRAL",
  "BONUS",
]);
export const rewardStatusEnum = pgEnum("reward_status", [
  "EARNED",
  "CLAIMED",
  "EXPIRED",
]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  displayName: text("display_name").notNull(),
  locale: text("locale").notNull().default("en"),
  country: text("country"),
  kycVerified: boolean("kyc_verified").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});




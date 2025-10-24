import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";

export const referrals = pgTable("referrals", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id),
  referredBy: uuid("referred_by").references(() => users.id),
  referralCode: text("referral_code").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

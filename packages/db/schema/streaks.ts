import { pgTable, uuid, integer, date, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";

export const streaks = pgTable("streaks", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  currentStreak: integer("current_streak").default(0),
  lastClaimDate: date("last_claim_date"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

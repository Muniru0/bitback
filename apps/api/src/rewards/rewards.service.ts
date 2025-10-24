import { Inject, Injectable } from "@nestjs/common";
import { eq, and, isNull, sum } from "drizzle-orm";
import { rewards } from "@db/schema";
import * as schema from "@db/schema";
import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { DRIZZLE } from "../drizzle/drizzle.provider";

@Injectable()
export class RewardsService {
  constructor(@Inject(DRIZZLE) private db: NodePgDatabase<typeof schema>) {}
  async getRewardBalance(userId: string) {
    const result = await this.db
      .select({ total: sum(schema.rewards.sats) })
      .from(rewards)
      .where(and(eq(rewards.userId, userId), isNull(rewards.claimedAt)));
    return { balance: result[0].total || 0 };
  }

  async claimReward(userId: string) {
    try {
      const unclaimed = await this.db
        .select()
        .from(rewards)
        .where(and(eq(rewards.userId, userId), isNull(rewards.claimedAt)));

      if (unclaimed.length === 0) {
        return { success: false, message: "No unclaimed rewards" };
      }

      await this.db
        .update(rewards)
        .set({ claimedAt: new Date() })
        .where(and(eq(rewards.userId, userId), isNull(rewards.claimedAt)));

      return {
        success: true,
        credited: unclaimed.reduce((sum, r) => sum + Number(r.sats), 0),
      };
    } catch (err) {
      return {
        success: false,
        credited: "Internal Server Error",
      };
    }
  }
}

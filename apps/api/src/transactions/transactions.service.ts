import { Inject, Injectable } from "@nestjs/common";

import { eq } from "drizzle-orm";
import { rewards, transactions } from "@db/schema";
import { DRIZZLE } from "../drizzle/drizzle.provider";
import { NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "@db/schema";
import { v4 as uuid } from "uuid";

export type txDTO = {
  userId: string;
  type: "lightning" | "liquid";
  amount: number;
  memo: string;
  paymentHash: string;
};
@Injectable()
export class TransactionsService {
  constructor(@Inject(DRIZZLE) private db: NodePgDatabase<typeof schema>) {}
  async createTransaction(body: txDTO) {
    await this.db.insert(transactions).values({
      userId: body.userId,
      merchantId: uuid(),
      network: "lightning",
      type: body.type,
      sats: String(body.amount),
      fiatAmount: "1000",
      fiatCcy: "GHS",
      memo: body.memo,
      paymentHash: body.paymentHash,
    });
    setTimeout(async () => {
      const existing = await this.db.query.transactions.findFirst({
        where: (t, { eq }) => eq(t.paymentHash, body.paymentHash),
      });

      if (existing && existing.status === "pending") {
        console.log("⏱️ Auto-confirming payment:", body.paymentHash);
        await this.markAsPaid(body.paymentHash);
      }
    }, 5000);
    return {
      success: true,
      invoice: `lnbc1faketestinvoice`, // will be replaced with real
      paymentHash: body.paymentHash || "fake123456",
    };
  }

  async markAsPaid(paymentHash: string) {
    const [tx] = await this.db
      .select()
      .from(transactions)
      .where(eq(transactions.paymentHash, paymentHash));

    if (!tx || tx.status === "paid") {
      return { success: false, message: "Invalid or already paid" };
    }

    // 1. Mark transaction as paid
    await this.db
      .update(transactions)
      .set({ status: "paid" })
      .where(eq(transactions.paymentHash, paymentHash));

    // 2. Create reward entry
    const baseReward = Math.floor(Number(tx.fiatAmount) * 0.02); // 2% satsback for now

    await this.db.insert(rewards).values({
      userId: tx.userId,
      txId: tx.id,
      sats: String(baseReward),
      type: "satsback",
      status: "EARNED",
      createdAt: new Date(),
    });

    return { success: true, reward: baseReward };
  }
}

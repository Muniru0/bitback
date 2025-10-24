import { Module } from "@nestjs/common";
import { TransactionsController } from "./transactions/transactions.controller";
import { RewardsController } from "./rewards/rewards.controller";
import { TransactionsService } from "./transactions/transactions.service";
import { RewardsService } from "./rewards/rewards.service";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./drizzle/drizzle.provider";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // include any paths you actually use in this app:
      envFilePath: ["apps/api/.env.local", "apps/api/.env", ".env"],
    }),
    DatabaseModule
  ],
  controllers: [RewardsController, TransactionsController],
  providers: [RewardsService, TransactionsService],
})
export class AppModule {}

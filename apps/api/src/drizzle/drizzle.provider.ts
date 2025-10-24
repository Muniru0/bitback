// apps/api/src/database/database.module.ts
import { Global, Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@db/schema";

export const DRIZZLE = Symbol("DRIZZLE");

@Global() // optional: makes the provider available app-wide without importing
@Module({
  imports: [ConfigModule], // needed because we inject ConfigService
  providers: [
    {
      provide: DRIZZLE,
      useFactory: (config: ConfigService) => {
        const url = config.get<string>("DATABASE_URL");
        if (!url) throw new Error("DATABASE_URL is missing");
        const pool = new Pool({ connectionString: String(url) });
        return drizzle(pool, { schema });
      },
      inject: [ConfigService],
    },
  ],
  exports: [DRIZZLE],
})
export class DatabaseModule {}

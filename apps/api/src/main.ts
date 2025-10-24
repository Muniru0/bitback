// apps/api/src/main.ts
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: "http://localhost:3001", // exact origin of your web app
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization","Access-Control-Allow-Origin"],
    credentials: true, // only if you use cookies/credentials
  });
  await app.listen(3000);
}
bootstrap();

import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle("DafCraft API")
    .setDescription("API documentation for DafCraft Event Management System")
    .setVersion("1.0")
    .build();

  // Generate API documentation
  const document = SwaggerModule.createDocument(app, config);

  // Make Swagger UI available
  SwaggerModule.setup("api-docs", app, document);

  await app.listen(process.env.PORT ?? 3001);
}

bootstrap();

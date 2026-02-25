import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for frontend integration
  app.enableCors();

  // Global Validation Pipe for strict DTO checking
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips away non-decorated fields automatically
      forbidNonWhitelisted: true, // Throws an error if non-whitelisted fields are provided
      transform: true, // Automatically transforms payloads to DTO instances
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

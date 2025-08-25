import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = new ConfigService();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.setGlobalPrefix('api');

  const CLIENT_URL = configService.get('CLIENT_URL');
  app.enableCors({
    origin: CLIENT_URL,
    credentials: true,
  });

  const APP_PORT = configService.get('APP_PORT');
  await app.listen(APP_PORT);
}
bootstrap();

import { NestFactory } from '@nestjs/core';
import mongoose from 'mongoose';
import { AppModule } from './app.module';

// request bodies go straight into findOne/updateOne filters; strip $-operators from them
mongoose.set('sanitizeFilter', true);

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'https://wedding-app-delta.vercel.app',
    credentials: true,
  });
  const port = process.env.PORT || 8002;
  await app.listen(port);
}
bootstrap();

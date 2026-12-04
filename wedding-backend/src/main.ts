import { NestFactory } from '@nestjs/core';
import mongoose from 'mongoose';
import { AppModule } from './app.module';

// request bodies go straight into findOne/updateOne filters; strip $-operators from them
mongoose.set('sanitizeFilter', true);

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // CORS_ORIGIN: 콤마로 구분한 허용 origin 목록 (미설정 시 기존 Vercel 주소)
  const corsOrigins = process.env.CORS_ORIGIN?.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  app.enableCors({
    origin: corsOrigins?.length
      ? corsOrigins
      : 'https://wedding-app-delta.vercel.app',
    credentials: true,
  });
  const port = process.env.PORT || 8002;
  await app.listen(port);
}
bootstrap();

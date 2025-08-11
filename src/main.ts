import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { loggerMiddleware } from './middlewares/logger/logger.middleware';
import { LoggerInterceptor } from './interceptors/logger/logger.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(loggerMiddleware); // Aplicando middleware global se ejecutará con cualquier enpoint
  // app.useGlobalInterceptors(new LoggerInterceptor()); // interceptor global
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

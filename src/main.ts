import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MethodsReplFn } from '@nestjs/core/repl/native-functions/methods-repl-fn.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:5173',
    Methods:'GET,POST,PUT,DELETE',
    Credential:true
  })
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();

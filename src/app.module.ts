import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MesitaModule } from './mesita/mesita.module';
import { PlatoModule } from './plato/plato.module';
// conexion a la base de datos bd
import { TypeORMError } from 'typeorm';
// conexion con env
import { ConfigModule, ConfigService } from '@nestjs/config'; 
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from 'process';
@Module({
  imports: [
    // env
    ConfigModule.forRoot({
      isGlobal:true
    }),
    // conexion a la base de datos
    TypeOrmModule.forRootAsync({
      inject:[ConfigService],
      useFactory:(config:ConfigService) =>({
        type:'mysql',
        host:config.get('DB_HOST'),
        port:config.get('DB_PORT'),
        username:config.get('DB_USER'),
        password:config.get('DB_PASSWORD'),
        database:config.get('DB_DATABASE'),
        autoLoadEntities:true
      })
    }),

    MesitaModule, PlatoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import {ProductsModule} from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { CommonModule } from './common/common.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { UsersService } from './users/users.service';

@Module({
  imports: [
    // Charge .env et rend ConfigService disponible partout
    ConfigModule.forRoot({
      isGlobal: true,
      // envFilePath: '.env', // optionnel (par défaut: .env)
    }),

    // Connexion TypeORM avec variables d'environnement (.env)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: parseInt(config.get<string>('DB_PORT') ?? '5432', 10),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASS'),
        database: config.get<string>('DB_NAME'),

        // utile en dev : charge automatiquement les entités connues des modules
        autoLoadEntities: true,
        entities: [__dirname + '/**/*.entity{.ts,.js}'],

        //  true seulement en dev (modifie le schéma)
        synchronize: config.get<string>('DB_SYNC') === 'true',

        logging: config.get<string>('DB_LOGGING') === 'true',
      }),
    }),

    ProductsModule,

    OrdersModule,

    CommonModule,

    UsersModule,

    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],

})
export class AppModule {}


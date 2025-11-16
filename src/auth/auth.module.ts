import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ProductsModule } from 'src/products/products.module';
import { AuthGuard } from './auth.guard';


@Module({
  providers: [AuthService, AuthGuard],
    imports: [
    UsersModule,
    ConfigModule,
    //ProductsModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '24h' },
        global: true,
      }),
    }),
  ],
  controllers: [AuthController],
  exports: [AuthService, AuthGuard, JwtModule]

})
export class AuthModule {}

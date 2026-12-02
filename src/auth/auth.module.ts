import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './strategies/jwt.strategy';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';

@Module({
  imports: [
    // Nimportiw UsersModule bech nesta3mlou les fonctionnalités mta3 users
    UsersModule,

    // Nconfiguriw JWT bech najmou nsn3ou w nverifyiw les tokens
    JwtModule.registerAsync({
      // Nimportiw ConfigModule bech na9raw configuration men .env
      imports: [ConfigModule],

      // Ninjectiw ConfigService bech njibou les paramètres mta3 JWT
      inject: [ConfigService],

      // Houni n7adou configuration mta3 JWT
      useFactory: (configService: ConfigService) => ({
        // Njibou secret key men fichier .env bech nesta3mlouha fi JWT
        secret: configService.getOrThrow<string>('JWT_SECRET'),

        // N7adou date d'expiration lel token eli heya nhar wa7ed
        signOptions: { expiresIn: '1d' },
      }),
    }),
  ],

  // N7adou AuthController bech yesta9bel les requêtes mta3 authentication
  controllers: [AuthController],

  // N7otou les services w strategies w guards eli nesta3mlouhom fi AuthModule
  providers: [AuthService, JwtStrategy, JwtAuthGuard, RolesGuard],

  // Nexportiw les guards w JwtModule bech modules lokhrin ynajmou nesta3mlouhom
  exports: [JwtAuthGuard, RolesGuard, JwtModule],
})
export class AuthModule {}

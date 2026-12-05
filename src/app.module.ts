import { PartsModule } from './parts/parts.module';
import { DevicesModule } from './devices/devices.module';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { InterventionsModule } from './interventions/interventions.module';
@Module({
  imports: [
    InterventionsModule,
    // Na3mlou configuration lel projet w na9raw les variables men fichier .env
    ConfigModule.forRoot({
      // N5aliw les variables de configuration disponibles fi projet lkol
      isGlobal: true,
    }),

    // Houni na3mlou connexion bin NestJS w base de données MySQL
    TypeOrmModule.forRootAsync({
      // Na3mlou import lel ConfigModule bech nesta3mlou les configurations
      imports: [ConfigModule],

      // Ninjectiw ConfigService bech najmou na9raw les valeurs men .env
      inject: [ConfigService],

      // Houni na3mlou configuration mta3 connexion lel database
      useFactory: (configService: ConfigService) => ({
        // en definit eli type mta3 database howa MySQL
        type: 'mysql',

        // Njibou l'adresse mta3 serveur MySQL men .env
        host: configService.get<string>('DB_HOST'),

        // Njibou le port mta3 MySQL men .env w n7awlouh l number
        port: Number(configService.get<string>('DB_PORT')),

        // Njibou username mta3 database men .env
        username: configService.get<string>('DB_USERNAME'),

        // Njibou password mta3 database men .env
        password: configService.get<string>('DB_PASSWORD'),

        // Njibou esm mta3 database eli bech nesta3mlouha
        database: configService.get<string>('DB_DATABASE'),

        // NestJS yloadi automatiquement les entities mta3 projet
        autoLoadEntities: true,

        // TypeORM ya3mel automatiquement les tables selon les entities
        synchronize: true,
      }),
    }),

    // Module mta3 gestion des utilisateurs
    UsersModule,

    // Module mta3 authentication kif login w gestion mta3 l'accès
    AuthModule,
    // Module mta3 gestion des pièces de rechange
    PartsModule,

    // Module mta3 gestion des appareils
    DevicesModule,
  ],
})
export class AppModule {}

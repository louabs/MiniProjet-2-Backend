
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Device } from './entities/device.entity';
import { DevicesController } from './devices.controller';
import { DevicesService } from './devices.service';
import { AuthModule } from '../auth/auth.module';

// ndeclariw module de gestion des appareils
@Module({

  // nsajlo entité w nimportiw module d'authentification bech nesta3mlo les fonctions ta3o
  imports: [
    TypeOrmModule.forFeature([Device]),
    AuthModule,
  ],

  // ndeclariw contrôleur
  controllers: [DevicesController],

  // ndeclariw service
  providers: [DevicesService],

  // nexportiw DevicesService bech yenajmo module lo5rin yesta3mloh 
  exports: [DevicesService],
})
export class DevicesModule {}

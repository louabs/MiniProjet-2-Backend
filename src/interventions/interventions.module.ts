
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// les Entities eli bech nesta3mlouhom fi module

import { Intervention } from './entities/intervention.entity';
import { Device } from '../devices/entities/device.entity';
import { User } from '../users/entities/user.entity';
import { SparePart } from '../parts/entities/spare-part.entity';

// Importation mta3 Controller w Service
import { InterventionsController } from './interventions.controller';
import { InterventionsService } from './interventions.service';
// Bech nesta3mlou l'authentification w protection JWT
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
     // Enregistrer les Entities bech TypeORM ynajem yit3amel m3ahom 
    TypeOrmModule.forFeature([
      Intervention,
      Device,
      User,
      SparePart,
    ]),
    // Namportiw AuthModule bech nesta3mlou les Guards mta3 l'authentification
    AuthModule,
  ],
  controllers: [InterventionsController],
    // Service fih logique métier mta3 les interventions
  providers: [InterventionsService],
  // Nkhalliw InterventionsService disponible lel modules lokhrin
  exports: [InterventionsService],
})
export class InterventionsModule {}

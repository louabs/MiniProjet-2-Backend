
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SparePart } from './entities/spare-part.entity';
import { PartsController } from './parts.controller';
import { PartsService } from './parts.service';
import { AuthModule } from '../auth/auth.module';

// ndeclariw module de gestion des pièces
@Module({
  // nsajlo entité bech communiquer m3a la table spare_parts
  imports: [
    TypeOrmModule.forFeature([SparePart]),
    AuthModule,
  ],

  // ndeclariw contrôleur bech ygeré les requêtes HTTP
  controllers: [PartsController],

  // ndeclariw service win mawjoud la logique métier
  providers: [PartsService],

  // n5aliw des modules o5rin yesta3mlo PartsService 
  exports: [PartsService],
})
export class PartsModule {}

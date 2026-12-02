import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './entities/user.entity';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

@Module({
  // Norbtou Entity User bel module bech najmou net3amlou m3a database
  imports: [TypeOrmModule.forFeature([User])],

  // N7adou controller eli yesta9bel les requêtes mta3 users
  controllers: [UsersController],

  // N7otou les services w les guards eli nesta3mlouhom fel module
  providers: [UsersService, JwtAuthGuard, RolesGuard],

  // N5aliw TypeOrmModule w UsersService disponibles lel modules lokhrin
  exports: [TypeOrmModule, UsersService],
})
export class UsersModule {}

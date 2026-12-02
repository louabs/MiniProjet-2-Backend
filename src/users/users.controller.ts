import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';

import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from './entities/user.entity';

// en definit eli les routes lkol fi controller hedha yabdew b /users
@Controller('users')

// Nesta3mlou guards bech net2akdou eli user connecté w 3andou les permissions nécessaires
@UseGuards(JwtAuthGuard, RolesGuard)

// Ken user role mte3ou ADMIN, ynajem ya3mel accès lel routes hedhouma
@Roles(UserRole.ADMIN)
export class UsersController {

  // Ninjectiw UsersService bech nesta3mlou les fonctions mte3ou
  constructor(private usersService: UsersService) {}

  // Route GET /users/profile bech njibou profile mta3 user
  @Get('profile')
  getProfile(@Req() req: { user: { id: number } }) {

    // Njibou id mta3 user connecté w nab3thouha lel service bech yraja3 profile mte3ou
    return this.usersService.findProfile(req.user.id);
  }
}

import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

//en definit eli les routes lkol fi controller hedha yabdew b /auth
@Controller('auth')
export class AuthController {
  
  // Ninjectiw AuthService bech nesta3mlou les fonctions mta3 authentication
  constructor(private authService: AuthService) {}

  // Route POST /auth/register bech ay utilisateur ya3mel compte jdid
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    // Nab3thou les données mta3 inscription lel AuthService bech ysajel user
    return this.authService.register(registerDto);
  }

  // Route POST /auth/login bech utilisateur ya3mel connexion
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    // Nab3thou email w password lel AuthService bech yet2aked menhom w yraja3 JWT token
    return this.authService.login(loginDto);
  }

  // Route POST /auth/admin/register bech ADMIN connecté ynajem ysna3 compte jdid
  @Post('admin/register')

  // Nethabtou eli utilisateur connecté w 3andou token JWT valide
  @UseGuards(JwtAuthGuard, RolesGuard)

  // Na3tiw ken lel ADMIN accès lel route hedhi
  @Roles(UserRole.ADMIN)
  registerAdmin(
    // Na5dhou les données mta3 inscription men request body
    @Body() registerDto: RegisterDto,

    // Njibou informations mta3 utilisateur connecté men request
    @Req() req: { user: { id: number; role: UserRole } },
  ) {
    // N3aytou lel register w nab3thou m3ah les informations mta3 ADMIN connecté
    return this.authService.register(registerDto, req.user as any);
  }
}

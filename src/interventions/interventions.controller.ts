
import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';

import { InterventionsService } from './interventions.service';
import { CreateInterventionDto } from './dto/create-intervention.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('interventions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InterventionsController {
  constructor(
    private readonly interventionsService: InterventionsService,
  ) {}

  // POST: création intervention jdida
  // Ken role mta3ou TECH, ynajem ya3mel intervention
  @Post()
  @Roles(UserRole.TECH)
  create(
    @Body() createInterventionDto: CreateInterventionDto,  // Nakhthou les données mel request body
    @Req() req: { user: { id: number; role: UserRole } },  // Nakhthou informations mta3 utilisateur connecté mel JWT
  ) {
    return this.interventionsService.create(   // N3addiw données intervention w ID mta3 technicien lel Service
      createInterventionDto,
      req.user.id,
    );
  }

  @Get()
  findAll() {   // Ay utilisateur connecté  ynajem ychouf les interventions
    return this.interventionsService.findAll();
  }
}

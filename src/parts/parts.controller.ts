
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import { PartsService } from './parts.service';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

// les routes kol ta3 controleur hathya yabdaw b /parts
@Controller('parts')

//  nthabto ken user est connecté w 3ando autorisations nécessaires
@UseGuards(JwtAuthGuard, RolesGuard)
export class PartsController {

  // ninjectiw  PartsService bech nesta3mlo les fonctionnalités ta3o
  constructor(private readonly partsService: PartsService) {}

  // nconsultiw les pièces kol
  // Accessible l kol utilisateurs connectés
  @Get()
  findAll() {
    return this.partsService.findAll();
  }

  //  najoutiw une nouvelle pièce
  // Accessible ken lel administrateur
  @Post()
  @Roles(UserRole.ADMIN)
  create(@Body() createPartDto: CreatePartDto) {
    return this.partsService.create(createPartDto);
  }

  //  nmodifiw une pièce existante
  // Accessible ken lel administrateur
  @Patch(':id')
  @Roles(UserRole.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePartDto: UpdatePartDto,
  ) {
    return this.partsService.update(id, updatePartDto);
  }

  // supprimer une pièce
  // Accessible ken lel administrateur
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.partsService.remove(id);
  }
}

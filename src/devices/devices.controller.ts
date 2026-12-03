
import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import { DevicesService } from './devices.service';
import { CreateDeviceDto } from './dto/create-device.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

// les routes kol de ce contrôleur yabdaw b /devices
@Controller('devices')

// nverifiw ken user est connecté w ando les autorisations nécessaires
@UseGuards(JwtAuthGuard, RolesGuard)
export class DevicesController {

  // ninjectiw DevicesService bech nesta3mlo les fonctionnalités ta3o
  constructor(private readonly devicesService: DevicesService) {}

  // nconsultiw les appareils kol 
  // Accessible l kol utilisateurs connectés
  @Get()
  findAll() {
    return this.devicesService.findAll();
  }

  //  najoutiw un nouvel appareil
  // Accessible l kol utilisateurs connectés
  @Post()
  create(@Body() createDeviceDto: CreateDeviceDto) {
    return this.devicesService.create(createDeviceDto);
  }

  //  supprimer un appareil
  // Accessible ken lel administrateur
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.devicesService.remove(id);
  }
}

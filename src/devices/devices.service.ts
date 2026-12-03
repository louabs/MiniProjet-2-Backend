
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Device } from './entities/device.entity';
import { CreateDeviceDto } from './dto/create-device.dto';

// ye5ali NestJS yesta3mel cette classe comme un service
@Injectable()
export class DevicesService {

  // @InjectRepository ye5alina ncommuniqiw m3a table devices
  constructor(
    @InjectRepository(Device)
    private devicesRepository: Repository<Device>,
  ) {}

  // Ajouter un nouvel appareil
  async create(createDeviceDto: CreateDeviceDto) {

    // nverifiw ken fema appareil mawjouda déja bnafes num de serie 
    const existingDevice = await this.devicesRepository.findOne({
      where: { serialNumber: createDeviceDto.serialNumber },
    });

    //  itha appareil mawjouda yraja3lna erreur 409
    if (existingDevice) {
      throw new ConflictException('This device already exists');
    }

    // na3mlo creation un nouvel objet appareil à partir des données reçues
    const newDevice = this.devicesRepository.create(createDeviceDto);

    // nsajlo appareil fi base de données
    return this.devicesRepository.save(newDevice);
  }

  // njibo les appareils kol
  findAll() {
    return this.devicesRepository.find({
      order: { id: 'ASC' },
    });
  }

  // Supprimer un appareil à partir de son identifiant
  async remove(id: number) {

    // Rechercher l'appareil par son identifiant
    const device = await this.devicesRepository.findOne({
      where: { id },
    });

    // ken appareil moch mawjouda yraja3lna une erreur 404
    if (!device) {
      throw new NotFoundException('Device not found');
    }

    // Supprimer l'appareil de la base de données
    return this.devicesRepository.remove(device);
  }
}


import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { DataSource } from 'typeorm';

import { Intervention } from './entities/intervention.entity';
import { Device, DeviceStatus } from '../devices/entities/device.entity';
import { User, UserRole } from '../users/entities/user.entity';
import { SparePart } from '../parts/entities/spare-part.entity';
import { CreateInterventionDto } from './dto/create-intervention.dto';

@Injectable()
export class InterventionsService {
  constructor(private dataSource: DataSource) {}

  async create(
    createInterventionDto: CreateInterventionDto,
    userId: number,
  ) {
    return this.dataSource.transaction(async (manager) => {

      const user = await manager.findOne(User, {  // Njibou utilisateur connecté mel database
        where: { id: userId },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      if (user.role !== UserRole.TECH) {  // Nethabtou elli utilisateur technicien (TECH)
        throw new BadRequestException('Only technicians can create interventions');
      }

      const device = await manager.findOne(Device, {   // Njibou appareil selon deviceId
        where: { id: createInterventionDto.deviceId },
      });

      if (!device) {
        throw new NotFoundException('Device not found');
      }

      const spareParts: SparePart[] = [];

      for (const partId of createInterventionDto.sparePartIds) {   // N3addiw 3la kol pièce fi liste sparePartIds
        const part = await manager.findOne(SparePart, {
          where: { id: partId },
          lock: { mode: 'pessimistic_write' },
        });

        if (!part) {
          throw new NotFoundException(`Spare part ${partId} not found`);
        }

        if (part.stock < 1) {    // Nethabtou elli stock fih au moins unité wa7da
          throw new BadRequestException(
            `Insufficient stock for ${part.name}`,
          );
        }

        part.stock -= 1;   // Na9sou unité wa7da mel stock
        await manager.save(SparePart, part);

        spareParts.push(part);   // Nzidou pièce lel liste mta3 les pièces utilisées
      }

      const intervention = manager.create(Intervention, {
        description: createInterventionDto.description,
        user,
        device,
        spareParts,
      });

      const savedIntervention = await manager.save(  // Nsajlou intervention fi database
        Intervention,
        intervention,
      );

      device.status = DeviceStatus.REPAIRING;
      await manager.save(Device, device);

      return savedIntervention;
    });
  }

  async findAll() {   // Njibou liste mta3 les interventions kol
    return this.dataSource.getRepository(Intervention).find({   // Njibou zeda informations mta3 technicien, appareil w pièces
      relations: {
        user: true,
        device: true,
        spareParts: true,
      },
      order: { id: 'ASC' },
    });
  }
}

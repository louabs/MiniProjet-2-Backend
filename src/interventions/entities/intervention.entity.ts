import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { Device } from '../../devices/entities/device.entity';
import { SparePart } from '../../parts/entities/spare-part.entity';

@Entity('interventions')
export class Intervention {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  date: Date;

  @Column({ type: 'text' })
  description: string;

  @ManyToOne(() => Device, { nullable: false })
  @JoinColumn({ name: 'deviceId' })
  device: Device;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToMany(() => SparePart)
  @JoinTable({
    name: 'intervention_spare_parts',
    joinColumn: {
      name: 'interventionId',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'sparePartId',
      referencedColumnName: 'id',
    },
  })
  spareParts: SparePart[];
}
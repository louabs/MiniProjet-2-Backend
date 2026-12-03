
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

// ndefiniw les différents états possibles d'un appareil
export enum DeviceStatus {
  PENDING = 'PENDING',
  REPAIRING = 'REPAIRING',
  READY = 'READY',
}

// ndefiniw les différents grades possibles d'un appareil
export enum DeviceGrade {
  A = 'A',
  B = 'B',
  C = 'C',
  NONE = 'NONE',
}

// na3mlo creation ta3 table devices dans MySQL
@Entity('devices')
export class Device {

  // Identifiant unique généré automatiquement
  @PrimaryGeneratedColumn()
  id: number;

  // Numéro de série unique de l'appareil
  @Column({ unique: true })
  serialNumber: string;

  // Marque de l'appareil
  @Column()
  brand: string;

  // Modèle de l'appareil
  @Column()
  model: string;

  // État de l'appareil, PENDING par défaut
  @Column({
    type: 'enum',
    enum: DeviceStatus,
    default: DeviceStatus.PENDING,
  })
  status: DeviceStatus;

  // Grade de l'appareil, NONE par défaut
  @Column({
    type: 'enum',
    enum: DeviceGrade,
    default: DeviceGrade.NONE,
  })
  grade: DeviceGrade;
}

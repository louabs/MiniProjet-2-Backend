
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
} from 'class-validator';

import { DeviceGrade } from '../entities/device.entity';

// DTO nesta3mloh bech nvalidiw bih données wa9t creation de l'appareil 
export class CreateDeviceDto {

  // nverifiw li num de serie chaine non vide 
  @IsString()
  @IsNotEmpty()
  serialNumber: string;

  // nverifiw li  marque  chaine non vide
  @IsString()
  @IsNotEmpty()
  brand: string;

  // nverifiw li modele chaine non vide
  @IsString()
  @IsNotEmpty()
  model: string;

  //  grade moch obligatoire wa9t création
  @IsOptional()
  @IsEnum(DeviceGrade)
  grade?: DeviceGrade;
}

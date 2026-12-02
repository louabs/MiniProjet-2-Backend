import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { UserRole } from '../../users/entities/user.entity';

// Class bech n7adou les données eli lezem yeb3athhom user waqt inscription
export class RegisterDto {

  // Nethabtou eli email format mte3ou s7i7
  @IsEmail()
  email: string;

  // Nethabtou eli username ma ykounch feragh
  @IsNotEmpty()
  username: string;

  // Nethabtou eli password fih au moins 6 caractères
  @MinLength(6)
  password: string;

  // Role optionnel, ynajem user ma yab3athouch
  @IsOptional()

  // Nethabtou eli role men les rôles eli mawjoudin fi UserRole (ADMIN wala TECH)
  @IsEnum(UserRole)
  role?: UserRole;
}

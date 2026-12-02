import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {
   // Nethabtou eli email format mte3ou s7i7
  @IsEmail()
  email: string;
  // Nethabtou eli password ma ykounch feragh
  @IsNotEmpty()
  // Nethabtou eli password fih au moins 6 caractères
  @MinLength(6)
  password: string;
}

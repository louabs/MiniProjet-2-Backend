
import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsNumber,
} from 'class-validator';

// nesta3mlo DTO bech nvalidiw les données wa9t creation de piece
export class CreatePartDto {

  // yverifi li nom une chaîne de caractères
  @IsString()

  // yverifi li nom moch vide
  @IsNotEmpty()
  name: string;

  // yverifi li stock un nombre entier
  @IsInt()

  // yverifi li le stock >= 0
  @Min(0)
  stock: number;

  // yverifi li prix un nombre
  @IsNumber({ maxDecimalPlaces: 2 })

  // yverifi li prix >= 0
  @Min(0)
  price: number;
}

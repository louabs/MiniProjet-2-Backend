import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsArray,
  ArrayNotEmpty,
  Min,
} from 'class-validator';
//DTO: ythabet elli les données eli jeyin mel utilisateur s7a7
export class CreateInterventionDto {  // ID mta3 el appareil, lezem ykoun nombre entier w akber men 0
  @IsInt()
  @Min(1)
  deviceId: number;

  @IsString()   // Description mta3 el intervention, lezem tkoun texte w ma tkounch fergha
  @IsNotEmpty()
  description: string;

   // Liste des pièces de rechange eli bech nesta3mlouhom
  // Lezem el liste tkoun fiha au moins une pièce
  // Kol ID lezem ykoun nombre entier
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  sparePartIds: number[];
}
// nimportiw PartialType li t5ali champs de classe non obligatoire
import { PartialType } from '@nestjs/mapped-types';
// nimportiw CreatePartDto li fiha champs lazmin lel creation d'une piece 
import { CreatePartDto } from './create-part.dto';

// na3mlo creation une nouvelle classe nsamiwh UpdatePartDto,njibo les champs mn CreatePartDto 
// w les champs sont facultative grace au PartialType
export class UpdatePartDto extends PartialType(CreatePartDto) {}

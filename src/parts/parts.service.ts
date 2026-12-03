
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SparePart } from './entities/spare-part.entity';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';

// @Injectable ye5ali NestJS yesta3mel classe hathya comme service 
@Injectable()
export class PartsService {

  // @InjectRepository bech ncommuniqiw m3a la table spare_parts
  constructor(
    @InjectRepository(SparePart)
    private partsRepository: Repository<SparePart>,
  ) {}

  // njibo toutes les pièces enregistrées dans la base de données
  findAll() {
    return this.partsRepository.find({
      order: { id: 'ASC' },
    });
  }

  // na3mlo creation l une nouvelle pièce
  async create(createPartDto: CreatePartDto) {

    // nthabto ken fema piece 3andha nafs nom deja mawjouda 
    const existingPart = await this.partsRepository.findOne({
      where: { name: createPartDto.name },
    });

    // ken piece mawjouda nraj3o une erreur 409 
    if (existingPart) {
      throw new ConflictException('This part already exists');
    }

    // na3mlo creation l un nouvel objet à partir des données reçues
    const newPart = this.partsRepository.create(createPartDto);

    // nsajlo la nouvelle pièce fi base de données
    return this.partsRepository.save(newPart);
  }

  // Modifier une pièce à partir de son identifiant
  async update(id: number, updatePartDto: UpdatePartDto) {

    // Rechercher la pièce par son identifiant
    const part = await this.partsRepository.findOne({
      where: { id },
    });

    // ken  pièce moch mawjouda ,yraja3lna une erreur 404
    if (!part) {
      throw new NotFoundException('Part not found');
    }

    // nverifo ken nouveau nom mawjoud deja fi piece o5ra 
    if (updatePartDto.name) {
      const existingPart = await this.partsRepository.findOne({
        where: { name: updatePartDto.name },
      });

      if (existingPart && existingPart.id !== id) {
        throw new ConflictException('This part name already exists');
      }
    }

    // nhoto les données 9dom m3a les données jedod
    const updatedPart = this.partsRepository.merge(part, updatePartDto);

    // nsajlo les modifications fi base de données
    return this.partsRepository.save(updatedPart);
  }

  // Supprimer une pièce à partir de son identifiant
  async remove(id: number) {

    // Rechercher la pièce à supprimer
    const part = await this.partsRepository.findOne({
      where: { id },
    });

    // Vérifier si la pièce existe
    if (!part) {
      throw new NotFoundException('Part not found');
    }

    // Supprimer la pièce de la base de données
    return this.partsRepository.remove(part);
  }
}
